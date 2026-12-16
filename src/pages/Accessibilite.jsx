import './Accessibilite.css';

export default function Accessibilite() {
  const adaptations = [
    'Pauses supplémentaires ou journées étalées',
    'Supports agrandis, contraste élevé, sous-titrage des visioconférences',
    'Temps supplémentaire pour les exercices',
    'Aménagements du passage du TOSA (demande auprès d\u2019Isograd)',
  ];

  return (
    <div className="accessibilite">
      <section className="accessibilite-hero">
        <h1>Formations accessibles aux personnes en situation de handicap</h1>
      </section>

      <section className="accessibilite-content">
        <p className="accessibilite-intro">
          Nos formations sont ouvertes à tous. Si vous avez une situation de
          handicap ou un besoin particulier (vue, audition, rythme, horaires,
          troubles dys…), contactez notre référent handicap avant
          l'inscription. Nous étudions ensemble les adaptations possibles, en
          toute confidentialité.
        </p>

        <h2>Exemples d'adaptations</h2>
        <ul className="accessibilite-list">
          {adaptations.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <p className="accessibilite-note">
          Si nous ne pouvons pas adapter la formation, nous vous orientons vers
          des partenaires spécialisés (Agefiph, Cap emploi, MDPH).
        </p>

        <div className="accessibilite-referent">
          <strong>Référent handicap :</strong>{' '}
          <a href="mailto:ousslk.78@icloud.com">ousslk.78@icloud.com</a>
        </div>
      </section>
    </div>
  );
}
