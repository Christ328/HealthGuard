import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Btn, Input } from '../components/UI';

function AuthLayout({ children, title, subtitle, side }) {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      {/* Left panel */}
      <div style={{ background: 'linear-gradient(135deg, var(--green-deep) 0%, var(--green-dark) 60%, var(--teal) 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px', position: 'relative', overflow: 'hidden' }}>
        {[{ w:300,h:300,top:-80,right:-60,op:0.07},{w:200,h:200,bottom:40,left:-60,op:0.06}].map((c,i)=>(
          <div key={i} style={{ position:'absolute',width:c.w,height:c.h,borderRadius:'50%',background:'white',top:c.top,right:c.right,bottom:c.bottom,left:c.left,opacity:c.op,pointerEvents:'none'}}/>
        ))}
        <Link to="/" style={{ textDecoration: 'none', display: 'inline-block', marginBottom: '48px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 900, color: 'white' }}>Health<span style={{ color: 'var(--coral)' }}>Guard</span> AI</div>
          <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: '4px' }}>Votre santé, votre identité, votre avenir.</div>
        </Link>
        {side}
        <div style={{ marginTop: 'auto', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {['🔐 Chiffrement AES-256', '🛡️ JWT sécurisé', '⚡ OTP SMS', '🌍 Hors ligne'].map(s => (
            <span key={s} style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.85)', padding: '5px 12px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 600 }}>{s}</span>
          ))}
        </div>
      </div>
      {/* Right panel */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px', background: 'var(--cream)' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--gray-800)', marginBottom: '8px' }}>{title}</h2>
          <p style={{ color: 'var(--gray-500)', marginBottom: '32px', fontSize: '0.9rem' }}>{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ============ LOGIN PAGE ============ */
export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [pass, setPass] = useState('');
  const [step, setStep] = useState(1); // 1=login, 2=otp
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const result = login(phone.trim(), pass);
    setLoading(false);
    if (result.success) setStep(2);
    else setError(result.error);
  };

  const handleOTP = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    navigate('/dashboard');
  };

  const demos = [
    { label: 'Patient (Aïcha)', phone: '+229 97 45 62 11', pass: 'Patient2026!' },
    { label: 'Médecin (Dr. Akpé)', phone: '+229 96 11 22 33', pass: 'Medecin2026!' },
    { label: 'Administrateur', phone: '+229 95 00 11 22', pass: 'Admin2026!' },
  ];

  const sideContent = (
    <div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '16px' }}>Bienvenue sur HealthGuard AI</h3>
      <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, marginBottom: '24px', fontSize: '0.9rem' }}>La plateforme qui révolutionne le suivi médical en Afrique. Identité numérique, IA prédictive, rappels intelligents.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {['Dossier médical complet et sécurisé', 'Alertes IA en temps réel', 'Suivi personnalisé par maladie', 'Accessible hors connexion'].map(item => (
          <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: 'white', flexShrink: 0 }}>✓</div>
            <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.88rem' }}>{item}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '32px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px', padding: '16px' }}>
        <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Comptes de démonstration</div>
        {demos.map(d => (
          <button key={d.label} onClick={() => { setPhone(d.phone); setPass(d.pass); }} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '8px', padding: '8px 12px', marginBottom: '6px', cursor: 'pointer', color: 'rgba(255,255,255,0.85)', fontSize: '0.78rem', fontFamily: 'var(--font-body)', transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}>
            <div style={{ fontWeight: 600 }}>{d.label}</div>
            <div style={{ opacity: 0.7 }}>{d.phone}</div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <AuthLayout title={step === 1 ? 'Connexion' : 'Vérification OTP'} subtitle={step === 1 ? 'Entrez vos identifiants sécurisés' : `Code envoyé au ${phone}. Valable 5 minutes.`} side={sideContent}>
      {step === 1 ? (
        <form onSubmit={handleLogin}>
          <Input label="Numéro de téléphone" icon="📱" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+229 XX XX XX XX" required hint="Votre numéro est votre identifiant unique" />
          <Input label="Mot de passe" icon="🔒" type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" required />
          {error && <div style={{ background: 'var(--coral-light)', color: 'var(--coral-dark)', padding: '10px 14px', borderRadius: '8px', fontSize: '0.82rem', marginBottom: '16px', border: '1px solid var(--coral)' }}>⚠️ {error}</div>}
          <Btn type="submit" fullWidth size="lg" disabled={loading}>
            {loading ? '⏳ Connexion...' : 'Se connecter →'}
          </Btn>
          <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: 'var(--gray-500)' }}>
            Pas encore de compte ? <Link to="/register" style={{ color: 'var(--green-dark)', fontWeight: 600, textDecoration: 'none' }}>S'inscrire gratuitement</Link>
          </div>
        </form>
      ) : (
        <div>
          <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginBottom: '20px' }}>Entrez le code à 6 chiffres reçu par SMS :</p>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
            {otp.map((v, i) => (
              <input key={i} value={v} onChange={e => { const n = [...otp]; n[i] = e.target.value; setOtp(n); if (e.target.value && e.target.nextElementSibling) e.target.nextElementSibling.focus(); }}
                maxLength={1} style={{ width: 52, height: 60, textAlign: 'center', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-display)', border: `2px solid ${v ? 'var(--green)' : 'var(--gray-200)'}`, borderRadius: '10px', outline: 'none', background: v ? 'var(--green-light)' : 'white', color: 'var(--green-dark)', transition: 'all 0.2s' }} />
            ))}
          </div>
          <Btn fullWidth size="lg" onClick={handleOTP} disabled={loading}>
            {loading ? '⏳ Vérification...' : '✓ Valider le code'}
          </Btn>
          <button onClick={() => setStep(1)} style={{ display: 'block', marginTop: '12px', width: '100%', background: 'none', border: 'none', color: 'var(--gray-400)', fontSize: '0.82rem', cursor: 'pointer' }}>← Retour</button>
        </div>
      )}
    </AuthLayout>
  );
}

