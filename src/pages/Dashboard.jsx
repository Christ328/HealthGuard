import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, MOCK_USERS } from '../context/AuthContext';
import { Layout } from '../components/Layout';
import { Card, StatCard, AlertItem, Avatar, Badge, Btn, ProgressBar } from '../components/UI';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const healthData = [
  { month: 'Sep', tension: 118, glycemie: 5.2 },
  { month: 'Oct', tension: 122, glycemie: 5.0 },
  { month: 'Nov', tension: 115, glycemie: 4.9 },
  { month: 'Déc', tension: 119, glycemie: 5.1 },
  { month: 'Jan', tension: 116, glycemie: 4.8 },
  { month: 'Fév', tension: 118, glycemie: 4.8 },
];

const COLORS = ['var(--green)', 'var(--coral)', 'var(--gold)', 'var(--teal)'];

function PatientDashboard({ user }) {
  const navigate = useNavigate();
  const compliance = [
    { name: 'Chimio', value: 100 }, { name: 'Tamox.', value: 96 },
    { name: 'Contrôles', value: 78 }, { name: 'Rappels', value: 88 },
  ];
  return (
    <div>
      {/* Welcome */}
      <div className="fade-up" style={{ background: 'linear-gradient(135deg, var(--green), var(--green-dark), var(--teal))', borderRadius: '20px', padding: '28px 32px', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -30, top: -30, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.07)' }} />
        <div>
          <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', marginBottom: '6px' }}>Bonjour 👋</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'white', marginBottom: '8px' }}>{user.name}</div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {user.conditions?.map(c => <Badge key={c} color={c.includes('Cancer') ? 'coral' : 'green'} size="sm">{c.includes('Cancer') ? '🎗️' : '🏥'} {c}</Badge>)}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Btn variant="gold" onClick={() => navigate('/profile')}>Voir mon dossier</Btn>
          <Btn style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', boxShadow: 'none' }} onClick={() => navigate('/scan')}>📸 Scanner</Btn>
        </div>
      </div>

      {/* ML Alerts */}
      {user.mlAlerts?.length > 0 && (
        <div className="fade-up delay-1" style={{ marginBottom: '24px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>🧠 Alertes IA actives</h3>
          {user.mlAlerts.map((a, i) => <AlertItem key={i} type={a.type} title={a.title} body={a.body} />)}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatCard icon="💊" value={user.medications?.length || 0} label="Médicaments actifs" color="green" delay={1} />
        <StatCard icon="📄" value={user.documents?.length || 0} label="Documents scannés" color="teal" delay={2} />
        <StatCard icon="⏰" value={user.reminders?.length || 0} label="Rappels actifs" color="gold" delay={3} />
        <StatCard icon="🔔" value={user.mlAlerts?.length || 0} label="Alertes IA" color="coral" delay={4} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Health chart */}
        <Card className="fade-up delay-2">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>📊 Évolution des constantes vitales</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={healthData}>
              <defs>
                <linearGradient id="gTension" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--green)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--green)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gGlycemie" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--coral)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--coral)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--gray-400)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--gray-400)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '10px', border: '1px solid var(--green-mid)', fontSize: '0.8rem' }} />
              <Area type="monotone" dataKey="tension" stroke="var(--green)" strokeWidth={2} fill="url(#gTension)" name="Tension (mmHg)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Compliance pie */}
        <Card className="fade-up delay-3">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>🎯 Observance</h3>
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={compliance} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                {compliance.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ fontSize: '0.8rem', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {compliance.map((c, i) => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS[i % COLORS.length], flexShrink: 0 }} />
                <span style={{ flex: 1, color: 'var(--gray-500)' }}>{c.name}</span>
                <strong style={{ color: 'var(--gray-700)' }}>{c.value}%</strong>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Reminders & Medications */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <Card>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '14px' }}>⏰ Prochains rappels</h3>
          {user.reminders?.slice(0, 4).map(r => (
            <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: r.color === 'coral' ? 'var(--coral-light)' : r.color === 'gold' ? 'var(--gold-light)' : 'var(--green-light)', borderRadius: '10px', marginBottom: '8px' }}>
              <div style={{ width: 36, height: 36, borderRadius: '8px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>{r.type === 'medication' ? '💊' : r.type === 'appointment' ? '📅' : r.type === 'exam' ? '🩸' : '💡'}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-800)' }}>{r.title}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--gray-500)' }}>{r.date || r.frequency} · {r.time}</div>
              </div>
            </div>
          ))}
          <Btn variant="outline" size="sm" onClick={() => navigate('/reminders')} style={{ width: '100%', marginTop: '8px' }}>Voir tous les rappels →</Btn>
        </Card>

        <Card>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '14px' }}>💊 Médicaments en cours</h3>
          {user.medications?.map((m, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: 'var(--gray-50)', borderRadius: '10px', marginBottom: '8px' }}>
              <div style={{ width: 36, height: 36, borderRadius: '8px', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>💊</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--gray-800)' }}>{m.name}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--gray-500)' }}>{m.dose} · {m.frequency}</div>
              </div>
              <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--green-dark)', background: 'var(--green-light)', padding: '3px 8px', borderRadius: '20px' }}>{m.time}</span>
            </div>
          ))}
          <Btn variant="outline" size="sm" onClick={() => navigate('/profile')} style={{ width: '100%', marginTop: '8px' }}>Voir le dossier complet →</Btn>
        </Card>
      </div>
    </div>
  );
}

