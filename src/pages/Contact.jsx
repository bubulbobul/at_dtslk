import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateField, submitForm, resetForm } from '../store/contactSlice';
import './Contact.css';

export default function Contact() {
  const dispatch = useDispatch();
  const { form, submitted } = useSelector((state) => state.contact);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    dispatch(updateField({ field: name, value: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitForm());
  };

  const handleReset = () => {
    dispatch(resetForm());
  };

  const steps = [
    'Nous accusons réception sous 2 jours ouvrés.',
    'Un questionnaire de positionnement vous est envoyé.',
    'Nous échangeons par téléphone pour valider votre projet.',
    'Vous recevez votre convention ou contrat de formation.',
  ];

  return (
    <div className="contact">
      <section className="contact-hero">
        <h1>Contact et inscription</h1>
        <p>
          Une question, un devis, une inscription ? Écrivez-nous : nous
          répondons sous 2 jours ouvrés.
        </p>
        <p className="contact-email">
          E-mail :{' '}
          <a href="mailto:ousslk.78@icloud.com">ousslk.78@icloud.com</a>
        </p>
      </section>

      <section className="contact-form-section">
        {submitted ? (
          <div className="contact-success">
            <span className="contact-success-icon">&#10003;</span>
            <h2>Merci pour votre message !</h2>
            <p>
              Nous avons bien reçu votre demande et reviendrons vers vous sous 2
              jours ouvrés.
            </p>
            <button className="btn-gold" onClick={handleReset}>
              Envoyer un autre message
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nom">Nom et prénom *</label>
              <input
                type="text"
                id="nom"
                name="nom"
                required
                value={form.nom}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">E-mail *</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="telephone">Téléphone</label>
              <input
                type="tel"
                id="telephone"
                name="telephone"
                value={form.telephone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="profil">Vous êtes</label>
              <select
                id="profil"
                name="profil"
                value={form.profil}
                onChange={handleChange}
              >
                <option value="">-- Sélectionnez --</option>
                <option value="salarié">Salarié</option>
                <option value="demandeur d'emploi">Demandeur d'emploi</option>
                <option value="indépendant">Indépendant</option>
                <option value="entreprise">Entreprise</option>
                <option value="particulier">Particulier</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="formation">Formation souhaitée</label>
              <select
                id="formation"
                name="formation"
                value={form.formation}
                onChange={handleChange}
              >
                <option value="">-- Sélectionnez --</option>
                <option value="Niveau 1">Niveau 1</option>
                <option value="Niveau 2">Niveau 2</option>
                <option value="Niveau 3">Niveau 3</option>
                <option value="je ne sais pas">Je ne sais pas</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="financement">Financement envisagé</label>
              <select
                id="financement"
                name="financement"
                value={form.financement}
                onChange={handleChange}
              >
                <option value="">-- Sélectionnez --</option>
                <option value="entreprise / OPCO">Entreprise / OPCO</option>
                <option value="France Travail">France Travail</option>
                <option value="personnel">Personnel</option>
                <option value="CPF">CPF</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="handicap">Besoin d'adaptation handicap</label>
              <select
                id="handicap"
                name="handicap"
                value={form.handicap}
                onChange={handleChange}
              >
                <option value="">-- Sélectionnez --</option>
                <option value="Oui">Oui</option>
                <option value="Non">Non</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <div className="form-group form-group-checkbox">
              <input
                type="checkbox"
                id="accepte"
                name="accepte"
                required
                checked={form.accepte}
                onChange={handleChange}
              />
              <label htmlFor="accepte">
                J'accepte que mes données soient utilisées pour traiter ma
                demande, conformément à la{' '}
                <Link to="/confidentialite">politique de confidentialité</Link>.
              </label>
            </div>

            <button type="submit" className="btn-gold">
              Envoyer
            </button>
          </form>
        )}
      </section>

      <section className="contact-steps">
        <h2>Après votre demande</h2>
        <div className="steps-grid">
          {steps.map((step, i) => (
            <div className="step-card" key={i}>
              <span className="step-number">{i + 1}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
