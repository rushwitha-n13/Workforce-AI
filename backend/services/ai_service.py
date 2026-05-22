import google.generativeai as genai
import os
from dotenv import load_dotenv
import json

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-1.5-flash')

async def get_job_recommendations(worker_profile: dict, available_jobs: list):
    prompt = f"""
    Worker Profile: {json.dumps(worker_profile)}
    Available Jobs: {json.dumps(available_jobs)}
    
    Recommend the top 3 best matching jobs for this worker. 
    Return a JSON list of job IDs with a 'match_reason' and 'match_percentage' (0-100).
    Only return valid JSON.
    """
    response = await model.generate_content_async(prompt)
    try:
        # Clean response if needed
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:-3]
        return json.loads(text)
    except:
        return []

async def detect_fraud_job(job_details: dict):
    prompt = f"""
    Analyze the following job post for potential fraud or scam:
    {json.dumps(job_details)}
    
    Return a JSON object with:
    'is_fraud': boolean,
    'reason': string explanation,
    'risk_score': integer (0-100)
    """
    try:
        response = await model.generate_content_async(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:-3]
        elif text.startswith("```"):
            text = text[3:-3]
        return json.loads(text)
    except Exception as e:
        print(f"AI Fraud Detection Error: {e}")
        return {"is_fraud": False, "reason": "Could not analyze", "risk_score": 0}

async def translate_text(text: str, target_language: str):
    prompt = f"Translate the following text to {target_language}. Return only the translated text: {text}"
    response = await model.generate_content_async(prompt)
    return response.text.strip()
