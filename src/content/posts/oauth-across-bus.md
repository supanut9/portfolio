---
title: "OAuth 2.0 across three business units"
slug: "oauth-across-bus"
date: 2025-11-12
reading: "8 min"
category: "Architecture"
excerpt: "Ten client apps, three brands, one consent surface. How we shipped SSO without forking the identity model per BU."
tags: ["oauth", "auth", "platform"]
---

## The shape of the problem

The OnDemand group runs three sister brands — OnDemand, Ignite, Tcaster — and roughly ten product surfaces across them. Each had grown its own login screen, its own terms-of-service prompt, its own forgotten-password flow. When marketing ran a campaign that touched two brands, customers hit two consent dialogs and assumed something was broken.

We needed one identity surface that could host login, consent, and term-and-condition acceptance for all of them — and degrade gracefully when a single BU wanted a customised consent surface. That last part is the trap most consolidations fall into.

## Why straight OAuth 2.0 (not OIDC-only)

We considered OIDC-only at first. It would have been simpler. The reason we landed on OAuth 2.0 + OIDC was the term-and-consent surface: we needed first-class consent screens that could surface BU-specific copy, not just a generic "approve" button. OAuth's consent step gave us a clean place to inject that surface; OIDC's implicit assumption that consent is handled out-of-band didn't fit the legal review we had to pass per brand.

## The architecture, in one paragraph

Authorization server lives in its own NestJS service. Client apps register via an admin surface — the same RBAC system that powers the rest of the internal tools. Tokens are short-lived JWTs (15 minutes for access, 30 days for refresh) signed with a rotating key. Consent receipts are persisted in PostgreSQL keyed on (subject, client, scope, version_of_terms) so we can prove the customer agreed to *this exact version* of the terms.

## The piece that took the most thought

Per-BU consent surfaces. Each business unit wanted to control how their consent screen looked while still routing through one auth server. We solved it with `client.consent_template_id` on the client registration — the auth server fetches the template (markdown + a small layout schema), renders it server-side, and the customer sees a screen that looks like their brand.

The key constraint was that the *legal record* still had to be uniform. So the rendered template is layered on a fixed, audit-friendly consent payload — you can re-render any historical consent and prove what the customer saw at the time.

## What I'd do differently

Two things. First: I'd separate the token-issuing service from the consent surface earlier. They share a lot of code right now, which made the consent customisation work harder than it needed to be. Second: I'd write the per-BU consent test harness on day one, not month four. We caught two real consent-mismatch bugs with that harness in the first week we had it.
