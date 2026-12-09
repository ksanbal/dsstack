---
name: help
description: Explain dsstack and help select an available skill for a user's design task. Use for dsstack usage and capability questions.
---

# Help

Answer the question from the installed files, linking the relevant skill. A question about how to use a skill is not an instruction to run the task; a request to do the task is. Invocation syntax and automatic activation depend on the host: use the host's registered skill mechanism, or read the skill file directly when that is supported. Do not promise a slash command, integration or automatic routing without checking it.

| Need | Skill |
| --- | --- |
| Apply principles and coordinate a design task | [design-mode](../design-mode/SKILL.md) |
| Set preferences | [setup](../setup/SKILL.md) |
| Get usage guidance | [help](../help/SKILL.md) |
| Inspect capabilities | [doctor](../doctor/SKILL.md) |
| Gather design evidence | [research](../research/SKILL.md) |
| Assess an existing system or artifact | [audit](../audit/SKILL.md) |
| Build a design system | [build-system](../build-system/SKILL.md) |
| Make a design | [design](../design/SKILL.md) |
| Check rules and properties | [lint](../lint/SKILL.md) |
| Review design quality | [review](../review/SKILL.md) |
| Change an approved system | [update](../update/SKILL.md) |
| Compare alternatives | [arena](../arena/SKILL.md) |
| Divide independent work | [swarm](../swarm/SKILL.md) |
| Challenge an artifact with evidence | [interrogate](../interrogate/SKILL.md) |
| Learn from a task | [reflect](../reflect/SKILL.md) |
| Address recurring problems | [correct](../correct/SKILL.md) |
| Evaluate skill behavior | [eval](../eval/SKILL.md) |

Check that the named skill is actually installed before recommending it. Adapt to the user's tool and existing workflow. These skills are options, not a required sequence.
