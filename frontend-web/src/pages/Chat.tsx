import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Chat() {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { from: 'zaza', text: 'Olá! Sou a ZAZA, sua assistente financeira. Como posso ajudar você hoje?' },
  ])

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    setMessages([...messages, { from: 'user', text: message }])
    
    // Simulate ZAZA response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        from: 'zaza',
        text: 'Entendi! Deixe-me analisar seus dados financeiros...'
      }])
    }, 1000)

    setMessage('')
  }

  return (
    <div className="min-h-screen bg-cyber-darker flex flex-col">
      <header className="bg-cyber-dark border-b border-cyber-green/20 p-4">
        <div className="max-w-4xl mx-auto flex items-center space-x-4">
          <Link to="/dashboard" className="text-cyber-green hover:text-cyber-blue transition-colors">
            ← Voltar
          </Link>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyber-blue to-cyber-green rounded-full flex items-center justify-center animate-pulse">
              <span className="text-black font-bold">Z</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-cyber-green">ZAZA</h1>
              <p className="text-cyber-green/50 text-xs">Online</p>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-4xl w-full mx-auto p-6 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-md p-4 rounded-2xl ${
                msg.from === 'user'
                  ? 'bg-cyber-green text-black'
                  : 'bg-cyber-dark border border-cyber-blue/30 text-cyber-green'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Suggested Questions */}
        <div className="mt-8 space-y-2">
          <p className="text-cyber-green/50 text-sm">Perguntas sugeridas:</p>
          <div className="flex flex-wrap gap-2">
            {[
              'Quanto gastei este mês?',
              'Tenho assinaturas não utilizadas?',
              'Como posso economizar mais?',
              'Sugestões de investimento',
            ].map((q, i) => (
              <button
                key={i}
                onClick={() => setMessage(q)}
                className="px-4 py-2 bg-cyber-dark border border-cyber-green/30 rounded-full text-cyber-green text-sm hover:border-cyber-green hover:shadow-neon-green transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-cyber-dark border-t border-cyber-green/20 p-4">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto flex space-x-4">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Digite sua mensagem..."
            className="flex-1 px-4 py-3 bg-cyber-darker border border-cyber-green/30 rounded-lg text-cyber-green placeholder-cyber-green/50 focus:outline-none focus:border-cyber-green focus:shadow-neon-green transition-all"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-cyber-green text-black font-bold rounded-lg hover:shadow-neon-green transition-all transform hover:scale-105"
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  )
}
