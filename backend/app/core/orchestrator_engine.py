from app.core.task_manager import task_manager
from app.core.collaboration import CollaborationEngine
from app.core.event_manager import event_manager

class OrchestratorEngine:
    def __init__(self, provider:str, model:str):
        self.collaboration = CollaborationEngine(provider, model)
        
    async def execute_task(
        self,
        title:str,
        description:str,
        agent_names: list
    ):
        task = task_manager.create_task(title, description)
        event_manager.emit("task_created",task)
       
        try:
            task_manager.update_status(task["id"],"in_progress")
            event_manager.emit("task_started",task)
            
            result = await self.collaboration.collaborate(
                description,
                agent_names
            )
            
            task_manager.update_status(task["id"],"completed")
            event_manager.emit("task_completed", task)
            return{
                "task":task,
                "result":result
            }
        except  Exception as error:
            task_manager.update_status(task["id"],"failed")
            
            event_manager.emit(
                "task_failed",
                {
                    "task_id": task["id"],
                    "error": str(error)
                }
            )
            raise