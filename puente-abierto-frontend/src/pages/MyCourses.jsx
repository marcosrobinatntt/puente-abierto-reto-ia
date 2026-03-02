import React, { useEffect, useState } from 'react'
import axiosInstance from '../api/axiosInstance'

function MyCourses() {
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    axiosInstance.get('/enrollments/me')
      .then(response => {
        setEnrollments(response.data || [])
      })
      .catch(err => {
        setError('No se pudo cargar tus cursos.')
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '40px',
      minHeight: '80vh'
    }}>
      <h2 style={{ marginBottom: 32 }}>Mis Cursos</h2>
      {loading && (
        <div>Cargando tus cursos...</div>
      )}
      {error && (
        <div style={{ color: '#b00020', marginBottom: 16 }}>{error}</div>
      )}
      {!loading && !error && (
        <div style={{ width: '100%', maxWidth: 600 }}>
          {enrollments.length === 0 ? (
            <div>No estás inscrito en ningún curso.</div>
          ) : (
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              {enrollments.map((enroll, i) => {
                const course = enroll.course || enroll
                return (
                  <li key={course.id || i} style={{
                    border: '1px solid #e0e0e0',
                    marginBottom: 16,
                    borderRadius: 8,
                    padding: 18,
                    background: '#fafbfc'
                  }}>
                    <h3 style={{ margin: 0 }}>{course.name || course.title || `Curso ${course.id}`}</h3>
                    {course.description && (
                      <p style={{ margin: 0, color: '#555', marginTop: 4 }}>
                        {course.description}
                      </p>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

export default MyCourses
