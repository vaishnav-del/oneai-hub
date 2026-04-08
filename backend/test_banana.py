import os
import sys
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from main import generate_ai_content

expansion_prompt = "Rewrite this into a professional visual description for an AI artist. Focus on lighting, style, and high-definition details. Subject: 'red apple'. Output only the description."
ai_description = generate_ai_content(expansion_prompt, model_override="nano-banana-pro-preview").strip()
import urllib.parse
with open('test_output.txt', 'w', encoding='utf-8') as f:
    f.write(ai_description + '\n\n')
    f.write(urllib.parse.quote(ai_description))
