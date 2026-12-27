from app.agents.orchestrator import AgentOrchestrator


class AgentService:
    def __init__(self, provider: str, model: str):
        self.orchestrator = AgentOrchestrator(provider, model)

    def list_agents(self):
        return self.orchestrator.get_all_agents()

    def get_agent(self, name: str):
        return self.orchestrator.get_agent(name)

    async def run_agent(self, name: str, prompt: str):
        agent = self.get_agent(name)
        result = await agent.think(prompt)

        return {
            "agent": agent.get_info(),
            "prompt": prompt,
            "response": result
        }