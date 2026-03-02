import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';

function Courses() {
  const { user, isAuthenticated } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollLoading, setEnrollLoading] = useState({});
  const [feedback, setFeedback] = useState({});
  const [globalError, setGlobalError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setGlobalError(null);
    axiosInstance.get('/courses')
      .then(res => setCourses(res.data || []))
      .catch(() => setGlobalError('No se pudo cargar la lista de cursos.'))
      .finally(() => setLoading(false));
  }, []);

  // Consultar cursos en los que el usuario está inscrito solo si autenticado
  useEffect(() => {
    if (isAuthenticated) {
      axiosInstance.get('/enrollments/me')
        .then(res => setEnrolledIds((res.data || []).map(c => c.id)))
        .catch(() => setEnrolledIds([]));
    } else {
      setEnrolledIds([]);
    }
  }, [isAuthenticated]);

  const handleEnroll = async (courseId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setEnrollLoading(prev => ({ ...prev, [courseId]: true }));
    setFeedback(prev => ({ ...prev, [courseId]: undefined }));
    try {
      await axiosInstance.post('/enrollments', { courseId });
      setFeedback(prev => ({ ...prev, [courseId]: { ok: true, message: '✅ Inscripción realizada correctamente.' } }));
      setEnrolledIds(prev => [...prev, courseId]);
    } catch (err) {
      let msg = 'Error al inscribirse';
      if (err?.response?.data?.message) {
        msg = err.response.data.message;
      }
      setFeedback(prev => ({ ...prev, [courseId]: { ok: false, message: `❌ ${msg}` } }));
    } finally {
      setEnrollLoading(prev => ({ ...prev, [courseId]: false }));
    }
  };

  return (
    <div className="courses-page">
      <h2 className="courses-title">Cursos</h2>
      {loading && <div className="courses-loading">Cargando cursos...</div>}
      {globalError && <div className="courses-error">{globalError}</div>}
      {!loading && !globalError && (
        <div className="courses-list">
          {courses.length === 0 ? (
            <div className="courses-empty">No hay cursos disponibles.</div>
          ) : (
            <div className="courses-cards-container">
              {courses.map(course => (
                <div className="course-card" key={course.id}>
                  <h3 className="course-title">{course.name || course.title || `Curso ${course.id}`}</h3>
                  {course.description && (
                    <p className="course-description">{course.description}</p>
                  )}
                  <div className="course-capacity">
                    <span>Capacidad: {course.capacity || 'N/A'}</span>
                  </div>
                  {isAuthenticated && (
                    <button
                      className={`btn btn-primary enroll-btn${enrolledIds.includes(course.id) ? ' enrolled' : ''}`}
                      disabled={enrolledIds.includes(course.id) || enrollLoading[course.id]}
                      onClick={() => handleEnroll(course.id)}
                    >
                      {enrolledIds.includes(course.id)
                        ? 'Ya inscrito'
                        : enrollLoading[course.id]
                          ? 'Inscribiendo...'
                          : 'Inscribirme'}
                    </button>
                  )}
                  {!isAuthenticated && (
                    <button
                      className="btn btn-primary enroll-btn"
                      onClick={() => navigate('/login')}
                    >
                      Inicia sesión para inscribirte
                    </button>
                  )}
                  {feedback[course.id] && (
                    <p className={`enroll-feedback ${feedback[course.id].ok ? "ok" : "error"}`}>
                      {feedback[course.id].message}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Courses;
