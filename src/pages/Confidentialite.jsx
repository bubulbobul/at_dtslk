import './Confidentialite.css';

export default function Confidentialite() {
  return (
    <div className="confidentialite">
      <section className="confidentialite-hero">
        <h1>Politique de confidentialité</h1>
      </section>

      <section className="confidentialite-content">
        <div className="conf-section">
          <h2>Responsable du traitement</h2>
          <p>
            DATASLK, 10 allée Jean Ferrat, 78700 Conflans-Sainte-Honorine –{' '}
            <a href="mailto:ousslk.78@icloud.com">ousslk.78@icloud.com</a>
          </p>
        </div>

        <div className="conf-section">
          <h2>Données collectées</h2>
          <p>
            Identité et coordonnées (nom, prénom, e-mail, téléphone), situation
            professionnelle, formation souhaitée, réponses au questionnaire de
            positionnement, besoins d'adaptation éventuels, présence et
            résultats d'évaluation, informations de facturation.
          </p>
        </div>

        <div className="conf-section">
          <h2>Finalités et bases légales</h2>
          <ul>
            <li>
              Répondre aux demandes de contact et de devis (mesures
              précontractuelles)
            </li>
            <li>
              Organiser et suivre la formation, inscrire au TOSA (exécution du
              contrat)
            </li>
            <li>
              Respecter les obligations légales des organismes de formation :
              émargements, attestations, Qualiopi, bilan pédagogique et
              financier (obligation légale)
            </li>
            <li>
              Mesurer la satisfaction et améliorer les formations (intérêt
              légitime)
            </li>
          </ul>
        </div>

        <div className="conf-section">
          <h2>Destinataires</h2>
          <p>
            Les données sont traitées par DATASLK uniquement. Elles peuvent
            être transmises au certificateur Isograd (inscription TOSA), aux
            financeurs (OPCO, France Travail), aux auditeurs Qualiopi, à
            Microsoft Teams (classe virtuelle) et à l'hébergeur du site. Les
            données ne sont jamais vendues.
          </p>
        </div>

        <div className="conf-section">
          <h2>Durée de conservation</h2>
          <ul>
            <li>Demandes de contact et devis : 3 ans</li>
            <li>
              Dossiers de formation : 3 ans après la fin de l'année du dernier
              paiement
            </li>
            <li>Pièces comptables : 10 ans</li>
          </ul>
        </div>

        <div className="conf-section">
          <h2>Vos droits</h2>
          <p>
            Vous disposez d'un droit d'accès, de rectification, d'effacement,
            de limitation, d'opposition et de portabilité de vos données. Pour
            exercer ces droits, écrivez à{' '}
            <a href="mailto:ousslk.78@icloud.com">ousslk.78@icloud.com</a>.
          </p>
          <p>
            Vous pouvez également introduire une réclamation auprès de la CNIL
            (Commission nationale de l'informatique et des libertés).
          </p>
        </div>

        <div className="conf-section">
          <h2>Données de santé</h2>
          <p>
            Les informations relatives à une situation de handicap ne sont
            utilisées que pour adapter la formation. Elles ne sont jamais
            partagées sans votre autorisation.
          </p>
        </div>

        <p className="conf-footer">Mise à jour le 1er décembre 2026.</p>
      </section>
    </div>
  );
}
