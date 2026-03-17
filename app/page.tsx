const produits = [
  { nom: 'Abolo Ivoire', image: '/images/abolo-ivoire.jpeg', desc: 'Mix de préparation pour abolo.' },
  { nom: 'Akassa Ivoire', image: '/images/akassa-ivoire.jpeg', desc: 'Mix de préparation pour akassa.' },
  { nom: 'Banku Ivoire', image: '/images/banku-ivoire.jpeg', desc: 'Mix de préparation pour banku.' },
  { nom: 'Dokounou Ivoire', image: '/images/dokonou-ivoire.jpeg', desc: 'Mix de farine pour dokounou.' },
  { nom: 'Farine de manioc', image: '/images/farine-de-manioc-ivoire.jpeg', desc: 'Farine locale transformée et prête à l’emploi.' },
  { nom: 'Foutou igname', image: '/images/foutou-igname-ivoire.jpeg', desc: 'Farine d’igname pour foutou.' },
  { nom: 'Foutou Ivoire', image: '/images/foutou-ivoire.jpeg', desc: 'Préparation à base de banane et manioc.' },
  { nom: 'Gbofloto Ivoire', image: '/images/gbofloto-ivoire.jpeg', desc: 'Mix de farine pour beignets sucrés.' },
  { nom: 'Kokonté Ivoire', image: '/images/kokonte-ivoire.jpeg', desc: 'Farine de manioc pour kokonté.' },
  { nom: 'Placali Ivoire', image: '/images/placali-ivoire.jpeg', desc: 'Farine pour placali, pratique et rapide.' },
];

const galerie = [
  '/images/amouwanty-1.jpeg',
  '/images/amouwanty-2.jpeg',
  '/images/amouwanty-3.jpeg',
  '/images/amouwanty-4.jpeg',
  '/images/amouwanty-5.jpeg',
  '/images/amouwanty-6.jpeg',
];

const points = [
  {
    titre: 'Production locale',
    texte: 'Nous produisons en grande quantité le manioc, le riz, le maïs et la banane, avant leur transformation.',
  },
  {
    titre: 'Transformation agro-alimentaire',
    texte: 'Nous valorisons les matières premières locales en produits prêts à cuisiner, pratiques et accessibles.',
  },
  {
    titre: 'Distribution & vente en gros',
    texte: 'Nous couvrons toute la chaîne de valeur, de la culture jusqu’à la distribution et la vente en gros.',
  },
  {
    titre: 'Femmes au cœur du projet',
    texte: 'AMOUWANTY met en lumière le travail, le leadership et l’autonomisation des femmes de la coopérative.',
  },
];

const sectionTitle: React.CSSProperties = { fontSize: '14px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#c026d3' };
const container: React.CSSProperties = { maxWidth: '1200px', margin: '0 auto', padding: '0 24px' };

