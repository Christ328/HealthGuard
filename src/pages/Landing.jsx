import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Btn } from '../components/UI';

const features = [
  { icon: '🔐', title: 'Identité médicale sécurisée', desc: 'Un QR Code unique pour chaque patient. Accès instantané aux données vitales en urgence.' },
  { icon: '🧠', title: 'Machine Learning prédictif', desc: 'L\'IA analyse votre profil et anticipe les risques : interactions médicamenteuses, alertes en temps réel.' },
  { icon: '📸', title: 'Scan OCR intelligent', desc: 'Photographiez vos résultats d\'examens. L\'IA extrait les données automatiquement.' },
  { icon: '🎗️', title: 'Suivi cancer du sein', desc: 'Module dédié : chimio, marqueurs tumoraux, soutien psychologique, alerte familiale BRCA.' },
  { icon: '⏰', title: 'Rappels intelligents', desc: 'Ne ratez plus jamais un médicament, un rendez-vous ou un contrôle médical.' },
  { icon: '🌍', title: 'Conçu pour l\'Afrique', desc: 'Fonctionne hors ligne, adapté à la drépanocytose, aux IST et aux maladies tropicales.' },
];

const stats = [
  { value: '500K+', label: 'Patients cibles' },
  { value: '2000+', label: 'Médecins connectés' },
  { value: '30%', label: 'Réduction erreurs' },
  { value: '5', label: 'Pays africains' },
];

const testimonials = [
  { name: 'Dr. Fatima Diallo', role: 'Oncologue, CNHU Cotonou', avatar: 'FD', text: 'HealthGuard AI m\'a permis de suivre mes patients atteints du cancer du sein avec une précision jamais atteinte. Les alertes en temps réel sauvent des vies.' },
  { name: 'Kofi Mensah', role: 'Patient diabétique, Accra', avatar: 'KM', text: 'Grâce aux rappels et aux conseils nutritionnels de l\'IA, j\'ai amélioré mon HbA1c de 9.2% à 6.8% en 6 mois.' },
  { name: 'Dr. Aminata Touré', role: 'Médecin généraliste, Dakar', avatar: 'AT', text: 'La détection automatique des interactions médicamenteuses a évité plusieurs prescriptions dangereuses dans mon cabinet.' },
];

const maladies = [
  { icon: '🎗️', name: 'Cancer du sein', color: 'var(--pink)' },
  { icon: '🩸', name: 'Drépanocytose', color: 'var(--coral)' },
  { icon: '🫀', name: 'Hypertension', color: 'var(--green)' },
  { icon: '🍬', name: 'Diabète', color: 'var(--gold)' },
  { icon: '🦠', name: 'VIH / IST', color: 'var(--teal)' },
  { icon: '🧬', name: 'Maladies chroniques', color: 'var(--green-dark)' },
];

