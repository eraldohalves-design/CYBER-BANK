import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-cyber-darker">
      {/* Header */}
      <header className="bg-cyber-dark border-b border-cyber-green/20 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyber-green">CYB3R</h1>
          <div className="flex items-center space-x-4">
            <span className="text-cyber-green/70 text-sm">Olá, Usuário</span>
            <button className="text-cyber-blue hover:text-cyber-green transition-colors">
              Sair
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-cyber-dark to-cyber-darker border border-cyber-green/30 rounded-2xl p-8 shadow-neon-green">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-cyber-green/70 text-sm mb-2">Saldo disponível</p>
              <h2 className="text-5xl font-bold text-cyber-green">R$ 12.450,00</h2>
              <p className="text-cyber-blue text-sm mt-2">+R$ 1.200,00 este mês</p>
            </div>
            <div className="text-right">
              <p className="text-cyber-green/50 text-xs">Conta</p>
              <p className="text-cyber-green font-mono">0001-00000001-0</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-4 gap-4">
            <Link
              to="/transfer"
              className="bg-cyber-dark border border-cyber-green/30 rounded-lg p-4 text-center hover:border-cyber-green hover:shadow-neon-green transition-all transform hover:scale-105"
            >
              <div className="text-cyber-green mb-2">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <span className="text-cyber-green text-sm">Transferir</span>
            </Link>

            <button className="bg-cyber-dark border border-cyber-green/30 rounded-lg p-4 text-center hover:border-cyber-green hover:shadow-neon-green transition-all transform hover:scale-105">
              <div className="text-cyber-green mb-2">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-cyber-green text-sm">PIX</span>
            </button>

            <Link
              to="/cards"
              className="bg-cyber-dark border border-cyber-green/30 rounded-lg p-4 text-center hover:border-cyber-green hover:shadow-neon-green transition-all transform hover:scale-105"
            >
              <div className="text-cyber-green mb-2">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <span className="text-cyber-green text-sm">Cartões</span>
            </Link>

            <button className="bg-cyber-dark border border-cyber-green/30 rounded-lg p-4 text-center hover:border-cyber-green hover:shadow-neon-green transition-all transform hover:scale-105">
              <div className="text-cyber-green mb-2">
                <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <span className="text-cyber-green text-sm">Investir</span>
            </button>
          </div>
        </div>

        {/* ZAZA AI Assistant */}
        <div className="bg-cyber-dark border border-cyber-blue/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-cyber-blue to-cyber-green rounded-full flex items-center justify-center animate-pulse">
                <span className="text-black font-bold text-xl">Z</span>
              </div>
              <div>
                <h3 className="text-cyber-blue font-bold">ZAZA</h3>
                <p className="text-cyber-green/50 text-xs">Sua assistente financeira</p>
              </div>
            </div>
            <Link
              to="/chat"
              className="text-cyber-blue hover:text-cyber-green transition-colors text-sm"
            >
              Conversar →
            </Link>
          </div>
          <p className="text-cyber-green/70 text-sm">
            💡 Detectei que você tem uma assinatura de streaming não utilizada há 2 meses. Quer que eu cancele?
          </p>
        </div>

        {/* Recent Transactions */}
        <div className="bg-cyber-dark border border-cyber-green/30 rounded-2xl p-6">
          <h3 className="text-cyber-green font-bold mb-4">Transações Recentes</h3>
          <div className="space-y-3">
            {[
              { desc: 'Transferência para João Silva', value: '-R$ 150,00', date: 'Hoje, 14:30' },
              { desc: 'PIX recebido de Maria Santos', value: '+R$ 500,00', date: 'Hoje, 10:15' },
              { desc: 'Compra - Supermercado', value: '-R$ 234,50', date: 'Ontem, 18:45' },
            ].map((tx, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-cyber-darker rounded-lg border border-cyber-green/10 hover:border-cyber-green/30 transition-colors">
                <div>
                  <p className="text-cyber-green text-sm">{tx.desc}</p>
                  <p className="text-cyber-green/50 text-xs">{tx.date}</p>
                </div>
                <span className={`font-bold ${tx.value.startsWith('+') ? 'text-cyber-blue' : 'text-cyber-green'}`}>
                  {tx.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
