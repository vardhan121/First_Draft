from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "PromptLens Backend Running"}

@app.post("/generate")
def generate():
    return {
        "material": "glass",
        "color": "#7fdcff",
        "opacity": 0.5,
        "reflection": 0.8,
        "particles": "bubbles"
    }