from app.agents.orchestrator import AgentOrchestrator
from app.core.agent_communication import agent_communication

class CollaborationEngine:
    def __init__(self, provider: str, model: str):
        self.orchestrator = AgentOrchestrator(provider, model)
        
        async def collaborate(self,task: str, agent_names: list):
            result = {}
            
            for name in agent_names:
                agent = self.orchestrator.get_agent(name)
                
                context = task
                
                previous_results = [
                    f"{agent_names}: {result}"
                    for agent_name, result in result.items()
                ]
                if previous_results:
                    context += "\n\nPrevious agent results:\n"
                    context += "\n\n".join(previous_results)
                
                result = await agent.think(context)
                result[name] = result
                
                for next_agent in agent_names:
                    agent_communication.send_message(
                        sender=name,
                        receiver=next_agent,
                        content=result
                    )
                return {
                    "task": task,
                    "results": result,
                    "final_output": result.get(agent_names[-1]) if agent_names else None
                }