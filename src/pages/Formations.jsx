import { Link } from 'react-router-dom';
import { formations } from '../data/formations';
import './Formations.css';

export default function Formations() {
  return (
    <div className="formations-page">
      <h1>Un parcours en trois niveaux</h1>
      <p className="formations-intro">
        Chaque formation prépare à la certification TOSA « Visualiser, analyser
        et optimiser les données avec Power BI », enregistrée au Répertoire
        spécifique de France Compétences sous le numéro RS7373.
      </p>

      <div style={{ overflowX: 'auto' }}>
        <table className="formations-table">
          <thead>
            <tr>
              <th>Niveau</th>
              <th>Pour qui</th>
              <th>Durée</th>
              <th>Tarif</th>
              <th>Objectif TOSA</th>
            </tr>
          </thead>
          <tbody>
            {formations.map((f) => (
              <tr key={f.id}>
                <td>
                  <Link to={`/formations/${f.slug}`}>
                    <strong>Niveau {f.niveau}</strong>
                    <br />
                    {f.label}
                  </Link>
                </td>
                <td>
                  <Link to={`/formations/${f.slug}`}>{f.pourQui[0]}</Link>
                </td>
                <td>{f.duree}</td>
                <td>{f.tarif}</td>
                <td>{f.tosaObjectif}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="formations-note">
        Tous les tarifs incluent la formation, les supports, l'examen blanc et le
        passage de la certification TOSA. TVA non applicable, article 293 B du
        CGI.
      </p>

      <a
        className="btn-download"
        href="/pdf/DATASLK-Formations-Power-BI-et-tarifs.pdf"
        download
      >
        Télécharger le catalogue (PDF)
      </a>
    </div>
  );
}