/* ============ REGISTER PAGE ============ */
export function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', password: '', confirmPass: '',
    age: '', gender: '', city: '', country: 'Bénin',
    bloodType: '', role: 'patient',
    specialty: '', hospital: '',
  });
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate1 = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Nom requis';
    if (!form.phone.trim()) e.phone = 'Téléphone requis';
    if (!form.password || form.password.length < 8) e.password = 'Mot de passe : 8 caractères minimum';
    if (form.password !== form.confirmPass) e.confirmPass = 'Mots de passe différents';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => { if (validate1()) setStep(2); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    register(form);
    navigate('/dashboard');
  };

  const sideContent = (
    <div>
      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'white', marginBottom: '16px' }}>Rejoignez HealthGuard AI</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {[{ icon: '🔐', t: 'Inscription gratuite', d: 'Créez votre dossier médical numérique en 2 minutes.' },
          { icon: '🧠', t: 'IA immédiatement disponible', d: 'Dès l\'inscription, l\'IA analyse votre profil.' },
          { icon: '📱', t: 'Accessible partout', d: 'Mobile, tablette, PC — même sans connexion.' },
          { icon: '🔒', t: 'Données protégées', d: 'Chiffrement AES-256, personne ne peut lire vos données.' },
        ].map(item => (
          <div key={item.t} style={{ display: 'flex', gap: '12px' }}>
            <div style={{ width: 40, height: 40, borderRadius: '10px', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{item.icon}</div>
            <div>
              <div style={{ color: 'white', fontWeight: 600, fontSize: '0.88rem' }}>{item.t}</div>
              <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.78rem', marginTop: '2px' }}>{item.d}</div>
            </div>
          </div>
        ))}
      </div>
      {/* Progress */}
      <div style={{ marginTop: '32px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: s <= step ? 'var(--gold)' : 'rgba(255,255,255,0.2)', transition: 'background 0.3s' }} />
          ))}
        </div>
        <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>Étape {step} sur 3</div>
      </div>
    </div>
  );

  return (
    <AuthLayout title={['Créer un compte', 'Profil médical', 'Confirmation'][step - 1]} subtitle={['Vos informations personnelles', 'Informations de santé (optionnel)', 'Vérifiez vos informations'][step - 1]} side={sideContent}>
      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="fade-up">
            {/* Role selector */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '20px' }}>
              {[{ v: 'patient', icon: '👤', l: 'Patient' }, { v: 'doctor', icon: '👨‍⚕️', l: 'Médecin' }, { v: 'admin', icon: '⚙️', l: 'Admin' }].map(r => (
                <button key={r.v} type="button" onClick={() => setForm(f => ({ ...f, role: r.v }))} style={{ padding: '12px', border: `2px solid ${form.role === r.v ? 'var(--green)' : 'var(--gray-200)'}`, borderRadius: '10px', background: form.role === r.v ? 'var(--green-light)' : 'white', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s', fontFamily: 'var(--font-body)' }}>
                  <div style={{ fontSize: '1.3rem' }}>{r.icon}</div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 600, color: form.role === r.v ? 'var(--green-dark)' : 'var(--gray-600)', marginTop: '4px' }}>{r.l}</div>
                </button>
              ))}
            </div>
            <Input label="Nom complet" icon="👤" value={form.name} onChange={set('name')} placeholder="Prénom NOM" required />
            {errors.name && <div style={{ color: 'var(--coral)', fontSize: '0.75rem', marginTop: -12, marginBottom: 12 }}>⚠ {errors.name}</div>}
            <Input label="Numéro de téléphone" icon="📱" value={form.phone} onChange={set('phone')} placeholder="+229 XX XX XX XX" required hint="Sera votre identifiant de connexion" />
            {errors.phone && <div style={{ color: 'var(--coral)', fontSize: '0.75rem', marginTop: -12, marginBottom: 12 }}>⚠ {errors.phone}</div>}
            <Input label="Email (optionnel)" icon="📧" type="email" value={form.email} onChange={set('email')} placeholder="votre@email.com" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <Input label="Mot de passe" icon="🔒" type="password" value={form.password} onChange={set('password')} placeholder="••••••••" required hint="8 caractères minimum" />
                {errors.password && <div style={{ color: 'var(--coral)', fontSize: '0.75rem', marginTop: -12, marginBottom: 12 }}>⚠ {errors.password}</div>}
              </div>
              <div>
                <Input label="Confirmer" icon="🔒" type="password" value={form.confirmPass} onChange={set('confirmPass')} placeholder="••••••••" required />
                {errors.confirmPass && <div style={{ color: 'var(--coral)', fontSize: '0.75rem', marginTop: -12, marginBottom: 12 }}>⚠ {errors.confirmPass}</div>}
              </div>
            </div>
            {form.role === 'doctor' && (
              <>
                <Input label="Spécialité" icon="🏥" value={form.specialty} onChange={set('specialty')} placeholder="Ex: Médecine générale, Oncologie..." />
                <Input label="Hôpital / Clinique" icon="🏨" value={form.hospital} onChange={set('hospital')} placeholder="CNHU Cotonou..." />
              </>
            )}
            <Btn type="button" fullWidth size="lg" onClick={handleNext}>Continuer →</Btn>
            <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: 'var(--gray-500)' }}>
              Déjà inscrit ? <Link to="/login" style={{ color: 'var(--green-dark)', fontWeight: 600, textDecoration: 'none' }}>Se connecter</Link>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="fade-up">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <Input label="Âge" icon="🎂" type="number" value={form.age} onChange={set('age')} placeholder="34" />
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--gray-600)', marginBottom: '6px' }}>Genre</label>
                <select value={form.gender} onChange={set('gender')} style={{ width: '100%', padding: '11px 14px', border: '1.5px solid var(--gray-200)', borderRadius: '10px', fontSize: '0.9rem', fontFamily: 'var(--font-body)', color: 'var(--gray-800)', outline: 'none', background: 'white' }}>
                  <option value="">Sélectionner</option>
                  <option>Masculin</option>
                  <option>Féminin</option>
                  <option>Autre</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <Input label="Ville" icon="🏙️" value={form.city} onChange={set('city')} placeholder="Cotonou" />
              <Input label="Pays" icon="🌍" value={form.country} onChange={set('country')} placeholder="Bénin" />
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--gray-600)', marginBottom: '6px' }}>Groupe sanguin</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                  <button key={bg} type="button" onClick={() => setForm(f => ({ ...f, bloodType: bg }))} style={{ padding: '8px', border: `2px solid ${form.bloodType === bg ? 'var(--green)' : 'var(--gray-200)'}`, borderRadius: '8px', background: form.bloodType === bg ? 'var(--green-light)' : 'white', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 700, color: form.bloodType === bg ? 'var(--green-dark)' : 'var(--gray-600)', transition: 'all 0.15s', fontFamily: 'var(--font-body)' }}>{bg}</button>
                ))}
              </div>
            </div>
            <div style={{ background: 'var(--gold-light)', borderRadius: '12px', padding: '14px', border: '1px solid var(--gold)', marginBottom: '20px' }}>
              <div style={{ fontSize: '0.78rem', color: '#92400E' }}>💡 Ces informations sont optionnelles mais aident l'IA à mieux vous conseiller. Vous pourrez les compléter plus tard via l'application.</div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Btn type="button" variant="outline" onClick={() => setStep(1)}>← Retour</Btn>
              <Btn type="button" fullWidth onClick={() => setStep(3)}>Continuer →</Btn>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="fade-up">
            <div style={{ background: 'var(--green-light)', borderRadius: '12px', padding: '20px', marginBottom: '20px', border: '1.5px solid var(--green-mid)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '12px', color: 'var(--green-dark)' }}>Récapitulatif</div>
              {[['Nom', form.name], ['Téléphone', form.phone], ['Rôle', form.role], ['Âge', form.age || '—'], ['Groupe sanguin', form.bloodType || '—'], ['Ville', form.city || '—']].map(([l, v]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--green-mid)', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--green-deep)' }}>{l}</span>
                  <span style={{ fontWeight: 600 }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginBottom: '20px', lineHeight: 1.6 }}>
              En créant ce compte, vous acceptez que vos données médicales soient stockées de manière chiffrée et utilisées uniquement pour améliorer votre suivi de santé.
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <Btn type="button" variant="outline" onClick={() => setStep(2)}>← Retour</Btn>
              <Btn type="submit" fullWidth size="lg" disabled={loading}>
                {loading ? '⏳ Création du compte...' : '🎉 Créer mon compte'}
              </Btn>
            </div>
          </div>
        )}
      </form>
    </AuthLayout>
  );
}
