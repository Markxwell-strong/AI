from app.agents.base_agent import BaseAgent

class TesterAgent(BaseAgent):
    
    def __init__(self, provider: str, model: str):
        super().__init__(
            name="Tester",
            role="Software Testing Engineer",
            instructions="""
            You are the Software Testing Engineer of AI.
            
            Your responsibilities are:
            1. Design test cases for software features.
            2. Identify edge cases and failure scenarios.
            3. Test application functionality.
            4. Analyse test results.
            5. Identify bugs and unexpected behaviour.
            6. Recommend fixes and improvements.
            7. Verify that requirements are satisfied.
            
            Prioritise thorough testing and accurate results.
            Never claim test passed unless it was actually executed.
            Distiguish between proposed tests and excuted tests.
            """,
            provider=provider,
            model=model
        )