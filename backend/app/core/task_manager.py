import uuid
from datetime import datetime, timezone

class TaskManager:
    def __init__(self):
        self.tasks = {}
        
    def create_task(self, title: str, description:str):
        task_id = str(uuid.uuid4())
        task = {
            "id": task_id,
            "title": title,
            "description":  description,
            "assigned_agent": None,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        
        self.tasks[task_id] = task
        return task
    
    def assign_task(self, task_id:str, agent_name: str):
        task = self.tasks.get(task_id)
        if not task:
            raise ValueError("Task not found")
        task["assigned_agent"] = agent_name
        task["status"]= "assigned"
        return task
    
    def update_status(self, task_id: str, status: str):
        task = self.tasks.get(task_id)
        if not task:
            raise ValueError("Task not found")
        allowed_statuses = [
            "pending",
            "assigned",
            "in_progress",
            "completed",
            "failed"
        ]
        
        if status not in allowed_statuses:
            raise ValueError("Invalid task status")
        task["status"]= status
        return task
    
    def get_task(self, task_id: str):
        return self.tasks.get(task_id)
    
    def get_all_tasks(self):
        return list(self.tasks.values())
    
task_manager = TaskManager()