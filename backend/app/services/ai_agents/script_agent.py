from app.services.ai_agents.base_agent import BaseAgent
from typing import Dict, Any

class ScriptAgent(BaseAgent):
    def __init__(self):
        super().__init__(role="Scriptwriter", model="gpt-4-turbo-preview")

    async def run(self, context: Dict[str, Any]) -> Dict[str, Any]:
        hook_text = context.get("hook_text", "")
        angle = context.get("viral_angle", "")
        topic = context.get("topic")
        
        system_prompt = """
        You are an expert Short-Form Scripwriter. Write a 30-second script based on the provided hook.
        Output JSON with keys: "script_body", "visual_scenes" (list of scene descriptions).
        """
        
        user_prompt = f"""
        Topic: {topic}
        Angle: {angle}
        Hook: {hook_text}
        
        Write the remaining script to keep retention high.
        """
        
        if self.client.api_key == "mock-key":
            import asyncio
            await asyncio.sleep(3)
            return {
                "script_body": "most people get this wrong. Here is the secret... [Explains topic]. Save this for later.",
                "visual_scenes": [
                    "Person talking to camera walking fast.",
                    "B-roll of the product/topic.",
                    "Text overlay summarizing key points.",
                    "Final call to action screen."
                ]
            }
            
        return await self.chat_completion(system_prompt, user_prompt)
