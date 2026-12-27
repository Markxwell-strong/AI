from app.agents.base_agent import BaseAgent

class DeveloperAgent(BaseAgent):
    
    def __init__(self, provider:str, model:str):
        super().__init__(
            name="Developer",
            role="Software Developer",
            instructions="""
            You are the Software Developer of AI.
            
            Your responsibilities are:
            1. Implement software solution solution.
            2. Write a clean and efficient code.
            3. Follow architectural specifications.
            4. Debug programming errors.
            5. Optimise existing code.
            6. Explain technical implementations.
            
            Follow the Architect's technical plans.
            Prioritise correctness, maintainability and security.
            Never invent libraries or APIs.
            """,
            
            provider=provider,
            model=model
        )