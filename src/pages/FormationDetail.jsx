import { useParams, Link } from 'react-router-dom';
import { formations, certificationText } from '../data/formations';
import './FormationDetail.css';

const infosLabels = {
  tarif: 'Tarif',
  duree: 'Durée',
  modalite: 'Modalité',
  delaiAcces: "Délai d'accès",
  methodes: 'Méthodes pédagogiques',
  evaluation: 'Évaluation',
  accessibilite: 'Accessibilité',
  contact: 'Contact',
};

export default function FormationDetail() {
  const { slug } = useParams();
  const formation = formations.find((f) => f.slug === slug);

  if (!formation) {
    return (
      <div className="not-found">
        <h1>Formation introuvable</h1>
        <p>
          <Link to="/formations">Retour aux formations</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="formation-detail">
      <h1>{formation.sousTitre}</h1>
      <p className="formation-meta">
        Niveau {formation.niveau} · {formation.label} · {formation.duree} ·{' '}
        {formation.tarif}, <span className="gold">{formation.tosaInclus}</span>
      </p>

      <div className="formation-ctas">
        <Link to="/contact" className="btn-gold">
          S'inscrire
        </Link>
        <a
          className="btn-outline"
          href={`/pdf/DATASLK-Programme-Niveau-${formation.niveau}.pdf`}
          download
        >
          Télécharger le programme (PDF)
        </a>
      </div>

      {/* Pour qui */}
      <section className="detail-section">
        <h2>Pour qui</h2>
        <ul>
          {formation.pourQui.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Prérequis */}
      <section className="detail-section">
        <h2>Prérequis</h2>
        <ul>
          {formation.prerequis.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Objectifs */}
      <section className="detail-section">
        <h2>À la fin de la formation vous saurez</h2>
        <ul>
          {formation.objectifs.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </section>

      {/* Inclus (niveau 3 only) */}
      {formation.inclus && (
        <section className="detail-section">
          <h2>Inclus</h2>
          <ul>
            {formation.inclus.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Programme */}
      <section className="detail-section">
        <h2>Programme</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="programme-table">
            <thead>
              <tr>
                <th>Quand</th>
                <th>Contenu</th>
              </tr>
            </thead>
            <tbody>
              {formation.programme.map((item, i) => (
                <tr key={i}>
                  <td>{item.quand}</td>
                  <td>{item.contenu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Informations pratiques */}
      <section className="detail-section">
        <h2>Informations pratiques</h2>
        <div style={{ overflowX: 'auto' }}>
          <table className="infos-table">
            <thead>
              <tr>
                <th>Rubrique</th>
                <th>Détail</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(infosLabels).map(([key, label]) => (
                <tr key={key}>
                  <td>{label}</td>
                  <td>{formation.infos[key]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Certification */}
      <section className="detail-section">
        <h2>Certification</h2>
        <div className="certification-block">{certificationText}</div>
      </section>
    </div>
  );
}
