import { NavLink } from 'react-router-dom';
import { ClockIcon, HistoryIcon, UserIcon } from './Icons';

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Navegação principal">
      <NavLink
        to="/ponto"
        className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
      >
        <ClockIcon size={22} />
        <span>Ponto</span>
      </NavLink>
      <NavLink
        to="/historico"
        className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
      >
        <HistoryIcon size={22} />
        <span>Histórico</span>
      </NavLink>
      <NavLink
        to="/perfil"
        className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
      >
        <UserIcon size={22} />
        <span>Perfil</span>
      </NavLink>
    </nav>
  );
}
