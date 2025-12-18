from app.services.ai_agents.base_agent import BaseAgent
from typing import Dict, Any

class HookAgent(BaseAgent):
    def __init__(self):
        super().__init__(role="Hook Engineer", model="gpt-4-turbo-preview")

    async def run(self, context: Dict[str, Any]) -> Dict[str, Any]:
        viral_angle = context.get("viral_angle", "")
        topic = context.get("topic")
        
        system_prompt = """
        You are a Hook Engineering Specialist. Your sole purpose is to write the first 3 seconds of a video 
        to maximize user retention. 
        Output JSON with keys: "hook_text", "visual_cue", "shock_factor_score".
        """
        
        user_prompt = f"""
        Generate a viral hook for: '{topic}' using the angle: '{viral_angle}'.
        The hook must be under 10 words. Visual cue should be striking.
        """
        
        if self.client.api_key == "mock-key":
            import asyncio
            await asyncio.sleep(2)
            return {
                "hook_text": f"Stop scrolling if you care about {topic}!",
                "visual_cue": "Close up shot of eyes widening or sudden screen shake.",
                "shock_factor_score": 85
            }
            
        return await self.chat_completion(system_prompt, user_prompt)
