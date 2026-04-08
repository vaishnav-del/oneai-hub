from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import time
from database import get_client, init_db
from auth import get_password_hash, verify_password
import google.generativeai as genai
from google.api_core import retry

# Initialize Turso Cloud Database (create tables)
init_db()

# Setup Google Gemini AI (Multi-Model Reliability System)
genai.configure(api_key="AIzaSyDu197tpX-aHSv9MRkB7eyNXS39EgU3h3g")

import random

AVAILABLE_MODELS = [
    'gemini-2.5-flash',
    'gemini-2.0-flash',
    'gemini-flash-latest',
    'gemini-pro-latest',
    'gemini-2.0-flash-lite',
    'gemini-flash-lite-latest',
    'gemma-3-12b-it',
    'gemma-3-4b-it'
]

def generate_ai_content(prompt, system_instruction="", model_override=None):
    """Generates content using a randomized rotating model fallback strategy."""
    full_prompt = f"SYSTEM: {system_instruction}\n\nUSER PROMPT: {prompt}" if system_instruction else prompt
    
    # Shuffle models to distribute load evenly across independent quotas
    if model_override:
        shuffled_models = [model_override]
    else:
        # Prioritize faster 'lite' and 'flash' models over heavier ones
        fast_models = [m for m in AVAILABLE_MODELS if 'lite' in m or 'flash' in m or '1b' in m or '4b' in m]
        heavy_models = [m for m in AVAILABLE_MODELS if m not in fast_models]
        
        random.shuffle(fast_models)
        random.shuffle(heavy_models)
        shuffled_models = fast_models + heavy_models
    
    last_error = "No models available"
    for model_name in shuffled_models:
        try:
            full_model_name = f"models/{model_name}" if not model_name.startswith("models/") else model_name
            model = genai.GenerativeModel(full_model_name)
            fast_fail_retry = retry.Retry(predicate=lambda x: False)
            response = model.generate_content(
                full_prompt, 
                request_options={"retry": fast_fail_retry},
                generation_config=genai.types.GenerationConfig(
                    max_output_tokens=350,
                    temperature=0.4,
                )
            )
            if response and response.text:
                return response.text
        except Exception as e:
            last_error = str(e)
            import traceback
            traceback.print_exc()
            if "429" in last_error or "404" in last_error:
                print(f"🔄 Balancing load... '{model_name}' skipped.")
                continue 
            print(f"❌ Critical error with {model_name}: {e}")
            break 
            
    return f"⚠️ The AI Brains are currently very busy (All Quotas Reached). Please wait 60 seconds. ✨"

app = FastAPI(title="OneAI Hub API")

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request formats
class UserCreate(BaseModel):
    username: str
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

class AIRequest(BaseModel):
    text: str
    user_id: int = None

# --- Helpers ---
def save_activity(user_id, tool, prompt, response):
    if user_id:
        try:
            client = get_client()
            client.execute(
                "INSERT INTO activities (user_id, tool_type, prompt, response) VALUES (?, ?, ?, ?)",
                [user_id, tool, prompt, response]
            )
            client.close()
        except Exception as e:
            import traceback
            traceback.print_exc()
            print(f"❌ Database error in save_activity: {e}")

# --- Auth Endpoints ---
@app.post("/api/signup")
def signup(user: UserCreate):
    client = get_client()
    result = client.execute("SELECT id FROM users WHERE username = ?", [user.username])
    if len(result.rows) > 0:
        client.close()
        raise HTTPException(status_code=400, detail="Username already registered")
    
    hashed_pw = get_password_hash(user.password)
    client.execute("INSERT INTO users (username, hashed_password) VALUES (?, ?)", [user.username, hashed_pw])
    
    result = client.execute("SELECT id, username FROM users WHERE username = ?", [user.username])
    client.close()
    
    row = result.rows[0]
    return {"id": row[0], "username": row[1]}

