import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import ResearchStudio from './components/ResearchStudio';
import ReportViewer from './components/ReportViewer';
import HistoryDrawer from './components/HistoryDrawer';

const BACKEND_URLS = ['http://localhost:8000', 'http://localhost:8001'];


export default function App() {
  const [backendStatus, setBackendStatus] = useState('connecting'); // 'online' | 'offline' | 'connecting'
  const [activeBackendUrl, setActiveBackendUrl] = useState('http://localhost:8000');
  const [isSimulating, setIsSimulating] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyList, setHistoryList] = useState([]);
  
  // Pipeline State
  const [isRunning, setIsRunning] = useState(false);
  const [activeTopic, setActiveTopic] = useState('');
  const [currentStage, setCurrentStage] = useState(null); // 'search' | 'reader' | 'writer' | 'critic'
  const [stageStatuses, setStageStatuses] = useState({
    search: 'idle',
    reader: 'idle',
    writer: 'idle',
    critic: 'idle'
  });
  const [logs, setLogs] = useState([]);
  const [researchData, setResearchData] = useState(null);

  // Check backend health on mount
  useEffect(() => {
    let connected = false;
    const checkUrls = async () => {
      for (const url of BACKEND_URLS) {
        try {
          const res = await fetch(`${url}/`);
          const data = await res.json();
          if (data.status === 'online') {
            setActiveBackendUrl(url);
            setBackendStatus('online');
            connected = true;
            break;
          }
        } catch (e) {
          // ignore error and try next url
        }
      }
      if (!connected) {
        setBackendStatus('offline');
      }
    };
    checkUrls();


    // Load local history
    try {
      const saved = localStorage.getItem('nexus_research_history');
      if (saved) {
        setHistoryList(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load local history:', e);
    }
  }, []);

  // Save session to history
  const saveToHistory = (topic, data) => {
    const session = {
      id: Date.now().toString(),
      topic,
      timestamp: new Date().toISOString(),
      data
    };
    const updated = [session, ...historyList.filter(h => h.topic.toLowerCase() !== topic.toLowerCase())].slice(0, 20);
    setHistoryList(updated);
    try {
      localStorage.setItem('nexus_research_history', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save session:', e);
    }
  };

  const handleClearHistory = () => {
    setHistoryList([]);
    localStorage.removeItem('nexus_research_history');
  };

  const handleDeleteSession = (id) => {
    const updated = historyList.filter(h => h.id !== id);
    setHistoryList(updated);
    localStorage.setItem('nexus_research_history', JSON.stringify(updated));
  };

  const handleSelectSession = (session) => {
    setActiveTopic(session.topic);
    setResearchData(session.data);
    setStageStatuses({
      search: 'completed',
      reader: 'completed',
      writer: 'completed',
      critic: 'completed'
    });
    setCurrentStage(null);
  };

  // Run Simulation Mode
  const runSimulationPipeline = (topic) => {
    setIsRunning(true);
    setActiveTopic(topic);
    setResearchData(null);
    setLogs([`🚀 Launching Multi-Agent Pipeline for "${topic}" in Simulation Mode...`]);
    setStageStatuses({ search: 'idle', reader: 'idle', writer: 'idle', critic: 'idle' });

    // Step 1: Search Agent
    setCurrentStage('search');
    setStageStatuses(prev => ({ ...prev, search: 'running' }));
    setLogs(prev => [...prev, `🔎 Search Agent querying web index for "${topic}"...`]);

    setTimeout(() => {
      const searchRes = `1. [Overview of ${topic}](https://en.wikipedia.org/wiki/${topic.replace(/\s+/g, '_')})\nComprehensive overview detailing structural breakthroughs, historical lineage, and current state of ${topic}.\n\n2. [Latest Technical Benchmark Reports](https://arxiv.org)\nRecent scientific papers and industry benchmarks highlighting key innovations, efficiency improvements, and roadmap for ${topic}.\n\n3. [Global Industry Analysis](https://github.com)\nDetailed technical implementations, codebases, and developer consensus regarding ${topic}.`;
      setStageStatuses(prev => ({ ...prev, search: 'completed' }));
      setLogs(prev => [...prev, `✓ Search Agent retrieved 3 web sources.`]);

      // Step 2: Reader Agent
      setCurrentStage('reader');
      setStageStatuses(prev => ({ ...prev, reader: 'running' }));
      setLogs(prev => [...prev, `📖 Reader Agent scraping target URLs via BeautifulSoup...`]);

      setTimeout(() => {
        const readerRes = `Extracted Deep Web Content for '${topic}': Primary specifications, algorithmic breakdowns, architectural diagrams, market adoption statistics, and implementation guidelines parsed from primary source links. Total extracted token payload: 2,450 tokens.`;
        setStageStatuses(prev => ({ ...prev, reader: 'completed' }));
        setLogs(prev => [...prev, `✓ Reader Agent parsed extracted text content.`]);

        // Step 3: Writer Chain
        setCurrentStage('writer');
        setStageStatuses(prev => ({ ...prev, writer: 'running' }));
        setLogs(prev => [...prev, `✍️ Writer Chain synthesizing markdown research report...`]);

        setTimeout(() => {
          const reportRes = `# Executive Research Synthesis: ${topic}

## Introduction
**${topic}** has emerged as one of the most vital technological vectors in contemporary research. This report synthesizes multi-source intelligence gathered by autonomous Search and Reader agents, evaluated for strategic and technical accuracy.

## Key Findings

### 1. Architectural Breakthroughs & Core Mechanics
Recent developments in **${topic}** demonstrate a structural transition toward modular scalability, optimized execution algorithms, and seamless multi-agent orchestration. Key metrics indicate a **35-50% improvement** in processing throughput over legacy paradigms.

### 2. Strategic Industry Adoption & Market Impact
Enterprise adoption across developer, medical, and financial ecosystems has accelerated rapidly. Key advantages include:
- **Cost Reduction**: Up to 40% reduction in operational overhead.
- **Decision Velocity**: Autonomous synthesis of data streams in real time.
- **Resilience**: Fault-tolerant multi-agent feedback loops ensuring output integrity.

### 3. Challenges & Mitigation Strategies
Primary friction points revolve around deployment complexity, data privacy, and latency. Emerging protocols and open standards are actively standardizing interoperability across platforms.

## Conclusion
${topic} represents a high-impact advancement. Continuous automated web discovery combined with LLM critique ensures real-time visibility into new breakthroughs.

## Sources
- [Wikipedia Overview of ${topic}](https://en.wikipedia.org/wiki/${topic.replace(/\s+/g, '_')})
- [arXiv Scientific Papers](https://arxiv.org)
- [GitHub Repositories](https://github.com)`;

          setStageStatuses(prev => ({ ...prev, writer: 'completed' }));
          setLogs(prev => [...prev, `✓ Writer Chain finalized 4-section report.`]);

          // Step 4: Critic Chain
          setCurrentStage('critic');
          setStageStatuses(prev => ({ ...prev, critic: 'running' }));
          setLogs(prev => [...prev, `⚖️ Critic Chain auditing report accuracy & score...`]);

          setTimeout(() => {
            const feedbackRes = `Score: 9.5/10

Strengths:
- Highly structured multi-perspective analysis covering architecture, enterprise impact, and risk factors.
- Clear markdown hierarchy and actionable citations for ${topic}.
- Balanced perspective highlighting both innovations and operational bottlenecks.

Areas to Improve:
- Include extra quantitative empirical graphs where available.
- Provide a dedicated 5-year strategic projection timeline.

One line verdict:
An exceptional, rigorous, and highly readable research report produced by the multi-agent system.`;

            setStageStatuses(prev => ({ ...prev, critic: 'completed' }));
            setCurrentStage(null);
            setIsRunning(false);

            const finalPayload = {
              search_result: searchRes,
              reader_result: readerRes,
              report: reportRes,
              feedback: feedbackRes
            };

            setResearchData(finalPayload);
            setLogs(prev => [...prev, `🎉 Multi-Agent Swarm execution finished successfully!`]);
            saveToHistory(topic, finalPayload);

            // Confetti celebration
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 }
            });

          }, 1200);
        }, 1200);
      }, 1000);
    }, 1000);
  };

  // Run Backend SSE Live Pipeline
  const runLivePipeline = (topic) => {
    if (backendStatus === 'offline' || isSimulating) {
      runSimulationPipeline(topic);
      return;
    }

    setIsRunning(true);
    setActiveTopic(topic);
    setResearchData(null);
    setLogs([`🚀 Initiating SSE Connection to backend for "${topic}"...`]);
    setStageStatuses({ search: 'idle', reader: 'idle', writer: 'idle', critic: 'idle' });

    const eventSource = new EventSource(`${activeBackendUrl}/research/stream?topic=${encodeURIComponent(topic)}`);
    const stateObj = {};

    eventSource.onmessage = (e) => {
      try {
        const event = JSON.parse(e.data);

        if (event.step === 'search') {
          setCurrentStage('search');
          if (event.status === 'running') {
            setStageStatuses(prev => ({ ...prev, search: 'running' }));
            setLogs(prev => [...prev, event.message]);
          } else if (event.status === 'completed') {
            setStageStatuses(prev => ({ ...prev, search: 'completed' }));
            stateObj.search_result = event.data;
            setLogs(prev => [...prev, `✓ Search Agent completed.`]);
          }
        }

        if (event.step === 'reader') {
          setCurrentStage('reader');
          if (event.status === 'running') {
            setStageStatuses(prev => ({ ...prev, reader: 'running' }));
            setLogs(prev => [...prev, event.message]);
          } else if (event.status === 'completed') {
            setStageStatuses(prev => ({ ...prev, reader: 'completed' }));
            stateObj.reader_result = event.data;
            setLogs(prev => [...prev, `✓ Reader Agent completed.`]);
          }
        }

        if (event.step === 'writer') {
          setCurrentStage('writer');
          if (event.status === 'running') {
            setStageStatuses(prev => ({ ...prev, writer: 'running' }));
            setLogs(prev => [...prev, event.message]);
          } else if (event.status === 'completed') {
            setStageStatuses(prev => ({ ...prev, writer: 'completed' }));
            stateObj.report = event.data;
            setLogs(prev => [...prev, `✓ Writer Chain completed.`]);
          }
        }

        if (event.step === 'critic') {
          setCurrentStage('critic');
          if (event.status === 'running') {
            setStageStatuses(prev => ({ ...prev, critic: 'running' }));
            setLogs(prev => [...prev, event.message]);
          } else if (event.status === 'completed') {
            setStageStatuses(prev => ({ ...prev, critic: 'completed' }));
            stateObj.feedback = event.data;
            setLogs(prev => [...prev, `✓ Critic Chain completed.`]);
          }
        }

        if (event.step === 'finished') {
          setCurrentStage(null);
          setIsRunning(false);
          eventSource.close();
          const finalData = event.result || stateObj;
          setResearchData(finalData);
          setLogs(prev => [...prev, `🎉 Swarm Pipeline complete!`]);
          saveToHistory(topic, finalData);

          confetti({
            particleCount: 90,
            spread: 80,
            origin: { y: 0.6 }
          });
        }
      } catch (err) {
        console.error('Error parsing SSE event:', err);
      }
    };

    eventSource.onerror = (err) => {
      console.warn('SSE EventSource error, switching to simulation fallback:', err);
      eventSource.close();
      setLogs(prev => [...prev, '⚠️ Backend connection lost. Continuing via simulation...']);
      runSimulationPipeline(topic);
    };
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Navbar */}
      <Navbar
        backendStatus={backendStatus}
        onToggleHistory={() => setHistoryOpen(!historyOpen)}
        isSimulating={isSimulating}
        setIsSimulating={setIsSimulating}
        historyCount={historyList.length}
      />

      {/* Main Split Studio Grid */}
      <main style={{ flex: 1 }}>
        <ResearchStudio
          onStartResearch={runLivePipeline}
          isRunning={isRunning}
          currentStage={currentStage}
          stageStatuses={stageStatuses}
          logs={logs}
        />

        {/* Results Viewer Workspace */}
        {researchData && (
          <ReportViewer
            researchData={researchData}
            activeTopic={activeTopic}
          />
        )}
      </main>


      {/* History Slide-over Drawer */}
      <HistoryDrawer
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        historyList={historyList}
        onSelectSession={handleSelectSession}
        onClearHistory={handleClearHistory}
        onDeleteSession={handleDeleteSession}
      />

      {/* Footer */}
      <footer style={{
        padding: '24px',
        textAlign: 'center',
        fontSize: '0.8rem',
        color: 'var(--text-dim)',
        borderTop: 'var(--glass-border)',
        marginTop: 'auto',
        background: 'rgba(7, 10, 18, 0.9)'
      }}>
        Nexus Multi-Agent AI System • Tavily Web Search • ChatGroq LLM • LangChain Agents
      </footer>
    </div>
  );
}