export default function Landing() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div style={{ fontFamily: 'var(--font-body)', background: 'var(--cream)' }}>

      {/* ====== NAVBAR ====== */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1.5px solid #E8F8F1' : 'none',
        padding: '16px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.3s',
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 900, color: scrolled ? 'var(--green-dark)' : 'white' }}>
          Health<span style={{ color: 'var(--coral)' }}>Guard</span> AI
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {['Fonctionnalités', 'Maladies', 'Témoignages', 'À propos'].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ color: scrolled ? 'var(--gray-600)' : 'rgba(255,255,255,0.85)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--green)'}
              onMouseLeave={e => e.currentTarget.style.color = scrolled ? 'var(--gray-600)' : 'rgba(255,255,255,0.85)'}>{l}</a>
          ))}
          <Btn variant="outline" size="sm" onClick={() => navigate('/login')} style={{ borderColor: scrolled ? 'var(--green)' : 'white', color: scrolled ? 'var(--green-dark)' : 'white' }}>Se connecter</Btn>
          <Btn variant="primary" size="sm" onClick={() => navigate('/register')}>S'inscrire</Btn>
        </div>
      </nav>

      {/* ====== HERO ====== */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, var(--green-deep) 0%, var(--green-dark) 40%, var(--teal) 100%)',
        padding: '80px 48px 60px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        {[
          { w: 400, h: 400, top: -100, right: -100, opacity: 0.07 },
          { w: 250, h: 250, bottom: 50, left: -80, opacity: 0.06 },
          { w: 150, h: 150, top: '40%', right: '30%', opacity: 0.05 },
        ].map((c, i) => (
          <div key={i} style={{ position: 'absolute', width: c.w, height: c.h, borderRadius: '50%', background: 'white', top: c.top, right: c.right, bottom: c.bottom, left: c.left, opacity: c.opacity, pointerEvents: 'none' }} />
        ))}

        <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div className="fade-up">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.15)', borderRadius: '20px', padding: '6px 16px', marginBottom: '24px' }}>
              <span style={{ fontSize: '0.8rem' }}>🏆</span>
              <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.8rem', fontWeight: 600 }}>Africa Digital ID Hackathon 2026</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', fontWeight: 900, color: 'white', lineHeight: 1.15, marginBottom: '20px' }}>
              Le dossier médical<br />
              <span style={{ color: 'var(--gold)' }}>intelligent</span> pour<br />
              l'Afrique
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: '36px', maxWidth: 480 }}>
              Une identité médicale numérique unique, sécurisée par IA, accessible partout en Afrique. Suivi personnalisé, alertes en temps réel, recommandations adaptées à chaque maladie.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Btn variant="gold" size="lg" onClick={() => navigate('/register')}>Créer mon dossier gratuitement →</Btn>
              <Btn size="lg" onClick={() => navigate('/login')} style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1.5px solid rgba(255,255,255,0.3)', boxShadow: 'none' }}>Se connecter</Btn>
            </div>
            <div style={{ display: 'flex', gap: '24px', marginTop: '36px' }}>
              {stats.map(s => (
                <div key={s.value}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--gold)' }}>{s.value}</div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div className="fade-up delay-2" style={{ position: 'relative' }}>
            <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(20px)', borderRadius: '24px', padding: '24px', border: '1.5px solid rgba(255,255,255,0.2)', boxShadow: '0 32px 80px rgba(0,0,0,0.2)' }}>
              {/* Fake dashboard card */}
              <div style={{ background: 'white', borderRadius: '16px', padding: '20px', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg,var(--pink),#FF8FAD)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '1.1rem' }}>AS</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>Aïcha Soro</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>34 ans · O+ · ID #HG-2026-0034</div>
                  </div>
                  <div style={{ marginLeft: 'auto', background: 'var(--coral-light)', color: 'var(--coral-dark)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 700 }}>🎗️ Cancer du sein</div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
                  {['O+', 'HbAS', 'Allergie Pénicilline ⚠️', 'Chimio Cycle 4'].map(tag => (
                    <span key={tag} style={{ background: 'var(--green-light)', color: 'var(--green-dark)', padding: '3px 10px', borderRadius: '20px', fontSize: '0.68rem', fontWeight: 600 }}>{tag}</span>
                  ))}
                </div>
                <div style={{ background: 'var(--gold-light)', borderRadius: '10px', padding: '12px', border: '1px solid var(--gold)' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#92400E', marginBottom: '4px' }}>🧠 Alerte IA</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)' }}>Fièvre 38.7°C détectée. Risque d'aplasie fébrile. Consultation urgente requise.</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {[
                  { icon: '💊', label: 'Médicaments', value: '3 actifs' },
                  { icon: '📅', label: 'Prochain RDV', value: '23 Fév' },
                  { icon: '📄', label: 'Documents', value: '4 scannés' },
                  { icon: '⏰', label: 'Rappels', value: '5 actifs' },
                ].map(item => (
                  <div key={item.label} style={{ background: 'var(--green-light)', borderRadius: '10px', padding: '12px', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.3rem' }}>{item.icon}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--gray-500)', marginTop: '4px' }}>{item.label}</div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--green-dark)' }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== FEATURES ====== */}
      <section id="fonctionnalités" style={{ padding: '100px 48px', background: 'white' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ display: 'inline-block', background: 'var(--green-light)', color: 'var(--green-dark)', padding: '6px 18px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '16px' }}>FONCTIONNALITÉS</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px' }}>Tout ce dont vous avez besoin</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: '1.05rem', maxWidth: 520, margin: '0 auto' }}>Une plateforme complète pensée pour les réalités africaines, alimentée par l'intelligence artificielle.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {features.map((f, i) => (
              <div key={f.title} className={`fade-up delay-${(i % 3) + 1}`} style={{ padding: '28px', borderRadius: '20px', border: '1.5px solid #E8F8F1', transition: 'all 0.3s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; e.currentTarget.style.borderColor = 'var(--green)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#E8F8F1'; }}>
                <div style={{ width: 56, height: 56, borderRadius: '16px', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', marginBottom: '16px' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '10px' }}>{f.title}</h3>
                <p style={{ color: 'var(--gray-500)', fontSize: '0.88rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== MALADIES ====== */}
      <section id="maladies" style={{ padding: '100px 48px', background: 'var(--cream)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ display: 'inline-block', background: 'var(--coral-light)', color: 'var(--coral-dark)', padding: '6px 18px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '16px' }}>PATHOLOGIES SUIVIES</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px' }}>Suivi personnalisé par maladie</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: '1.05rem', maxWidth: 520, margin: '0 auto' }}>L'IA adapte ses recommandations, alertes et rappels selon chaque pathologie diagnostiquée.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
            {maladies.map((m, i) => (
              <div key={m.name} className={`fade-up delay-${(i % 3) + 1}`} style={{ background: 'white', borderRadius: '16px', padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', boxShadow: 'var(--shadow-sm)', border: '1.5px solid #E8F8F1', transition: 'all 0.2s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.borderColor = m.color; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.borderColor = '#E8F8F1'; }}>
                <div style={{ width: 52, height: 52, borderRadius: '14px', background: `${m.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', flexShrink: 0 }}>{m.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--gray-800)' }}>{m.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: '3px' }}>Alertes + Recommandations IA</div>
                </div>
                <div style={{ marginLeft: 'auto', color: m.color, fontSize: '1.2rem' }}>→</div>
              </div>
            ))}
          </div>
          {/* Cancer du sein highlight */}
          <div style={{ background: 'linear-gradient(135deg, #FFF0F7, #FFEAF5)', borderRadius: '24px', padding: '40px', border: '2px solid var(--pink)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-block', background: 'var(--pink)', color: 'white', padding: '4px 14px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '16px' }}>🎗️ MODULE SPÉCIAL</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px', color: 'var(--gray-800)' }}>Suivi Cancer du Sein</h3>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '20px' }}>En Afrique, 60%+ des cancers du sein sont diagnostiqués à un stade avancé. Notre module dédié change la donne.</p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['Rappels automatiques chimio & radiothérapie', 'Suivi marqueurs tumoraux CA 15-3', 'Alertes aplasie fébrile en temps réel', 'Soutien psychologique intégré', 'Alerte familiale préventive BRCA1/2'].map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: 'var(--gray-700)' }}>
                    <span style={{ color: 'var(--pink)', fontWeight: 700 }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { icon: '💊', title: 'Suivi médications', desc: 'Tamoxifène, chimio, ARV — rappels quotidiens' },
                { icon: '🧬', title: 'Profil BRCA', desc: 'Alerte familiale pour les proches à risque' },
                { icon: '💬', title: 'Soutien psycho', desc: 'Messages d\'encouragement, journal bien-être' },
                { icon: '📊', title: 'Observance', desc: '96% d\'amélioration constatée chez nos patients' },
              ].map(item => (
                <div key={item.title} style={{ background: 'white', borderRadius: '12px', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{item.icon}</div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '4px' }}>{item.title}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)', lineHeight: 1.4 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====== TESTIMONIALS ====== */}
      <section id="témoignages" style={{ padding: '100px 48px', background: 'white' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div style={{ display: 'inline-block', background: 'var(--gold-light)', color: '#92400E', padding: '6px 18px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '16px' }}>TÉMOIGNAGES</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 700 }}>Ce qu'ils en disent</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <div key={t.name} className={`fade-up delay-${i + 1}`} style={{ background: 'var(--cream)', borderRadius: '20px', padding: '28px', border: '1.5px solid #E8F8F1' }}>
                <div style={{ fontSize: '2rem', color: 'var(--green-light)', marginBottom: '16px', fontFamily: 'serif' }}>❝</div>
                <p style={{ color: 'var(--gray-700)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '20px', fontStyle: 'italic' }}>{t.text}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'linear-gradient(135deg, var(--green), var(--green-dark))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '0.9rem' }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700 }}>{t.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section style={{ padding: '100px 48px', background: 'linear-gradient(135deg, var(--green-deep), var(--green-dark), var(--teal))', textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 700, color: 'white', marginBottom: '20px' }}>Rejoignez HealthGuard AI aujourd'hui</div>
          <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '1.05rem', marginBottom: '36px', lineHeight: 1.7 }}>Créez votre dossier médical numérique gratuitement. Inscrivez-vous en 2 minutes et accédez à l'IA médicale la plus avancée d'Afrique.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Btn variant="gold" size="lg" onClick={() => navigate('/register')}>Créer mon compte gratuit →</Btn>
            <Btn size="lg" onClick={() => navigate('/login')} style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1.5px solid rgba(255,255,255,0.3)', boxShadow: 'none' }}>Se connecter</Btn>
          </div>
        </div>
      </section>

      {/* ====== FOOTER ====== */}
      <footer style={{ background: 'var(--green-deep)', padding: '40px 48px', color: 'rgba(255,255,255,0.7)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, color: 'white', marginBottom: '6px' }}>HealthGuard <span style={{ color: 'var(--coral)' }}>AI</span></div>
            <div style={{ fontSize: '0.8rem' }}>© 2026 · Africa Digital ID Hackathon · Bénin</div>
          </div>
          <div style={{ fontSize: '0.8rem', textAlign: 'right' }}>
            <div>Votre santé, votre identité, votre avenir.</div>
            <div style={{ marginTop: '4px' }}>🌍 Conçu en Afrique, pour l'Afrique</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
