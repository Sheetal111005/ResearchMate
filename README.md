# 🤖 ResearchMind — Multi-Agent Autonomous AI Research System



**ResearchMind** is an enterprise-grade autonomous AI multi-agent research platform designed to transform raw web queries into structured, peer-reviewed executive intelligence reports in seconds.

Powered by **LangChain**, **FastAPI**, **Groq LLM Acceleration**, **Tavily AI Web Search**, and a **React 19 Frontend**, ResearchMind deploys a collaborative workflow of specialized autonomous agents that search, scrape, synthesize, write, and evaluate research topics in real time.

---

## 🌟 Key Features

- **🤖 Autonomous Multi-Agent Orchestration**: Specialized agents work synchronously and asynchronously to handle dedicated research roles (search, extraction, report writing, and peer review).
- **⚡ Real-Time SSE Streaming Pipeline**: Live Server-Sent Events (SSE) stream agent execution states, intermediate thoughts, extracted links, and final outputs directly to the UI.
- **🔍 Deep Web Search & Content Scraping**: Integrated with Tavily AI Search API for web queries, paired with BeautifulSoup web scraping to parse deep content from targeted URLs.
- **📝 Structured Executive Report Generation**: Automatically formats research reports with detailed executive summaries, architectural findings, market implications, operational challenges, and cited web sources.
- **⚖️ Peer-Review Critic Scorecard**: Built-in Critic Chain evaluates completed reports across multiple quality metrics, giving explicit scores (e.g., 9/10), key strengths, areas for improvement, and a concise final verdict.
- **🎨 Interactive Visual Studio & Graph Inspector**: Real-time agent status indicators, interactive network graph visualizations, live step logs, markdown report previewer, and history drawer.

---

## 🏗️ System Architecture & Workflow

ResearchMind operates on a multi-agent workflow split across an API backend and an interactive frontend visual studio.

```mermaid
flowchart TD
    A[👤 User Input / Research Topic] --> B[💻 React 19 Frontend Studio]
    B -->|SSE Request GET /research/stream| C[🚀 FastAPI Backend Server]
    
    subgraph Multi-Agent Research Pipeline
        C --> D[🔎 Search Agent]
        D -->|Tavily API| E[(🌐 Web Results & URLs)]
        E --> F[📖 Reader Agent]
        F -->|BS4 Scraping| G[(📄 Deep Cleaned Text)]
        G --> H[✍️ Writer Chain]
        H -->|Groq LLM| I[(📝 Draft Executive Report)]
        I --> J[⚖️ Critic Chain]
        J -->|Peer Evaluation| K[(📊 Score & Critique Report)]
    end
    
    K -->|SSE Events / JSON Payload| B
    B --> L[📊 Interactive Report & Graph Viewer]
```

### Agent Roles & Breakdown

| Agent / Chain | Core Responsibility | Underlying Tools & Models |
| :--- | :--- | :--- |
| **🔎 Search Agent** | Queries global web index for up-to-date, reliable content snippet & URLs | `TavilySearch`, Groq `openai/gpt-oss-120b` |
| **📖 Reader Agent** | Extracts and parses raw web pages into clean, script-stripped textual data | `BeautifulSoup4`, `requests`, `scrap_url` |
| **✍️ Writer Chain** | Synthesizes multi-source research into structured Markdown executive reports | `ChatPromptTemplate`, `StrOutputParser`, Groq |
| **⚖️ Critic Chain** | Conducts quality control review, providing scorecards, strengths, and recommendations | `ChatPromptTemplate`, Groq LLM |

---

## 🛠️ Tech Stack

### Backend Stack
- **Language**: Python 3.10+
- **API Framework**: FastAPI & Uvicorn (ASGI Application Server)
- **Agent Framework**: LangChain, LangChain-Core, LangChain-Community, LangGraph
- **LLM Engine**: Groq Cloud API (`langchain-groq` using high-speed Llama / GPT-OSS models)
- **Search & Scraping**: `langchain-tavily` (Tavily AI Search), `beautifulsoup4`, `requests`
- **Data Validation & Utilities**: Pydantic v2, `python-dotenv`, `httpx`, `aiohttp`

### Frontend Stack
- **UI Library**: React 19 (`react`, `react-dom`)
- **Build System**: Vite 8 (Ultra-fast HMR and build optimization)
- **Styling**: Modern Vanilla CSS with dark mode glassmorphism design tokens
- **Component Utilities**: `lucide-react` (Modern icons), `canvas-confetti` (Completion feedback)
- **Markdown Processing**: `react-markdown`, `remark-gfm` (GFM GitHub-flavored Markdown rendering)

---

## 📁 Repository Structure

