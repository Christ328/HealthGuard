import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, MOCK_USERS } from '../context/AuthContext';
import { Layout } from '../components/Layout';
import { Card, Btn, Badge, Avatar, Tabs, Modal, Input, InfoRow, AlertItem, ProgressBar, EmptyState, StatCard } from '../components/UI';

/* ============================================================
   PATIENT PROFILE PAGE
============================================================ */
export function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('medical');
  const [editModal, setEditModal] = useState(false);
  const [addMedModal, setAddMedModal] = useState(false);
  const [newMed, setNewMed] = useState({ name: '', dose: '', frequency: '', time: '' });
  const [editForm, setEditForm] = useState({ name: user?.name, city: user?.city, age: user?.age });

  const tabList = [
    { id: 'medical', label: '🏥 Infos médicales' },
    { id: 'medications', label: '💊 Médicaments' },
    { id: 'history', label: '📋 Historique' },
    { id: 'documents', label: '📄 Documents' },
  ];

  const handleSaveProfile = () => {
    updateUser(editForm);
    setEditModal(false);
  };

  const handleAddMed = () => {
    const meds = [...(user.medications || []), newMed];
    updateUser({ medications: meds });
    setAddMedModal(false);
    setNewMed({ name: '', dose: '', frequency: '', time: '' });
  };

  return (
    <Layout title="Mon dossier médical" actions={<Btn size="sm" onClick={() => setEditModal(true)}>✏️ Modifier le profil</Btn>}>
      {/* Profile header */}
      <div className="fade-up" style={{ background: 'linear-gradient(135deg, var(--green), var(--green-dark), var(--teal))', borderRadius: '20px', padding: '28px 32px', marginBottom: '24px', display: 'flex', gap: '24px', alignItems: 'flex-start', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: -40, top: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <Avatar initials={user?.avatar} size={80} gradient="linear-gradient(135deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))" />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'white', marginBottom: '4px' }}>{user?.name}</div>
          <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', marginBottom: '12px' }}>
            {user?.age && `${user.age} ans · `}{user?.gender && `${user.gender} · `}{user?.city}{user?.country && `, ${user.country}`} · 📱 {user?.phone}
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {user?.bloodType && <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600 }}>🩸 {user.bloodType}</span>}
            {user?.electrophoresis && <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600 }}>{user.electrophoresis}</span>}
            {user?.allergies?.map(a => <span key={a} style={{ background: 'rgba(255,107,107,0.4)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600 }}>⚠️ Allergie: {a}</span>)}
            {user?.conditions?.map(c => <span key={c} style={{ background: 'rgba(255,107,107,0.35)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600 }}>{c.includes('Cancer') ? '🎗️' : '🏥'} {c}</span>)}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.72rem', marginBottom: '4px' }}>ID Patient</div>
          <div style={{ fontFamily: 'var(--font-display)', color: 'white', fontWeight: 700, fontSize: '1rem' }}>#HG-2026-{user?.id?.slice(-4) || '0001'}</div>
          <div style={{ marginTop: '12px', background: 'rgba(255,255,255,0.15)', borderRadius: '8px', padding: '10px', cursor: 'pointer', textAlign: 'center' }}>
            <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.7)', marginBottom: '4px' }}>QR Code d'urgence</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,8px)', gap: '2px', justifyContent: 'center' }}>
              {Array.from({length:16}).map((_,i)=><div key={i} style={{width:8,height:8,background:Math.random()>0.5?'white':'transparent',borderRadius:1}}/>)}
            </div>
          </div>
        </div>
      </div>

      {/* ML Alerts */}
      {user?.mlAlerts?.length > 0 && (
        <div className="fade-up delay-1" style={{ marginBottom: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '12px' }}>🧠 Alertes IA actives</h3>
          {user.mlAlerts.map((a, i) => <AlertItem key={i} {...a} />)}
        </div>
      )}

      <Tabs tabs={tabList} active={activeTab} onChange={setActiveTab} />

      {/* Medical Info Tab */}
      {activeTab === 'medical' && (
        <div className="fade-up" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
          <Card>
            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--green-dark)', fontWeight: 700, marginBottom: '12px', paddingBottom: '8px', borderBottom: '1.5px solid var(--green-light)' }}>Informations médicales</div>
            <InfoRow label="Groupe sanguin" value={user?.bloodType || '—'} good />
            <InfoRow label="Électrophorèse" value={user?.electrophoresis || '—'} />
            <InfoRow label="Allergies" value={user?.allergies?.join(', ') || 'Aucune connue'} critical={user?.allergies?.length > 0} />
            <InfoRow label="Âge" value={user?.age ? `${user.age} ans` : '—'} />
            <InfoRow label="Genre" value={user?.gender || '—'} />
          </Card>
          <Card>
            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--green-dark)', fontWeight: 700, marginBottom: '12px', paddingBottom: '8px', borderBottom: '1.5px solid var(--green-light)' }}>Maladies diagnostiquées</div>
            {user?.conditions?.length > 0 ? user.conditions.map(c => (
              <div key={c} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', borderBottom: '1px solid var(--gray-100)' }}>
                <span style={{ fontSize: '1.1rem' }}>{c.includes('Cancer') ? '🎗️' : c.includes('VIH') ? '🦠' : c.includes('Diabète') ? '🍬' : '🏥'}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--gray-700)', fontWeight: 500 }}>{c}</span>
              </div>
            )) : <div style={{ color: 'var(--gray-400)', fontSize: '0.85rem', padding: '16px 0', textAlign: 'center' }}>Aucune maladie enregistrée</div>}
          </Card>
          <Card>
            <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--green-dark)', fontWeight: 700, marginBottom: '12px', paddingBottom: '8px', borderBottom: '1.5px solid var(--green-light)' }}>Constantes (dernière mesure)</div>
            <InfoRow label="Tension artérielle" value="118/76 mmHg" good />
            <InfoRow label="Glycémie" value="4.8 mmol/L" good />
            <InfoRow label="Poids" value="62 kg" />
            <InfoRow label="Taille" value="1.65 m" />
            <InfoRow label="IMC" value="22.8 — Normal" good />
          </Card>
        </div>
      )}

      {/* Medications Tab */}
      {activeTab === 'medications' && (
        <div className="fade-up">
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px' }}>
            <Btn size="sm" onClick={() => setAddMedModal(true)}>+ Ajouter un médicament</Btn>
          </div>
          {user?.medications?.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {user.medications.map((m, i) => (
                <div key={i} style={{ background: 'var(--white)', borderRadius: '14px', padding: '18px', boxShadow: 'var(--shadow-sm)', border: '1.5px solid #E8F8F1', display: 'flex', gap: '14px' }}>
                  <div style={{ width: 48, height: 48, borderRadius: '12px', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>💊</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--gray-800)', marginBottom: '4px' }}>{m.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{m.dose} · {m.frequency}</div>
                    <Badge color="green" size="sm" style={{ marginTop: '8px' }}>⏰ {m.time}</Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : <EmptyState icon="💊" title="Aucun médicament enregistré" subtitle="Ajoutez vos médicaments pour recevoir des rappels automatiques" action={<Btn onClick={() => setAddMedModal(true)}>+ Ajouter un médicament</Btn>} />}
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div className="fade-up">
          {user?.history?.length > 0 ? user.history.map((h, i) => (
            <div key={i} style={{ display: 'flex', gap: '14px', padding: '14px', background: 'var(--white)', borderRadius: '12px', marginBottom: '10px', boxShadow: 'var(--shadow-sm)', border: '1.5px solid #E8F8F1' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: h.type === 'urgent' ? 'var(--coral)' : h.type === 'warning' ? 'var(--gold)' : 'var(--green)', marginTop: '5px', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--gray-800)' }}>{h.title}</span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>{h.date}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>👨‍⚕️ {h.doctor}</div>
              </div>
            </div>
          )) : <EmptyState icon="📋" title="Aucun historique" subtitle="Votre historique médical apparaîtra ici après les consultations" />}
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === 'documents' && (
        <div className="fade-up">
          {user?.documents?.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px' }}>
              {user.documents.map(d => (
                <Card key={d.id} hover>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <div style={{ width: 44, height: 44, borderRadius: '10px', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>📄</div>
                    <Badge color="green" size="sm">Scanné</Badge>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '4px' }}>{d.type}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginBottom: '12px' }}>{d.date} · {d.lab}</div>
                  {Object.entries(d.values).map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', padding: '4px 0', borderTop: '1px solid var(--gray-100)' }}>
                      <span style={{ color: 'var(--gray-500)' }}>{k}</span>
                      <strong style={{ color: 'var(--green-dark)' }}>{v}</strong>
                    </div>
                  ))}
                </Card>
              ))}
              <div onClick={() => {}} style={{ border: '2.5px dashed var(--green)', borderRadius: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 160, cursor: 'pointer', transition: 'all 0.2s', gap: '8px' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--green-light)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <div style={{ fontSize: '2rem' }}>➕</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--green-dark)' }}>Scanner un document</div>
              </div>
            </div>
          ) : <EmptyState icon="📄" title="Aucun document scanné" subtitle="Scannez vos résultats médicaux pour les stocker et les partager avec vos médecins" action={<Btn onClick={() => {}}>📸 Scanner un document</Btn>} />}
        </div>
      )}

      {/* Edit Modal */}
      <Modal open={editModal} onClose={() => setEditModal(false)} title="Modifier le profil">
        <Input label="Nom complet" value={editForm.name} onChange={e => setEditForm(f => ({...f, name: e.target.value}))} />
        <Input label="Âge" type="number" value={editForm.age} onChange={e => setEditForm(f => ({...f, age: e.target.value}))} />
        <Input label="Ville" value={editForm.city} onChange={e => setEditForm(f => ({...f, city: e.target.value}))} />
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <Btn variant="outline" onClick={() => setEditModal(false)}>Annuler</Btn>
          <Btn onClick={handleSaveProfile}>Enregistrer</Btn>
        </div>
      </Modal>

      {/* Add Medication Modal */}
      <Modal open={addMedModal} onClose={() => setAddMedModal(false)} title="Ajouter un médicament">
        <Input label="Nom du médicament" value={newMed.name} onChange={e => setNewMed(m => ({...m, name: e.target.value}))} placeholder="Ex: Tamoxifène" />
        <Input label="Dosage" value={newMed.dose} onChange={e => setNewMed(m => ({...m, dose: e.target.value}))} placeholder="Ex: 20mg" />
        <Input label="Fréquence" value={newMed.frequency} onChange={e => setNewMed(m => ({...m, frequency: e.target.value}))} placeholder="Ex: 1x/jour" />
        <Input label="Moment de prise" value={newMed.time} onChange={e => setNewMed(m => ({...m, time: e.target.value}))} placeholder="Ex: Matin, Soir..." />
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <Btn variant="outline" onClick={() => setAddMedModal(false)}>Annuler</Btn>
          <Btn onClick={handleAddMed}>Ajouter</Btn>
        </div>
      </Modal>
    </Layout>
  );
}

