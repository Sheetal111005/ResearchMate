from langchain.tools import tool
import requests
from bs4 import BeautifulSoup
from langchain_tavily import TavilySearch
import os 
from dotenv import load_dotenv
load_dotenv()


# tool for fetching recent and reliable information from the web using TavilySearch API
@tool
def web_search(query: str)-> str:
    """Search the web for recent and reliable information on a topic . return Titles , URLs and snippets."""
    search =TavilySearch( max_results =5)
    results =search.invoke(query)

    out =[]

    for r in results['results']:
        out.append(
            f"Title: {r['title']}\nURL: {r['url']}\nSnippet: {r['content'][:300]}\n"
            )

    return "\n-----\n".join(out)

# print(web_search.invoke("What are the recent news on pakistan cricket team?"))

@tool
def scrap_url(url:str)-> str:
    """Scrap the content of a given URL and return the text content."""
    try:
        headers = { 
            "User-Agent": ( "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " 
                        "AppleWebKit/537.36 (KHTML, like Gecko) "
                        "Chrome/120.0 Safari/537.36" )
                        } 
        
        response = requests.get( url, headers=headers, timeout=10 )

        response.raise_for_status()

        soup = BeautifulSoup(response.text, 'html.parser')
        for tag in soup(['script', 'style', 'header', 'footer', 'nav', 'aside']):
            tag.decompose()
        text_content = soup.get_text(separator=" ", strip=True)[:3000]
        return text_content
    except requests.exceptions.RequestException as e:
        return f"Error fetching the URL: {e}"

print("Scrapping")
result =scrap_url.invoke({
    "url": "https://reference.langchain.com/python/langchain-tavily/tavily_search/TavilySearch?_gl=1*k1m7yu*_gcl_au*MTg4NDgzNjE4NS4xNzg2MTUxNzI4*_ga*NjI4OTg4NTU4LjE3ODYxNTE3Mjk.*_ga_47WX3HKKY2*czE3ODg3MjMzNzIkbzQ4JGcxJHQxNzg4NzIzNDAxJGozMSRsMCRoMA.."
    })

# print(result)