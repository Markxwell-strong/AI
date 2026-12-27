
from app.agents.orchestrator import AgentOrchestrator
from app.core.agent_communication import agent_communication


class CollaborationEngine:

    def __init__(self, provider: str, model: str):
        self.orchestrator = AgentOrchestrator(provider, model)

    async def collaborate(self, task: str, agent_names: list):
        results = {}

        if not agent_names:
            raise ValueError("At least one agent must be selected")

        for index, name in enumerate(agent_names):
            agent = self.orchestrator.get_agent(name)

            context = task

            if results:
                previous_results = [
                    f"{agent_name}: {agent_result}"
                    for agent_name, agent_result in results.items()
                ]

                context += "\n\nPrevious agent results:\n"
                context += "\n\n".join(previous_results)

            response = await agent.think(context)
            results[name] = response

            if index < len(agent_names) - 1:
                next_agent = agent_names[index + 1]

                agent_communication.send_message(
                    sender=name,
                    receiver=next_agent,
                    content=response
                )

        return {
            "task": task,
            "results": results,
            "final_output": results[agent_names[-1]]
        }
