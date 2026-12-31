# Decentralized identity, rooted in relationship

> The Project Weave start page for app developers (https://start.projectweave.tech) as plain text.

Your identity rests on the people and communities who know you. Together, these relationships form your **Decentralized Trust Graph**. It builds on [DIDs](#identifier) and [Verifiable Credentials](#credential) and is the foundation for an open ecosystem of community apps that work together.

## What you can build

**This page shows the goal, not the current state.** You can build and try out prototypes, but don’t expect production apps: the protocols and their implementations are in active development. Things move fast, and not everything here works yet. [Tell us](mailto:hello@projectweave.tech) what works, what doesn’t and what’s missing. We take your feedback to the standards groups and the teams who build the software.

- Borrow a drill as a member, without a new account.
- See the address once two members vouch for you.
- See which friends and groups you share.
- Write to each other, even from different apps.
- Try a new app without starting from zero.

## What it’s about

- **Trust:** How do we know each other? Shared friends and groups show what connects you. And when you don’t know someone yet, people you trust can vouch for them. This helps you tell real people from bots and fake identities.
- **Ownership:** Your contacts and memberships belong to you, not to the app. Take them along when you switch, or show them wherever you need them. A community keeps its members, too, when it changes tools.
- **Interoperability:** Apps speak a common language, even when different teams built them. A chat, a map and a calendar can all work with the same members. And you don’t have to reinvent contacts, invitations and groups for every app.
- **Independence:** You decide who runs your services: you, or someone you trust. If a provider shuts down or changes the rules, you move to another. Your relationships stay intact.
- **Privacy:** You decide what you share with a person or a group, and whether you go by your name or a pseudonym there. What you share with each other is end-to-end encrypted. Nobody knows the whole graph: it is distributed, and everyone knows only their own part.

## The stack

1. **Your app**
2. **Stacks and libraries**: OpenVTC, P2P Trust Stack, Real Life Trust Protocol
3. **Shared language**: Trust Tasks, Ceremonies, DTG credentials
4. **Open standards**: DIDs, Verifiable Credentials, TSP, DIDComm

**Project Weave isn’t one of these layers.** We bring together the people who build them and the people who use them.

## The building blocks

### Identifier

An address that a person, group or AI controls and can prove is theirs.

It is called a DID, a decentralized identifier. Ana’s app creates it together with its key.

There are several kinds. A person can use a different one for each relationship. A community usually has one that everyone can look up.

### Credential

A signed statement about someone: “Ana is a member of the makerspace.”

The makerspace signs it, and Ana keeps it. She can show it to another app, which checks the signature against the makerspace’s identifier.

There are types for membership, relationships, invitations and more.

### Trust Task

A message that different apps understand the same way: “Ana asks to join the makerspace.”

A signed JSON document. Its type is a web address where you can read what the message means and which fields it has.

That is how two apps understand each other without having agreed on anything beforehand.

### Ceremony

The whole exchange: Ana asks, the makerspace decides, Ana receives her credential.

A ceremony puts Trust Tasks in order: who sends what to whom, and when it is complete.

Here Ana also signs a credential for the makerspace, so both sides hold a record of the membership.

### Transport

Carries Trust Tasks, sealed, from one identifier to another. A service in between can’t read what’s inside.

There are two protocols, TSP and DIDComm. All three projects below use TSP, and OpenVTC also uses DIDComm.

Two apps can only reach each other if both speak the same protocol, in versions that fit.

## Start building

- [OpenVTC](https://openvtc.net): For communities that run their own services: joining, roles, rules.
- [P2P Trust Stack](https://www.truststackers.com): For Node.js apps and AI agents that talk to each other directly.
- [Real Life Trust Protocol](https://trust-protocol.real-life.org/) (pre-alpha): For local-first apps where trust grows directly between people.

The [interoperability board](https://project-weave-tech.github.io/dtg-interop/) shows more projects and what already works together.

## For AI assistants

Start with [llms.txt](https://start.projectweave.tech/llms.txt).
