import { Link } from 'react-router-dom';
import { formations } from '../data/formations';
import './Accueil.css';

export default function Accueil() {
  const steps = [
    'Un questionnaire et un mini-test pour choisir votre niveau, puis un échange de 15 minutes.',
    'La formation en classe virtuelle, en direct.',
    'Un projet final, un quiz et un examen blanc au format TOSA.',
    'Le passage du TOSA à distance dans les 30 jours.',
  ];

  return (
    <div className="accueil">
      {/* Hero */}
      <section className="accueil-hero">
        <h1>Formations Power BI certifiantes</h1>
        <p>
          Passez de vos fichiers Excel à des tableaux de bord clairs, interactifs
          et à jour en un clic. DATASLK propose trois formations Power BI, du
          premier tableau de bord à l'expertise, avec la certification TOSA
          Power BI incluse.
        </p>
        <div className="hero-ctas">
          <Link to="/formations" className="btn-gold">
            Découvrir les formations
          </Link>
          <Link to="/contact" className="btn-outline">
            Tester mon niveau
          </Link>
        </div>
      </section>

      {/* Pourquoi */}
      <section className="accueil-section">
        <h2>Pourquoi choisir DATASLK ?</h2>
        <ul className="pourquoi-list">
          <li>
            <strong>Certification TOSA incluse</strong> : reconnue par France
            Compétences (RS7373)
          </li>
          <li>
            <strong>100 % à distance, en direct</strong> : classe virtuelle sur
            Microsoft Teams, 6 stagiaires maximum
          </li>
          <li>
            <strong>70 % de pratique</strong> : sur un jeu de données
            d'entreprise ou vos propres données
          </li>
          <li>
            <strong>Un parcours en trois niveaux</strong> : vous commencez au
            niveau qui vous correspond
          </li>
        </ul>
      </section>

      {/* Nos formations */}
      <section className="accueil-section">
        <h2>Nos formations</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="accueil-table">
            <thead>
              <tr>
                <th>Niveau</th>
                <th>Formation</th>
                <th>Durée</th>
                <th>Tarif</th>
              </tr>
            </thead>
            <tbody>
              {formations.map((f) => (
                <tr key={f.id}>
                  <td>
                    <Link to={`/formations/${f.slug}`}>Niveau {f.niveau}</Link>
                  </td>
                  <td>
                    <Link to={`/formations/${f.slug}`}>{f.titre}</Link>
                  </td>
                  <td>{f.duree}</td>
                  <td>{f.tarif}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Comment ça se passe */}
      <section className="accueil-section">
        <h2>Comment ça se passe ?</h2>
        <div className="steps-grid">
          {steps.map((text, i) => (
            <div className="step-card" key={i}>
              <span className="step-number">{i + 1}</span>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Nos résultats */}
      <section className="accueil-section">
        <h2>Nos résultats</h2>
        <div className="resultats-preview">
          <p>
            Première session en cours : nos résultats seront publiés à la fin de
            la première session.
          </p>
          <Link to="/resultats" className="btn-gold">
            Voir nos résultats
          </Link>
        </div>
      </section>
    </div>
  );
}
