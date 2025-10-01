import React, { useState, useEffect } from 'react';
import './header-overrides.css';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // 🔹 controle da navbar (sumir/aparecer ao scroll)
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);

      if (window.scrollY > lastScrollY) {
        // descendo
        setShowNavbar(false);
      } else {
        // subindo
        setShowNavbar(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastScrollY]);

  const toggleSearch = () => setIsSearchVisible(!isSearchVisible);
  const toggleNotification = () => setIsNotificationOpen(!isNotificationOpen);
  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <>
      {/* Search Overlay */}
      <div className={`search-overlay ${isSearchVisible ? 'show' : ''}`}>
        <form action="/area/busca" className="area-search" method="get" role="search">
          <input className="search-input" name="s" placeholder="Buscar" type="text"/>
          <button className="search-submit" type="submit">
            <svg className="icon icon-search"><use xlinkHref="#icon-search"></use></svg>
          </button>
          <div className="clear" onClick={() => setIsSearchVisible(false)}>
            <svg className="icon icon-times"><use xlinkHref="#icon-times"></use></svg>
          </div>
        </form>
      </div>

      {/* Navigation */}
      <nav
        className={`navbar nav-top navbar-expand-lg d-flex px-3 px-sm-5 py-3 
          ${isScrolled ? (isDarkMode ? 'scrolled-dark' : 'scrolled-light') : ''}`}
        style={{
          opacity: 0.95,
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          transition: 'transform 0.3s ease',
          transform: showNavbar ? 'translateY(0)' : 'translateY(-100%)',
        }}
      >
        <div className="order-1 col-4 col-sm flex-sm-grow-0 p-0 pr-sm-5">
          <a className="navbar-brand" href="/vitrine">
            <img
              alt="Logo"
              src="/logo-trading.png"
              style={{ width: '150px', height: 'auto', transform: 'scaleY(3.5)' }}
            />
          </a>
        </div>

        <div className="order-4 order-lg-2 col-12 col-lg px-0">
          <div className={`collapse navbar-collapse ${isMobileMenuOpen ? 'show' : ''}`} id="top-menu">
            <ul className="navbar-nav mr-auto">
              <li className="nav-item">
                <a className="nav-link" href="/vitrine">
                  Home
                </a>
              </li>
              <li className="nav-item nav-item-5163">
                <a className="nav-link" href="https://ebinex.com/register?linkId=645fc2a7f62cc567c7f2a89c" target="_blank" rel="noopener noreferrer">
                  A Melhor Corretora de Opções Binárias
                </a>
              </li>
              <li className="nav-item nav-item-5164">
                <a className="nav-link" href="https://t.me/sinaisTrading" target="_blank" rel="noopener noreferrer">
                  🔴 Sala de Sinais
                </a>
              </li>
              <li className="nav-item nav-item-7544">
                <a className="nav-link" href="https://t.me/avisosTrading" target="_blank" rel="noopener noreferrer">
                  Grupo de Avisos
                </a>
              </li>
              <li className="nav-item nav-item-5159">
                <a className="nav-link" href="https://www.instagram.com/Trading.com.br/" target="_blank" rel="noopener noreferrer">
                  Siga nossa Conta no Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="order-2 order-sm-3 col col-lg-2 d-flex justify-content-end p-0 px-lg-1">
          <div className="navbar-right account-nav">
            <button className="nav-search mr-1" onClick={toggleSearch}>
              <svg className="icon icon-search"><use xlinkHref="#icon-search"></use></svg>
            </button>

            <button className="nav-search mr-1" onClick={toggleTheme} title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
              <svg className="icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                {isDarkMode ? (
                  <path d="M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12C18 15.3137 15.3137 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16ZM11 1H13V4H11V1ZM11 20H13V23H11V20ZM3.51472 4.92893L4.92893 3.51472L7.05025 5.63604L5.63604 7.05025L3.51472 4.92893ZM16.9497 18.364L18.364 16.9497L20.4853 19.0711L19.0711 20.4853L16.9497 18.364ZM19.0711 3.51472L20.4853 4.92893L18.364 7.05025L16.9497 5.63604L19.0711 3.51472ZM5.63604 16.9497L7.05025 18.364L4.92893 20.4853L3.51472 19.0711L5.63604 16.9497ZM23 11V13H20V11H23ZM4 11V13H1V11H4Z"/>
                ) : (
                  <path d="M10 7C10 10.866 13.134 14 17 14C18.9584 14 20.729 13.1957 21.9995 11.8995C22 11.933 22 11.9665 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.0335 2 12.067 2 12.1005 2.00049C10.8043 3.27098 10 5.04157 10 7ZM4 12C4 16.4183 7.58172 20 12 20C15.0583 20 17.7158 18.2839 19.062 15.7621C18.3945 15.9187 17.7035 16 17 16C12.0294 16 8 11.9706 8 7C8 6.29648 8.08133 5.60547 8.2379 4.938C5.71611 6.28423 4 8.9417 4 12Z"/>
                )}
              </svg>
            </button>

            <div className="dropdown dropdown-notificacao-wrapper">
              {/* MOBILE: use a button (no navigation) so clicking the bell toggles the notifications panel instead of navigating */}
              <div className="d-flex d-sm-none">
                <button
                  type="button"
                  className="nav-bell"
                  onClick={toggleNotification}
                  aria-expanded={isNotificationOpen}
                  aria-label="Notificações"
                >
                  <svg className="icon icon-bell"><use xlinkHref="#icon-bell"></use></svg>
                </button>

                {/* render the same notificacao menu on mobile so it behaves like desktop */}
                <div className={`dropdown-menu notificacao ${isNotificationOpen ? 'show' : ''}`}>
                  <p className="tip m-0 py-2 text-center">Sem notificações</p>
                </div>
              </div>

              {/* Desktop/tablet: keep existing button + dropdown */}
              <div className="d-none d-sm-flex">
                <button
                  className="nav-bell dropdown-toggle"
                  onClick={toggleNotification}
                  aria-expanded={isNotificationOpen}
                >
                  <svg className="icon icon-bell"><use xlinkHref="#icon-bell"></use></svg>
                </button>
                <div className={`dropdown-menu notificacao dropdown-menu-right ${isNotificationOpen ? 'show' : ''}`}>
                  <p className="tip m-0 py-2 text-center">
                    Sem notificações
                  </p>
                </div>
              </div>
            </div>

            <div className="dropdown ml-3">
              <button
                className="user-menu icon-wrapper dropdown-toggle"
                onClick={toggleUserMenu}
                aria-expanded={isUserMenuOpen}
              >
                <div className="avatar">
                  <img src="/vitrine_assets/image" alt="User Avatar"/>
                </div>
                <svg className="icon icon-angle-down"><use xlinkHref="#icon-angle-down"></use></svg>
              </button>
              <ul className={`dropdown-menu dropdown-menu-right ${isUserMenuOpen ? 'show' : ''}`}>
                <li><a className="dropdown-item" href="/logout" onClick={(e) => { e.preventDefault(); if (window.onAppLogout) window.onAppLogout(); }}>Logout</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="order-3 col flex-grow-0 d-flex justify-content-end d-lg-none p-0">
          <button
            className="navbar-toggler"
            onClick={toggleMobileMenu}
            type="button"
            aria-expanded={isMobileMenuOpen}
          >
            <svg className="icon icon-menu"><use xlinkHref="#icon-menu"></use></svg>
          </button>
        </div>
      </nav>
    </>
  );
};

export default Header;