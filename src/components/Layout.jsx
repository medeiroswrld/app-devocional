import { Outlet, NavLink } from 'react-router-dom';
import { Home, BookOpen, Heart, BookText, TrendingUp, Users } from 'lucide-react';

export default function Layout() {
  const navItems = [
    { to: '/', icon: <Home size={22} />, label: 'Início' },
    { to: '/devocional', icon: <BookOpen size={22} />, label: 'Devocional' },
    { to: '/oracoes', icon: <Heart size={22} />, label: 'Orações' },
    { to: '/diario', icon: <BookText size={22} />, label: 'Diário' },
    { to: '/progresso', icon: <TrendingUp size={22} />, label: 'Progresso' },
    { to: '/comunidade', icon: <Users size={22} />, label: 'Comunidade' },
  ];

  return (
    <>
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
