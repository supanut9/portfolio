---
title: "RBAC for a near-monolith: one model, many services"
slug: "rbac-without-fork"
date: 2025-09-03
reading: "6 min"
category: "Platform"
excerpt: "Every new service the group ships needs to ask the same questions. Here's how I keep the permission model general enough to absorb new shapes without forking."
tags: ["rbac", "platform", "monolith"]
---

## The problem keeps re-occurring

Every new service we ship at OnDemand needs to ask the same three questions: who is this admin, what business unit, what can they do? The temptation each time is to add a tiny purpose-built permission table inside the new service. That's how you end up with five different permission models that almost agree, and a year later you can't answer "who can refund a payment across all systems?" without joining five tables.

I've spent the last two years keeping that from happening.

## The shape we landed on

One central RBAC service. Three primitives:

1. **Subject** — a user, scoped to a business unit
2. **Role** — a named bundle of permissions
3. **Permission** — a verb on a resource, e.g. `payment.refund` or `course.publish`

Every new service registers the *permissions it cares about* into the RBAC service on first deploy. It doesn't define its own roles — roles are composed by the admin team out of permissions across services. When the service needs to authorise a request, it asks RBAC: "does subject S have permission P?"

That sounds obvious. The interesting part is how to make it survive new services without rewrites.

## The trick: resource patterns, not resource IDs

Early on we modelled permissions as `(action, resource_id)`. That broke the second a service wanted "can refund payments *in BU 1*". We refactored to `(action, resource_pattern)` where pattern is a small DSL — `payment.bu:1.*` matches any payment in BU 1; `course.*` matches any course in any BU.

The matching is cheap. The pattern grammar is the only thing services need to learn. New services that need a new dimension (say, region) extend the pattern without touching the core model.

## What I'd do differently

Honestly? Not much, but one thing I underestimated: the cache invalidation. The permission check has to be fast (we're in the hot path of every internal request), so we cache aggressively. When admin roles change, we have to invalidate cleanly across services. The fan-out via Pub/Sub works but it took two iterations to get the staleness window down to under a second. If I were starting over I'd build the cache-busting topology before I built the matching engine.
