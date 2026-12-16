import { Link } from 'react-router-dom';
import './Financement.css';

export default function Financement() {
  const options = [
    {
      title: 'Votre entreprise ou son OPCO',
      description:
        'Nous établissons un devis et une convention de formation ; l\u2019OPCO peut prendre en charge tout ou partie du coût.',
      icon: '\uD83C\uDFE2',
    },
    {
      title: 'France Travail',
      description:
        'Si vous êtes demandeur d\u2019emploi, parlez-en à votre conseiller (aide individuelle à la formation).',
      icon: '\uD83D\uDCBC',
    },
    {
      title: 'Financement personnel',
      description:
        'Un contrat de formation est signé, avec un délai de rétractation de 10 jours et un paiement échelonné possible.',
      icon: '\uD83D\uDCB3',
    },
    {
      title: 'Compte personnel de formation (CPF)',
      description: 'Référencement en cours.',
      icon: '\uD83D\uDCDA',
    },
  ];

  return (
    <div className="financement">
      <section className="financement-hero">
        <h1>Financer votre formation</h1>
        <p>
          Plusieurs solutions existent pour financer votre formation Power BI.
          Découvrez les options disponibles ci-dessous.
        </p>
      </section>

      <section className="financement-options">
        <div className="financement-grid">
          {options.map((opt, i) => (
            <div className="financement-card" key={i}>
              <span className="financement-card-icon">{opt.icon}</span>
              <h2>{opt.title}</h2>
              <p>{opt.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="financement-cta">
        <Link to="/contact" className="btn-gold">
          Demander un devis
        </Link>
      </section>
    </div>
  );
}
