import React, { useContext, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Courses from './pages/Courses'
import Login from './pages/Login'
import MyCourses from './pages/MyCourses'
import AdminDashboard from './pages/AdminDashboard'
import PrivateRoute from './components/PrivateRoute.jsx'
import Layout from './components/Layout.jsx'
import NotFound from './pages/NotFound.jsx'
import { AuthContext } from './context/AuthContext.jsx'
import { setAxiosLogout } from './api/axiosInstance'

function App() {
  const { logout } = useContext(AuthContext);

  // Vincular logout global con axios interceptor
  useEffect(() => {
    setAxiosLogout(logout);
  }, [logout]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/mis-cursos"
          element={
            <PrivateRoute>
              <MyCourses />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default App
