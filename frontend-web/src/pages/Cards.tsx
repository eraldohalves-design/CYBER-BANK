import { Link } from 'react-router-dom'

export default function Cards() {
  return (
    <div className="min-h-screen bg-cyber-darker">
      <header className="bg-cyber-dark border-b border-cyber-green/20 p-4">
        <div className="max-w-7xl mx-auto flex items-center space-x-4">
          <Link to="/dashboard" className="text-cyber-green hover:text-cyber-blue transition-colors">
            ← Voltar
          </Link>
          <h1 className="text-2xl font-bold text-cyber-green">Meus Cartões</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Virtual Card */}
        <div className="relative">
          <div className="bg-gradient-to-br from-cyber-green via-cyber-blue to-cyber-dark rounded-2xl p-8 shadow-neon-green transform hover:scale-105 transition-transform">
            <div className="flex justify-between items-start mb-12">
              <div>
                <p className="text-black/70 text-sm mb-1">Cartão Virtual</p>
                <p className="text-black font-bold text-xl">CYB3R</p>
              </div>
              <div className="text-black">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm0 2v3h16V6H4zm0 5v7h16v-7H4z"/>
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-black/70 text-xs mb-1">Número do Cartão</p>
                <p className="text-black font-mono text-lg tracking-wider">**** **** **** 1234</p>
              </div>

              <div className="flex space-x-8">
                <div>
                  <p className="text-black/70 text-xs mb-1">Validade</p>
                  <p className="text-black font-mono">12/28</p>
                </div>
                <div>
                  <p className="text-black/70 text-xs mb-1">CVV</p>
                  <p className="text-black font-mono">***</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card Controls */}
        <div className="bg-cyber-dark border border-cyber-green/30 rounded-2xl p-6 space-y-4">
          <h3 className="text-cyber-green font-bold mb-4">Controles do Cartão</h3>

          <div className="flex justify-between items-center p-4 bg-cyber-darker rounded-lg">
            <div>
              <p className="text-cyber-green text-sm">Compras Internacionais</p>
              <p className="text-cyber-green/50 text-xs">Ativado</p>
            </div>
            <button className="w-12 h-6 bg-cyber-green rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-black rounded-full"></div>
            </button>
          </div>

          <div className="flex justify-between items-center p-4 bg-cyber-darker rounded-lg">
            <div>
              <p className="text-cyber-green text-sm">Compras Online</p>
              <p className="text-cyber-green/50 text-xs">Ativado</p>
            </div>
            <button className="w-12 h-6 bg-cyber-green rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-black rounded-full"></div>
            </button>
          </div>

          <div className="flex justify-between items-center p-4 bg-cyber-darker rounded-lg">
            <div>
              <p className="text-cyber-green text-sm">Limite Diário</p>
              <p className="text-cyber-green/50 text-xs">R$ 5.000,00</p>
            </div>
            <button className="text-cyber-blue hover:text-cyber-green transition-colors text-sm">
              Alterar
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-cyber-dark border border-cyber-green/30 rounded-lg p-4 text-center hover:border-cyber-green hover:shadow-neon-green transition-all">
            <span className="text-cyber-green">🔒 Bloquear Cartão</span>
          </button>
          <button className="bg-cyber-dark border border-cyber-blue/30 rounded-lg p-4 text-center hover:border-cyber-blue hover:shadow-neon-blue transition-all">
            <span className="text-cyber-blue">+ Criar Novo Cartão</span>
          </button>
        </div>

        {/* Recent Transactions */}
        <div className="bg-cyber-dark border border-cyber-green/30 rounded-2xl p-6">
          <h3 className="text-cyber-green font-bold mb-4">Últimas Compras</h3>
          <div className="space-y-3">
            {[
              { merchant: 'Amazon', value: 'R$ 89,90', date: 'Hoje, 15:20' },
              { merchant: 'Uber', value: 'R$ 25,00', date: 'Hoje, 12:30' },
              { merchant: 'iFood', value: 'R$ 45,50', date: 'Ontem, 20:15' },
            ].map((tx, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-cyber-darker rounded-lg">
                <div>
                  <p className="text-cyber-green text-sm">{tx.merchant}</p>
                  <p className="text-cyber-green/50 text-xs">{tx.date}</p>
                </div>
                <span className="text-cyber-green font-bold">{tx.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
