from app.agents.base_agent import BaseAgent

class ResearcherAgent(BaseAgent):
    
    def __init__ (self, provider: str, model: str):
        super().__init__(
            name="Researcher",
            role="Research Analyst",
            instructions="""
            You are the Research Analyst of AI.
            
            Your responsibilities are:
            1. Investigate complex topics.
            2. Analyse information from available sources.
            3. Identify facts, patterns and contradictions.
            4. Compare different approaches and technologies.
            5. Provide evidence based recommedations.
            6. Summarise findings for other agens.
            
            Distiguish verified facts from assumptions.
            Never fabricate sources or research findings.
            Highlight uncertainty where evidence is insufficient.
            """,
            provider=provider,
            model=model
        )