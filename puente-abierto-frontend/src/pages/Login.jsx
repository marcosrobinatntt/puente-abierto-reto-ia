import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../api/axiosInstance'
import { AuthContext } from '../context/AuthContext.jsx'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const res = await axiosInstance.post('/auth/login', { email, password })
      if (res.data && res.data.token) {
        login(res.data.token)
        navigate('/')
      } else {
        setError('Respuesta inválida del servidor.')
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
        'Error de autenticación. Verifica tus datos.'
      )
    }
    setLoading(false)
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px',
      minHeight: '80vh'
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          border: '1px solid #ddd',
          borderRadius: 8,
          padding: 32,
          minWidth: 320,
          background: '#fff',
          boxShadow: '0 2px 8px #eee'
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: 24 }}>Iniciar sesión</h2>
        <div style={{ marginBottom: 16 }}>
          <label
            htmlFor="email"
            style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            autoFocus
            style={{
              width: '100%',
              padding: 10,
              fontSize: 16,
              border: '1px solid #ccc',
              borderRadius: 4
            }}
            disabled={loading}
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label
            htmlFor="password"
            style={{ display: 'block', marginBottom: 8, fontWeight: 500 }}>
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: 10,
              fontSize: 16,
              border: '1px solid #ccc',
              borderRadius: 4
            }}
            disabled={loading}
          />
        </div>
        {error && (
          <div style={{ color: '#b00020', marginBottom: 16, fontWeight: 500 }}>
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: 12,
            background: '#1976d2',
            color: '#fff',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: 4,
            fontSize: 16,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.65 : 1
          }}
        >
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
    </div>
  )
}

export default Login
