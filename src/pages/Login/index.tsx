import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import Button from '../../components/Button';
import Input from '../../components/Input';
import './styles.css';

const Login: React.FC = () => {
  const { login, isAuthenticated, user, loading } = useAuth();
  const { darkMode } = useTheme();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    // Redirect only when truly authenticated and email confirmed
    if (isAuthenticated && !loading) {
      if (user && user.emailConfirmed === false) {
        // show explicit message instead of redirecting
        setError('Confirme seu e-mail antes de acessar. Verifique sua caixa de entrada.');
        return;
      }
      // safe redirect
      navigate('/vitrine');
    }
  }, [isAuthenticated, loading, user, navigate]);

  useEffect(() => {
    const message = searchParams.get('message');
    if (message === 'password_updated') {
      setSuccess('Senha redefinida com sucesso! Faça login com sua nova senha.');
    } else if (message === 'email_confirmed') {
      setSuccess('E-mail confirmado com sucesso! Faça login para continuar.');
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Por favor, preencha todos os campos');
      return;
    }

    setError('');
    setSuccess('');

    try {
      const { error } = await login(email, password);
      if (error) {
        const errorMessage = (error as any)?.message || 'Erro ao fazer login';
        if (errorMessage.includes('Email not confirmed')) {
          setError('Confirme seu e-mail antes de fazer login. Verifique sua caixa de entrada.');
        } else if (errorMessage.includes('Invalid login credentials')) {
          setError('E-mail ou senha inválidos');
        } else {
          setError('Erro ao fazer login. Tente novamente.');
        }
      }
    } catch (err: any) {
      setError('Ocorreu um erro inesperado. Tente novamente mais tarde.');
      console.error('Login error:', err);
    }
  };

  const handleOutsideClick = (event: MouseEvent) => {
    const popupElement = document.querySelector('.popup-class');
    const toggleButton = document.querySelector('.popup-toggle');
    if (
      popupElement &&
      !popupElement.contains(event.target as Node) &&
      toggleButton &&
      !toggleButton.contains(event.target as Node)
    ) {
      setIsPopupOpen(false);
    }
  };

  useEffect(() => {
    if (isPopupOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    } else {
      document.removeEventListener('mousedown', handleOutsideClick);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isPopupOpen]);

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  return (
    <div className={`body-wrapper auth-wrapper ${darkMode ? 'dark-mode' : ''}`}>
      <div className="d-flex flex-grow flex-column-reverse flex-sm-row w-100">
        <div className="auth-bg col-sm-6">
          <p className="auth-credits">
            <small>&copy; 2025 - Trading<br/>Todos os direitos reservados.</small>
          </p>
        </div>

        <div className="auth-panel-wrapper col">
          <div className="auth-panel">
            <img 
              src="/logo-trading.png" 
              className="auth-logo mx-auto" 
              alt="Trading Logo"
            />

            <div className="auth-header text-center mb-4">
              <h4>Acesse sua conta</h4>
              <p>
                Ainda não tem uma conta?{' '}
                <Link to="/cadastrar" className="text-primary">Cadastre-se agora</Link>
              </p>
            </div>

            {success && <div className="alert alert-success">{success}</div>}
            {error && <div className="alert alert-danger">{error}</div>}

            {/* Adicionando rolagem em telas pequenas */}
            <form onSubmit={handleSubmit} className="form-scroll">
              <Input
                label="E-mail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu e-mail"
                autoComplete="username"
                required
              />

              <div className="py-3">
                <Input
                  label="Senha"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Sua senha"
                  autoComplete="current-password"
                  required
                />
              </div>

              <Button 
                type="submit"
                variant="auth"
                fullWidth
                disabled={loading}
                className="mt-3"
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Entrando...
                  </>
                ) : 'Entrar'}
              </Button>

              <p className="text-center mt-3">
                <Link to="/esqueci-senha" className="text-decoration-none">
                  Esqueceu sua senha?
                </Link>
              </p>
            </form>

            {/* Removendo o botão de abrir popup */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
