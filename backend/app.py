from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel

from llm import generate_filter



app = FastAPI()



app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)



class PromptRequest(BaseModel):

    prompt:str




@app.get("/")
def home():

    return {
        "message":"PromptLens Backend Running"
    }





@app.post("/generate")
def generate(request:PromptRequest):


    result = generate_filter(
        request.prompt
    )


    return result