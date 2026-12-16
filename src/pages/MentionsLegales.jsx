import { Link } from 'react-router-dom';
import './MentionsLegales.css';

export default function MentionsLegales() {
  return (
    <div className="mentions">
      <section className="mentions-hero">
        <h1>Mentions légales</h1>
      </section>

      <section className="mentions-content">
        <div className="mentions-section">
          <h2>Éditeur du site</h2>
          <ul>
            <li>DATASLK (entreprise individuelle)</li>
            <li>Adresse : 10 allée Jean Ferrat, 78700 Conflans-Sainte-Honorine</li>
            <li>SIRET : 918 453 523 00022</li>
            <li>TVA non applicable – article 293 B du CGI</li>
            <li>Téléphone : 06 02 03 42 60</li>
            <li>
              E-mail :{' '}
              <a href="mailto:ousslk.78@icloud.com">ousslk.78@icloud.com</a>
            </li>
          </ul>
        </div>

        <div className="mentions-section">
          <h2>Directeur de la publication</h2>
          <p>Le représentant légal de DATASLK.</p>
        </div>

        <div className="mentions-section">
          <h2>Organisme de formation</h2>
          <p>
            Déclaration d'activité enregistrée sous le numéro [numéro en cours
            d'enregistrement] auprès du préfet de la région Île-de-France. Cet
            enregistrement ne vaut pas agrément de l'État.
          </p>
        </div>

        <div className="mentions-section">
          <h2>Hébergeur</h2>
          <p>[Nom, adresse et téléphone de l'hébergeur]</p>
        </div>

        <div className="mentions-section">
          <h2>Propriété intellectuelle</h2>
          <p>
            L'ensemble des contenus de ce site (textes, images, logo, structure)
            sont la propriété exclusive de DATASLK ou de ses partenaires. Toute
            reproduction, représentation ou diffusion, totale ou partielle, est
            interdite sans autorisation écrite préalable.
          </p>
        </div>

        <div className="mentions-section">
          <h2>Données personnelles</h2>
          <p>
            Voir notre{' '}
            <Link to="/confidentialite">politique de confidentialité</Link>.
          </p>
        </div>

        <div className="mentions-section">
          <h2>Cookies</h2>
          <p>
            Ce site n'utilise que des cookies nécessaires à son fonctionnement.
          </p>
        </div>

        <div className="mentions-section">
          <h2>Médiation de la consommation</h2>
          <p>
            Conformément à l'article L612-1 du Code de la consommation, tout
            consommateur a le droit de recourir gratuitement à un médiateur de la
            consommation en vue de la résolution amiable d'un litige. Médiateur :
            [nom et site du médiateur].
          </p>
        </div>

        <div className="mentions-section">
          <h2>Droit applicable</h2>
          <p>
            Le présent site et ses conditions d'utilisation sont régis par le
            droit français.
          </p>
        </div>

        <p className="mentions-footer">Mises à jour le 1er décembre 2026.</p>
      </section>
    </div>
  );
}
