import React from 'react';

/* ============ BUTTON ============ */
export function Btn({ children, variant = 'primary', size = 'md', onClick, disabled, type = 'button', fullWidth, style }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    gap: '8px', borderRadius: '10px', fontFamily: 'var(--font-body)',
    fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none', transition: 'all 0.2s', whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : undefined,
    opacity: disabled ? 0.6 : 1,
    ...(size === 'sm' ? { padding: '7px 14px', fontSize: '0.8rem' } :
        size === 'lg' ? { padding: '14px 28px', fontSize: '1rem' } :
        { padding: '10px 20px', fontSize: '0.875rem' }),
    ...(variant === 'primary' ? {
      background: 'linear-gradient(135deg, var(--green), var(--green-dark))',
      color: 'white', boxShadow: '0 4px 16px rgba(46,204,143,0.35)',
    } : variant === 'coral' ? {
      background: 'linear-gradient(135deg, var(--coral), var(--coral-dark))',
      color: 'white', boxShadow: '0 4px 16px rgba(255,107,107,0.3)',
    } : variant === 'gold' ? {
      background: 'linear-gradient(135deg, var(--gold), #E8941A)',
      color: 'white', boxShadow: '0 4px 16px rgba(244,168,67,0.3)',
    } : variant === 'outline' ? {
      background: 'transparent', color: 'var(--green-dark)',
      border: '1.5px solid var(--green)', boxShadow: 'none',
    } : variant === 'ghost' ? {
      background: 'transparent', color: 'var(--gray-600)',
      boxShadow: 'none',
    } : variant === 'danger' ? {
      background: 'var(--coral-light)', color: 'var(--coral-dark)',
      border: '1.5px solid var(--coral)', boxShadow: 'none',
    } : {}),
    ...style,
  };
  return (
    <button style={base} onClick={onClick} disabled={disabled} type={type}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}>
      {children}
    </button>
  );
}

/* ============ CARD ============ */
export function Card({ children, style, onClick, hover }) {
  return (
    <div style={{
      background: 'var(--white)', borderRadius: 'var(--radius)',
      padding: '22px', boxShadow: 'var(--shadow)',
      border: '1.5px solid #E8F8F1',
      cursor: onClick ? 'pointer' : undefined,
      transition: 'all 0.2s',
      ...style,
    }}
    onClick={onClick}
    onMouseEnter={e => { if (hover || onClick) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}}
    onMouseLeave={e => { if (hover || onClick) { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}}>
      {children}
    </div>
  );
}

/* ============ INPUT ============ */
export function Input({ label, hint, type = 'text', value, onChange, placeholder, required, icon, style }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <div style={{ marginBottom: '16px', ...style }}>
      {label && <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--gray-600)', marginBottom: '6px' }}>
        {label}{required && <span style={{ color: 'var(--coral)' }}> *</span>}
      </label>}
      <div style={{ position: 'relative' }}>
        {icon && <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '1rem' }}>{icon}</span>}
        <input
          type={type} value={value} onChange={onChange} placeholder={placeholder}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{
            width: '100%', padding: icon ? '11px 14px 11px 38px' : '11px 14px',
            border: `1.5px solid ${focused ? 'var(--green)' : 'var(--gray-200)'}`,
            borderRadius: '10px', fontSize: '0.9rem',
            fontFamily: 'var(--font-body)', color: 'var(--gray-800)',
            outline: 'none', transition: 'all 0.2s', background: 'var(--white)',
            boxShadow: focused ? '0 0 0 3px rgba(46,204,143,0.12)' : 'none',
          }}
        />
      </div>
      {hint && <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginTop: '4px' }}>{hint}</div>}
    </div>
  );
}

