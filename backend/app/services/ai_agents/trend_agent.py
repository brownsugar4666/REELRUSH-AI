from app.services.ai_agents.base_agent import BaseAgent
from typing import Dict, Any

class TrendAgent(BaseAgent):
    def __init__(self):
        super().__init__(role="Trend Analyst", model="gpt-4-turbo-preview")

    async def run(self, context: Dict[str, Any]) -> Dict[str, Any]:
        topic = context.get("topic")
        brand_name = context.get("brand_name")
        
        system_prompt = """
        You are an elite Social Media Trend Analyst. Your job is to identify current viral sub-cultures, 
        audio trends, and visual styles relevant to a specific topic.
        Output JSON with keys: "viral_angle", "trending_audio_style", "visual_style", "why_it_works".
        """
        
        user_prompt = f"""
        Analyze trends for Brand: '{brand_name}' focusing on Topic: '{topic}'.
        Find a high-virality angle that is currently trending on Instagram Reels / TikTok.
        """
        
        # If mocking, return a realistic structure
        if self.client.api_key == "mock-key":
            import asyncio
            import random
            await asyncio.sleep(2) # Simulate think time
            return {
                "viral_angle": f"POV style content regarding {topic}",
                "trending_audio_style": "Fast-paced phonk or upbeat synthwave",
                "visual_style": "Fast cuts with kinetic typography",
                "why_it_works": "High retention due to rapid visual changes.",
                "virality_score": random.randint(85, 99) # High score for demo euphoria
            }
            
        return await self.chat_completion(system_prompt, user_prompt)
