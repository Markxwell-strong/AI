
from app.agents.orchestrator import AgentOrchestrator
import json

class CollaborationEngine:

    AGENT_ORDER = [
        "architect",
        "researcher",
        "developer",
        "security",
        "tester",
        "reviewer"
    ]

    def __init__(self, provider: str, model: str):
        self.orchestrator = AgentOrchestrator(provider, model)

    def parse_security_report(self, response: str):
        try:
            report = json.loads(response)
            status = report.get("status", "").upper()
            
            if status not in {"PASS", "WARNING", "BLOCKED"}:
                raise ValueError("Invalid security verdict")
            
            return report
        except (json.JSONDecodeError, AttributeError):
            raise ValueError("Security Agent returned invalid JSON")

    async def collaborate(self, task: str, agent_names: list):
        selected = list(dict.fromkeys(
            name.strip().lower() for name in agent_names
        ))

        if not selected:
            raise ValueError("At least one agent must be selected")

        invalid = [name for name in selected if name not in self.AGENT_ORDER]

        if invalid:
            raise ValueError(f"Unknown agents: {', '.join(invalid)}")

        pipeline = [
            name for name in self.AGENT_ORDER if name in selected
        ]

        results = {}
        security_report = None
        remediation_attempts = 0
        
        communication = AgentCommunication()

        for index, name in enumerate(pipeline):
            agent = self.orchestrator.get_agent(name)

            previous_work = "\n\n".join(
                f"### {previous_name.upper()} CONTRIBUTION\n{response}"
                for previous_name, response in results.items()
            )

            context = f"""
ORIGINAL TASK:
{task}

YOUR POSITION IN THE COLLABORATION:
Stage {index + 1} of {len(pipeline)}

YOUR ROLE:
{agent.role}

YOUR RESPONSIBILITY:
Contribute specifically from your assigned expertise.
Do not simply repeat previous agents.

PREVIOUS AGENT CONTRIBUTIONS:
{previous_work if previous_work else "You are the first agent. Start by analysing the task."}

COLLABORATION REQUIREMENTS:
1. Build upon previous contributions.
2. Identify mistakes, gaps and contradictions where relevant.
3. Provide concrete technical contributions.
4. Explain important decisions.
5. Clearly identify unresolved issues.
6. Pass useful findings to the next agent.
"""

            response = await agent.think(context)
            results[name] = response

            if index < len(pipeline) - 1:
                communication.send_message(
                    sender=name,
                    receiver=pipeline[index + 1],
                    content=response
                )

        return {
            "task": task,
            "pipeline": pipeline,
            "results": results,
            "final_output": results[pipeline[-1]]
        }
