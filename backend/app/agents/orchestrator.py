from app.agents.architect import ArchitectAgent
from app.agents.developer import DeveloperAgent
from app.agents.researcher import ResearcherAgent
from app.agents.security import SecurityAgent
from app.agents.reviewer import ReviewerAgent
from app.agents.tester import TesterAgent

class AgentOrchestrator:
    def __init__(self, provider: str, model: str):
        self.agents = {
            "architect": ArchitectAgent(provider, model),
            "developer": DeveloperAgent(provider, model),
            "researcher": ResearcherAgent(provider, model),
            "security": SecurityAgent(provider, model),
            "reviewer": ReviewerAgent(provider, model),
            "tester": TesterAgent(provider, model)
        }
        
    def get_agent(self,name:str):
        agent = self.agents.get(name.lower())
        
        if not self.agent:
            raise ValueError(f"Agent '{name}' not found")
        return agent
    
    def get_all_agents(self):
        return [
            agent.get_info()
            for agent in self.agents.values()
        ]