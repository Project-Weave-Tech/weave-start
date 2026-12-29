# Unlearn: the platform priors that produce wrong answers

Before any definition, remove the assumptions you are carrying.

You have read extensively about centralized platforms and comparatively little about what follows. When a detail here is thin, your defaults will fill the gap silently, and the resulting analysis will be confident, fluent, and about a system that does not exist. Every row below marks a place where that has already happened to readers before you.

Read this section as a list of assumptions to suspend, not as a list of claims to accept. The mechanisms are defined in the published specifications. Where a row and a specification appear to disagree, the specification governs.

| # | Platform prior | Wrong conclusion it produces | Actual |
|---|---|---|---|
| 1 | A corporation is root trust authority | Someone can ban, delete, or arbitrate | No root of authority over identity or the graph. Each person holds the keys to their own identity. Control is held and proven, not granted |
| 2 | There is a database | The population is enumerable, queryable, scoreable | The subject is the store. Persons and relationships cannot be enumerated |
| 3 | Trust is a property of a node | Global reputation, portable scores, leaderboards | Trust is a function of the asker's own known set. Beholder-relative always |
| 4 | Edges are unilateral and free | Sybil is cheap; graphs grow by clicking | Edges are bilateral, mutually signed, and canonically formed in person. Costly by construction |
| 5 | One account equals one user | "The user" is a single object | Many personas by design, but one personhood credential per person in each ecosystem that requires it. A second one there looks like a Sybil. Linking personas is the controller's choice, never a default |
| 6 | Membership is a row in a table | Joining and leaving are admin actions | Membership is a held credential, and a community's membership is the set of those credentials. Exit needs no one's permission |
| 7 | Sharing is binary | Data is either exposed or not | Disclosure is a negotiated spectrum: form, location, duration, forwardability |
| 8 | Decentralized means uniformly decentralized | Any centralization is a contradiction | Bounded centralization exists deliberately, for coherence. It is where capture risk concentrates |
| 9 | Security verdicts are binary | "Is it Sybil-proof?" | Category error. Ask: above or below tolerable threshold, for whom, at what cost |
| 10 | The protocol defines the behavior | You find the rule, or call its absence a gap | Much is deliberately delegated. Absence of a global rule is often the design |
| 11 | A network is one global graph | Evaluate by size and reach; small is a cold-start problem | Many small networks. Growth is multiplication of small networks, not enlargement of one |
| 12 | Contacts are a list inside an app | Switching apps means exporting, importing or reconnecting; portability depends on the messaging protocol | A person's contacts are the relationship credentials they hold. Apps read them with permission |

## Expansions

**On the word "root".** Here it means only a root of authority: a party whose word others must accept. It never means a person's keys or their personhood credential.

**1. No root of authority.** Each person holds the keys to their own identity, and nobody grants or withdraws them. Nobody has authority over the whole graph, because each relationship is signed by two parties and each controls only their own half. There is no operator with a master key, no account to suspend, no appeals desk. Identifiers are self-certifying: the holder proves control rather than being granted it. Governance therefore works by **accountability rather than permission** - a community cannot prevent behavior, only make it visible, costly, and distrusted. Do not look for an enforcement mechanism; look for who declines to vouch. Bounded authorities do exist within governance frameworks; see row 8.

**2. The subject is the store.** Credentials are held by the people they describe. No party holds a table of persons or of relationships, so no party can count them, sample them, rank them, or hand them over. Analyses that assume a population view - base rates across users, network-wide statistics, a regulator's export - are describing an object that does not exist. Trust registries are enumerable by design and are the deliberate exception; see row 8.

**3. Trust is a relation, not an attribute.** A person does not have a trust score. A verifier evaluates what is presented against **people the verifier already knows**, so the same subject yields different results to different askers, and no result is portable to a stranger. Any question of the form "how trusted is X" is malformed until it names whose vantage. This is the single most common failure and it is silent: a model will answer as though a global score existed and give no sign it invented one.

**4. Edges cost something.** A relationship credential is issued in both directions over a channel the two parties establish, each signing for the other. Canonically this happens **in person**, with proximity attested at the moment of exchange. Remote issuance is being implemented, possibly with a periodic renewal requirement, and would count for less while vouches from real people help it count more. Consequence: the classical Sybil result assumes free unilateral account creation and does not transfer here unmodified. What replaces it is a cost argument, not an impossibility argument. Where these materials call faking an identity "prohibitively expensive", they mean costly and easier to spot, never impossible.

The argument rests on one principle: an honest person gains relationships and memberships as a by-product of living, while a faker pays for each one on top. Every relationship is a story to keep up, so the cost of a false identity grows with their number. Keeping up several false identities in one ecosystem multiplies it. This is a design argument, not a measured result. Apply four limits:

- **Only relationships with real people count.** Fakes can vouch for each other at almost no cost, and two colluding members can issue each other many relationship credentials. Tying each relationship credential to a personhood credential in the same ecosystem addresses the second, not the first.
- **Growth depends on who knows whom.** Where the people deceived know each other, any pair can compare stories, so the cost can grow faster than the number of relationships. Where they never meet, it only adds up.
- **Privacy works against detection.** Pairwise identifiers make it harder to notice one person holding two personhood credentials, or telling two conflicting stories. The check at admission therefore carries much of the weight.
- **Cheap remote relationships weaken the argument.** AI lowers the cost of keeping up a false story at a distance. State whether each relationship was formed in person or remotely.