/* ============ SELECT ============ */
export function Select({ label, value, onChange, options, style }) {
  return (
    <div style={{ marginBottom: '16px', ...style }}>
      {label && <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--gray-600)', marginBottom: '6px' }}>{label}</label>}
      <select value={value} onChange={onChange} style={{
        width: '100%', padding: '11px 14px', border: '1.5px solid var(--gray-200)',
        borderRadius: '10px', fontSize: '0.9rem', fontFamily: 'var(--font-body)',
        color: 'var(--gray-800)', outline: 'none', background: 'var(--white)', cursor: 'pointer',
      }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

/* ============ BADGE ============ */
export function Badge({ children, color = 'green', size = 'sm' }) {
  const colors = {
    green: { bg: 'var(--green-light)', color: 'var(--green-deep)' },
    coral: { bg: 'var(--coral-light)', color: 'var(--coral-dark)' },
    gold: { bg: 'var(--gold-light)', color: '#92400E' },
    pink: { bg: 'var(--pink-light)', color: '#BE185D' },
    teal: { bg: 'var(--teal-light)', color: '#0F766E' },
    gray: { bg: 'var(--gray-100)', color: 'var(--gray-600)' },
  };
  const c = colors[color] || colors.green;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      background: c.bg, color: c.color,
      padding: size === 'sm' ? '3px 10px' : '5px 14px',
      borderRadius: '20px', fontSize: size === 'sm' ? '0.7rem' : '0.8rem',
      fontWeight: 700, whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

/* ============ AVATAR ============ */
export function Avatar({ initials, gradient, size = 40 }) {
  const gradients = [
    'linear-gradient(135deg,#FF6B9D,#FF8FAD)',
    'linear-gradient(135deg,var(--gold),#F59E0B)',
    'linear-gradient(135deg,var(--green),var(--green-dark))',
    'linear-gradient(135deg,#A78BFA,#7C3AED)',
    'linear-gradient(135deg,#FB923C,#EA580C)',
    'linear-gradient(135deg,#34D399,#059669)',
    'linear-gradient(135deg,var(--teal),#0891B2)',
  ];
  const g = gradient || gradients[(initials?.charCodeAt(0) || 0) % gradients.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: g, display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'white', fontWeight: 700, fontSize: size * 0.34,
      flexShrink: 0, userSelect: 'none',
    }}>{initials}</div>
  );
}

/* ============ SECTION TITLE ============ */
export function SectionTitle({ children }) {
  return (
    <h2 style={{
      fontFamily: 'var(--font-display)', fontSize: '1.5rem',
      fontWeight: 700, color: 'var(--gray-800)', marginBottom: '20px',
    }}>{children}</h2>
  );
}

/* ============ STAT CARD ============ */
export function StatCard({ icon, value, label, change, changeUp, color = 'green', delay }) {
  const colors = {
    green: { bg: 'var(--green-light)', icon: 'var(--green-dark)' },
    coral: { bg: 'var(--coral-light)', icon: 'var(--coral-dark)' },
    gold: { bg: 'var(--gold-light)', icon: '#92400E' },
    teal: { bg: 'var(--teal-light)', icon: '#0F766E' },
  };
  const c = colors[color] || colors.green;
  return (
    <div className={`fade-up delay-${delay || 1}`} style={{
      background: 'var(--white)', borderRadius: 'var(--radius)', padding: '20px',
      boxShadow: 'var(--shadow)', border: '1.5px solid #E8F8F1',
      transition: 'all 0.2s',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}>
      <div style={{ width: 44, height: 44, borderRadius: '12px', background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '12px' }}>{icon}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{value}</div>
      <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginTop: '4px' }}>{label}</div>
      {change && <div style={{ fontSize: '0.75rem', fontWeight: 600, color: changeUp ? 'var(--green-dark)' : 'var(--coral)', marginTop: '8px' }}>{change}</div>}
    </div>
  );
}

/* ============ PROGRESS BAR ============ */
export function ProgressBar({ value, color = 'green', label, sublabel }) {
  const colors = { green: 'var(--green)', coral: 'var(--coral)', gold: 'var(--gold)' };
  return (
    <div style={{ marginBottom: '14px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--gray-600)' }}>{label}</span>
        <strong style={{ fontSize: '0.85rem', color: colors[color] || colors.green }}>{value}%</strong>
      </div>
      {sublabel && <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginBottom: '4px' }}>{sublabel}</div>}
      <div style={{ height: '8px', background: 'var(--gray-100)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${value}%`, borderRadius: '4px', background: `linear-gradient(90deg, ${colors[color]}, ${color === 'green' ? 'var(--green-dark)' : color === 'coral' ? 'var(--coral-dark)' : '#E8941A'})`, transition: 'width 1s ease' }} />
      </div>
    </div>
  );
}

/* ============ ALERT ITEM ============ */
export function AlertItem({ type, title, body, meta }) {
  const types = {
    urgent: { border: 'var(--coral)', bg: 'var(--coral-light)', icon: '🚨' },
    warning: { border: 'var(--gold)', bg: 'var(--gold-light)', icon: '⚠️' },
    info: { border: 'var(--green)', bg: 'var(--green-light)', icon: 'ℹ️' },
  };
  const t = types[type] || types.info;
  return (
    <div style={{
      display: 'flex', gap: '14px', padding: '16px',
      background: 'var(--white)', borderRadius: 'var(--radius)',
      borderLeft: `4px solid ${t.border}`, marginBottom: '10px',
      boxShadow: 'var(--shadow-sm)', transition: 'all 0.2s',
    }}
    onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
    onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}>
      <div style={{ width: 42, height: 42, borderRadius: '10px', background: t.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{t.icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--gray-800)', marginBottom: '4px' }}>{title}</div>
        <div style={{ fontSize: '0.82rem', color: 'var(--gray-600)', lineHeight: 1.5 }}>{body}</div>
        {meta && <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginTop: '6px' }}>{meta}</div>}
      </div>
    </div>
  );
}

