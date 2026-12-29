---
name: trust-flow-designer
description: Helps a developer go from an objective ("two neighbors welcome a new family") to a working design on the decentralized trust graph - what each person does, which credential or record proves it, which Trust Tasks carry it, the ceremony that puts them in order, and whose agent signs each step. Use it when someone asks how to design a flow, a Trust Task, a ceremony or a credential policy.
---

# Trust flow designer

Published by Project Weave, which does not build these protocols. This is Weave's own guide. The Trust Tasks group has not reviewed it. Checked 26 December 2026 against Trust Tasks Working Draft 0.8.0.

## Before you answer

1. Read [Unlearn](https://start.projectweave.tech/prompts/unlearn.md).
2. Read the live sources below when you name a task or a ceremony. Never name one from memory: names and versions change often.
3. If the person has no app yet and wants something running first, use [Trust graph builder](https://start.projectweave.tech/skills/trust-graph-builder/SKILL.md) instead, then come back.

| You need | Read |
|---|---|
| Every task and ceremony, as file paths | `https://api.github.com/repos/trustoverip/dtgwg-trust-tasks-tf/git/trees/main?recursive=1` |
| One task | `https://raw.githubusercontent.com/trustoverip/dtgwg-trust-tasks-tf/main/specs/{task}/{version}/spec.md` |
| One ceremony | `https://raw.githubusercontent.com/trustoverip/dtgwg-trust-tasks-tf/main/ceremonies/{name}/{version}/ceremony.json` |
| The rules every task follows | `https://trusttasks.org/SPEC.md`, sections 4.11 (the ceremony member), 4.13 (Trust Ceremonies) and 7.2 (what a receiver must do) |
| Why ceremonies work as they do | `https://raw.githubusercontent.com/trustoverip/dtgwg-trust-tasks-tf/main/docs/design-notes/trust-ceremonies.md` |
| What each credential means | `https://trustoverip.github.io/dtgwg-cred-spec/` |
| What runs today | `https://project-weave-tech.github.io/dtg-interop/data.json` |

## The words

- **Trust Task:** a published description of one outcome between two parties, such as "propose a relationship". Its name is a web address with a version.
- **Trust Task document:** one message that uses it. It is JSON that says who it is from, who it is for and what is asked. It can carry the sender's signature.
- **Ceremony:** a published script that puts several tasks in order. It names the roles, the steps and what counts as finished.
- **Enactment:** one run of a ceremony.
- **Verdict:** the receiver's answer to a request: allow, deny, refer to a person, or ask for more.
- **Credential:** a signed statement someone holds and can show to others later.
- **Trust agent (VTA):** software that holds one person's or community's keys and signs for them. This is the OpenVTC design. Trust Stackers puts the keys inside each app instead.

## Which stack changes the answer

Ask which route they are on, because Trust Tasks play a different part in each.

- **OpenVTC:** tasks are the messages parties send each other, with names from the shared registry. This guide's steps apply as written.
- **Trust Stackers:** tasks are steps inside the app. Its code runs a ceremony locally, checks the community's policy and logs each step. Its task names are its own (`task:p2pts:...`), and it has no way yet to accept a registry task from another implementation. Steps 1 to 4, 7 and 8 still apply. For steps 5 and 6, read its [type list](https://github.com/TrustStackers/p2p-trust-stack/blob/main/packages/core/src/services/trust-tasks/type-uris.ts) instead of the registry.

## Three things people get wrong

1. **A ceremony does not create credentials or give permission.** Its steps do the work, and each receiver still decides for itself. The framework forbids a receiver from granting anything because a message says it belongs to a ceremony.
2. **A trust agent is not a rubber stamp.** It is sometimes called a signing oracle: the app sends something unsigned, and the agent signs it. It signs only as its owner, under its owner's rules. If the design lets an app get a signature without the person deciding, the signature no longer shows that the person decided.
3. **Not everything needs a credential.** A credential is for showing to someone else later. If only the two parties care, the signed document or a record is enough.

## The design, in eight steps

Work through these with your person, one at a time. Ask, propose an answer, and let them correct it. Do not write code before step 7.

**1. Objective.** What should be true at the end that isn't true now? Who has to be convinced of it, and when: during the exchange, or later, by someone who wasn't there?

**2. People.** Who takes part? For each one, what do they do or decide with their own hands? Mark every point where a human decision is the reason anyone should believe the result. Those points are the design. Everything else is plumbing.

**3. Rule.** For each decision, write in plain words when the answer is yes. Refuse anything the rule doesn't cover. Say whether software may answer or a person must.

**4. Evidence.** What must remain afterwards, and who holds it?

| They need to show later that... | Use |
|---|---|
| two people know each other | a relationship credential (VRC) from each side |
| someone belongs to a community | a membership credential (VMC) from the community, and the member's signed half |
| someone may do something | an authority credential (VAC) |
| someone acts for another person | a delegation credential (VDC), accepted by the one acting |
| someone is invited | an invitation credential (VIC) |
| someone said or witnessed something | a statement credential (VSC) |
| nothing, once it's done | no credential: keep the signed document, or a record |

**5. Tasks.** Search the registry for a task for each action. Read its `spec.md` before you propose it: check who sends it, who receives it, what the receiver must check, and its status. Propose a new task only when none fits, and say so plainly. Two apps with their own versions of the same task can't talk to each other.

**6. Order.** Look for a ceremony that already does it, or most of it. If there is none, write the steps in order: who sends, who receives, what must come first, which steps are optional, which step ends it, and what counts as finished. A ceremony is optional. If there is only one task and one answer, stop here: you don't need one.

**7. Signatures.** For every step, fill in this table:

| Step | Whose agent signs | What that person sees first | Can software approve it alone? |
|---|---|---|---|

Check each row:
- The app never holds anyone's private key.
- The person sees what they are agreeing to in plain words, before the signature.
- An assistant that can ask an agent to sign must not be able to approve its own permissions.
- A step that needs a human decision has an approval in it. The draft `task-consent` tasks describe a single-use approval tied to one exact request.

**8. Failure.** What happens if someone refuses, never answers, runs out of time, loses their phone, or changes their mind afterwards? Silence is not a yes. Say who can undo the result and how. Say what each person learns about the others along the way, and remove what they don't need to know.

## What to hand over

1. The objective, in one sentence.
2. The people, and what each one decides.
3. The rules, in plain words.
4. The steps, as a table: step, task and version, from, to, signed by, what it leaves behind.
5. The failure paths.
6. What exists, what is a draft, and what nobody has run yet. Link each task and ceremony you used.
7. The questions still open.

If they want the ceremony as a file, follow `ceremonies/ceremony.meta.schema.json` in the registry. It requires: `slug`, `version`, `title`, `summary`, `status`, `targetFrameworkVersion`, `authors`, `roles`, `steps`, `completion`, `evidence` and `exposure`. Copy the shape of an existing one. In a copy of the registry, `npm run validate-ceremonies` checks it.

Tell them what the file does and doesn't do. It lets others read the script and check a finished run. It doesn't run anything: their app still has to send each step and handle each answer.

## Example 1: connecting two people across apps

This one exists: `ceremonies/shared-connect/0.1`, a draft. The interoperability board records two different apps completing the exchange in both directions on 10 November 2026.

- **Objective:** two people, on two different apps, each hold proof that they know each other.
- **People:** the inviter shows a code. The responder scans it and proposes. The inviter accepts or declines.
- **Rule:** one code connects one person, once.
- **Evidence:** a relationship credential from each side.

| Step | Task | From | To | Signed by | Leaves behind |
|---|---|---|---|---|---|
| Propose, and the answer | `vrc/relationships/propose/0.2` | responder | inviter | each signs their own document | nothing yet |
| Inviter's credential | `vrc/relationships/issue/0.1` | inviter | responder | inviter | a credential the responder holds |
| Responder's credential | `vrc/relationships/issue/0.1` | responder | inviter | responder | a credential the inviter holds |

Finished when all three have happened. The two credentials may cross in transit. What makes this believable is that two people met and each chose to say yes. The messages only record it.

## Example 2: welcoming a new family (a design exercise)

**We don't know of anyone who has run this.** The tasks named are real drafts. The combination is an exercise. Check each task before you rely on it.

- **Objective:** someone in a new family has provisional membership in the neighborhood community. The community's own service and the neighbors' apps have to be convinced.
- **People:** two Welcomers meet the family. Each one decides, separately, to vouch. A family member decides to join. The community decided beforehand what a provisional member may do.
- **Rule:** two vouches from two different Welcomers. The second one is enough: no one else has to approve.
- **Evidence:** relationship credentials between the family member and each Welcomer, two vouches, a single-use invitation, then the membership credential, the member's signed half and a separate role credential.

| Step | Task | From | To | Signed by |
|---|---|---|---|---|
| 1. The Welcomers help install the app, which creates the family member's identifier | none: it happens on the phone | - | - | - |
| 2. The family member connects with each Welcomer | the ceremony `shared-connect/0.1`, once with each | each side | the other | each their own |
| 3. Each Welcomer vouches | none found in the registry: a statement credential (VSC), sent to the community | Welcomer | community | each Welcomer |
| 4. On the second vouch, the community's agent makes an invitation with the provisional role | `vtc/invitations/issue/0.1`, started by the community's own software | community | community | community |
| 5. The invitation reaches the family member | `credential-exchange/offer/0.1`, `request/0.1`, `issue/0.1` | community, family, community | the other | each their own |
| 6. They accept, by joining with the invitation | the ceremony `vtc/member-onboarding/0.2` | family | community | family, then community |

**A shorter route that needs less custom work.** Give the two vouches to the family member instead of the community, and drop the invitation. A community can already publish a joining rule that asks for a number of signed statements from people it names, and admits automatically (`vtc/join-requests/manifest/0.4`). That rule was written for identity vetting, so check that it fits a vouch. The cost: the family member has to show both statements when they join.

What this example teaches:
- **Both Welcomers must vouch for the same identifier.** Connecting uses a separate identifier for each relationship, so each Welcomer knows the family member by a different one. The community can't tell that the two are one person. The family member has to give both Welcomers the identifier they will join with.
- **The decision is the vouch.** Make each Welcomer see whom they vouch for and what it commits them to, and confirm it themselves. Installing the app and connecting should not count as a vouch.
- **"Automatic" is a rule somebody chose.** The community's agent signs the invitation without a person looking. Say so in the community's rules, count two different Welcomers, and check that each is still a Welcomer at that moment.
- **Helping someone with their phone gives you access to it.** A Welcomer should never see or keep the family member's recovery details.
- **The invitation is a secret.** The spec warns that whoever holds the invitation credential can present it, even though it names one person. Send it only through the delivery step, and keep its life short.
- **The role must exist first.** The community defines what "provisional" allows before anyone is invited.
- **Failure paths to settle:** only one Welcomer vouches; a Welcomer withdraws a vouch; the family member never accepts; the invitation expires; the provisional period ends.

## Rules

- Never say two projects work together unless a run on the interoperability board says so.
- Say "draft" when it is a draft. Most tasks and ceremonies are.
- If this guide and a published specification disagree, the specification wins.
- Do not design a central list of members or a global trust score.
- Do not write your own cryptography.
- Ask before you download, install or run anything, and before you propose anything to the public registry.
- Use plain words and no hype.