export default function HomePage() {
  return (
    <main>
      <header style={{ position: 'sticky', top: 0, zIndex: 30, borderBottom: '1px solid #e2e8f0', background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)' }}>
        <div style={{ ...container, display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, paddingBottom: 16 }}>
          <div>
            <div style={{ fontSize: 32, fontWeight: 900, color: '#1d4ed8' }}>AMOUWANTY</div>
            <div style={{ fontSize: 14, color: '#64748b' }}>Coopérative agro-alimentaire</div>
          </div>
          <nav style={{ display: 'flex', gap: 24, fontSize: 14, fontWeight: 600, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <a href="#apropos">Qui sommes-nous</a>
            <a href="#produits">Produits</a>
            <a href="#femmes">Femmes & impact</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section style={{ background: 'linear-gradient(135deg, #1d4ed8, #1e3a8a, #a21caf)', color: 'white' }}>
        <div style={{ ...container, display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 40, paddingTop: 80, paddingBottom: 80 }}>
          <div>
            <div style={{ display: 'inline-block', padding: '10px 16px', borderRadius: 9999, background: 'rgba(255,255,255,0.14)', fontSize: 14, fontWeight: 700 }}>
              Des produits locaux transformés avec fierté en Côte d’Ivoire
            </div>
            <h1 style={{ fontSize: 58, lineHeight: 1.05, fontWeight: 900, marginTop: 20, marginBottom: 0 }}>
              Donner de la visibilité à une coopérative portée par les femmes.
            </h1>
            <p style={{ marginTop: 24, fontSize: 20, lineHeight: 1.7, color: 'rgba(255,255,255,0.92)', maxWidth: 650 }}>
              AMOUWANTY valorise l’agriculture locale, transforme les récoltes, distribue ses produits et fait rayonner le travail des femmes sur toute la chaîne de valeur.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 28 }}>
              <a href="#contact" style={{ background: 'white', color: '#1d4ed8', padding: '14px 24px', borderRadius: 18, fontWeight: 800 }}>Nous contacter</a>
              <a href="#produits" style={{ border: '1px solid rgba(255,255,255,0.4)', color: 'white', padding: '14px 24px', borderRadius: 18, fontWeight: 800 }}>Découvrir nos produits</a>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {galerie.slice(0, 4).map((img, i) => (
              <div key={i} style={{ overflow: 'hidden', borderRadius: 28, background: 'rgba(255,255,255,0.1)', boxShadow: '0 20px 50px rgba(0,0,0,0.25)', gridColumn: i === 0 ? 'span 2' : 'span 1' }}>
                <img src={img} alt={`AMOUWANTY visuel ${i + 1}`} style={{ width: '100%', minHeight: 220, objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apropos" style={{ ...container, paddingTop: 80, paddingBottom: 80 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 40 }}>
          <div>
            <p style={sectionTitle}>Qui sommes-nous</p>
            <h2 style={{ fontSize: 46, lineHeight: 1.1, fontWeight: 900, marginTop: 12, marginBottom: 0 }}>Une SCOOPS coopérative engagée dans la transformation locale.</h2>
            <p style={{ marginTop: 24, fontSize: 20, lineHeight: 1.8, color: '#334155' }}>
              AMOUWANTY est une coopérative agro-alimentaire spécialisée dans la production, la transformation, la distribution et la vente en gros de produits locaux. Nous travaillons notamment autour du manioc, du riz, du maïs et de la banane.
            </p>
            <p style={{ marginTop: 16, fontSize: 20, lineHeight: 1.8, color: '#334155' }}>
              Notre ambition est simple : créer de la valeur à partir des ressources locales, faire connaître nos produits, et renforcer la place des femmes dans l’économie agricole et la transformation agro-alimentaire.
            </p>
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            {points.map((point) => (
              <div key={point.titre} style={{ borderRadius: 28, border: '1px solid #e2e8f0', background: '#f8fafc', padding: 24 }}>
                <h3 style={{ margin: 0, fontSize: 24, fontWeight: 900, color: '#1d4ed8' }}>{point.titre}</h3>
                <p style={{ marginTop: 10, marginBottom: 0, lineHeight: 1.7, color: '#334155' }}>{point.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="produits" style={{ background: '#f8fafc', paddingTop: 80, paddingBottom: 80 }}>
        <div style={container}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 20, marginBottom: 40, flexWrap: 'wrap' }}>
            <div>
              <p style={sectionTitle}>Nos produits</p>
              <h2 style={{ fontSize: 46, lineHeight: 1.1, fontWeight: 900, marginTop: 12, marginBottom: 0 }}>Une gamme issue de la transformation des cultures locales.</h2>
            </div>
            <p style={{ maxWidth: 560, color: '#475569' }}>Des produits pratiques, rapides à préparer et pensés pour valoriser le savoir-faire local.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 24 }}>
            {produits.map((produit) => (
              <article key={produit.nom} style={{ overflow: 'hidden', borderRadius: 28, background: 'white', boxShadow: '0 8px 30px rgba(15,23,42,0.08)', border: '1px solid #e2e8f0' }}>
                <img src={produit.image} alt={produit.nom} style={{ width: '100%', height: 300, objectFit: 'cover' }} />
                <div style={{ padding: 20 }}>
                  <h3 style={{ margin: 0, fontSize: 24, fontWeight: 900 }}>{produit.nom}</h3>
                  <p style={{ marginTop: 10, marginBottom: 0, fontSize: 14, lineHeight: 1.7, color: '#475569' }}>{produit.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="femmes" style={{ ...container, paddingTop: 80, paddingBottom: 80 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          <div>
            <p style={sectionTitle}>Femmes & impact</p>
            <h2 style={{ fontSize: 46, lineHeight: 1.1, fontWeight: 900, marginTop: 12, marginBottom: 0 }}>Mettre en lumière celles qui font vivre la coopérative.</h2>
            <p style={{ marginTop: 24, fontSize: 20, lineHeight: 1.8, color: '#334155' }}>
              Le site doit aussi raconter une histoire humaine : celle des femmes qui cultivent, transforment, organisent et portent AMOUWANTY. Leur travail mérite d’être vu, reconnu et valorisé.
            </p>
            <div style={{ marginTop: 28, borderRadius: 28, background: '#1d4ed8', padding: 28, color: 'white' }}>
              <p style={{ margin: 0, fontSize: 28, fontWeight: 900 }}>Notre promesse</p>
              <p style={{ marginTop: 14, marginBottom: 0, lineHeight: 1.8, color: 'rgba(255,255,255,0.92)' }}>
                Promouvoir la coopérative, renforcer sa crédibilité auprès des partenaires, attirer des acheteurs, et faire rayonner le rôle des femmes dans l’agro-transformation ivoirienne.
              </p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {galerie.slice(2, 6).map((img, i) => (
              <div key={i} style={{ overflow: 'hidden', borderRadius: 28 }}>
                <img src={img} alt={`Femmes de la coopérative ${i + 1}`} style={{ width: '100%', minHeight: 260, objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" style={{ background: '#0f172a', color: 'white', paddingTop: 80, paddingBottom: 80 }}>
        <div style={{ ...container, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          <div>
            <p style={{ ...sectionTitle, color: '#e879f9' }}>Contact</p>
            <h2 style={{ fontSize: 46, lineHeight: 1.1, fontWeight: 900, marginTop: 12, marginBottom: 0 }}>Parlons de vos besoins, commandes ou partenariats.</h2>
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            <div style={{ borderRadius: 28, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', padding: 24 }}>
              <p style={{ margin: 0, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#94a3b8' }}>Téléphone</p>
              <p style={{ marginTop: 10, marginBottom: 0, fontSize: 32, fontWeight: 900 }}>+225 07 48 63 70 50</p>
            </div>
            <div style={{ borderRadius: 28, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', padding: 24 }}>
              <p style={{ margin: 0, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#94a3b8' }}>Email</p>
              <p style={{ marginTop: 10, marginBottom: 0, fontSize: 28, fontWeight: 900, wordBreak: 'break-word' }}>monskadaye09@gmail.com</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
