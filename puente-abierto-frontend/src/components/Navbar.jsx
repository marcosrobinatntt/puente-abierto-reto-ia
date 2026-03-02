import React, { useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

const navItems = [
  { path: '/', label: 'Cursos', auth: false },
  { path: '/mis-cursos', label: 'Mis Cursos', auth: true },
  // Admin se maneja aparte por rol
]

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { token, user, isAuthenticated, logout } = useContext(AuthContext)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav
      style={{
        background: '#1e293b',
        padding: '0 32px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
        marginBottom: 24,
      }}
    >
      <div style={{ display: 'flex', gap: '24px' }}>
        {navItems
          .filter(item => !item.auth || !!token)
          .map(item => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                padding: '8px 16px',
                color: '#fff',
                fontWeight:
                  location.pathname === item.path
                    ? 600
                    : 400,
                fontSize: 17,
                letterSpacing: '.03em',
                textDecoration: 'none',
                borderRadius: 6,
                background:
                  location.pathname === item.path
                    ? 'rgba(255,255,255,0.10)'
                    : 'transparent',
                transition: 'all .15s'
              }}
            >
              {item.label}
            </Link>
          ))}
        {isAuthenticated && user?.role === 'admin' && (
          <Link
            to="/admin"
            style={{
              padding: '8px 16px',
              color: '#fff',
              fontWeight:
                location.pathname === '/admin'
                  ? 600
                  : 400,
              fontSize: 17,
              letterSpacing: '.03em',
              textDecoration: 'none',
              borderRadius: 6,
              background:
                location.pathname === '/admin'
                  ? 'rgba(255,255,255,0.13)'
                  : 'transparent',
              transition: 'all .15s'
            }}
          >
            Admin
          </Link>
        )}
        {!token && (
          <Link
            to="/login"
            style={{
              padding: '8px 16px',
              color: '#fff',
              fontWeight:
                location.pathname === '/login'
                  ? 600
                  : 400,
              fontSize: 17,
              letterSpacing: '.03em',
              textDecoration: 'none',
              borderRadius: 6,
              background:
                location.pathname === '/login'
                  ? 'rgba(255,255,255,0.10)'
                  : 'transparent',
              transition: 'all .15s'
            }}
          >
            Login
          </Link>
        )}
      </div>
      {token && (
        <button
          onClick={handleLogout}
          style={{
            background: '#ef4444',
            border: 'none',
            color: '#fff',
            padding: '8px 18px',
            borderRadius: 6,
            fontWeight: 600,
            fontSize: 16,
            cursor: 'pointer',
            marginLeft: 20
          }}
        >
          Logout
        </button>
      )}
    </nav>
  )
}

export default Navbar