function DoctorDashboard({ user }) {
  const navigate = useNavigate();
  const patients = MOCK_USERS.filter(u => u.role === 'patient');
  const statusColors = { urgent: 'coral', warning: 'gold', stable: 'green' };

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatCard icon="👥" value="247" label="Patients enregistrés" change="↑ +12 ce mois" changeUp color="green" delay={1} />
        <StatCard icon="🔔" value="5" label="Alertes actives" change="⚠ 2 urgences" color="coral" delay={2} />
        <StatCard icon="📅" value="18" label="Consultations aujourd'hui" change="↑ +3 vs hier" changeUp color="gold" delay={3} />
        <StatCard icon="🧠" value="94%" label="Observance globale" change="↑ +6% ce mois" changeUp color="teal" delay={4} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>🚨 Alertes récentes</h3>
            <Btn variant="ghost" size="sm" onClick={() => navigate('/alerts')}>Voir toutes →</Btn>
          </div>
          {[
            { type: 'urgent', title: 'Aplasie fébrile — Aïcha SORO', body: 'Fièvre 38.7°C pendant chimio. Consultation urgente requise.', meta: '🎗️ Cancer · Il y a 3h' },
            { type: 'urgent', title: 'Interaction médicamenteuse — Fatou DIALLO', body: 'Aspirine + ARV incompatibles. Prescription suspendue automatiquement.', meta: 'VIH · Il y a 8 min' },
            { type: 'warning', title: 'HbA1c en retard — Kofi MENSAH', body: 'Contrôle glycémique en retard de 3 semaines.', meta: 'Diabète · Il y a 2h' },
          ].map((a, i) => <AlertItem key={i} {...a} />)}
        </Card>

        <Card>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '14px' }}>📅 Consultations du jour</h3>
          {[
            { name: 'Aïcha SORO', type: 'Chimio Cycle 4 🎗️', time: '10:30', avatar: 'AS' },
            { name: 'Fatou DIALLO', type: 'Suivi ARV', time: '09:00', avatar: 'FD' },
            { name: 'Kofi MENSAH', type: 'Contrôle diabète', time: '14:00', avatar: 'KM' },
            { name: 'Marie AKPOVI', type: 'Hypertension', time: '15:30', avatar: 'MA' },
          ].map(appt => (
            <div key={appt.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0', borderBottom: '1px solid var(--gray-100)' }}>
              <Avatar initials={appt.avatar} size={34} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-800)' }}>{appt.name}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>{appt.type}</div>
              </div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--green-dark)' }}>{appt.time}</span>
            </div>
          ))}
        </Card>
      </div>

      {/* Patient list */}
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700 }}>👥 Patients récents</h3>
          <Btn variant="primary" size="sm" onClick={() => navigate('/patients')}>Voir tous les patients</Btn>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {[
            { n: 'Aïcha SORO', cond: 'Cancer du sein · 34 ans', av: 'AS', status: 'urgent', path: '/profile' },
            { n: 'Fatou DIALLO', cond: 'VIH · Diabète · 41 ans', av: 'FD', status: 'warning', path: '/patients' },
            { n: 'Kofi MENSAH', cond: 'Diabète type 2 · 58 ans', av: 'KM', status: 'warning', path: '/patients' },
            { n: 'Marie AKPOVI', cond: 'Hypertension · 52 ans', av: 'MA', status: 'stable', path: '/patients' },
            { n: 'Rose GBESSI', cond: 'Drépanocytose HbSS · 23 ans', av: 'RG', status: 'warning', path: '/patients' },
            { n: 'Jules AHOUNOU', cond: 'Suivi vaccinal · 8 ans', av: 'JA', status: 'stable', path: '/patients' },
          ].map(p => (
            <div key={p.n} onClick={() => navigate(p.path)} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: '10px', cursor: 'pointer', border: '1.5px solid var(--gray-100)', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--green-light)'; e.currentTarget.style.borderColor = 'var(--green)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--gray-100)'; }}>
              <Avatar initials={p.av} size={36} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--gray-800)' }}>{p.n}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>{p.cond}</div>
              </div>
              <Badge color={statusColors[p.status]}>{p.status === 'urgent' ? '🚨 Urgent' : p.status === 'warning' ? '⚠ Surveiller' : '✓ Stable'}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <Layout title={`Tableau de bord`}>
      {user.role === 'patient' ? <PatientDashboard user={user} /> : <DoctorDashboard user={user} />}
    </Layout>
  );
}
