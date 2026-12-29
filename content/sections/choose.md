---
nav: OpenVTC or Trust Stackers
eyebrow: Two ways to build it
title: When to use OpenVTC, when to use Trust Stackers.
---
Both are open source and both implement the trust graph. They make a different choice about one thing: whether services run for you, or apps talk directly to each other.

**Choose [OpenVTC](https://openvtc.net) when:**

- Your community needs services that stay on: joining, roles, rules, an admin view.
- People will use a browser or a phone. It has a phone wallet, in beta.
- You want your code to use the shared Trust Task registry, in Rust, TypeScript, Go or Dart.
- You need a permissive licence, for example to ship a closed-source product.

**Choose [Trust Stackers](https://www.truststackers.com) when:**

- Your app or AI agent runs on Node.js, and should hold its own keys and data.
- You want apps to talk directly, with no community server to run.
- You want one TypeScript package for identity, relationships, messages, credentials and communities.
- The GPL suits you, or you will buy their commercial licence.

| | OpenVTC | Trust Stackers |
|---|---|---|
| Shape | Services: a trust agent holds your keys, a community service runs the group | A library inside your app, connecting peer to peer |
| What you must run | A trust agent, a community service for groups, and a mediator for messages | Your app. A relay to reach beyond the local network, and a utility server for shared names |
| Written in | Rust services, with libraries for other languages | TypeScript, Node.js 22.5 or newer. No browser build |
| Identifiers | did:webvh, did:key | did:scid:vh, did:peer:4 |
| Trust Tasks | The shared registry | Its own set, with two mapped to the registry |
| Licence | Apache-2.0 | GPL-3.0 or commercial. The relay and utility server are AGPL-3.0 |
| Try it | [OpenVTI starter](https://github.com/bmiller59/openvti-starter), with Docker | [agent-app](https://github.com/TrustStackers/agent-app), no Docker |

**Don't expect the two to work together yet.** The interoperability board has no run between them, and they use different identifiers and Trust Tasks. Both are early: neither starting point is meant for real people's data.

They are not the only two. If trust starts with people meeting in person, look at the [Real Life Trust Protocol](https://trust-protocol.real-life.org/). [The board](https://project-weave-tech.github.io/dtg-interop/) lists the rest. Checked 25 December 2026.

