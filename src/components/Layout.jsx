import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Avatar } from './UI';

const NAV_PATIENT = [
  { section: 'Principal', items: [
    { path: '/dashboard', icon: '🏠', label: 'Tableau de bord' },
    { path: '/profile', icon: '👤', label: 'Mon dossier médical' },
    { path: '/documents', icon: '📄', label: 'Mes documents' },
    { path: '/reminders', icon: '⏰', label: 'Mes rappels', badge: '3' },
  ]},
  { section: 'Santé', items: [
    { path: '/recommendations', icon: '🧠', label: 'Recommandations IA' },
    { path: '/alerts', icon: '🔔', label: 'Mes alertes', badge: '2' },
    { path: '/history', icon: '📋', label: 'Historique médical' },
  ]},
  { section: 'Compte', items: [
    { path: '/settings', icon: '⚙️', label: 'Paramètres' },
  ]},
];

const NAV_DOCTOR = [
  { section: 'Principal', items: [
    { path: '/dashboard', icon: '🏠', label: 'Tableau de bord' },
    { path: '/patients', icon: '👥', label: 'Mes patients', badge: '247' },
  ]},
  { section: 'Outils IA', items: [
    { path: '/scan', icon: '📸', label: 'Scanner document' },
    { path: '/alerts', icon: '🔔', label: 'Alertes', badge: '5' },
    { path: '/recommendations', icon: '🧠', label: 'Recommandations ML' },
  ]},
  { section: 'Compte', items: [
    { path: '/settings', icon: '⚙️', label: 'Paramètres' },
  ]},
];

const NAV_ADMIN = [
  { section: 'Administration', items: [
    { path: '/dashboard', icon: '🏠', label: 'Tableau de bord' },
    { path: '/patients', icon: '👥', label: 'Tous les patients' },
    { path: '/alerts', icon: '🔔', label: 'Alertes système', badge: '5' },
    { path: '/settings', icon: '⚙️', label: 'Paramètres' },
  ]},
];

export function Sidebar({ collapsed, onToggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navConfig = user?.role === 'doctor' ? NAV_DOCTOR : user?.role === 'admin' ? NAV_ADMIN : NAV_PATIENT;
  const w = collapsed ? 72 : 256;

  return (
    <aside style={{
      position: 'fixed', left: 0, top: 0, bottom: 0, width: w,
      background: 'var(--white)', borderRight: '1.5px solid #E8F8F1',
      display: 'flex', flexDirection: 'column', zIndex: 200,
      boxShadow: '4px 0 24px rgba(46,204,143,0.07)',
      transition: 'width 0.3s ease', overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{ padding: collapsed ? '20px 16px' : '24px 20px', borderBottom: '1.5px solid #E8F8F1', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 900, color: 'var(--green-dark)', lineHeight: 1 }}>
              Health<span style={{ color: 'var(--coral)' }}>Guard</span> <span style={{ color: 'var(--green)' }}>AI</span>
            </div>
            <div style={{ fontSize: '0.62rem', color: 'var(--gray-400)', marginTop: '3px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Plateforme médicale</div>
          </div>
        )}
        {collapsed && <div style={{ fontSize: '1.5rem' }}>🏥</div>}
        <button onClick={onToggle} style={{ border: 'none', background: 'var(--green-light)', borderRadius: '8px', width: 28, height: 28, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', color: 'var(--green-dark)', flexShrink: 0 }}>
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
        {navConfig.map(section => (
          <div key={section.section}>
            {!collapsed && <div style={{ fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gray-400)', padding: '10px 10px 5px', fontWeight: 600 }}>{section.section}</div>}
            {section.items.map(item => {
              const active = location.pathname === item.path;
              return (
                <button key={item.path} onClick={() => navigate(item.path)} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: collapsed ? '10px 12px' : '10px 12px',
                  borderRadius: '10px', cursor: 'pointer', border: 'none',
                  background: active ? 'var(--green-light)' : 'transparent',
                  color: active ? 'var(--green-dark)' : 'var(--gray-500)',
                  fontWeight: active ? 600 : 500, fontSize: '0.875rem',
                  width: '100%', textAlign: 'left', marginBottom: '2px',
                  transition: 'all 0.15s', fontFamily: 'var(--font-body)',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  position: 'relative',
                }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'var(--green-light)'; e.currentTarget.style.color = 'var(--green-dark)'; }}}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--gray-500)'; }}}>
                  <div style={{ width: 32, height: 32, borderRadius: '8px', background: active ? 'var(--green)' : 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0, transition: 'all 0.2s' }}>{item.icon}</div>
                  {!collapsed && <span style={{ flex: 1 }}>{item.label}</span>}
                  {!collapsed && item.badge && <span style={{ background: 'var(--coral)', color: 'white', fontSize: '0.62rem', fontWeight: 700, padding: '2px 7px', borderRadius: '20px' }}>{item.badge}</span>}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User Card */}
      <div style={{ margin: '8px', padding: collapsed ? '12px 8px' : '14px', background: 'linear-gradient(135deg, var(--green-light), #F0FDF8)', borderRadius: '12px', border: '1.5px solid #C8F5E4' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Avatar initials={user?.avatar} size={36} />
          {!collapsed && (
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-800)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--gray-500)' }}>{user?.role === 'doctor' ? `${user.specialty}` : user?.role === 'admin' ? 'Administrateur' : 'Patient'}</div>
            </div>
          )}
          {!collapsed && (
            <button onClick={logout} title="Déconnexion" style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '1rem', color: 'var(--gray-400)', padding: '4px' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--coral)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--gray-400)'}>🚪</button>
          )}
        </div>
      </div>
    </aside>
  );
}

export function Topbar({ title, actions, sidebarWidth }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <header style={{
      position: 'fixed', top: 0, left: sidebarWidth, right: 0, height: 'var(--topbar-h)',
      background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)',
      borderBottom: '1.5px solid #E8F8F1', zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 28px', transition: 'left 0.3s ease',
    }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--gray-800)' }}>{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {actions}
        <button onClick={() => navigate('/alerts')} style={{ position: 'relative', border: 'none', background: 'var(--coral-light)', borderRadius: '50%', width: 38, height: 38, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>
          🔔
          <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, background: 'var(--coral)', borderRadius: '50%', border: '2px solid white' }} />
        </button>
        <Avatar initials={user?.avatar} size={36} />
      </div>
    </header>
  );
}

export function Layout({ children, title, actions }) {
  const [collapsed, setCollapsed] = useState(false);
  const sw = collapsed ? 72 : 256;
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
      <div style={{ marginLeft: sw, transition: 'margin-left 0.3s ease' }}>
        <Topbar title={title} actions={actions} sidebarWidth={sw} />
        <main style={{ padding: '88px 28px 28px', maxWidth: '1400px' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
