import React, { useContext, useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';

function AdminDashboard() {
  const { user, isAuthenticated } = useContext(AuthContext);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    if (!(isAuthenticated && user?.role === 'admin')) return;

    setLoading(true);
    setFetchError(null);

    axiosInstance.get('/dashboard/metrics')
      .then(res => setMetrics(res.data))
      .catch(() => setFetchError('No se pudo obtener métricas del dashboard.'))
      .finally(() => setLoading(false));
  }, [isAuthenticated, user]);

  // Acceso restringido si no es admin
  if (!isAuthenticated) {
    return (
      <div className="dashboard-container">
        <div className="access-restricted">
          Debes iniciar sesión para ver este contenido.
        </div>
      </div>
    );
  }
  if (user?.role !== 'admin') {
    return (
      <div className="dashboard-container">
        <div className="access-restricted">
          Acceso restringido: sólo para administradores.
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Dashboard administrativo</h2>
      {loading ? (
        <div className="courses-loading">Cargando métricas...</div>
      ) : fetchError ? (
        <div className="courses-error">{fetchError}</div>
      ) : (
        <div className="stats-cards-container">
          <div className="stats-card">
            <div className="stats-value">{metrics?.totalUsers ?? '-'}</div>
            <div className="stats-label">Usuarios</div>
          </div>
          <div className="stats-card">
            <div className="stats-value">{metrics?.totalCourses ?? '-'}</div>
            <div className="stats-label">Cursos publicados</div>
          </div>
          <div className="stats-card">
            <div className="stats-value">{metrics?.totalEnrollments ?? '-'}</div>
            <div className="stats-label">Inscripciones</div>
          </div>
          <div className="stats-card">
            <div className="stats-value">{metrics?.totalPayments ?? '-'}</div>
            <div className="stats-label">Pagos recibidos</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
