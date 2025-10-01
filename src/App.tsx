import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { useTheme } from './contexts/ThemeContext';

// Pages
import Cadastro from './pages/Cadastro';
import Login from './pages/Login';
import EsqueciSenha from './pages/EsqueciSenha';
import TokenExpirado from './pages/TokenExpirado';
import RedefinirSenha from './pages/RedefinirSenha';
import Vitrine from './pages/Vitrine';
import NotFound from './pages/NotFound';
import CourseBoasVindas from './pages/Courses/BoasVindas';
import GenericCourse from './pages/Courses/GenericCourse';

import { useAuth } from './contexts/AuthContext';
import { supabase } from './services/supabaseClient';
import SvgIcons from './pages/Vitrine/v2/components/SvgIcons';

const App: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { darkMode } = useTheme();
  const [user, setUser] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event: string, session: any) => {
      if (event === 'TOKEN_REFRESHED' || event === 'SIGNED_IN') {
        setUser(session?.user ?? null);
      } else if (event === 'USER_UPDATED') {
        // Handle email verification
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
      }
      setLoading(false);
    });

    // Check for token expiration in URL
    const params = new URLSearchParams(window.location.search);
    if (params.get('error_code') === '400' && params.get('error_description')?.includes('token')) {
      window.location.href = '/token-expirado';
      return;
    }

    return () => subscription.unsubscribe();
  }, []);

  // Garante que o body também receba/remova a classe dark-mode e stylesheet da vitrine
  useEffect(() => {
    const id = 'dark-styles';
    if (darkMode) {
      document.body.classList.add('dark-mode');
      if (!document.getElementById(id)) {
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = '/vitrine_assets/styles-dark.css';
        document.head.appendChild(link);
      }
    } else {
      document.body.classList.remove('dark-mode');
      const darkLink = document.getElementById(id);
      if (darkLink) darkLink.remove();
    }
  }, [darkMode]);

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <Routes>
        <Route path="/cadastrar" element={<Cadastro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/esqueci-senha" element={<EsqueciSenha />} />
        <Route path="/token-expirado" element={<TokenExpirado />} />
        <Route path="/redefinir-senha" element={<RedefinirSenha />} />
        <Route path="/vitrine" element={
          <ProtectedRoute>
            <Vitrine />
          </ProtectedRoute>
        } />
        <Route path="/area/produto/secao/:secaoId" element={
          <ProtectedRoute>
            <CourseBoasVindas />
          </ProtectedRoute>
        } />
        {/* Página genérica para cada item da seção (replica Boas-Vindas) */}
        <Route path="/area/produto/item/:itemId" element={
          <ProtectedRoute>
            <GenericCourse />
          </ProtectedRoute>
        } />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SvgIcons />
    </div>
  );
};

export default App;
