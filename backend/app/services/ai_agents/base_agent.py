from typing import Any, Dict, Optional
from openai import AsyncOpenAI
import os
import json

class BaseAgent:
    def __init__(self, role: str, model: str = "gpt-4-turbo-preview"):
        self.role = role
        self.model = model
        # Use env var or empty string to avoid crash if not set, but effectively disabling real calls
        api_key = os.getenv("OPENAI_API_KEY", "mock-key")
        self.client = AsyncOpenAI(api_key=api_key)

    async def run(self, context: Dict[str, Any]) -> Dict[str, Any]:
        """
        Main execution method to be overridden or used by subclasses.
        """
        raise NotImplementedError("Subclasses must implement run()")

    async def chat_completion(self, system_prompt: str, user_prompt: str, json_mode: bool = True) -> Dict[str, Any]:
        """
        Helper for OpenAI chat completion.
        """
        if self.client.api_key == "mock-key":
             # Mock response for demo purposes if no key
             print(f"[{self.role}] Mocking response for: {user_prompt[:50]}...")
             return {"mock": True, "message": "This is a simulated response because OPENAI_API_KEY is missing."}

        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                response_format={"type": "json_object"} if json_mode else None
            )
            content = response.choices[0].message.content
            if json_mode:
                return json.loads(content)
            return {"content": content}
        except Exception as e:
            print(f"Error in {self.role}: {e}")
            return {"error": str(e)}
