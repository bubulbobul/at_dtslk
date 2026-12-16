import './Resultats.css';

const indicateurs = [
  'Nombre de stagiaires formés',
  'Taux de satisfaction (sur 5)',
  'Taux de recommandation',
  "Taux d'atteinte des objectifs",
  'Taux de réussite à la certification TOSA',
  'Score TOSA moyen',
  "Taux d'abandon",
];

export default function Resultats() {
  return (
    <div className="resultats-page">
      <h1>Nos résultats</h1>
      <p className="resultats-intro">
        Première session en cours : nos résultats seront publiés à la fin de la
        première session, puis mis à jour chaque trimestre.
      </p>

      <table className="resultats-table">
        <thead>
          <tr>
            <th>Indicateur</th>
            <th>Valeur</th>
          </tr>
        </thead>
        <tbody>
          {indicateurs.map((label) => (
            <tr key={label}>
              <td>{label}</td>
              <td>Publié après la première session</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="resultats-footer">
        Dernière mise à jour : 1er décembre 2026.
      </p>
    </div>
  );
}
