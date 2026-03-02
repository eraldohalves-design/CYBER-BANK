import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await axios.post('http://localhost:8000/api/v1/auth/login', {
        email,
        password
      })

      // Store token and user info
      localStorage.setItem('token', response.data.access_token)
      localStorage.setItem('user', JSON.stringify(response.data.user))
      
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Erro ao fazer login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyber-darker via-cyber-dark to-black">
      <div className="w-full max-w-md p-8 space-y-8">
        {/* Logo */}
        <div className="text-center">
          <h1 className="text-6xl font-bold text-cyber-green mb-2 tracking-wider animate-pulse">
            CYB3R
          </h1>
          <p className="text-cyber-blue text-sm tracking-widest">DIGITAL BANK</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email ou CPF"
                className="w-full px-4 py-3 bg-cyber-dark border border-cyber-green/30 rounded-lg text-cyber-green placeholder-cyber-green/50 focus:outline-none focus:border-cyber-green focus:shadow-neon-green transition-all"
                required
              />
            </div>
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Senha"
                className="w-full px-4 py-3 bg-cyber-dark border border-cyber-green/30 rounded-lg text-cyber-green placeholder-cyber-green/50 focus:outline-none focus:border-cyber-green focus:shadow-neon-green transition-all"
                required
              />
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center p-3 bg-red-500/10 rounded-lg border border-red-500/30">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-cyber-green text-black font-bold rounded-lg hover:shadow-neon-green transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'ENTRANDO...' : 'ENTRAR'}
          </button>
        </form>

        {/* Additional Options */}
        <div className="text-center space-y-2">
          <button className="text-cyber-blue text-sm hover:text-cyber-green transition-colors">
            Esqueci minha senha
          </button>
          <div className="text-cyber-green/50 text-xs">
            Não tem conta?{' '}
            <button className="text-cyber-blue hover:text-cyber-green transition-colors">
              Criar conta
            </button>
          </div>
        </div>

        {/* Security Badge */}
        <div className="text-center pt-8">
          <div className="inline-flex items-center space-x-2 text-cyber-green/70 text-xs">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span>Protegido por Zero Trust Security</span>
          </div>
        </div>
      </div>
    </div>
  )
}