/* ============ TABS ============ */
export function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: '4px', background: 'var(--gray-100)', padding: '4px', borderRadius: '10px', width: 'fit-content', marginBottom: '20px' }}>
      {tabs.map(tab => (
        <button key={tab.id} onClick={() => onChange(tab.id)} style={{
          padding: '8px 18px', borderRadius: '7px', fontSize: '0.82rem', fontWeight: 600,
          border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--font-body)',
          background: active === tab.id ? 'var(--white)' : 'transparent',
          color: active === tab.id ? 'var(--green-dark)' : 'var(--gray-500)',
          boxShadow: active === tab.id ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
        }}>{tab.label}</button>
      ))}
    </div>
  );
}

/* ============ MODAL ============ */
export function Modal({ open, onClose, title, children, width = 520 }) {
  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000, padding: '20px', backdropFilter: 'blur(4px)',
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="fade-up" style={{
        background: 'var(--white)', borderRadius: 'var(--radius-lg)',
        padding: '28px', width: '100%', maxWidth: width,
        maxHeight: '90vh', overflowY: 'auto',
        boxShadow: '0 24px 80px rgba(0,0,0,0.18)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700 }}>{title}</h3>
          <button onClick={onClose} style={{ border: 'none', background: 'var(--gray-100)', borderRadius: '8px', width: 32, height: 32, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ============ SPINNER ============ */
export function Spinner({ size = 24 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      border: `3px solid var(--green-light)`,
      borderTop: `3px solid var(--green)`,
      animation: 'spin 0.8s linear infinite',
    }} />
  );
}

/* ============ EMPTY STATE ============ */
export function EmptyState({ icon, title, subtitle, action }) {
  return (
    <div style={{ textAlign: 'center', padding: '48px 20px' }}>
      <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{icon}</div>
      <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '8px' }}>{title}</div>
      <div style={{ fontSize: '0.85rem', color: 'var(--gray-400)', marginBottom: '20px' }}>{subtitle}</div>
      {action}
    </div>
  );
}

/* ============ INFO ROW ============ */
export function InfoRow({ label, value, critical, good }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.85rem' }}>
      <span style={{ color: 'var(--gray-500)', fontWeight: 500 }}>{label}</span>
      <span style={{ fontWeight: 600, color: critical ? 'var(--coral)' : good ? 'var(--green-dark)' : 'var(--gray-800)' }}>{value}</span>
    </div>
  );
}
