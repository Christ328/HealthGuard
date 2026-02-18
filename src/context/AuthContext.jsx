import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const ROLES = { PATIENT: 'patient', DOCTOR: 'doctor', ADMIN: 'admin' };

const MOCK_USERS = [
  {
    id: 'u1', role: ROLES.PATIENT, phone: '+229 97 45 62 11', password: 'Patient2026!',
    name: 'Aïcha Soro', avatar: 'AS', age: 34, gender: 'Féminin',
    city: 'Cotonou', country: 'Bénin',
    bloodType: 'O+', electrophoresis: 'HbAS',
    allergies: ['Pénicilline'],
    conditions: ['Cancer du sein (Stade II)', 'Trait drépanocytaire'],
    medications: [
      { name: 'Tamoxifène', dose: '20mg', frequency: '1x/jour', time: 'Matin' },
      { name: 'Doxorubicine', dose: 'IV', frequency: 'Chimio Cycle 4', time: 'Hôpital' },
      { name: 'Ondansétron', dose: '8mg', frequency: 'Si nausées', time: 'Au besoin' },
    ],
    reminders: [
      { id: 'r1', type: 'medication', title: 'Tamoxifène 20mg', time: '08:00', frequency: 'Quotidien', color: 'green' },
      { id: 'r2', type: 'appointment', title: 'Chimio Cycle 5 — CNHU', time: '09:00', date: '23 Fév 2026', color: 'coral' },
      { id: 'r3', type: 'exam', title: 'Contrôle CA 15-3', time: '07:00', date: '01 Mar 2026', color: 'gold' },
      { id: 'r4', type: 'advice', title: 'Conseil hydratation', time: 'Quotidien', color: 'teal' },
    ],
    documents: [
      { id: 'd1', type: 'Groupe sanguin', date: '10 Jan 2026', lab: 'Labo Central Cotonou', values: { 'Groupe sanguin': 'O+' } },
      { id: 'd2', type: 'Électrophorèse', date: '10 Jan 2026', lab: 'Labo Central Cotonou', values: { 'HbA': '55%', 'HbS': '40%', 'HbF': '5%' } },
      { id: 'd3', type: 'CA 15-3', date: '05 Fév 2026', lab: 'CHU Cotonou', values: { 'CA 15-3': '38 U/mL' } },
      { id: 'd4', type: 'NFS', date: '20 Jan 2026', lab: 'Labo Central', values: { 'Hémoglobine': '11.2 g/dL', 'Leucocytes': '4200/mm³' } },
    ],
    history: [
      { date: '18 Fév 2026', title: 'Fièvre 38.7°C post-chimio', doctor: 'Dr. Akpé', type: 'urgent' },
      { date: '05 Fév 2026', title: 'Contrôle CA 15-3: 38 U/mL', doctor: 'Dr. Osseni', type: 'info' },
      { date: '20 Jan 2026', title: 'Chimio Cycle 3 sans incident', doctor: 'Dr. Osseni', type: 'good' },
      { date: '15 Jan 2026', title: 'Mammographie de contrôle', doctor: 'Dr. Osseni', type: 'good' },
      { date: '12 Jan 2025', title: 'Diagnostic Cancer du sein St.II', doctor: 'Dr. Osseni', type: 'warning' },
    ],
    mlAlerts: [
      { type: 'urgent', title: 'Aplasie fébrile suspectée', body: 'Fièvre 38.7°C pendant chimio. Consultation urgente requise dans les 2h.' },
      { type: 'warning', title: 'Bilan NFS requis', body: 'Prochain cycle chimio dans 5 jours. S\'assurer que le bilan NFS est à jour.' },
      { type: 'info', title: 'Alerte familiale envoyée', body: 'Antécédents familiaux BRCA détectés. Sœur Mariam SORO notifiée pour dépistage.' },
    ],
    recommendations: {
      nutrition: ['Antioxydants : papayes, carottes, tomates, goyaves', 'Oméga-3 : sardines, maquereau, noix', 'Légumes crucifères : chou, brocoli', 'Hydratation : 2L d\'eau minimum/jour'],
      avoid: ['Alcool et tabac', 'Graisses saturées et charcuteries', 'Compléments non validés par l\'oncologue', 'Sucres raffinés en excès'],
      alerts: ['Fièvre >38°C pendant chimio = URGENCE', 'Gonflement du bras = lymphœdème', 'Ne pas arrêter le Tamoxifène', 'Signaler toute douleur osseuse'],
      lifestyle: ['Repos suffisant entre les cycles', 'Activité physique douce autorisée', 'Gestion du stress recommandée', 'Support psychologique disponible'],
    },
    compliance: { tamoxifene: 96, chimio: 100, controles: 78 },
  },
  {
    id: 'u2', role: ROLES.DOCTOR, phone: '+229 96 11 22 33', password: 'Medecin2026!',
    name: 'Dr. Roméo Akpé', avatar: 'RA', specialty: 'Médecine générale',
    hospital: 'CNHU Cotonou', level: 2,
    city: 'Cotonou', country: 'Bénin',
  },
  {
    id: 'u3', role: ROLES.ADMIN, phone: '+229 95 00 11 22', password: 'Admin2026!',
    name: 'Admin Système', avatar: 'AD',
    city: 'Cotonou', country: 'Bénin',
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('hg_user');
    if (saved) setUser(JSON.parse(saved));
    setLoading(false);
  }, []);

  const login = (phone, password) => {
    const found = MOCK_USERS.find(u => u.phone === phone && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem('hg_user', JSON.stringify(found));
      return { success: true, user: found };
    }
    return { success: false, error: 'Numéro ou mot de passe incorrect' };
  };

  const register = (data) => {
    const newUser = {
      id: 'u' + Date.now(),
      role: ROLES.PATIENT,
      ...data,
      avatar: data.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
      conditions: [], medications: [], reminders: [], documents: [], history: [],
      mlAlerts: [], recommendations: { nutrition: [], avoid: [], alerts: [], lifestyle: [] },
      compliance: { tamoxifene: 0, chimio: 0, controles: 0 },
      allergies: [],
    };
    setUser(newUser);
    localStorage.setItem('hg_user', JSON.stringify(newUser));
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hg_user');
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('hg_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser, MOCK_USERS }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export { MOCK_USERS };
