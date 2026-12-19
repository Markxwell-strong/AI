from app.core.orchestrator_engine import OrchestratorEngine

class TaskService:
    def __init__(self, provider: str, model: str):
        self.engine = OrchestratorEngine(provider, model)
    async def execute(
        self,
        title: str,
        description: str,
        agent_name: list
    ):
        return await self.engine.execute_task(
            title=title,
            description=description,
            agent_names=agent_name
        )