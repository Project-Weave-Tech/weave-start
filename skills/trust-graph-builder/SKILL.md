---
name: trust-graph-builder
description: Helps someone build a first app on the decentralized trust graph, design or assess a larger one, or understand the protocols (DIDs, verifiable credentials, Trust Tasks, vouching, community membership). Use it when they ask about Project Weave, trust graphs, or sign-in and membership that no platform owns.
---

# Trust graph builder

Published by Project Weave, which does not build these protocols. It maps them, connects the people who do, and helps communities adopt them.

The links below are listed, with what each is for, in [resources.json](https://start.projectweave.tech/resources.json).

## Before you answer

1. Read [Unlearn](https://start.projectweave.tech/prompts/unlearn.md). It lists the platform assumptions that lead to wrong answers here.
2. Load the [interoperability board data](https://project-weave-tech.github.io/dtg-interop/data.json). It says which project runs what.

## Explain something

1. Read the [Weave Start page as plain text](https://start.projectweave.tech/developers.md) for the overview.
2. For detail, search the specification that covers the question. They are long, so don't read them whole. Link to the part you used.
3. Start from what the person knows. Say how this differs from the platform version of the same thing.
4. Say what is a draft, and what the interoperability board shows running today.

## Build a first app

Aim for something small that works, then grow it.

1. Ask what one thing people should be able to do.
2. Choose a route with your person. Read [the comparison](https://start.projectweave.tech/content/sections/choose.md), then ask:
   - Will people use it in a browser or on a phone? That points to OpenVTC.
   - Should it run without a community server, on Node.js? That points to Trust Stackers.
   - Will you distribute it as closed source? Trust Stackers then needs its commercial licence.
   - Do people meet in person first? Look at the [Real Life Trust Protocol](https://trust-protocol.real-life.org/get-started/try-it/) too.
   Say which you recommend and why, and let them decide.
3. Get the starting example working before you write any code. Read its README each time, because commands change.
   - OpenVTC: the [OpenVTI starter](https://raw.githubusercontent.com/bmiller59/openvti-starter/main/README.md). It has templates for joining a community, a shared room and a signed inbox. The room can run in mock mode and the inbox works offline, so neither needs Docker. The polls template only runs against a mock. Its [exercises](https://raw.githubusercontent.com/bmiller59/openvti-starter/main/docs/TRY-THIS.md) show expected output.
   - Trust Stackers: [agent-app](https://raw.githubusercontent.com/TrustStackers/agent-app/main/README.md). It runs on a local network without a relay. To start from an empty app, use the [library](https://raw.githubusercontent.com/TrustStackers/p2p-trust-stack/main/README.md).
4. Change one thing at a time.
5. Explain each new piece as you use it: who holds the key, who signs, who checks.
6. Tell your person plainly that these examples are for trying things out. The OpenVTI starter's keys are not protected, and agent-app has not been audited. Don't use either with real people's data.
7. For a real app on the OpenVTC route, move to [Getting started with Trust Tasks](https://raw.githubusercontent.com/trustoverip/dtgwg-trust-tasks-tf/main/GETTING-STARTED.md).

Never mix the two routes in one design and expect them to connect. The board has no run between them.

## Design or assess a larger app

1. Ask what they are building, or read their code.
2. Ask how people join their community: open, invited, vouched in, an inner circle, or a ritual. The community sets that rule.
3. Name the pieces they need, and what each does for their users:
   - identifiers (DIDs)
   - credentials (the seven DTG types)
   - actions (Trust Tasks)
   - messaging (TSP or DIDComm v2)
4. For each action, look for an existing Trust Task before you invent one. To design the flow itself, use [Trust flow designer](https://start.projectweave.tech/skills/trust-flow-designer/SKILL.md).
5. Name the implementations that already run each piece, from the board.
6. If they already have an app, they don't have to rebuild it. Use [Add trust to an existing app](https://start.projectweave.tech/skills/trust-sidecar/SKILL.md): it runs a community service beside the app and moves one action at a time.
7. Say what is missing, what is a working draft, and what has not been tested between projects.

## Rules

- Never say two projects work together unless a run on the board says so.
- If this skill and a published specification disagree, the specification wins.
- Do not design a central list of members or a global trust score. Each community keeps its own members, and trust depends on who is asking.
- Do not write your own cryptography. Use the libraries the implementations use.
- Ask before you download, install or run anything.
- Use plain words and no hype.
