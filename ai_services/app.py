
# Import FastAPI framework for building APIs
from fastapi import FastAPI
# Import BaseModel from pydantic for request validation
from pydantic import BaseModel
# Import Google Generative AI SDK
import google.generativeai as genai
# Import load_dotenv to load environment variables from .env file
from dotenv import load_dotenv
# Import os for environment variable access
import os
# Import json for JSON operations (not used directly here)
import json


# Load environment variables from .env file
load_dotenv()


# Configure Google Generative AI with API key from environment
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))


# Create FastAPI app instance
app = FastAPI()


# Define request body model for quiz generation endpoint
class QuizRequest(BaseModel):
    # Category of quiz questions to generate
    category: str


# Endpoint to generate a quiz based on category
@app.post("/generate_quiz")
async def get_quiz(request: QuizRequest):  
    try:
        # Create a GenerativeModel instance for Gemini 1.5 Flash
        model = genai.GenerativeModel("models/gemini-2.5-flash")
        # Create a prompt string using the requested category
        prompt = f"""
        Generate a quiz with 5 questions in the category of "{request.category}"
        Return ONLY a valid JSON object (no markdown, no code blocks) with this exact structure:
        {{"questions": [{{"question": "Question text here", "options": {{"A": "Option A text", "B": "Option B text", "C": "Option C text", "D": "Option D text"}}, "correct_answer": "A"}}]}}
        """
        # Generate quiz content using the model and prompt
        response = model.generate_content(prompt)
        # Return the category and generated quiz text as a JSON response
        try:
            # Clean the response text - remove markdown code blocks
            clean_text = response.text.strip()
            if clean_text.startswith('```json'):
                clean_text = clean_text[7:]  # Remove ```json
            if clean_text.endswith('```'):
                clean_text = clean_text[:-3]  # Remove ```
            clean_text = clean_text.strip()
            
            quiz_data = json.loads(clean_text)
            return {
                "category": request.category,
                "quiz_data": quiz_data,
                "status": "success"
            }
        except json.JSONDecodeError as e:
            return {
                "category": request.category,
                "error": f"Failed to parse JSON: {str(e)}",
                "raw_response": response.text,
                "status": "error"
            }    
    except Exception as e:
        # Return error message if any exception occurs
        return {"error": str(e), "status": "error"}


# Root endpoint for API health check or welcome message
@app.get("/")
async def root():
    # Return a welcome message as JSON
    return {"message": "Welcome to the Quiz Generator API"}

@app.get("/list_models")
async def list_models():
    try:
        models = genai.list_models()
        available_models = []
        for model in models:
            if 'generateContent' in model.supported_generation_methods:
                available_models.append(model.name)
        return {"models": available_models}
    except Exception as e:
        return {"error": str(e)}
