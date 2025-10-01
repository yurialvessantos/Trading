import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
        <div className="spinner-border" role="status" aria-label="Carregando" />
        <span className="sr-only" style={{ marginLeft: 12 }}>Carregando...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Show an explicit message instead of redirecting so users understand they must log in
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ maxWidth: 760, width: '100%', textAlign: 'center', background: 'var(--card-bg, #fff)', padding: 24, borderRadius: 8, boxShadow: '0 6px 18px rgba(0,0,0,0.08)' }}>
          <h2 style={{ marginBottom: 12 }}>Acesso restrito</h2>
          <p style={{ marginBottom: 18 }}>Você precisa estar autenticado para acessar esta área. Por favor faça login para continuar.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="btn btn-outline" onClick={() => navigate('/login', { state: { from: location } })}>Ir para o Login</button>
            <button className="btn btn-primary" onClick={() => navigate('/')}>Voltar</button>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;

