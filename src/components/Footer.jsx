import { Link } from 'react-router-dom';
import './Footer.css';

const formationLinks = [
  { to: '/formations', label: 'Nos formations' },
  { to: '/resultats', label: 'Nos résultats' },
  { to: '/financement', label: 'Financement' },
  { to: '/accessibilite', label: 'Accessibilité' },
  { to: '/reclamations', label: 'Réclamations' },
  { to: '/contact', label: 'Contact' },
];

const legalLinks = [
  { to: '/cgv', label: 'CGV' },
  { to: '/mentions-legales', label: 'Mentions légales' },
  { to: '/politique-de-confidentialite', label: 'Politique de confidentialité' },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__top">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-data">DATA</span>
              <span className="footer__logo-slk">SLK</span>
            </Link>
            <p className="footer__tagline">
              Formations Power BI certifiantes
            </p>
            <a
              href="mailto:ousslk.78@icloud.com"
              className="footer__email"
            >
              ousslk.78@icloud.com
            </a>
          </div>

          {/* Navigation links */}
          <div className="footer__links-group">
            <h3 className="footer__heading">Navigation</h3>
            <ul className="footer__list">
              {formationLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="footer__link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div className="footer__links-group">
            <h3 className="footer__heading">Informations légales</h3>
            <ul className="footer__list">
              {legalLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="footer__link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {currentYear} DATASLK. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
