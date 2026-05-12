import { Outlet, NavLink } from 'react-router-dom';
import { Home, BookOpen, Heart, BookText, TrendingUp, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function Layout() {
  const { t } = useLanguage();

  const navItems = [
    { to: '/', icon: <Home size={22} />, label: t('nav.home') },
    { to: '/devocional', icon: <BookOpen size={22} />, label: t('nav.devotional') },
    { to: '/oracoes', icon: <Heart size={22} />, label: t('nav.prayers') },
    { to: '/diario', icon: <BookText size={22} />, label: t('nav.journal') },
    { to: '/progresso', icon: <TrendingUp size={22} />, label: t('nav.progress') },
    { to: '/comunidade', icon: <Users size={22} />, label: t('nav.community') },
  ];

  return (
    <>
      <div style={{
        position: 'fixed',
        top: '0.75rem',
        right: '1rem',
        zIndex: 9000,
      }}>
        <LanguageSelector />
      </div>

      <main className="page-container">
        <Outlet />
      </main>

      <nav className="bottom-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            end={item.to === '/'}
          >
            <div className="nav-icon">{item.icon}</div>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