/* ============================================================
   PATIENTS PAGE (DOCTOR)
============================================================ */
export function PatientsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const patients = [
    { name: 'Aïcha SORO', cond: 'Cancer du sein · HbAS · 34 ans', av: 'AS', status: 'urgent', phone: '+229 97 11 22 33', path: '/profile' },
    { name: 'Fatou DIALLO', cond: 'VIH · Diabète · 41 ans', av: 'FD', status: 'warning', phone: '+229 96 44 55 66', path: '/patients' },
    { name: 'Kofi MENSAH', cond: 'Diabète type 2 · 58 ans', av: 'KM', status: 'warning', phone: '+229 95 33 44 55', path: '/patients' },
    { name: 'Rose GBESSI', cond: 'Drépanocytose HbSS · 23 ans', av: 'RG', status: 'warning', phone: '+229 97 88 99 00', path: '/patients' },
    { name: 'Marie AKPOVI', cond: 'Hypertension · 52 ans', av: 'MA', status: 'stable', phone: '+229 94 22 33 44', path: '/patients' },
    { name: 'Jules AHOUNOU', cond: 'Suivi vaccinal · 8 ans', av: 'JA', status: 'stable', phone: '+229 97 55 66 77', path: '/patients' },
    { name: 'Aminata TRAORÉ', cond: 'Grossesse · 28 ans', av: 'AT', status: 'stable', phone: '+229 96 77 88 99', path: '/patients' },
    { name: 'Brice KOFFI', cond: 'VIH · Hypertension · 45 ans', av: 'BK', status: 'warning', phone: '+229 95 44 55 66', path: '/patients' },
  ];

  const filtered = patients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.cond.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || p.status === filter;
    return matchSearch && matchFilter;
  });

  const statusColors = { urgent: 'coral', warning: 'gold', stable: 'green' };

  return (
    <Layout title="Mes patients" actions={<Btn size="sm">+ Nouveau patient</Btn>}>
      <Card style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Rechercher par nom, condition..." style={{ marginBottom: 0 }} icon="🔍" />
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {[['all', 'Tous'], ['urgent', '🚨 Urgents'], ['warning', '⚠ Surveiller'], ['stable', '✓ Stables']].map(([v, l]) => (
              <Btn key={v} size="sm" variant={filter === v ? 'primary' : 'outline'} onClick={() => setFilter(v)}>{l}</Btn>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        <div style={{ marginBottom: '12px', fontSize: '0.82rem', color: 'var(--gray-500)' }}>{filtered.length} patient(s) trouvé(s)</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {filtered.map(p => (
            <div key={p.name} onClick={() => navigate(p.path)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '12px', cursor: 'pointer', border: '1.5px solid var(--gray-100)', transition: 'all 0.15s' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--green-light)'; e.currentTarget.style.borderColor = 'var(--green)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'var(--gray-100)'; e.currentTarget.style.transform = 'translateX(0)'; }}>
              <Avatar initials={p.av} size={40} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--gray-800)' }}>{p.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.cond}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>{p.phone}</div>
              </div>
              <Badge color={statusColors[p.status]}>{p.status === 'urgent' ? '🚨 Urgent' : p.status === 'warning' ? '⚠' : '✓'}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </Layout>
  );
}

/* ============================================================
   SCAN PAGE
============================================================ */
export function ScanPage() {
  const { user, updateUser } = useAuth();
  const [docType, setDocType] = useState('blood');
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const docTypes = [
    { id: 'blood', icon: '🩸', name: 'Groupe sanguin', result: { 'Groupe sanguin': 'O Positif (O+)', 'Date du prélèvement': '05 Fév 2026', 'Laboratoire': 'Labo Central Cotonou' } },
    { id: 'electro', icon: '🧬', name: 'Électrophorèse', result: { 'HbA': '55%', 'HbS': '40%', 'HbF': '5%', 'Type': 'HbAS (Trait drépanocytaire)' } },
    { id: 'bio', icon: '🔬', name: 'Bilan biologique', result: { 'Glycémie': '4.8 mmol/L', 'Hémoglobine': '11.2 g/dL', 'Cholestérol': '4.6 mmol/L' } },
    { id: 'ist', icon: '🦠', name: 'Sérologie IST', result: { 'VIH': 'Négatif ✓', 'Hépatite B': 'Négatif ✓', 'Syphilis': 'Négatif ✓' } },
    { id: 'imaging', icon: '🩻', name: 'Imagerie médicale', result: { 'Type': 'Mammographie', 'Résultat': 'Contrôle stable', 'Radiologue': 'Dr. Osseni' } },
    { id: 'vaccine', icon: '💉', name: 'Carnet vaccinal', result: { 'DTP': 'À jour · Jan 2026', 'Hépatite B': 'À jour · Mar 2024', 'Fièvre jaune': 'À jour · Jan 2023' } },
    { id: 'cancer', icon: '🎗️', name: 'Marqueur CA 15-3', result: { 'CA 15-3': '38 U/mL', 'Valeur normale': '< 25 U/mL', 'Interprétation': '⚠ Légèrement élevé' } },
    { id: 'nfs', icon: '🔴', name: 'NFS complète', result: { 'Hémoglobine': '11.2 g/dL', 'Leucocytes': '4200/mm³', 'Plaquettes': '245 000/mm³' } },
  ];

  const selected = docTypes.find(d => d.id === docType);

  const handleScan = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    setScanned(true);
    setSaved(false);
  };

  const handleSave = () => {
    const doc = { id: 'd' + Date.now(), type: selected.name, date: new Date().toLocaleDateString('fr-FR'), lab: 'Scanné via HealthGuard AI', values: selected.result };
    const docs = [...(user.documents || []), doc];
    updateUser({ documents: docs });
    setSaved(true);
  };

  return (
    <Layout title="Scanner un document médical">
      <div style={{ maxWidth: 820, margin: '0 auto' }}>

        {/* Doc type selector */}
        <Card style={{ marginBottom: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '14px' }}>1. Sélectionnez le type de document</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
            {docTypes.map(d => (
              <button key={d.id} onClick={() => { setDocType(d.id); setScanned(false); setSaved(false); }} style={{ padding: '14px 8px', border: `2px solid ${docType === d.id ? 'var(--green)' : 'var(--gray-200)'}`, borderRadius: '12px', background: docType === d.id ? 'var(--green-light)' : 'white', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s', fontFamily: 'var(--font-body)' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{d.icon}</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 600, color: docType === d.id ? 'var(--green-dark)' : 'var(--gray-600)' }}>{d.name}</div>
              </button>
            ))}
          </div>
        </Card>

        {/* Upload zone */}
        <Card style={{ marginBottom: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '14px' }}>2. Photographiez ou importez le document</h3>
          <div onClick={handleScan} style={{ border: '2.5px dashed var(--green)', borderRadius: '16px', padding: '48px', textAlign: 'center', background: 'var(--green-light)', cursor: 'pointer', transition: 'all 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = '#C0F0DC'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--green-light)'}>
            {loading ? (
              <div>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px', animation: 'spin 1s linear infinite', display: 'inline-block' }}>⚙️</div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--green-dark)', marginBottom: '6px' }}>Analyse en cours par l'OCR IA...</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>Extraction des données médicales</div>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📸</div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--green-dark)', marginBottom: '6px' }}>Cliquez pour simuler un scan de {selected?.name}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>JPG, PNG, PDF — Le moteur OCR extrait automatiquement les données</div>
              </div>
            )}
          </div>
        </Card>

        {/* Result */}
        {scanned && (
          <div className="fade-up">
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>3. ✅ Données extraites par l'IA</h3>
                <Badge color="green">Confiance : 98%</Badge>
              </div>
              {Object.entries(selected.result).map(([k, v]) => (
                <div key={k} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', background: 'var(--green-light)', borderRadius: '10px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--gray-500)', flex: 1 }}>{k}</span>
                  <strong style={{ color: 'var(--green-dark)', fontSize: '0.92rem' }}>{v}</strong>
                </div>
              ))}
              <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                {saved ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--green-dark)', fontWeight: 600 }}>✅ Document enregistré dans votre dossier !</div>
                ) : (
                  <>
                    <Btn onClick={handleSave}>✓ Confirmer et enregistrer dans mon dossier</Btn>
                    <Btn variant="outline" onClick={() => setScanned(false)}>↺ Recommencer</Btn>
                  </>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}

/* ============================================================
   ALERTS PAGE
============================================================ */
export function AlertsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('all');

  const allAlerts = [
    { type: 'urgent', title: 'Aplasie fébrile suspectée — Aïcha SORO', body: 'Fièvre de 38.7°C signalée pendant la chimiothérapie. Risque d\'aplasie fébrile. Consultation urgente dans les 2h.', meta: '🎗️ Cancer du sein · Il y a 3h · Non traité' },
    { type: 'urgent', title: 'Interaction médicamenteuse détectée — Fatou DIALLO', body: 'Interaction entre Aspirine (prescrite) et Zidovudine (ARV). Risque toxicité hématologique. Prescription suspendue.', meta: 'VIH · ARV · Il y a 8 min · Prescription suspendue' },
    { type: 'warning', title: 'Contrôle HbA1c en retard — Kofi MENSAH', body: 'Le dernier contrôle de l\'hémoglobine glyquée date de 4 mois. Rappel prévu tous les 3 mois.', meta: 'Diabète type 2 · Il y a 2h · À planifier' },
    { type: 'warning', title: 'Tension artérielle élevée — Marie AKPOVI', body: 'Tension mesurée à 165/100 mmHg. Au-dessus du seuil critique. Ajustement traitement à envisager.', meta: 'Hypertension · Il y a 6h · À surveiller' },
    { type: 'info', title: 'Rappel vaccination — Jules AHOUNOU', body: 'Rappel DTP (Diphtérie-Tétanos-Polio) dans 3 jours. Préparer le matériel pour le 21 Février.', meta: 'Vaccinal · Dans 3 jours · Planifié' },
  ];

  const tabs = [
    { id: 'all', label: `Toutes (${allAlerts.length})` },
    { id: 'urgent', label: `🚨 Urgentes (${allAlerts.filter(a => a.type === 'urgent').length})` },
    { id: 'warning', label: `⚠ Attention` },
    { id: 'info', label: `ℹ Informations` },
  ];

  const filtered = activeTab === 'all' ? allAlerts : allAlerts.filter(a => a.type === activeTab);

  return (
    <Layout title="Alertes">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatCard icon="🚨" value="2" label="Alertes urgentes" color="coral" delay={1} />
        <StatCard icon="⚠️" value="2" label="Alertes d'attention" color="gold" delay={2} />
        <StatCard icon="ℹ️" value="1" label="Informations" color="green" delay={3} />
      </div>
      <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
      <div className="fade-in">
        {filtered.map((a, i) => <AlertItem key={i} {...a} />)}
        {filtered.length === 0 && <EmptyState icon="✅" title="Aucune alerte" subtitle="Tout va bien pour le moment" />}
      </div>
    </Layout>
  );
}

/* ============================================================
   RECOMMENDATIONS PAGE
============================================================ */
export function RecommendationsPage() {
  const { user } = useAuth();
  const [activeDisease, setActiveDisease] = useState('cancer');

  const diseases = {
    cancer: {
      icon: '🎗️', name: 'Cancer du sein', color: 'var(--pink)',
      nutrition: ['Antioxydants : papayes, carottes, tomates, goyaves, mangues', 'Oméga-3 : sardines, maquereau, noix, graines de lin', 'Légumes crucifères : chou, brocoli — propriétés anti-cancéreuses prouvées', 'Hydratation : minimum 2 litres d\'eau par jour pendant la chimio'],
      avoid: ['Alcool (facteur aggravant démontré)', 'Graisses saturées : fritures, charcuteries', 'Compléments alimentaires non validés par l\'oncologue', 'Sucres raffinés et produits ultra-transformés'],
      alerts: ['Fièvre >38°C pendant chimio = URGENCE médicale immédiate', 'Gonflement du bras = lymphœdème à traiter sans attendre', 'Ne jamais interrompre le Tamoxifène sans avis médical', 'Signaler toute nouvelle douleur osseuse ou essoufflement'],
      lifestyle: ['Repos suffisant entre les cycles de chimiothérapie', 'Activité physique douce autorisée (marche 30 min/jour)', 'Soutien psychologique disponible sur la plateforme', 'Alerte familiale BRCA1/BRCA2 pour les proches'],
    },
    drepa: {
      icon: '🩸', name: 'Drépanocytose', color: 'var(--coral)',
      nutrition: ['Hydratation intensive : 2 à 3 litres d\'eau/jour minimum', 'Acide folique : légumes verts, oranges, haricots, lentilles', 'Alimentation riche en fer : viandes, légumineuses, épinards', 'Éviter les repas trop salés (favorisent la déshydratation)'],
      avoid: ['Exposition au froid intense ou changements brutaux de température', 'Altitude élevée (avion sans pressurisation, randonnée en montagne)', 'Effort physique intense non encadré médicalement', 'Infections non traitées rapidement (déclencheur de crises)'],
      alerts: ['Toute fièvre >38.5°C = urgence médicale immédiate', 'Douleur intense dans les os = crise vaso-occlusive', 'Médicament incompatible détecté = alerte immédiate', 'Pâleur extrême, essoufflement = anémie aiguë urgente'],
      lifestyle: ['Prise de Folic acid quotidienne (5mg)', 'Consulter avant tout voyage en avion', 'Informer le médecin de tout sport intense prévu', 'Suivi hématologique tous les 3 mois'],
    },
    diabete: {
      icon: '🍬', name: 'Diabète', color: 'var(--gold)',
      nutrition: ['Fibres : légumes verts, légumineuses, céréales complètes', 'Fractionner les repas : 5 petites prises par jour', 'Limiter fruits très sucrés : mangue bien mûre, banane', 'Hydratation : eau uniquement, sans sucre ajouté'],
      avoid: ['Sucres raffinés : pain blanc, riz blanc, sodas, bonbons', 'Alcool (risque hypoglycémie), tabac (aggravation vasculaire)', 'Sauter des repas (risque hypoglycémie grave)', 'Graisses saturées et aliments à index glycémique élevé'],
      alerts: ['Ne jamais sauter un repas avec insuline en cours', 'Surveiller toute blessure aux pieds (risque nécrose)', 'Contrôler la tension artérielle régulièrement', 'Hypoglycémie (tremblements, sueurs) = sucre immédiatement'],
      lifestyle: ['Contrôle glycémique tous les 3 mois (HbA1c)', 'Consultation ophtalmologique annuelle (rétinopathie)', 'Bilan rénal semestriel (néphropathie)', 'Activité physique modérée : 30 min/jour'],
    },
    vih: {
      icon: '🦠', name: 'VIH / IST', color: 'var(--teal)',
      nutrition: ['Alimentation renforcée en protéines : poisson, légumineuses', 'Vitamines A, C, E : fruits frais, légumes colorés', 'Zinc et sélénium : noix, céréales complètes', 'Hydratation suffisante, surtout avec les ARV'],
      avoid: ['Automédication (nombreuses interactions avec ARV)', 'Alcool en excès (hépatotoxicité accrue)', 'Millepertuis (interaction directe avec ARV)', 'Alimentation crue risquée (listériose, salmonellose)'],
      alerts: ['Rappel quotidien prise des antirétroviraux', 'Charge virale non détectable = objectif principal', 'Informer le médecin de toute nouvelle prescription', 'Tout nouveau symptôme inhabituel à signaler rapidement'],
      lifestyle: ['Contrôle charge virale tous les 6 mois', 'Numération CD4 semestrielle', 'Vaccination pneumocoque, grippe, hépatite B', 'Dépistage régulier des IST associées'],
    },
    hypertension: {
      icon: '🫀', name: 'Hypertension', color: 'var(--green)',
      nutrition: ['Réduire le sel : moins de 5g/jour (éviter la nourriture très salée)', 'Potassium : banane, avocat, haricots, pomme de terre', 'Magnésium : noix, légumes verts, fruits de mer', 'DASH diet : légumes, fruits, céréales complètes, poisson'],
      avoid: ['Sel en excès et aliments industriels très salés', 'Alcool et tabac (augmentent la tension)', 'Café et thé fort en excès', 'Graisses saturées et aliments gras transformés'],
      alerts: ['Tension >160/100 = consultation médicale urgente', 'Ne jamais arrêter les antihypertenseurs brusquement', 'Maux de tête violents + vision trouble = urgence', 'Essoufflement au repos = possible complication cardiaque'],
      lifestyle: ['Mesure quotidienne de la tension à domicile', 'Activité physique régulière et modérée', 'Gestion du stress : méditation, relaxation', 'Contrôle du poids corporel'],
    },
  };

  const current = diseases[activeDisease];

  return (
    <Layout title="Recommandations IA personnalisées">
      {/* Disease selector */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {Object.entries(diseases).map(([k, d]) => (
          <button key={k} onClick={() => setActiveDisease(k)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px', borderRadius: '20px', border: `2px solid ${activeDisease === k ? d.color : 'var(--gray-200)'}`, background: activeDisease === k ? `${d.color}15` : 'white', cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--font-body)', fontWeight: activeDisease === k ? 700 : 500, fontSize: '0.85rem', color: activeDisease === k ? d.color : 'var(--gray-600)' }}>
            <span>{d.icon}</span> {d.name}
          </button>
        ))}
      </div>

      {/* Reco cards */}
      <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1.5px solid var(--gray-100)' }}>
            <div style={{ width: 40, height: 40, borderRadius: '10px', background: `${current.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>🥗</div>
            <div><div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Alimentation recommandée</div><div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>{current.name}</div></div>
          </div>
          {current.nutrition.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', padding: '7px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.82rem', color: 'var(--gray-600)' }}>
              <span style={{ color: 'var(--green)', fontWeight: 700, flexShrink: 0 }}>✓</span> {item}
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1.5px solid var(--gray-100)' }}>
            <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'var(--coral-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>🚫</div>
            <div><div style={{ fontWeight: 700, fontSize: '0.95rem' }}>À éviter absolument</div><div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>{current.name}</div></div>
          </div>
          {current.avoid.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', padding: '7px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.82rem', color: 'var(--gray-600)' }}>
              <span style={{ color: 'var(--coral)', fontWeight: 700, flexShrink: 0 }}>✗</span> {item}
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1.5px solid var(--gray-100)' }}>
            <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'var(--coral-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>🚨</div>
            <div><div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Alertes critiques</div><div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>À signaler immédiatement</div></div>
          </div>
          {current.alerts.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', padding: '7px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.82rem', color: 'var(--gray-600)' }}>
              <span style={{ color: 'var(--coral)', fontWeight: 700, flexShrink: 0 }}>!</span> {item}
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1.5px solid var(--gray-100)' }}>
            <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem' }}>🌿</div>
            <div><div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Mode de vie & Suivi</div><div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>Mesures préventives</div></div>
          </div>
          {current.lifestyle.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', padding: '7px 0', borderBottom: '1px solid var(--gray-100)', fontSize: '0.82rem', color: 'var(--gray-600)' }}>
              <span style={{ color: 'var(--green)', fontWeight: 700, flexShrink: 0 }}>→</span> {item}
            </div>
          ))}
        </Card>
      </div>

      {activeDisease === 'cancer' && (
        <div className="fade-up" style={{ marginTop: '20px', background: 'linear-gradient(135deg, var(--pink-light), #FFF5FB)', borderRadius: '20px', padding: '28px', border: '2px solid var(--pink)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <Badge color="pink" style={{ marginBottom: '12px' }}>🎗️ Soutien psychologique</Badge>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '12px', marginTop: '8px' }}>Accompagnement émotionnel</h3>
              {['Messages d\'encouragement avant chaque chimio', 'Journal de bien-être intégré dans l\'application', 'Groupes de soutien locaux (Association Femmes & Cancer)', 'Notes bienveillantes de votre médecin'].map(item => (
                <div key={item} style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '0.85rem', color: 'var(--gray-600)' }}>
                  <span style={{ color: 'var(--pink)', fontWeight: 700 }}>💗</span> {item}
                </div>
              ))}
            </div>
            <div>
              <Badge color="pink" style={{ marginBottom: '12px' }}>👨‍👩‍👧 Alerte familiale BRCA</Badge>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '12px', marginTop: '8px' }}>Prévention pour les proches</h3>
              {['Antécédents familiaux BRCA1/BRCA2 analysés par l\'IA', 'Notification respectueuse envoyée aux proches enregistrés', 'Rappel annuel d\'auto-examen des seins pour la famille', 'Consultation génétique recommandée si BRCA positif'].map(item => (
                <div key={item} style={{ display: 'flex', gap: '8px', padding: '6px 0', fontSize: '0.85rem', color: 'var(--gray-600)' }}>
                  <span style={{ color: 'var(--pink)', fontWeight: 700 }}>→</span> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

/* ============================================================
   REMINDERS PAGE
============================================================ */
export function RemindersPage() {
  const { user, updateUser } = useAuth();
  const [addModal, setAddModal] = useState(false);
  const [newReminder, setNewReminder] = useState({ title: '', type: 'medication', time: '', frequency: 'Quotidien', color: 'green' });

  const handleAddReminder = () => {
    const reminder = { id: 'r' + Date.now(), ...newReminder };
    updateUser({ reminders: [...(user.reminders || []), reminder] });
    setAddModal(false);
    setNewReminder({ title: '', type: 'medication', time: '', frequency: 'Quotidien', color: 'green' });
  };

  const handleDelete = (id) => {
    updateUser({ reminders: user.reminders.filter(r => r.id !== id) });
  };

  const typeConfig = { medication: { icon: '💊', label: 'Médicament' }, appointment: { icon: '📅', label: 'Rendez-vous' }, exam: { icon: '🔬', label: 'Examen' }, advice: { icon: '💡', label: 'Conseil' } };

  return (
    <Layout title="Mes rappels" actions={<Btn size="sm" onClick={() => setAddModal(true)}>+ Ajouter un rappel</Btn>}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div>
          {user?.reminders?.length > 0 ? user.reminders.map(r => (
            <div key={r.id} className="fade-up" style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px', background: 'white', borderRadius: '14px', marginBottom: '10px', boxShadow: 'var(--shadow-sm)', border: `1.5px solid ${r.color === 'coral' ? 'var(--coral)' : r.color === 'gold' ? 'var(--gold)' : 'var(--green-mid)'}` }}>
              <div style={{ width: 44, height: 44, borderRadius: '12px', background: r.color === 'coral' ? 'var(--coral-light)' : r.color === 'gold' ? 'var(--gold-light)' : 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>{typeConfig[r.type]?.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--gray-800)' }}>{r.title}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginTop: '3px' }}>{typeConfig[r.type]?.label} · {r.date || r.frequency} {r.time && `· ${r.time}`}</div>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Badge color={r.color === 'coral' ? 'coral' : r.color === 'gold' ? 'gold' : 'green'}>{r.frequency}</Badge>
                <button onClick={() => handleDelete(r.id)} style={{ border: 'none', background: 'var(--coral-light)', color: 'var(--coral-dark)', borderRadius: '8px', width: 28, height: 28, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>✕</button>
              </div>
            </div>
          )) : <EmptyState icon="⏰" title="Aucun rappel" subtitle="Ajoutez des rappels pour ne jamais oublier vos médicaments et rendez-vous" action={<Btn onClick={() => setAddModal(true)}>+ Ajouter un rappel</Btn>} />}
        </div>

        <div>
          <Card>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '16px', fontSize: '1rem' }}>📊 Observance ce mois</h3>
            <ProgressBar value={user?.compliance?.chimio || 0} label="Chimio / Traitements" color="green" />
            <ProgressBar value={user?.compliance?.tamoxifene || 0} label="Médicaments quotidiens" color="green" />
            <ProgressBar value={user?.compliance?.controles || 0} label="Contrôles médicaux" color={user?.compliance?.controles < 80 ? 'gold' : 'green'} />
          </Card>
          <Card style={{ marginTop: '16px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '14px', fontSize: '1rem' }}>💬 Message du jour</h3>
            <div style={{ background: 'var(--green-light)', borderRadius: '12px', padding: '16px', border: '1px solid var(--green-mid)' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🌟</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--green-deep)', fontStyle: 'italic', lineHeight: 1.6 }}>
                "Chaque jour est une victoire. Votre courage face à la maladie inspire tous ceux qui vous entourent. Continuez !"
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--green)', marginTop: '8px', fontWeight: 600 }}>— HealthGuard AI · Aujourd'hui</div>
            </div>
          </Card>
        </div>
      </div>

      <Modal open={addModal} onClose={() => setAddModal(false)} title="Ajouter un rappel">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '8px', marginBottom: '16px' }}>
          {Object.entries(typeConfig).map(([k, v]) => (
            <button key={k} onClick={() => setNewReminder(r => ({...r, type: k}))} style={{ padding: '12px', border: `2px solid ${newReminder.type === k ? 'var(--green)' : 'var(--gray-200)'}`, borderRadius: '10px', background: newReminder.type === k ? 'var(--green-light)' : 'white', cursor: 'pointer', textAlign: 'center', fontFamily: 'var(--font-body)' }}>
              <div style={{ fontSize: '1.4rem' }}>{v.icon}</div>
              <div style={{ fontSize: '0.68rem', fontWeight: 600, color: newReminder.type === k ? 'var(--green-dark)' : 'var(--gray-500)', marginTop: '4px' }}>{v.label}</div>
            </button>
          ))}
        </div>
        <Input label="Titre du rappel" value={newReminder.title} onChange={e => setNewReminder(r => ({...r, title: e.target.value}))} placeholder="Ex: Tamoxifène 20mg" />
        <Input label="Heure" type="time" value={newReminder.time} onChange={e => setNewReminder(r => ({...r, time: e.target.value}))} />
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--gray-600)', marginBottom: '6px' }}>Fréquence</label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Quotidien', 'Hebdomadaire', 'Mensuel', 'Ponctuel'].map(f => (
              <button key={f} onClick={() => setNewReminder(r => ({...r, frequency: f}))} style={{ padding: '6px 14px', borderRadius: '20px', border: `1.5px solid ${newReminder.frequency === f ? 'var(--green)' : 'var(--gray-200)'}`, background: newReminder.frequency === f ? 'var(--green-light)' : 'white', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, color: newReminder.frequency === f ? 'var(--green-dark)' : 'var(--gray-500)', fontFamily: 'var(--font-body)' }}>{f}</button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <Btn variant="outline" onClick={() => setAddModal(false)}>Annuler</Btn>
          <Btn onClick={handleAddReminder}>Créer le rappel</Btn>
        </div>
      </Modal>
    </Layout>
  );
}

/* ============================================================
   HISTORY PAGE
============================================================ */
export function HistoryPage() {
  const { user } = useAuth();
  return (
    <Layout title="Historique médical">
      {user?.history?.length > 0 ? (
        <div style={{ maxWidth: 720 }}>
          <div style={{ position: 'relative', paddingLeft: '28px' }}>
            <div style={{ position: 'absolute', left: '10px', top: 0, bottom: 0, width: '2px', background: 'var(--green-mid)' }} />
            {user.history.map((h, i) => (
              <div key={i} className="fade-up" style={{ position: 'relative', marginBottom: '20px' }}>
                <div style={{ position: 'absolute', left: '-23px', top: '14px', width: '14px', height: '14px', borderRadius: '50%', background: h.type === 'urgent' ? 'var(--coral)' : h.type === 'warning' ? 'var(--gold)' : 'var(--green)', border: '3px solid white', boxShadow: '0 0 0 2px ' + (h.type === 'urgent' ? 'var(--coral)' : h.type === 'warning' ? 'var(--gold)' : 'var(--green)') }} />
                <Card style={{ marginLeft: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--gray-800)', marginBottom: '4px' }}>{h.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>👨‍⚕️ {h.doctor}</div>
                    </div>
                    <Badge color={h.type === 'urgent' ? 'coral' : h.type === 'warning' ? 'gold' : 'green'}>{h.date}</Badge>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      ) : <EmptyState icon="📋" title="Aucun historique" subtitle="Votre historique médical apparaîtra ici" />}
    </Layout>
  );
}

/* ============================================================
   SETTINGS PAGE
============================================================ */
export function SettingsPage() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', city: user?.city || '', country: user?.country || '' });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateUser(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <Layout title="Paramètres">
      <div style={{ maxWidth: 680 }}>
        <Card style={{ marginBottom: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '20px', fontSize: '1rem' }}>👤 Informations du compte</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <Input label="Nom complet" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
            <Input label="Téléphone" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} />
            <Input label="Ville" value={form.city} onChange={e => setForm(f => ({...f, city: e.target.value}))} />
            <Input label="Pays" value={form.country} onChange={e => setForm(f => ({...f, country: e.target.value}))} />
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Btn onClick={handleSave}>Enregistrer les modifications</Btn>
            {saved && <span style={{ color: 'var(--green-dark)', fontWeight: 600, fontSize: '0.85rem' }}>✅ Modifications enregistrées !</span>}
          </div>
        </Card>

        <Card style={{ marginBottom: '20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '16px', fontSize: '1rem' }}>🔔 Préférences de notifications</h3>
          {[['Rappels de médicaments', true], ['Alertes IA urgentes', true], ['Rappels de rendez-vous', true], ['Messages d\'encouragement', true], ['Alertes familiales', false]].map(([label, def]) => {
            const [on, setOn] = React.useState(def);
            return (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--gray-100)' }}>
                <span style={{ fontSize: '0.88rem', color: 'var(--gray-700)' }}>{label}</span>
                <div onClick={() => setOn(v => !v)} style={{ width: 44, height: 24, borderRadius: '12px', background: on ? 'var(--green)' : 'var(--gray-200)', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
                  <div style={{ position: 'absolute', top: '2px', left: on ? '22px' : '2px', width: 20, height: 20, borderRadius: '50%', background: 'white', boxShadow: '0 2px 6px rgba(0,0,0,0.2)', transition: 'left 0.2s' }} />
                </div>
              </div>
            );
          })}
        </Card>

        <Card>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: '16px', fontSize: '1rem', color: 'var(--coral-dark)' }}>⚠️ Zone de danger</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Btn variant="danger" onClick={() => { logout(); navigate('/'); }}>🚪 Se déconnecter</Btn>
            <Btn variant="danger">🗑 Supprimer mon compte</Btn>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
