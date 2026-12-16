import './CGV.css';

export default function CGV() {
  const articles = [
    {
      title: 'Article 1 – Objet',
      content:
        'Les présentes conditions générales s\u2019appliquent à toutes les formations proposées par DATASLK, organisme de formation, à des entreprises, des organismes ou des particuliers (le \u00ab Client \u00bb). Toute inscription vaut acceptation sans réserve des présentes conditions, qui prévalent sur tout autre document du Client.',
    },
    {
      title: 'Article 2 – Formations proposées',
      content:
        'Les formations, leurs objectifs, prérequis, programmes, durées, modalités et tarifs sont décrits dans les fiches programmes publiées et remises avant inscription. Elles se déroulent à distance, en classe virtuelle synchrone, sauf mention contraire.',
    },
    {
      title: 'Article 3 – Inscription',
      content:
        'L\u2019inscription est confirmée après : (1) le questionnaire de positionnement, (2) la signature d\u2019une convention de formation (entreprise) ou d\u2019un contrat de formation (particulier), et (3) le cas échéant, l\u2019accord de prise en charge du financeur. Une convocation est envoyée au moins 7 jours avant la formation. Pour une inscription via Mon Compte Formation (CPF), les conditions générales d\u2019utilisation de la plateforme s\u2019appliquent en priorité.',
    },
    {
      title: 'Article 4 – Tarifs',
      content:
        'Les prix sont indiqués en euros, nets de taxe : TVA non applicable, article 293 B du CGI. Ils comprennent la formation, les supports, l\u2019examen blanc et le passage de la certification TOSA. Tarifs en vigueur : Niveau 1 : 980 \u20ac ; Niveau 2 : 1 480 \u20ac ; Niveau 3 : 3 500 \u20ac.',
    },
    {
      title: 'Article 5 – Paiement',
      content:
        'Entreprise : paiement à 30 jours à réception de facture, émise à l\u2019issue de la formation, par virement. En cas de retard, des pénalités au taux de trois fois le taux d\u2019intérêt légal et une indemnité forfaitaire de 40 \u20ac pour frais de recouvrement sont dues (articles L441-10 et D441-5 du Code de commerce). Particulier : selon l\u2019échéancier du contrat de formation ; aucune somme n\u2019est exigible avant l\u2019expiration du délai de rétractation de 10 jours, puis au plus 30 % du prix avant le début de la formation (article L6353-6 du Code du travail). Prise en charge par un OPCO : le Client fournit l\u2019accord avant le début de la formation ; à défaut, la formation lui est facturée.',
    },
    {
      title: 'Article 6 – Annulation ou report par le Client',
      content:
        'Entreprise : toute annulation se fait par écrit. Plus de 14 jours avant le début : sans frais. Entre 14 et 7 jours : 30 % du prix restent dus. Moins de 7 jours ou absence : 50 % du prix restent dus, sauf remplacement du stagiaire par une autre personne de l\u2019entreprise, accepté sans frais. Ces sommes ne peuvent être imputées sur la contribution à la formation professionnelle. Particulier : délai de rétractation de 10 jours à compter de la signature du contrat ; en cas d\u2019abandon pour force majeure dûment reconnue, seules les prestations effectivement dispensées sont dues au prorata de leur valeur (article L6353-7 du Code du travail).',
    },
    {
      title: 'Article 7 – Annulation ou report par DATASLK',
      content:
        'DATASLK peut reporter une session en cas d\u2019empêchement du formateur ou d\u2019effectif insuffisant, en prévenant le Client au moins 7 jours avant (sauf cas de force majeure). Une nouvelle date est proposée ; si elle ne convient pas, les sommes versées sont intégralement remboursées.',
    },
    {
      title: 'Article 8 – Assiduité',
      content:
        'Le stagiaire signe une feuille d\u2019émargement électronique à chaque demi-journée. Le certificat de réalisation mentionne les heures réellement suivies. Les heures non suivies du fait du stagiaire ne peuvent pas être facturées à un financeur public ou paritaire.',
    },
    {
      title: 'Article 9 – Certification',
      content:
        'Le passage du TOSA Power BI (RS7373, certificateur Isograd) a lieu à distance dans les 30 jours suivant la formation, selon les conditions du certificateur. La certification est délivrée à partir de 551 points sur 1000 ; DATASLK s\u2019engage sur la préparation, non sur le résultat.',
    },
    {
      title: 'Article 10 – Propriété intellectuelle',
      content:
        'Les supports, exercices et fichiers remis restent la propriété de DATASLK. Ils sont réservés à l\u2019usage personnel du stagiaire et ne peuvent être reproduits ou diffusés sans accord écrit.',
    },
    {
      title: 'Article 11 – Données personnelles',
      content:
        'Les données collectées servent à la gestion de la formation, à l\u2019inscription à la certification et aux obligations légales (Qualiopi, financeurs). Elles sont conservées 3 ans après la fin de l\u2019année du dernier paiement, puis supprimées. Chaque personne dispose d\u2019un droit d\u2019accès, de rectification et d\u2019effacement en écrivant à ousslk.78@icloud.com.',
    },
    {
      title: 'Article 12 – Réclamations',
      content:
        'Toute réclamation est adressée à ousslk.78@icloud.com. Un accusé de réception est envoyé sous 2 jours ouvrés et une réponse sous 7 jours ouvrés. Les réclamations sont enregistrées et traitées dans le cadre de l\u2019amélioration continue.',
    },
    {
      title: 'Article 13 – Médiation et litiges',
      content:
        'Pour les particuliers : en cas de litige non résolu, le Client peut recourir gratuitement au médiateur de la consommation : [nom, adresse et site du médiateur] (article L612-1 du Code de la consommation). Les présentes conditions sont soumises au droit français. À défaut d\u2019accord amiable, les litiges avec des professionnels relèvent du tribunal compétent.',
    },
  ];

  return (
    <div className="cgv">
      <section className="cgv-hero">
        <h1>Conditions générales de vente</h1>
        <p>
          Nos conditions générales de vente, en vigueur au 1er décembre 2026,
          s'appliquent à toutes nos formations.
        </p>
      </section>

      <section className="cgv-content">
        <div className="cgv-download">
          <a
            href="/pdf/DATASLK-CGV.pdf"
            download
            className="btn-gold"
          >
            Télécharger les CGV (PDF)
          </a>
        </div>

        <div className="cgv-articles">
          {articles.map((article, i) => (
            <div className="cgv-article" key={i}>
              <h2>{article.title}</h2>
              <p>{article.content}</p>
            </div>
          ))}
        </div>

        <p className="cgv-footer">
          Conditions générales de vente en vigueur au 1er décembre 2026.
        </p>
      </section>
    </div>
  );
}
