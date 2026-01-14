"""
llm.py

This file contains the LLM execution logic for the workflow engine.

NOTE FOR RECRUITERS:
--------------------
For demo and cost-control purposes, the actual OpenAI call is mocked.
The real implementation (commented below) can be enabled by providing
a valid OPENAI_API_KEY and uncommenting the production code.

This design allows easy switching between mock and real LLM providers.
"""

# =========================
# MOCK IMPLEMENTATION
# =========================
# Used for demos, testing, and recruitment submission
# Does NOT require an API key

def run_llm(query: str, context: str | None = None):
    """
    Mock LLM execution.
    Simulates how the LLM would respond in a real workflow.
    """
    return {
        "mode": "mock",
        "answer": "This is a mock LLM response generated for demo purposes.",
        "query_received": query,
        "context_used": context,
    }


# =====================================================================
# REAL OPENAI IMPLEMENTATION (PRODUCTION / DEMO REFERENCE)
# =====================================================================
# Uncomment this section and comment the mock function above
# if you want to use a real LLM with OpenAI.

"""
import os
from dotenv import load_dotenv
from openai import OpenAI

# Load environment variables from .env
load_dotenv()

client = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY")
)

def run_llm(query: str, context: str | None = None):
    '''
    Real LLM execution using OpenAI Chat Completions API.
    '''

    # Build prompt
    if context:
        prompt = f\"\"\"Use the following context to answer the question.

Context:
{context}

Question:
{query}
\"\"\"
    else:
        prompt = query

    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "user", "content": prompt}
        ],
        temperature=0.7,
    )

    return {
        "mode": "openai",
        "answer": response.choices[0].message.content
    }
"""
