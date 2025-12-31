import json
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException

load_dotenv()
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from rag import get_rag_chain

app = FastAPI(title="Tharun Cafe API")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load recipes
with open("recipes.json", "r") as f:
    recipes_data = json.load(f)

class ChatRequest(BaseModel):
    question: str
    
class ChatResponse(BaseModel):
    answer: str

@app.get("/")
def read_root():
    return {"message": "Welcome to Tharun Cafe API"}

@app.get("/menu")
def get_menu():
    return recipes_data

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        # No API key check needed for local mock
        chain = get_rag_chain()
        response = chain.invoke(request.question)
        return {"answer": response}
    except Exception as e:
        print(f"Error processing chat: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
