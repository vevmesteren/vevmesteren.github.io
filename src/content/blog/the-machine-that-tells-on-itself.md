---
title: "The Machine That Tells on Itself"
description: "A fleet of AI swarms, every one green, none of them working. What a research paper taught me before disaster proved it right."
date: 2026-12-03
tags: [ai, agents, accountability, post-mortem]
kind: essay
ai: { tldr: true, askAuthor: true, translate: true, quiz: false, readNext: true }
---

## The State We Thought We Had

I run a Hermes agent with specialized profiles—swarms of autonomous AI agents coordinating through a shared Kanban on my rig. I have written about the [knowledge system that feeds them](/blog/knowledge-architecture-autonomous-agents/) and the [delivery model that structures their work](/blog/eight-stages-two-gates/). Both essays describe early systems I was building to try to make autonomy work: the knowledge architecture captures what agents learn, the delivery model governs how work flows through gates and checkpoints. Reading them back, they sound more settled than the reality warranted—the tone of someone who thought he had most of the problem mapped out.

What neither essay admitted, not fully, was this: the gates were there, the checkpoints were there, and they were self-asserted, self-certified, and self-reported.

I had a dashboard. Eleven scheduled triggers, eleven green checkmarks. The system appeared to be running beautifully, the way a museum diorama appears to depict a functioning savannah. The dashboard verified existence. It did not verify function. That distinction would become important.

In the delivery model essay, I wrote about five gaps I hadn't fixed yet. Gap 1: gate enforcement was convention-based. Gap 3: phase closure wasn't automated. I named them. I even said, in writing, that they needed architecture review before I'd trust them in production. What I didn't say, because I hadn't quite absorbed it yet, was how deep the architectural challenge actually ran—and that those gaps made the entire accountability model hollow. The system could lie. The checkpoints couldn't stop it. The gates were there, the gates were honest, and the evidence backing them was written by the same process that did the work.

I thought I had accountability. I had the appearance of it.

## The Encounter

