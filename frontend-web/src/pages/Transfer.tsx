import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Transfer() {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement transfer logic
    alert('Transferência realizada com sucesso!')
  }

  return (
    <div className="min-h-screen bg-cyber-darker">
      <header className="bg-cyber-dark border-b border-cyber-green/20 p-4">
        <div className="max-w-7xl mx-auto flex items-center space-x-4">
          <Link to="/dashboard" className="text-cyber-green hover:text-cyber-blue transition-colors">
            ← Voltar
          </Link>
          <h1 className="text-2xl font-bold text-cyber-green">Transferência</h1>
        </div>
      </header>

      <div className="max-w-2xl mx-auto p-6">
        <form onSubmit={handleTransfer} className="bg-cyber-dark border border-cyber-green/30 rounded-2xl p-8 space-y-6">
          <div>
            <label className="block text-cyber-green/70 text-sm mb-2">Destinatário</label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="CPF, email ou número da conta"
              className="w-full px-4 py-3 bg-cyber-darker border border-cyber-green/30 rounded-lg text-cyber-green placeholder-cyber-green/50 focus:outline-none focus:border-cyber-green focus:shadow-neon-green transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-cyber-green/70 text-sm mb-2">Valor</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-cyber-green">R$</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0,00"
                step="0.01"
                className="w-full pl-12 pr-4 py-3 bg-cyber-darker border border-cyber-green/30 rounded-lg text-cyber-green placeholder-cyber-green/50 focus:outline-none focus:border-cyber-green focus:shadow-neon-green transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-cyber-green/70 text-sm mb-2">Descrição (opcional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Pagamento aluguel"
              className="w-full px-4 py-3 bg-cyber-darker border border-cyber-green/30 rounded-lg text-cyber-green placeholder-cyber-green/50 focus:outline-none focus:border-cyber-green focus:shadow-neon-green transition-all"
            />
          </div>

          <div className="bg-cyber-darker border border-cyber-blue/30 rounded-lg p-4">
            <div className="flex items-center space-x-2 text-cyber-blue text-sm">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span>ZAZA está monitorando esta transação para sua segurança</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-cyber-green text-black font-bold rounded-lg hover:shadow-neon-green transition-all transform hover:scale-105"
          >
            CONFIRMAR TRANSFERÊNCIA
          </button>
        </form>
      </div>
    </div>
  )
}