@app.post("/api/login")
def login(user: UserLogin):
    client = get_client()
    result = client.execute("SELECT id, username, hashed_password FROM users WHERE username = ?", [user.username])
    client.close()
    
    if len(result.rows) == 0:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    
    row = result.rows[0]
    db_id, db_password = row[0], row[2]
    
    if not verify_password(user.password, db_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
    
    return {"id": db_id, "username": row[1]}

# --- AI Endpoints ---
@app.post("/api/chat")
async def chat_endpoint(request: AIRequest):
    system_instruction = (
        "You are an Elite AI Assistant within OneAI Hub. ✨ "
        "Provide HIGHLY ACCURATE, FAST, and CONCISE responses without rambling. "
        "Use EMOJIS as stickers to make answers fun and engaging. 🦄 "
        "ALWAYS use bullet points (•) and BOLD text to highlight key facts. 🚀 "
        "Keep your answers realistic, professional, and visually stunning. 💎"
    )
    response_text = generate_ai_content(request.text, system_instruction)
    save_activity(request.user_id, "Chat", request.text, response_text)
    return {"result": response_text}

@app.post("/api/summarize")
async def summarize_endpoint(request: AIRequest):
    system_instruction = (
        "Professional Summarizer mode: 🦋 "
        "Be extremely ACCURATE. Do not hallucinate facts. "
        "Use bullet points (•) to list key takeaways. "
        "Highlight important words with BOLD text. "
        "Provide a very short, sweet summary in exactly 2-3 bullet points max. 🎯"
    )
    response_text = generate_ai_content(request.text, system_instruction)
    save_activity(request.user_id, "Summarizer", request.text, response_text)
    return {"result": response_text}

@app.post("/api/resume")
async def resume_endpoint(request: AIRequest):
    system_instruction = (
        "Expert Career Consultant mode: 📄 "
        "Be HIGHLY ACCURATE. Only use information provided by the user. "
        "Generate a professional Resume section with clear bullet points (•). "
        "Use BOLD headings and EMOJIS to make the resume stand out. 🌟 "
        "Ensure it is ATS-friendly and looks like a Masterpiece. 🏆"
    )
    response_text = generate_ai_content(request.text, system_instruction)
    save_activity(request.user_id, "Resume Builder", request.text, response_text)
    return {"result": response_text}

@app.post("/api/image")
async def generate_image_endpoint(request: AIRequest):
    # 🍌 NANO BANANA GENERATIVE BRAIN
    raw_input = request.text.lower()
    for word in ["give me", "give", "image of", "image", "group of", "show", "generate", "with human", "only"]:
        raw_input = raw_input.replace(word, "")
    user_subject = raw_input.strip().replace("'", "").replace("\"", "")
    
    if not user_subject:
        user_subject = "luxury digital masterpiece"

    try:
        # Use Nano Banana to expand the simple word into a professional AI Art Prompt
        expansion_prompt = (
            f"Rewrite this into a professional visual description for an AI artist. "
            f"Focus on lighting, style, and high-definition details. "
            f"Subject: '{user_subject}'. Output only the description."
        )
        ai_description = generate_ai_content(expansion_prompt, model_override="nano-banana-pro-preview").strip()
        
        if "⚠️" in ai_description:
            print("🔄 Nano Banana busy, falling back to standard models for image prompt...")
            ai_description = generate_ai_content(expansion_prompt).strip()
            
        if "⚠️" in ai_description:
            print("🔄 All models busy, falling back to raw user subject for image prompt...")
            ai_description = user_subject
            
        # Pollinations Generative AI Engine (Stable Diffusion)
        # We use a random seed to ensure unique generations every time
        seed = random.randint(1, 999999)
        import urllib.parse
        safe_description = urllib.parse.quote(ai_description.strip('\n'))
        final_url = f"https://image.pollinations.ai/prompt/{safe_description}?width=1024&height=1024&nologo=true&seed={seed}"
        
    except Exception as e:
        print(f"❌ Generative fallback triggered: {e}")
        import urllib.parse
        final_url = f"https://image.pollinations.ai/prompt/{urllib.parse.quote(user_subject)}?nologo=true"

    save_activity(request.user_id, "Image Gen", request.text, final_url)
    return {"result": final_url}

@app.get("/api/history/{user_id}")
def get_history(user_id: int):
    client = get_client()
    result = client.execute(
        "SELECT id, user_id, tool_type, prompt, response, timestamp FROM activities WHERE user_id = ? ORDER BY timestamp DESC",
        [user_id]
    )
    client.close()
    
    history = []
    for row in result.rows:
        history.append({
            "id": row[0], "user_id": row[1], "tool_type": row[2],
            "prompt": row[3], "response": row[4], "timestamp": row[5]
        })
    return history

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)