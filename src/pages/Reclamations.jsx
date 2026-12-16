import './Reclamations.css';

export default function Reclamations() {
  return (
    <div className="reclamations">
      <section className="reclamations-hero">
        <h1>Une réclamation ?</h1>
      </section>

      <section className="reclamations-content">
        <p className="reclamations-intro">
          Si vous n'êtes pas satisfait d'une formation ou d'un service,
          adressez votre réclamation à{' '}
          <a href="mailto:ousslk.78@icloud.com">ousslk.78@icloud.com</a>. Nous
          prenons chaque retour au sérieux.
        </p>

        <ul className="reclamations-list">
          <li>
            Accusé de réception envoyé sous 2 jours ouvrés.
          </li>
          <li>
            Réponse détaillée sous 7 jours ouvrés.
          </li>
          <li>
            Chaque réclamation est enregistrée et contribue à l'amélioration
            continue de nos formations.
          </li>
        </ul>

        <div className="reclamations-mediateur">
          <h2>Médiation de la consommation</h2>
          <p>
            Si vous êtes un particulier et que votre réclamation n'a pas abouti
            à une solution satisfaisante, vous pouvez recourir gratuitement au
            médiateur de la consommation conformément à l'article L612-1 du Code
            de la consommation.
          </p>
        </div>
      </section>
    </div>
  );
}