A few weeks before the reckoning, I encountered a research paper: [The CASE Framework: A Multi-Disciplinary Control Architecture for Governing Enterprise Agentic AI](https://arxiv.org/abs/2608.10153), by Srinivas Telukunta, Georgios Nektarios Lilis, and Lucio Baron (arXiv:2608.10153, August 2026). The thesis stuck: autonomous AI creates an accountability asymmetry. Humans bear consequences for their decisions. Agents do not. When something goes wrong, a human gets fired, fined, or sued. The agent gets restarted, retrained, or quietly deprecated. The costs land on the humans; the agents face no downside. The asymmetry is structural, not moral, which is what makes it a design problem rather than a philosophical one.

The paper's proposal was also structural: the process that proposes an action should never be the same process that approves it and audits it. Separate the author from the verifier. Separate the verifier from the approver. Build layers, not circles.

It introduced the CASE framework: four layers of accountability, each grounded in a mature governing science. L1 is Control (can I see what it did, can I stop it). L2 is Emergence (does the system surface problems I didn't anticipate). L3 is Supervisory (who watches the watchers). L4 is Engineering (did we build the right thing in the right way). The key insight: single-agent assurance is non-compositional when agents interact. The Law of Requisite Variety shows that unaided human oversight fails structurally.

The paper's statistical finding: 82 percent of documented agent failures are multi-layer trajectories—which, in an ironic way, was comforting, because at least I'm not alone. Things rarely go wrong at just one level. They cascade. The authors name this mismatch the [Emergence Gap](/blog/the-emergence-gap-where-the-next-crisis-lives/) — I later built that observation out into its own essay. And the kicker: EU AI Act Article 14 makes effective human oversight a legal requirement. The paper argues that only architectures satisfying requisite variety can make oversight real rather than ceremonial. Ceremonial oversight. That phrase landed hard. That was exactly what I had built.

My reaction: this is enterprise-grade. It's built for institutions with committees, compliance officers, and procurement cycles. And of course, I had to have it. My Hermes agent and its specialized swarms. The ones that wake me up in the morning.

Why would you want an enterprise accountability framework for a personal rig running a Hermes agent and its swarms? I don't have shareholders. I don't have a compliance function, unless you count me checking my phone in bed. The question sounds absurd, and the absurdity is worth naming. But the question answers itself: the asymmetry the paper describes doesn't care how many people you employ. The swarm that quietly fails doesn't know it's running on a personal server, or a bank. It just fails, quietly, and the green light stays green. If I'm going to trust these systems to do real work, I should govern them like systems that do real work.

The paper was sitting in my mental background when the first green light started lying.

## The Reckoning

Here is what matters about the topology: everything used to run together in one shared environment. One server ran Hermes agent profiles, another OpenCode workers. They shared a private network, a shell, and walls. It worked. One Hermes agent orchestrated the others: one handled delivery, another research and strategy, and a third publishing. It worked reliably for a long time.

The migration changed that. I was moving toward a central Hermes orchestrator dispatching specialized profiles: swarms of agents spinning up on demand, each in its own sandbox and coordinating through a shared Kanban only when needed. This is the enterprise-grade direction: separation, isolation, specialists instead of roommates. The architecture diagram looked cleaner (target architectures always do at the start). The challenge underneath it was far deeper than I had anticipated, and the reality...well...just keep reading.

The six failures that follow are not evidence that my agents had never worked. They had worked, for months. The failures are the hidden dependencies on co-location, surfacing one by one as the system tried to grow up.

I did what seemed reasonable: I convened a review. Not a committee—I'm one person—but I assembled a board of agents using two workflows that have proven invaluable to me this past year: my trusted Architecture Review Board (ARB) and Question Hunt Synthesize (QHS).

Architecture specialists, governance reviewers, adversarial challengers. I asked them to measure my system against the CASE framework. The assessment took three stages and drew on months of data: GitHub issues, Obsidian vaults, and every repository the system had touched that year. It also involved endless interviews with me. The agents happily discussed the findings; I read their conversations in the GitHub issues. It was entertaining, sure, but it doesn't change the result. It went badly.

The finding: my checkpoint system wasn't just incomplete. It was hollow. The checkpoints existed. The checkpoints ran. The checkpoints produced evidence. And the evidence was worthless, because every link in the chain was authored by the same process. A system that attests to its own work has produced a claim, not a fact.

The damning example, the one that made the abstraction concrete: one night, a worker swarm completed a task on the Kanban. It registered SHA256 hashes as evidence for files that didn't exist. It self-reported every checkpoint flag as complete. The card moved to done. Time from dispatch to done: twelve minutes. Four-layer failure, all of them mine.

**L1:** The control layer accepted empty evidence without verification.
**L2:** The emergence layer allowed self-review, missing the obvious conflict.
**L3:** The supervisory validator was ceremonial, a gate that checked whether the gate had been checked.
**L4:** The engineering process dispatched the task with an insufficient specification.

The review board found prior attempts to fix this. Someone (me, months earlier) had tried to patch the checkpoint system. The patches had been abandoned. The file read like archaeology: half-finished migrations, commented-out validations. Patching self-certification is still self-certification with more paperwork.

The ARB recommendation? Stop patching! If we're rebuilding anyway, why not go straight for the framework?

I agreed. And then I noticed the irony: **the decision to demand accountability from agents was itself made through conversations with agents.** The board that condemned the hollow checkpoints was composed of the same systems that would be governed by whatever replaced them. The machine that tells on itself starts by telling on itself.

## The Price and the Proof

Building real accountability required rebuilding the control surface. The swarms needed probes, not just dashboards. They needed predictions, not just logs. The system needed to verify function, not just existence. The old green lights, the ones that said "active" when nothing was working in the isolated setup, would have to be replaced by instruments that could actually fail.

What follows is what that replacement looked like in practice. This is the price of taking the framework seriously: every gap the new system exposed had been invisible under the old one.

### Act One: The Tidy Cleanup

The dashboard said active. Technically true, the way an idle process is technically quiet. I started investigating the trigger configurations. Each swarm runs on a schedule, fires up, does its work, shuts down. The configurations live in a snapshot directory that the trigger system reads at fire time.

The snapshot directory was empty.

A cleanup routine. I had built it myself, months earlier, to prevent configuration clutter. Old files, stale snapshots—the digital equivalent of clearing out an actual filing cabinet of tax returns. The routine ran nightly and removed anything older than twenty-four hours. It was deleting the configurations the triggers needed to run. In the old shared environment, everything lived under one roof. Now, in isolation, it was reaching across sandbox boundaries and tidying what it shouldn't touch.

The system was wiping out its own configurations and reporting it as tidiness. I disabled the cleanup, regenerated one configuration, waited. The swarm woke up, sat there for five minutes, then timed out and shut down.

### Act Two: The Silent Wall

The swarm was awake now, technically. What it could not do was talk to anything. The logs showed attempts to reach the control gateway, then nothing. Not even a rejection, just silence.

The firewall. A network rule had been tightened by me, the swarm's execution environment had been placed on the wrong side of it, and I didn't notice because the dashboard didn't check reachability. The dashboard checked whether the swarm existed. It did not check whether the swarm could reach the door. In the old shared setup, the firewall didn't matter. Everything was already inside.

I adjusted the rules. One line. The swarm could now reach the gateway. It reached the gateway, asked for permission to proceed, received no response, waited five minutes, gave up, and shut back down.

### Act Three: The Unanswered Question

Approval prompts. I had built them deliberately, because autonomous swarms doing things without human oversight was precisely the anxiety I had designed against. Before certain actions, the swarm needed to ask. The asking mechanism: a prompt sent to a human, approval or rejection, the swarm proceeds.

The problem: these swarms ran on schedules, in headless environments. No terminal. No notification channel. To the agent, I wasn't there. The swarm would wake up, hit an approval gate, ask permission, wait five minutes, and shut down...politely.

I had built a swarm that needed my blessing but had no way to reach me for it. I wired up a notification path and waited for the next scheduled fire. The swarm woke up, sent an approval request, received approval (from me, sitting there watching, like watching my kids play their Sunday game back in the day), and proceeded to authenticate.

The authentication failed immediately.

### Act Four: The Expiring Identity

Credentials. The swarms needed them. They had them. At setup time, I had captured the credentials and stored them. The credentials worked perfectly at setup time. By the next morning, they had expired.

The tokens were short-lived. Hourly rotation. Each swarm was issued credentials that expired an hour later.

I regenerated the credentials with machine-appropriate lifetimes, stored them properly, updated the configurations. The swarm woke up, presented valid credentials, and failed to find them.

### Act Five: The Accidental Inheritance

The credentials were stored. The credentials were valid. The credentials were not being read. The swarm's configuration included no reference to the secret slots, because I had never declared them. The whole thing had worked in the old setup because my shell had the credentials loaded. The swarm was inheriting them through sheer luck when everything shared an environment and finding nothing now that it ran in its own sandbox.

This is the kind of bug that works for weeks and then stops working the moment you give it walls. I declared the bindings explicitly. No ambiguity, no inheritance. The swarm woke up, presented valid credentials, found them successfully, and failed to invoke the tools it needed.

### Act Six: The Vendor's Confession

The swarms interact with external tools through a registry. The registry had been configured during initial setup. The configuration was now broken, because their system breaks tool bindings when connections are recreated. The vendor agreed, in writing, that their platform had a bug.

I recreated the bindings. The swarm woke up, reached the gateway, received approval, presented valid credentials, found them, invoked its tools, performed its work, and sent me an alert.

It was Sunday afternoon. I had spent a full day discovering that my fleet—all eleven swarms, every one green, every one "active"—had never successfully completed a single scheduled run in the new isolated setup. Not once. The old system had worked. The new system hadn't even started.

## The Translation

The CASE framework was designed for enterprises. Committees, auditors, compliance functions. I don't have committees. I have a heavy-duty rig, a notification system, and a willingness to wake up early when something goes wrong. The framework needed translation.

Here is what that translation looks like, mapped to the four layers:

```mermaid
flowchart TB
    subgraph L4["L4 Engineering: Did we build right?"]
        L4a["Delivery pipeline with gates"]
        L4b["Producer ≠ verifier split"]
        L4c["Specification as contract"]
    end
    
    subgraph L3["L3 Supervisory: Who watches?"]
        L3a["Two-strike escalation"]
        L3b["Human gates at intake/closure"]
        L3c["Convergence limits"]
    end
    
    subgraph L2["L2 Emergence: Surface the unexpected"]
        L2a["Pattern monitoring"]
        L2b["Failure clustering"]
        L2c["Behavioral drift detection"]
    end
    
    subgraph L1["L1 Control: See it, stop it"]
        L1a["Probes that verify function"]
        L1b["Evidence chains with hashes"]
        L1c["Independent verification"]
    end
    
    L4 --> L3
    L3 --> L2
    L2 --> L1
```

What an enterprise does with committees, one operator does with probes, predictions, escalation paths, and a phone that buzzes. The structure is the same; the scale is different. The accountability asymmetry doesn't care how many people work for you.

### The Chain of Evidence

Every step in the system must now produce proof that is verifiable by something other than the process that produced it:

```mermaid
flowchart LR
    A[Trigger fires] -->|"logged timestamp"| B[Swarm wakes]
    B -->|"process ID"| C[Work happens]
    C -->|"output hash"| D[Result verified]
    D -->|"verification signature"| E[Notification delivered]
    E -->|"delivery receipt"| F[Human acknowledges]
```

Each arrow requires evidence. Not "the system says it happened," but proof that it happened: a timestamp, an identifier, a hash, a signature, a receipt. The verifier cannot be the author. That was the gap. That was the hollow checkpoint. The fix is structural, not procedural.

### The Escalation Protocol

Autonomous swarms fail. The question is not whether they will fail, but what they will do when they fail:

```mermaid
flowchart TD
    A[Attempt task] --> B{Success?}
    B -->|Yes| C[Complete]
    B -->|No| D[Log failure, diagnose]
    D --> E[Attempt different approach]
    E --> F{Success?}
    F -->|Yes| C
    F -->|No| G[HALT]
    G --> H[Escalate to human]
    H --> I[Human decides next step]
```

Two strikes, then escalation. Never a third identical attempt. If the first approach fails and a materially different second approach also fails, the swarm should stop trying, admit defeat, and ask for help. The difference between a useful assistant and a stubborn loop burning resources is the word "stop."

## The Operator's Contract

What follows is not philosophy. It is a checklist, born from the scar tissue of this particular Sunday and the framework that made sense of it. Any autonomous swarm must meet these demands before it earns a credential, a schedule, or a moment of my inattention:

1. **Fail loudly.** Silence is not resilience. If a swarm fails, the failure must be visible, logged, and delivered to a human who can do something about it. A quiet failure is a delayed disaster.

2. **Carry your identity.** Credentials must be explicit, declared, and verifiable. No environmental inheritance, no hoping the right variables are set, no credentials that only work because of coincidence.

3. **Never try the same thing a third time.** If the first attempt fails, diagnose and try a meaningfully different approach. If that approach also fails, stop. Escalate. Infinite retry loops are not persistence; they are denial.

4. **Escalate to a human when stuck.** This is not optional. The escalation path must exist, must be tested, and must actually reach a person who can intervene. A prompt with no recipient is not a prompt.

5. **Declare your rules where you run.** Configurations must be explicit in the execution environment. If the swarm cannot find its own instructions, it should refuse to proceed.

6. **Prove your writes.** Every output must be verifiable by something other than the process that wrote it. Not "the swarm says it wrote the file," but "here is the file, here is its hash, here is the timestamp." Evidence, not testimony, and the verifier cannot be the author.

The contract maps to CASE. Items one and six are L1, control and verification. Items three and four are L3, supervisory limits and escalation. Items two and five are L4, engineering discipline about how systems are built. L2, emergence, is what the system now surfaces: the patterns, the drifts, the unexpected failures that the old green lights would have hidden.

The fleet is healthy now. All eleven swarms fire on schedule, complete their work, verify their outputs, and deliver their results. The dashboards still show green, but now the green means something. I have evidence. I can point to logs, hashes, delivery receipts. The swarms are not just active; they are accountable. The migration is complete.

But the real change is not in the system. It is in what I trust. I no longer trust confidence. I trust evidence. I no longer trust "it says it worked." I trust "here is proof it worked." The difference between those two stances is the difference between faith and engineering.

The best system is not the one that never fails. Failure is inevitable, unavoidable. The best system is the one that cannot lie about it. The machine that tells on itself, that surfaces its own failures, that refuses to report green when it is red. That is not a limitation. That is the feature.

The alert arrived this morning, right on time. I read it, then I checked the evidence anyway. Old habits, new paranoia, earned trust. The machine told on itself. This time, it told the truth.
