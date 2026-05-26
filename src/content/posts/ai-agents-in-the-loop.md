---
title: "Shipping a service solo with AI agents in the loop"
slug: "ai-agents-in-the-loop"
date: 2026-02-18
reading: "5 min"
category: "Practice"
excerpt: "I shipped the Promotion Service alone, on a timeline that used to need two engineers. Here's where Claude, Codex and Gemini actually helped — and where they didn't."
tags: ["ai", "workflow", "solo"]
---

## The honest baseline

Before AI agents I'd estimate the Promotion Service at six weeks for two engineers. We shipped it in five weeks with me as the only developer, a PM, and a designer. That isn't a 2× productivity claim — there's no controlled experiment. But the shape of what I do day-to-day has changed enough that I want to write it down.

## Where they actually help

**Scaffolding.** Tell Claude "set up a NestJS service with a Postgres connection, a health endpoint, GitHub Actions for build + Semgrep + Trivy, and the Dockerfile we use for Cloud Run" and you get a clean starting point in two minutes. I used to copy this from the previous service and prune. The prune step always missed something.

**Refactors.** Renaming a domain concept across thirty files. Pulling a duplicated query into a repository. Adopting a new lint rule and fixing every site that breaks. These are the things I used to do badly because they're boring; an agent doesn't get bored.

**Test generation.** I describe a behaviour, the agent writes the test. I read the test before running it — and that read is where a lot of my code review now happens, because reading a generated test forces me to articulate what the code *should* do.

## Where they don't help

**The actual data model.** For the Promotion Service, the rule engine had to support stacked promotions with explicit priority. There's no off-the-shelf shape for that — I had to talk to the PM about the business cases, then sit and draw boxes until it made sense. No agent in the loop made this faster; if anything they added noise by proposing premature schemas.

**Reading other people's code.** When I plug into the shop's cart endpoint, I read it carefully — because the next person who breaks it will read my call site to understand why. Agents can summarise, but the load-bearing thing is *me* having the model in my head.

**Anything where the answer is "no".** Agents are eager. When a PM proposes a feature that doesn't fit the data model, the right answer is to push back. An agent will happily build whatever you ask. I've learned to do the architectural pushback myself before I open a tool.

## The mental shift

The biggest change isn't speed. It's that I write smaller, more legible commits because the agent is also reading them. Code that's hard to summarise in a sentence is code I rewrite. That habit was always good — agents made it loud.
