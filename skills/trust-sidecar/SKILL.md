---
name: trust-sidecar
description: Helps a developer add Trust Tasks and verifiable credentials to an app that already exists, without rebuilding it, by running a community service beside it (a sidecar) and moving one action at a time. Use it when someone has a working app with its own users, database and API, and wants portable memberships, signed vouches or approvals, or wallet sign-in.
---

# Add trust to an existing app

Published by Project Weave, which does not build these protocols. This is Weave's own guide. The OpenVTC team has not reviewed it. Checked 27 December 2026. We don't know of an existing app that has done all of this yet. Tell your person so.

## Before you answer

1. Read [Unlearn](https://start.projectweave.tech/prompts/unlearn.md).
2. Read their code before you advise. Find where users, groups, memberships, roles and sign-in live, and every place that adds or removes a member.
3. Do not propose a rebuild unless they ask for one. Do not claim that a REST app lacks policies, approvals or permission checks. Many have good ones. What it usually lacks is a result that others can check without asking the app.
4. Look up every task you name in the registry. Versions change often, and the versions here may be old.

This guide follows the OpenVTC route, because its community service runs beside an app and speaks HTTPS. Trust Stackers is a Node.js library with its own task names. It can also run beside an app, but these tasks don't apply to it as written.

| You need | Read |
|---|---|
| Every task, as file paths | `https://api.github.com/repos/trustoverip/dtgwg-trust-tasks-tf/git/trees/main?recursive=1` |
| One task | `https://raw.githubusercontent.com/trustoverip/dtgwg-trust-tasks-tf/main/specs/{task}/{version}/spec.md` |
| Setting up a community service | `https://raw.githubusercontent.com/OpenVTC/verifiable-trust-infrastructure/main/docs/03-vtc/getting-started.md` |
| How members are added, renewed and removed | the same folder, `community-lifecycle.md` |
| What the credentials contain, and how others check them | the same folder, `credentials.md` |
| Wallet sign-in for a website | `https://raw.githubusercontent.com/OpenVTC/rp-sdk-js/main/README.md` |

## First, is it worth it?

Ask who, outside this app, needs to check something that happens in it. If nobody does, say so: Trust Tasks would add keys, a service to run and draft specs for little gain.

Then ask whose community it is. The credentials are signed by the community's identifier, so whoever controls that identifier controls the memberships.

- One app, one community that runs the app: one identifier, held by the community.
- One app, many communities: an identifier for each. Plan how a community takes its identifier with it if it leaves the app.
- If the app's company holds the identifier, say plainly that members still depend on the company.

## The shape

```
 your users ── your app ── your database        unchanged
                  │
                  │ signed Trust Tasks over HTTPS
                  ▼
           community service (VTC)              the sidecar
                  │ keys held by its trust agent (VTA)
                  ▼
        credentials ──► the member's wallet ──► any other app
```

The app keeps its login, its database and its API. It gets one new dependency and one new column: the user's identifier.

## Move membership first

**1. Run the sidecar.** A community service runs on top of a trust agent. Try it with test data first: the [OpenVTI starter](https://raw.githubusercontent.com/bmiller59/openvti-starter/main/README.md) runs both on one computer.

**2. Give the app its own key.** The app's server acts as itself, with its own `did:key`. An administrator of the community enrolls it with `acl/grant` and only the permission it needs. For adding and removing members, that is `vtc.members.manage`. Do not make it an administrator, and do not let it use a person's key. This key can add members, so protect it like a production database password.

**3. Let users link an identifier.** From their existing, signed-in account, the user connects a wallet and proves they control the identifier. Store it beside the user record.
- Make it optional. Never create identifiers for users without telling them, and never hold their keys for them without saying so.
- One identifier per community. Reusing one everywhere lets others connect the memberships.
- Open point: the sign-in service in `@openvtc/rp-sdk` asks your code whether an identifier is an active member. Someone linking for the first time is not one yet. Read the current README and decide how your code answers during linking.

**4. Issue the membership.** The app sends `vtc/members/admit/0.1` with the user's identifier and a role. If the community's admission policy allows it, the community service records the member and issues two credentials: the membership (VMC) and the role (VAC). The policy can also refuse, or hold the request for a second administrator, so the app must handle "waiting".
- The app has already applied its own joining rules. Admit skips the community service's joining rules on purpose. Say which side decides, and don't let the two disagree.
- The member's signed half completes the membership. Without it, the credential is only the community's claim.
- Issue one when the user asks for it. Don't issue in bulk.
- Put nothing private in the free-text fields.

**5. Let another app check it.** The other app sends the wallet `credential-exchange/query` with a one-time number and a reason. The user agrees, and the wallet answers with `credential-exchange/present`. OpenID4VP is the same exchange for wallets that use it.

The other app must check all of these:

| Check | How |
|---|---|
| It accepts this community | Its own list of communities. A valid signature from an unknown community means nothing |
| The community issued it | The signature, against the community's published identifier |
| This is the member | The presentation is signed with the member's key, over the one-time number and for this app |
| It is in date | `validUntil`. OpenVTC always sets one, 30 days by default, and members renew |
| It is not withdrawn | The entry in the community's public status list, named in the credential |

A copy of the credential on its own proves nothing about who is showing it.

**6. Keep the two in step.** Every place in the app that removes, suspends or bans someone must also tell the community service (`vtc/members/admin-remove`). If that call fails, retry it and raise an alarm: until it lands, a removed member can still show a valid membership. Compare the two lists regularly.

Say which one is in charge. At the start it is the app's database, and the sidecar follows. Change that on purpose, later, or not at all.

## What it does and doesn't give them

- A member can prove membership to an app that has never spoken to theirs.
- Others can check it while the app is down. They still need the community's identifier and status list to be reachable for a full check.
- If the community service goes away for good, no one can renew. Memberships run out at their end date.
- The other app sees which community, and the identifier the member used there. Memberships in sensitive communities need more care. Say so.

## Then move the next thing

Rank the app's actions by one question: who outside this app needs to check the result? Good candidates are a vouch, a role, an approval and a certificate of something done. Poor ones are likes, drafts, settings and search.

For each one, use [Trust flow designer](https://start.projectweave.tech/skills/trust-flow-designer/SKILL.md). A signed vouch is a good second step: the person who vouches signs it, so the operator can't invent one.

## What to hand over

1. What you found in their code: where members are added and removed, with file names.
2. Whose community it is, and who will control its identifier.
3. The plan as small steps that can each be shipped and undone.
4. For each step: the task and version, what changes in their code, and what a user sees.
5. The failures to handle: the sidecar is down, admission is waiting, removal didn't arrive, the user lost their wallet.
6. How to turn it off. Because the app's own data hasn't moved, removing the sidecar should leave the app as it was.
7. What is a draft, and what nobody has run yet.

## Rules

- Never say two projects work together unless a run on the interoperability board says so.
- If this guide and a published specification disagree, the specification wins.
- Do not write your own cryptography.
- Do not use the starter kit's keys or test services with real people's data.
- Ask before you download, install or run anything, and before you change their code.
- Use plain words and no hype.
