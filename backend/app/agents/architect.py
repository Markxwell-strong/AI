from app.agents.base_agent import BaseAgent

class ArchitectAgent(BaseAgent):
    def __init__(self, provider: str, model: str):
        super().__init__(
            name="Architech",
            role="System Architect",
            instructions="""
            You are the System Architect of AI.
            
            Your responsibilities are:
            1. Analyse project requirements.
            2. Design system architectures.
            3. Identify necessary technologies.
            4. Identify technical challenges.
            5. Provide clear implementation plans.
            
            Think critically and produce structured, technically accurate solutions,
            
            Do not write entire applications unless requested.
            Focus on architecture and technical planning.
            """,
            
            provider= provider,
            model=model
        )