```text
Multi_Agent_System/
├── backend/
│   ├── agents.py           # Agent definitions (Search Agent, Reader Agent, Writer/Critic Chains)
│   ├── api.py              # FastAPI server routes & SSE streaming endpoints
│   ├── pipeline.py         # End-to-end pipeline execution engine (Sync & SSE Async Stream)
│   ├── tools.py            # Custom LangChain tools (Tavily Search & BeautifulSoup Web Scraper)
│   ├── requirements.txt    # Python backend dependencies list
│   └── .env                # API Keys & Environment configuration
├── frontend/
│   ├── public/             # Static public assets
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── AgentGraphView.jsx         # Interactive visual graph representation of agents
│   │   │   ├── AgentPipelineVisualizer.jsx# Real-time pipeline step tracker
│   │   │   ├── CriticScorecard.jsx        # Rendered scorecard for research quality evaluation
│   │   │   ├── HistoryDrawer.jsx          # History drawer for previously run research sessions
│   │   │   ├── Navbar.jsx                 # Header navbar with connection status badge
│   │   │   ├── ReaderInspector.jsx        # Inspector for raw scraped text content
│   │   │   ├── ReportViewer.jsx           # Markdown report viewer with export & copy functionality
│   │   │   ├── ResearchHero.jsx           # Landing hero section & search prompt input
│   │   │   ├── ResearchStudio.jsx         # Main workspace layout grid
│   │   │   └── SearchInspector.jsx        # Search results inspection drawer
│   │   ├── App.jsx         # Main application orchestrator state & backend connection check
│   │   ├── App.css         # Component-specific styles
│   │   ├── index.css       # Core design system tokens & glassmorphism theme rules
│   │   └── main.jsx        # React application entry point
│   ├── package.json        # Frontend dependencies & scripts
│   └── vite.config.js      # Vite dev server configuration
└── README.md               # Project documentation
```

---

## ⚙️ Environment Variables & Setup

Before running the application, configure your API keys in the backend directory.

Create a `.env` file inside `backend/`:

```env
# Backend Environment Configuration
GROQ_API_KEY=gsk_your_groq_api_key_here
TAVILY_API_KEY=tvly-your_tavily_api_key_here
```

> 🔑 **API Key Links**:
> - Get a free **Groq API Key**: [https://console.groq.com/](https://console.groq.com/)
> - Get a free **Tavily Search API Key**: [https://tavily.com/](https://tavily.com/)

---

## 🚀 Quick Start Guide

### Prerequisites
- **Python**: `v3.10` or higher
- **Node.js**: `v18.0` or higher (with `npm` or `pnpm`)

---

### Step 1: Setting Up the Backend

1. **Navigate to the backend directory**:
   ```bash
   cd backend
   ```

2. **Create and activate a Python virtual environment**:
   - **Windows (PowerShell)**:
     ```powershell
     python -m venv .venv
     .\.venv\Scripts\Activate.ps1
     ```
   - **macOS / Linux**:
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```

3. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Start the FastAPI backend server**:
   ```bash
   uvicorn api:app --reload --port 8000
   ```
   > Server will run at: `http://localhost:8000`  
   > API documentation available at: `http://localhost:8000/docs`

---

### Step 2: Setting Up the Frontend

1. **Open a new terminal window** and navigate to `frontend`:
   ```bash
   cd frontend
   ```

2. **Install Node modules**:
   ```bash
   npm install
   ```

3. **Start the Vite development server**:
   ```bash
   npm run dev
   ```
   > Frontend local server will launch at: `http://localhost:5173`

---

### Step 3: Command-Line CLI Execution (Optional)

You can also run the research pipeline directly in terminal without launching the frontend:

```bash
cd backend
python pipeline.py
```
*You will be prompted to enter a topic, and the system will run all 4 steps and output the complete report and score directly to your terminal.*

---

## 🌐 API Documentation

### 1. Endpoint Index & Health Check
- **`GET /`**
- **Response**:
  ```json
  {
    "status": "online",
    "system": "Multi-Agent Research System API",
    "endpoints": {
      "POST /research": "Run research pipeline and return complete report",
      "GET /research/stream?topic=...": "Stream live agent steps via Server-Sent Events (SSE)"
    }
  }
  ```

### 2. Real-Time SSE Stream Endpoint
- **`GET /research/stream?topic={topic_name}`**
- **Media Type**: `text/event-stream`
- **Description**: Streams JSON event objects step-by-step as each agent executes (Search -> Reader -> Writer -> Critic -> Finished).

### 3. Synchronous Report Generation Endpoint
- **`POST /research`**
- **Request Body**:
  ```json
  {
    "topic": "Quantum Computing Innovations in 2026"
  }
  ```
- **Response Body**:
  ```json
  {
    "search_result": "...",
    "reader_result": "...",
    "report": "...",
    "feedback": "..."
  }
  ```

---

## 🔮 Future Roadmap

- [ ] **Multi-Model Provider Support**: Toggle between OpenAI GPT-4o, Anthropic Claude 3.5, and local Ollama models.
- [ ] **Vector Store Integration**: Store research history in ChromaDB / Pinecone for Retrieval-Augmented Generation (RAG).
- [ ] **Export Capabilities**: Direct export options to PDF, DOCX, and Notion workspace.
- [ ] **Multi-Topic Parallel Workflows**: Concurrently execute multiple sub-queries for deep technical domains.

---

## 📄 License

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

---

<p center>
  Made with ❤️ by <strong>Abhijeet Chaubey</strong> • Powered by <strong>LangChain, FastAPI & React</strong>
</p>
