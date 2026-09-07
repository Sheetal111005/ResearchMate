from langchain_groq import ChatGroq
from langchain.agents import create_agent
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from dotenv import load_dotenv
import os
from tools import web_search, scrap_url

load_dotenv()

# model setup
llm = ChatGroq(
    api_key=os.getenv("GROQ_API_KEY"),
    model="openai/gpt-oss-120b",
    temperature=0
)

# agent 1 
def build_search_agent():
    return create_agent(
        model = llm,
        tools =[web_search]
    )

# agent 2 
def build_reader_agent():
    return create_agent(
        model = llm,
        tools =[scrap_url]
    )

# writer chain

writer_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are an expert research writer. Write clear, structured and insightful report"),
    ("human", """Write a detailed research report on the topic below:

Topic: {topic}

Research Gathered:
{research}

Structure the report as:
- Introduction
- Key Findings (Minimum 3 well-explained points)
- Conclusion
- Sources (List all URLs found in the research)

Be detailed, factual and professional."""),
])

writer_chain = writer_prompt | llm | StrOutputParser()

## Critic_chain 

critic_prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a sharp and constructive research critic. Be honest and specific."),
    ("human", """Review the research report below and evaluate it strictly.

Report:
{report}

Respond in this exact format:

Score: X/10

Strengths:
- ...
- ...

Areas to Improve:
- ...
- ...

One line verdict:
..."""),
])

critic_chain = critic_prompt | llm | StrOutputParser()