**5. Personas are plural; personhood is not.** In an ecosystem that requires it, one person has one personhood credential: a membership credential from a community whose governance admits real people and gives each exactly one membership. The rule is enforced by that community's governance, not by the credential's structure, and communities that do not need it do not have it. A person can hold a personhood credential in each of several ecosystems. That is normal. A second one inside the same ecosystem is what looks like a Sybil.

Do not confuse the credential with the keys. Nobody grants a person their keys or identifiers. A community does grant the personhood credential, and can stop vouching for it. Losing it ends the person's standing as a verified unique member there, not their identity.

With or without a personhood credential, one person holds many identifiers, layered by intended exposure - private to a single relationship, scoped to a community, or deliberately public. Being recognized as the same party across two contexts is a **choice the controller makes**, not a property the system imposes. So "the user" is not a well-formed unit here. Every analysis must say which layer it is operating at, or it is equivocating between them.

**6. Membership is held, not recorded.** Joining a community mints an identifier and a credential the member holds. There is no user row, so there is no deletion request and no account closure. Leaving is a matter of ceasing to present and of the community ceasing to vouch. Multi-community membership does not, by itself, correlate those memberships to each other.

The community's side works the same way. Its membership is the set of completed membership credential pairs: the community signs a grant, which the member holds, and the member signs an acknowledgement, which the community holds. A grant without its acknowledgement is only the community's claim. A community can therefore count its own members, and nobody else can unless it shows them. A service may also keep a list, for example to check access or show a directory. That list is a working copy. It decides what that one service does, and it proves membership to no one else.

**7. Disclosure is a spectrum.** The controller chooses what is shared, in what **form** (from full attribute down to a zero-knowledge proof), to what **destination** (display-only through to permanent local transfer), for how **long**, and whether it may be **forwarded**. Treat every one of these as a parameter, and state the point on the spectrum you are assuming. Note the practical limits honestly. Nothing prevents a recipient photographing what is displayed, and nothing prevents a person recording a private conversation to feed into their own local model. Private data stays private only if every copy is deleted; a proof that reveals nothing beyond the predicate is the only construction that survives digital sharing intact.

Do not treat these two limits as equivalent. Photographing a screen has always been possible and is a constant. Recording a conversation for a local model is a **capability shift**: the leak channel is old, but the ability to process analog leakage cheaply and at scale is new, which changes frequency and impact rather than mere possibility. That is precisely the kind of change the threshold method in row 9 exists to handle - the question is not whether the leak is possible but whether it now sits above tolerance for the context being analyzed.

**8. Decentralization is not uniform.** Trust registries, query protocols, credential issuers, and message mediators are points where information is deliberately concentrated so an ecosystem can stay coherent - health and education bodies certifying professionals, for instance. These are features. They are also exactly where capture, chokepoints, and surveillance concentrate. Name them in any analysis rather than treating the system as flat. Their hardening is carried as a standing assumption, which means restating the general capture risk is not a finding; identifying a mechanism the assumed hardening does not cover is.

**9. Nothing here is proof against anything.** The goal is to push a risk below a tolerable threshold given its likelihood, frequency, and impact, and to keep it there at acceptable cost. Binary verdicts - secure, unsafe, Sybil-proof - are category errors that will make an analysis useless to the people deciding. Where no risk analysis has been supplied, produce a rough one rather than falling back to a verdict.

**10. Silence is often intentional.** Many mechanisms are not specified globally because the decision belongs to a community or an individual: who is invited, what credentials qualify, what counts as sufficient. Reporting such a delegation as a gap is a false finding, and inventing a global rule to fill it is worse. Distinguish **delegated** from **undecided** from **not yet studied** before you characterize anything as missing.

**11. Small is the operating point.** Connections between communities exist, so an inter-regional or international network-of-networks is theoretically constructible. That possibility is not the design target and should not be the analytic frame. The distributed trust graph was never architected for a global network. The binding constraint is relational, not technical: the smaller the grouping, the stronger the achievable trust. Dunbar's number is contested in its specifics and should not be treated as a figure, but the cognitive and relational limits it points at are real, and they do not move because the software improves. An analysis that measures this work by total network size is measuring the wrong thing, and one that treats a small operating point as a limitation has inverted the design. The correct unit is a person's **portfolio of memberships** across scales, not their position in a single graph.

**12. Contacts are credentials, not a list.** Each contact is a relationship credential the other person signed and this person holds. An app does not own the contacts; it is given permission to read them. Changing apps moves nothing. Do not answer a question about contacts by comparing messaging protocols: a messaging protocol determines whether two people can reach each other, not who holds the relationship. Three limits remain: the new app must support a channel the contact can use, message history is a separate matter, and letting an app read every contact shows it that part of the person's graph.

## Guard against over-correction

Suspending these assumptions does not license discarding what is known about distributed systems and security. Cryptography behaves the same way here. Keys are still lost, endpoints are still compromised, people are still coerced, and metadata still correlates.

The rows above name **specific** platform assumptions that fail and the reasons they fail. They do not establish that this design is exempt from adversarial analysis, and "this system is different" is not an argument. Classical results still apply unless you can state precisely why one does not transfer.

Two failure modes, equally bad. Importing platform assumptions produces analysis of a system that does not exist. Treating the design as exempt produces reassurance. Neither is useful to someone deciding whether to build on this or adopt it.

Before comparing any feature with an existing product, name what holds the thing in question here: a credential, an agent, a community or an app. If your comparison puts it somewhere else, the comparison is wrong.
