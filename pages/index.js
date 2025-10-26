import { useState } from 'react'

export default function Home() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi — I'm AssistBot. Ask me about our AI & Power Platform services." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [agentStatus, setAgentStatus] = useState('');
  const [uploadMsg, setUploadMsg] = useState('');

  async function sendMessage() {
    const text = input.trim();
    if (!text) return;
    setMessages(prev => [...prev, { role: 'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', text: data.reply || data.error || 'No reply' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Chat error: ' + err.message }]);
    } finally {
      setLoading(false);
    }
  }

  async function launchAgent(name) {
    setAgentStatus('Starting ' + name + ' ...');
    try {
      const res = await fetch('/api/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ agent: name })
      });
      const data = await res.json();
      setAgentStatus(data.status || data.error || 'Unknown response');
    } catch (err) {
      setAgentStatus('Agent error: ' + err.message);
    }
  }

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadMsg('Uploading...');
    const form = new FormData();
    form.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: form });
      const data = await res.json();
      setUploadMsg('Uploaded: ' + (data.id || 'ok'));
    } catch (err) {
      setUploadMsg('Upload failed: ' + err.message);
    }
  }

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Prayag AI Hub</h1>
            <p className="text-gray-300">AI, GenAI, Agentic AI, Power Platform & more</p>
          </div>
          <nav className="text-sm text-gray-300 space-x-4 hidden md:block">
            <a href="#services">Services</a>
            <a href="#products">Products</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-2xl p-4">
            <h2 className="text-xl font-semibold">Chatbot Assistant</h2>
            <div className="h-64 overflow-y-auto bg-gray-900 rounded-xl p-3 mb-3">
              {messages.map((m, i) => (
                <div key={i} className={'mb-2 ' + (m.role === 'user' ? 'text-blue-300 text-right' : 'text-green-300 text-left')}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={input} onChange={e=>setInput(e.target.value)} className="flex-1 p-2 rounded-lg bg-gray-700" placeholder="Ask something..." onKeyDown={(e)=>{ if(e.key==='Enter') sendMessage() }} />
              <button onClick={sendMessage} className="px-4 py-2 bg-indigo-600 rounded-lg">{loading ? 'Thinking...' : 'Send'}</button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-800 rounded-2xl p-4">
              <h2 className="text-xl font-semibold">Agent Dashboard</h2>
              <div className="flex gap-2 mt-3">
                <button onClick={()=>launchAgent('onboarding')} className="px-3 py-2 bg-gray-700 rounded">Onboarding</button>
                <button onClick={()=>launchAgent('analytics')} className="px-3 py-2 bg-gray-700 rounded">Analytics</button>
                <button onClick={()=>launchAgent('auto-architect')} className="px-3 py-2 bg-gray-700 rounded">Auto Architect</button>
              </div>
              <p className="text-sm text-gray-300 mt-3">{agentStatus}</p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-4">
              <h2 className="text-xl font-semibold">Upload Documents (KB)</h2>
              <p className="text-sm text-gray-300">Upload PDFs or docs to build a knowledge base (server-side ingestion required to be fully functional).</p>
              <input type="file" onChange={handleUpload} className="mt-3" />
              <p className="text-sm text-gray-300 mt-2">{uploadMsg}</p>
            </div>
          </div>
        </section>

        <section id="services" className="bg-gray-800 rounded-2xl p-4">
          <h3 className="text-2xl font-bold">Services</h3>
          <ul className="mt-3 text-gray-300 grid md:grid-cols-3 gap-2">
            <li>GenAI Applications</li>
            <li>Agentic Orchestration</li>
            <li>Power Platform Integration</li>
            <li>SharePoint (Online & On-Prem)</li>
            <li>SPFx & DevOps</li>
            <li>Data Science & MLOps</li>
          </ul>
        </section>

        <section id="contact" className="bg-gray-800 rounded-2xl p-4">
          <h3 className="text-2xl font-bold">Contact</h3>
          <p className="text-gray-300 mt-2">Email: hello@prayag.ai (placeholder)</p>
        </section>

        <footer className="text-center text-gray-400 mt-6">© {new Date().getFullYear()} Prayag AI — Built with free-tier tools</footer>
      </div>
    </div>
  )
}
