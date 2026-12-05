// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  CONTENU DES PAGES PUBLIQUES — source unique
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Fichier JS "pur" (pas de JSX) utilisé à deux endroits :
//  1. App.jsx (l'app React normale, pour l'affichage aux visiteurs)
//  2. scripts/prerender.mjs (génère une version HTML statique de chaque
//     page publique après le build, lisible par les robots qui n'exécutent
//     pas JavaScript — GPTBot, ClaudeBot, PerplexityBot, etc.)
// En modifiant un texte ici, il change automatiquement aux deux endroits —
// pas besoin de le modifier deux fois.

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  DATES DE MISE À JOUR (signal de fraîcheur)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Chaque page a un `updatedDate` (format YYYY-MM-DD) : dans PAGE_META,
// HOME_META, BLOG_INDEX_META et BLOG_POSTS[].meta. Il alimente :
//  - `dateModified` dans le schema.org de la page,
//  - `<lastmod>` du sitemap.xml,
//  - la mention visible « Mis à jour le … » (pages info + articles).
// RÈGLE : ne changer `updatedDate` que quand le CONTENU de la page change
// réellement (texte, prix, chiffres). Ne pas le mettre à la date du build :
// un faux signal de fraîcheur est pire que pas de signal.
// scripts/prerender.mjs fait échouer le build si une date manque, est mal
// formée, est dans le futur, ou est antérieure à publishedDate.
export function formatDateFr(iso){
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export const PAGE_META = {
  "compensation-calculator":{title:"Calculateur de dédommagement | StudyReach",description:"Combien payer vos participants ? Indiquez type et durée pour une fourchette tarifaire selon les standards éthiques français.",updatedDate:"2026-09-23"},
  "faq":{title:"FAQ — Tarifs et fonctionnement | StudyReach",description:"Questions fréquentes sur StudyReach : tarifs, recrutement de participants, paiement, sécurité.",updatedDate:"2026-11-04"},
  "pricing":{title:"Tarifs pour recruter vos participants | StudyReach",description:"Découvrez les tarifs StudyReach pour recruter des participants rémunérés à vos études.",updatedDate:"2026-11-04"},
  "how-it-works":{title:"Pour les chercheurs — Comment ça marche — StudyReach",description:"Comment StudyReach connecte chercheurs (UX, marketing, académique, psychologie...) et participants rémunérés pour vos études, étape par étape.",updatedDate:"2026-09-23"},
  "for-participants":{title:"Études rémunérées en France : 9 € à 45 € | StudyReach",description:"Participez à des études rémunérées en France : 9 € à 45 € net selon la durée, virement bancaire sous 24-72h, inscription gratuite. Créez votre profil.",updatedDate:"2026-10-12"},
  "status":{title:"Status de la plateforme StudyReach en temps réel",description:"Surveillance en temps réel de la disponibilité et des performances des services StudyReach : API, base de données, paiements.",updatedDate:"2026-09-23"},
  "comparatif":{title:"StudyReach vs UserTesting, Respondent, Prolific | Comparatif",description:"Comparatif StudyReach vs UserTesting, Respondent et Prolific : marché ciblé, RGPD, tarifs, IA.",updatedDate:"2026-09-23"},
  "outils-compatibles":{title:"Recruter des participants pour votre outil d'étude | StudyReach",description:"Collez le lien de votre étude (Google Forms, Typeform, Maze, dscout, Zoom…) : des participants français la complètent, vous validez, StudyReach les paie.",updatedDate:"2026-11-12"},
};

// Grille tarifaire structurée — source unique utilisée pour générer le
// schema.org Service/Offer sur /pricing (voir scripts/prerender.mjs).
// Garder synchronisé avec le texte de INFO_PAGES.pricing si les tarifs changent.
export const PRICING_OFFERS = [
  { duration: "5 min",  minutes: 5,  price: 10 },
  { duration: "10 min", minutes: 10, price: 20 },
  { duration: "20 min", minutes: 20, price: 30 },
  { duration: "30 min", minutes: 30, price: 35 },
  { duration: "40 min", minutes: 40, price: 40 },
  { duration: "50 min", minutes: 50, price: 45 },
  { duration: "60 min", minutes: 60, price: 50 },
];
export const AI_INTERVIEW_SURCHARGE = 10; // €/participant, option entretiens IA

// Contenu de la page /compensation-calculator, utilisé par scripts/prerender.mjs
// pour générer une version statique indexable de cette page (le calculateur
// lui-même reste interactif — voir CompensationCalculator.jsx — mais les
// robots qui n'exécutent pas JS doivent au moins voir ce texte et ces FAQ).
// Garder la FAQ synchronisée avec celle de CompensationCalculator.jsx si elle change.
export const CALCULATOR_PAGE = {
  title: "Combien payer vos participants ?",
  subtitle: "Le tarif exact que vous retrouverez lors de la publication de votre étude sur StudyReach — aucune surprise.",
  faq: [
    {
      q: "Pourquoi je ne peux pas payer plus ou moins que le barème ?",
      a: "Le prix est fixé par la durée de l'étude (10€ à 50€) pour garantir une rémunération juste et cohérente sur toute la plateforme. Ajustez la durée pour changer le montant."
    },
    {
      q: "Comment je paye les participants ?",
      a: "Le montant est crédité sur le solde du participant dès la validation de sa participation. Il peut ensuite demander un retrait à tout moment : virement bancaire sécurisé via Stripe, sous 24 à 72h. Vous ne payez que les participants validés."
    },
    {
      q: "Dois-je vraiment rémunérer ?",
      a: "Oui. C'est un standard éthique. Rémunérer reconnaît le temps investi et améliore le recrutement."
    },
    {
      q: "Comment recruter mes participants sur StudyReach ?",
      a: "Publiez votre étude avec vos critères (thème, durée, profil ciblé). Notre algorithme de matching notifie automatiquement les participants correspondants — vous pouvez recevoir vos premiers participants rapidement."
    },
  ],
};

// Contenu de la page d'accueil ("/"), utilisé par scripts/prerender.mjs pour
// générer un dist/index.html avec du vrai texte (au lieu du <div id="root">
// vide) — voir prerender.mjs pour le pourquoi. Le texte ci-dessous reflète
// celui de Landing() dans App.jsx : si l'un change, reporter le changement
// dans l'autre pour rester synchronisé (pas encore automatisé).
export const HOME_META = {
  title: "StudyReach — Participants rémunérés pour vos études | France",
  description: "Recrutez des participants rémunérés pour vos études (UX, académique, marketing) ou participez à des études payées en France. Paiement sécurisé, sans abonnement.",
  updatedDate: "2026-11-04",
};

export const HOME_PAGE = {
  hero: {
    // Doit rester identique au <h1> de Landing() dans App.jsx — c'est ce texte
    // que lit un robot qui n'exécute pas le JS (voir prerender.mjs).
    title: "Participez à des études rémunérées ou recrutez des participants en France",
    subtitle: "StudyReach est la plateforme française qui met en relation des chercheurs et des participants rémunérés pour des études qualitatives, UX, consommateurs et académiques.",
    stats: [
      ["Sans", "abonnement"],
      ["+40", "critères de ciblage"],
      ["7", "types d'études"],
      ["IA", "entretiens automatisés (en option)"],
    ],
  },
  researchers: {
    tag: "Pour les chercheurs",
    title: "Tout pour mener vos études, de A à Z",
    subtitle: "Du recrutement ciblé jusqu'au paiement, une plateforme complète — avec ou sans IA.",
    features: [
      {icon:"🤖",title:"Entretiens IA (en option)",body:"Notre IA mène l'entretien à votre place, relance et s'adapte. Vous récupérez un rapport avec verbatims complets et une synthèse collective automatique."},
      {icon:"🎯",title:"Recrutement ciblé",body:"Plus de 40 critères de ciblage (démographie, secteur, devices, revenus, santé, lifestyle…) et zone géographique : votre étude n'est proposée qu'aux bons participants, et eux seuls sont notifiés."},
      {icon:"🗂️",title:"7 types d'études",body:"Entretien, test UX, questionnaire, diary study… un assistant de création guidé adapté à chaque format."},
      {icon:"📅",title:"Créneaux & agenda",body:"Proposez des créneaux horaires, les participants réservent eux-mêmes, et vous suivez tout dans un agenda dédié."},
      {icon:"📊",title:"Suivi & export",body:"Suivez les inscriptions et les participations en temps réel, et exportez tous vos résultats en CSV ou PDF en un clic."},
      {icon:"💳",title:"Paiements sécurisés",body:"Portefeuille rechargeable par carte ou par virement SEPA sur facture (bon de commande possible), versements Stripe automatisés, validation manuelle. Vous ne payez que les participants validés : budget non utilisé recrédité, candidat refusé non facturé."},
    ],
  },
  participants: {
    tag: "Pour les participants",
    title: "Donnez votre avis. Soyez payé.",
    subtitle: "Participez à des études rémunérées près de chez vous ou en ligne.",
    bullets: ["10€ à 50€ par entretien","Retrait de vos gains quand vous voulez","Études de 5 à 60 minutes"],
  },
  cta: {
    title: "Prêt à lancer votre première étude ?",
    subtitle: "Votre première étude est offerte 🎁 Ensuite, sans abonnement : vous ne payez que les participants que vous validez. Le budget non utilisé est recrédité.",
  },
  // Identique aux FAQ affichées sur la page d'accueil (composant Landing) —
  // gardées à part de INFO_PAGES.faq (page /faq dédiée, contenu plus long).
  faq: [
    {q:"Comment fonctionne le recrutement ?",a:"Vous publiez votre étude avec vos critères (thème, durée). Notre algorithme de matching notifie les participants correspondant à votre profil cible. Vous pouvez recevoir vos premiers participants sous 48h."},
    {q:"Comment sont rémunérés les participants ?",a:"À la validation de chaque entretien, le montant est crédité sur votre solde StudyReach. Vous pouvez ensuite demander un retrait à tout moment : le virement bancaire sécurisé (Stripe) arrive sur votre compte sous 24 à 72h."},
    {q:"Qu'est-ce que les entretiens IA ?",a:"Notre IA conduit l'entretien à votre place selon un guide de questions que vous définissez. Elle gère les relances, adapte les questions et vous livre un rapport synthétique avec les verbatims complets."},
    {q:"Puis-je annuler une étude en cours ?",a:"Oui, vous pouvez suspendre ou annuler une étude à tout moment depuis votre tableau de bord. Les participants déjà interviewés sont rémunérés, et le solde restant est recrédité sur votre portefeuille."},
    {q:"Puis-je payer par virement ou sur facture ?",a:"Oui. Vous rechargez votre portefeuille par carte (immédiat) ou par virement bancaire SEPA sur facture, avec bon de commande possible : une option pensée pour les universités, laboratoires et entreprises. Les coordonnées bancaires et la facture proforma sont disponibles dans votre espace chercheur, et votre portefeuille est crédité automatiquement dès réception du virement (en général 1 à 3 jours ouvrés)."},
    {q:"Quelles données personnelles sont collectées ?",a:"Nous collectons uniquement les données nécessaires au bon fonctionnement du service. Conformément au RGPD, vous pouvez demander la suppression de vos données à tout moment depuis vos paramètres."},
  ],
};

// Le blog est géré à part de INFO_PAGES (comme CALCULATOR_PAGE) : contrairement
// aux autres pages publiques, il a besoin d'une page d'index (/blog) ET d'une
// page par article (/blog/<slug>), chacune avec son propre <title>/description/
// schema.org Article — pour qu'un moteur ou une IA générative puisse indexer et
// citer un article précis plutôt que "la page blog" en bloc.
export const BLOG_INDEX_META = {
  title: "Blog StudyReach — Recruter et mener des études qualitatives en France",
  description: "Guides pratiques pour recruter des participants, dimensionner une étude qualitative, réduire les no-show et choisir le bon format d'étude.",
  updatedDate: "2026-10-05",
};

export const BLOG_INDEX_PAGE = {
  title: "Blog StudyReach",
  subtitle: "Conseils, méthodes et inspirations pour mener de meilleures études qualitatives.",
};

// Articles écrits pour les participants (CTA vert → inscription participant).
// Tous les autres articles s'adressent aux chercheurs. Partagé entre App.jsx et scripts/prerender.mjs.
export const PARTICIPANT_BLOG_SLUGS = ["declarer-revenus-etudes-remunerees", "etudes-remunerees-arnaque-ou-fiable"];

// Encart « outil gratuit » affiché aux chercheurs (articles de blog + page « Pour les chercheurs »).
// Le lien porte des paramètres utm : la page du générateur les enregistre dans page_visits
// (utm_source/utm_medium/utm_campaign), ce qui permet de savoir quel article envoie du monde.
export const GENERATOR_CTA = {
  title: "Outil gratuit : votre note d'information et votre formulaire de consentement RGPD",
  text: "Étude académique ou marketing : générez en quelques minutes la note d'information (article 13) et le formulaire de consentement, à télécharger en PDF ou Word. Sans compte.",
  label: "Générer mon consentement →",
  href: "/generateur-consentement.html",
};
export function generatorHref(campaign){
  return GENERATOR_CTA.href + "?utm_source=site&utm_medium=cta&utm_campaign=" + encodeURIComponent(campaign);
}

export const BLOG_POSTS = [
  {
    slug: "recruter-participants-etude-france",
    title: "Comment recruter des participants pour une étude en France",
    dek: "Entre relances sans réponse, publications sur les groupes internes et créneaux à recaser à la main, le recrutement peut absorber plus de temps que l'étude elle-même. Ce qui coûte vraiment ce temps, et les alternatives.",
    meta: {
      title: "Recruter des participants pour une étude | StudyReach",
      description: "Recruter des participants qualifiés reste un point de friction fréquent. Méthodes classiques, leurs limites, et alternatives pour la recherche.",
      publishedDate: "2026-09-24",
      updatedDate: "2026-09-24",
    },
    sections: [
      {icon:"🎯",title:"Le point de friction le plus fréquent",body:"Recruter des participants qualifiés reste l'un des points de friction les plus fréquents, que l'on soit chercheur en laboratoire, en école doctorale, ou responsable d'études côté entreprise (insights, marketing, UX) pour tester un produit, une marque ou un concept — food, mode, sport, cosmétique, ou tout autre secteur de consommation. Entre les mails de relance sans réponse, les publications sur les groupes internes, et les créneaux à recaser à la main, le recrutement peut facilement absorber plus de temps que l'étude elle-même."},
      {icon:"🔍",title:"Les méthodes classiques et leurs limites",body:"Le bouche-à-oreille et les mailing lists internes sont rapides mais donnent un vivier limité et biaisé. Les posts sur les réseaux communautaires touchent surtout un public étudiant local, peu adapté dès qu'on cherche un profil précis. Les panels professionnels existent mais sont souvent tarifés pour des études de marché à l'anglo-saxonne, avec un vivier majoritairement international. Les incitations non-monétaires (cadeaux, tirages au sort) fonctionnent, mais tiennent moins bien les délais qu'une rémunération directe et transparente."},
      {icon:"⏱️",title:"Ce qui coûte réellement du temps",body:"Au-delà de trouver des participants, la charge de travail se situe surtout dans les relances répétées pour confirmer une disponibilité, la gestion des no-show et annulations de dernière minute, le suivi des paiements ou dédommagements, et la vérification que chaque profil correspond bien aux critères de l'étude."},
      {icon:"🚀",title:"Une alternative : les marketplaces dédiées à la recherche",body:"Des plateformes comme StudyReach connectent chercheurs et équipes études (UX, psychologie, sciences du langage, neurosciences, IA, marketing, consommation...) avec des participants rémunérés, recrutés selon des critères précis. Le principe : vous publiez votre étude avec vos critères de recrutement, la plateforme propose des participants qualifiés et gère la logistique (rappels, paiement, suivi des no-show) — pour se concentrer sur la conduite de l'étude plutôt que sur la chasse aux participants. Pertinent pour les chercheurs en laboratoire ou en thèse, les équipes UX / produit, et les équipes insights / marketing en entreprise (food, mode, sport, cosmétique, boissons...) qui testent un produit ou un concept auprès d'un panel de consommateurs."},
    ],
  },
  {
    slug: "combien-participants-etude-qualitative",
    title: "Combien de participants pour une étude qualitative ?",
    dek: "Le qualitatif ne suit pas les mêmes règles que le quantitatif : comment estimer un nombre de participants réaliste selon le type d'étude, les segments visés et le budget.",
    meta: {
      title: "Combien de participants pour une étude ? | StudyReach",
      description: "Le repère de saturation, le nombre à prévoir selon le format d'étude, et comment recruter par vagues sans gaspiller de budget.",
      publishedDate: "2026-09-24",
      updatedDate: "2026-09-24",
    },
    sections: [
      {icon:"🎯",title:"Une question mal posée",body:"En recherche qualitative, l'objectif n'est pas la représentativité statistique mais la compréhension d'un « pourquoi » ou d'un « comment ». La bonne question n'est donc pas « mon échantillon est-il représentatif ? » mais « à partir de quel moment mes entretiens n'apprennent-ils plus rien de nouveau ? ». C'est ce qui explique pourquoi une étude qualitative sérieuse peut s'appuyer sur beaucoup moins de participants qu'un sondage quantitatif, qui en a besoin de centaines pour être exploitable statistiquement."},
      {icon:"📊",title:"Le repère de la saturation : 5 à 15 participants",body:"La « saturation » est le moment où de nouveaux entretiens n'apportent plus d'information réellement nouvelle. Pour un test utilisateur, l'observation empirique la plus citée est qu'environ 5 participants suffisent à repérer la majorité des problèmes d'utilisabilité d'une interface. Pour des entretiens exploratoires plus ouverts, on vise plutôt 10 à 15 participants avant que les thèmes ne se répètent. Ce sont des repères empiriques, pas des règles rigides : le bon chiffre dépend toujours du sujet et de l'hétérogénéité du public visé."},
      {icon:"🧩",title:"Ça dépend du format d'étude",body:"Le nombre varie selon le format : test utilisateur modéré, environ 5 à 8 participants par profil-cible ; entretiens semi-directifs exploratoires, 10 à 15 ; diary study, souvent 8 à 12 suffisent car chaque participant fournit plus de matière dans la durée ; test non modéré, 20 à 30 ou plus si l'objectif est de repérer des tendances chiffrables plutôt que d'explorer en profondeur."},
      {icon:"🔀",title:"Multiplier par segment, pas par étude",body:"Si l'étude cible plusieurs profils distincts (par exemple utilisateurs novices vs experts, ou deux tranches d'âge aux usages différents), la saturation doit être atteinte séparément dans chaque segment. Le nombre total à prévoir est donc le nombre par segment multiplié par le nombre de segments — repérer ses segments avant de lancer le recrutement évite d'en recruter trop peu (ou trop) sur l'un d'eux."},
      {icon:"💰",title:"L'impact sur le budget",body:"Le nombre de participants visé détermine directement le budget de l'étude, puisque le tarif est fixé par participant selon la durée de l'entretien. Le calculateur de dédommagement StudyReach permet de simuler ce budget en quelques secondes en indiquant simplement le nombre de participants visé et la durée retenue."},
      {icon:"✅",title:"Le conseil pratique : recruter par vagues",body:"Plutôt que de deviner un total à l'avance, il est souvent plus sûr de lancer une première vague (5 à 6 participants), d'analyser les premiers entretiens, puis de décider si de nouveaux thèmes apparaissent encore. Sur un modèle sans abonnement où l'on ne paie que les participants validés et où le budget non utilisé est recrédité, cette approche itérative ne coûte rien de plus qu'un recrutement en une seule fois."},
    ],
  },
  {
    slug: "eviter-no-show-annulations",
    title: "Éviter les no-show et les annulations",
    dek: "Un participant qui ne se présente pas coûte un créneau, du temps de préparation, et parfois un délai supplémentaire sur toute l'étude. Les leviers concrets pour réduire l'absentéisme.",
    meta: {
      title: "Éviter les no-show en étude qualitative | StudyReach",
      description: "No-show et annulations plombent le recrutement d'une étude qualitative. Ciblage, rémunération, rappels : les leviers qui fonctionnent.",
      publishedDate: "2026-09-24",
      updatedDate: "2026-09-24",
    },
    sections: [
      {icon:"😤",title:"Le no-show, angle mort du recrutement",body:"Contrairement à un sondage en ligne où une non-réponse fait simplement baisser le taux de retour, un no-show en étude qualitative fait perdre un créneau réservé, du temps de préparation, et parfois retarde tout le calendrier de l'étude si le créneau ne peut pas être réattribué à temps. C'est un coût largement sous-estimé tant qu'on ne l'a pas vécu plusieurs fois."},
      {icon:"🎯",title:"Cibler juste réduit le risque en amont",body:"Les profils qui correspondent mal aux critères réels de l'étude, ou qui se sont inscrits par opportunisme sans réel intérêt pour le sujet, sont statistiquement les plus susceptibles d'annuler ou de ne pas se présenter. Un ciblage et une présélection précis en amont — plutôt qu'un recrutement large et approximatif — filtrent une bonne partie de ce risque avant même la prise de rendez-vous."},
      {icon:"💶",title:"Une rémunération claire et rapide engage davantage",body:"Une rémunération transparente et garantie à la validation de l'entretien crée un engagement plus fort qu'une incitation floue (cadeau, tirage au sort) : le participant sait précisément ce qu'il gagne et quand, ce qui renforce le sentiment d'engagement envers le rendez-vous pris."},
      {icon:"⏰",title:"Les rappels automatiques, un levier simple et efficace",body:"Un rappel automatique avant le rendez-vous — par email ou notification — réduit sensiblement le taux de no-show, un principe bien documenté dans d'autres secteurs de prise de rendez-vous (santé, services). C'est l'un des leviers les plus simples à mettre en place et l'un des plus efficaces."},
      {icon:"📅",title:"Laisser le participant choisir son créneau",body:"Un créneau imposé unilatéralement multiplie les conflits d'agenda et donc les annulations de dernière minute. Proposer plusieurs créneaux et laisser le participant réserver lui-même celui qui l'arrange réduit la friction et les décommandements liés à un simple conflit d'horaire."},
      {icon:"🔁",title:"Prévoir une marge, et un filet de sécurité",body:"Même avec toutes ces précautions, un taux de no-show résiduel reste normal en recherche qualitative — mieux vaut prévoir une légère marge de recrutement au-delà du nombre visé plutôt que d'être bloqué si un participant ne se présente pas."},
    ],
  },
  {
    slug: "quel-type-etude-choisir",
    title: "Entretien, test non modéré, diary study : quel type d'étude choisir ?",
    dek: "Entretien semi-directif, test modéré ou non modéré, diary study, questionnaire : chaque format répond à un type de question différent. Comment choisir sans se tromper.",
    meta: {
      title: "Entretien, test ou diary study : quel format ? | StudyReach",
      description: "Comment choisir entre entretien, test modéré ou non modéré, diary study et questionnaire selon votre question de recherche.",
      publishedDate: "2026-09-24",
      updatedDate: "2026-09-24",
    },
    sections: [
      {icon:"🗣️",title:"L'entretien semi-directif : comprendre le pourquoi",body:"Format le plus adapté pour explorer des motivations, des perceptions ou un raisonnement de décision : une discussion guidée par un fil conducteur souple plutôt qu'un questionnaire rigide. Particulièrement utile en phase exploratoire, quand l'objectif est de comprendre le « pourquoi » derrière un comportement plutôt que de le mesurer."},
      {icon:"🖥️",title:"Le test utilisateur modéré : observer en direct",body:"Le chercheur observe le participant interagir avec un produit ou un prototype (en présentiel ou en visio) et peut relancer en temps réel sur ce qu'il observe. C'est le format le plus riche pour comprendre les points de friction d'une interface avec nuance — on peut demander « pourquoi avez-vous cliqué là ? » au moment même où ça se produit."},
      {icon:"📱",title:"Le test non modéré : à grande échelle, sans planning",body:"Le participant réalise seul une série de tâches, enregistrées, sans chercheur présent en direct. Format asynchrone, plus facile à faire monter en échelle (20 à 30 participants ou plus) sans lourde contrainte de planning — au prix de la capacité à relancer en direct sur un point précis."},
      {icon:"📓",title:"La diary study : capter les usages dans la durée",body:"Le participant consigne son expérience ou son usage sur plusieurs jours ou semaines (journal de bord). Le format le plus adapté pour comprendre un comportement qui se déploie dans le temps — formation d'une habitude, usage récurrent d'un produit, irritants qui n'apparaissent qu'après plusieurs utilisations — qu'un entretien ponctuel ne peut pas capter."},
      {icon:"❓",title:"Le questionnaire : quand l'approfondissement n'est pas nécessaire",body:"Quand l'objectif est de vérifier une hypothèse ou de mesurer une tendance sur un groupe plus large, sans besoin de nuance qualitative approfondie, un questionnaire structuré est plus pertinent — seul ou en complément d'un format qualitatif, en amont pour cadrer ou en aval pour vérifier l'ampleur d'un constat."},
      {icon:"🧭",title:"Comment choisir : la question détermine le format",body:"Un repère simple : une question de fréquence ou d'ampleur (« combien », « quelle proportion ») oriente vers le questionnaire ; une question d'usabilité (« comment » les utilisateurs interagissent) oriente vers le test modéré ou non modéré ; une question de motivation (« pourquoi ») oriente vers l'entretien ; une question d'évolution dans le temps oriente vers la diary study. C'est la question de recherche qui doit déterminer le format, pas l'habitude ou le format le plus simple à organiser."},
      {icon:"🚀",title:"Un seul outil pour tous les formats",body:"StudyReach couvre 7 types d'études avec un assistant de création guidé pour chacun, sur le même panel de participants rémunérés — pas besoin de changer d'outil ou de repartir de zéro pour recruter selon que l'étude choisie est un entretien, un test ou une diary study."},
    ],
  },
  {
    slug: "declarer-revenus-etudes-remunerees",
    audience: "participant", // CTA de fin d'article -> inscription participant (sinon chercheur par defaut)
    title: "Faut-il déclarer ses gains d'études rémunérées ?",
    dek: "Entretien, test utilisateur ou questionnaire payé : ces gains sont-ils à déclarer aux impôts ? Les grands principes à connaître, sans jargon, et où trouver la réponse adaptée à votre situation.",
    meta: {
      title: "Déclarer ses gains d'études rémunérées ? | StudyReach",
      description: "Gains d'études rémunérées : faut-il les déclarer aux impôts ? Principes généraux, cas des étudiants et des salariés, sources officielles.",
      publishedDate: "2026-10-05",
      updatedDate: "2026-10-05",
    },
    sections: [
      {icon:"⚠️",title:"À lire d'abord : information générale, pas un conseil fiscal",body:"Cet article présente des principes généraux, à titre purement informatif. Il ne constitue pas un conseil fiscal ou juridique personnalisé, et StudyReach n'est pas un cabinet de conseil. Les règles fiscales, leurs seuils et leurs modalités peuvent évoluer, et votre situation (âge, statut, autres revenus, foyer fiscal) peut changer la réponse. Pour un cas précis, rapprochez-vous de l'administration fiscale ou d'un professionnel qualifié."},
      {icon:"💶",title:"Le principe général : une rémunération est en principe à déclarer",body:"D'après l'administration (service-public.fr), les sommes perçues en échange de services rendus contre rémunération sont en principe à déclarer chaque année. Participer à une étude rémunérée, c'est recevoir une somme en échange de votre temps et de vos réponses : cela peut donc entrer dans ce principe. Un montant modeste n'est pas, en soi, un motif d'exonération automatique. En revanche, l'impôt effectivement dû dépend ensuite de votre situation globale, et il peut rester faible, voire nul."},
      {icon:"🧭",title:"Occasionnel ou régulier : la qualification change la démarche",body:"L'administration distingue en général une activité occasionnelle ou accessoire d'une activité exercée de manière habituelle dans un but lucratif. Participer de temps en temps à quelques études relève plutôt du premier cas, mais si l'activité devient régulière, croissante et qu'elle représente une part importante de vos revenus, elle peut être requalifiée en activité non salariée, avec d'autres obligations (par exemple le statut de micro-entrepreneur). Il n'existe pas de règle simple et universelle qui permette de dire à partir de quand on bascule : tout dépend de l'ensemble de votre situation."},
      {icon:"🎓",title:"Étudiants : attention aux idées reçues",body:"L'exonération souvent évoquée pour les jobs étudiants vise des revenus salariés, sous un plafond annuel. Elle ne s'applique pas nécessairement à des revenus qui ne sont pas des salaires, ce qui est le cas des gains d'études rémunérées. Par ailleurs, selon que vous êtes rattaché au foyer fiscal de vos parents ou que vous déclarez seul, la manière de déclarer ces sommes diffère. Avant de supposer que vous n'avez rien à déclarer, renseignez-vous auprès de l'administration fiscale."},
      {icon:"💼",title:"Salariés, retraités, auto-entrepreneurs : vos gains s'ajoutent à vos autres revenus",body:"Si vous avez un emploi, une pension ou d'autres revenus, vos gains d'études rémunérées s'ajoutent à l'ensemble de vos ressources. Si vous avez déjà un statut de micro-entrepreneur, la question est de savoir si ces gains relèvent ou non de l'activité que vous déclarez déjà : la réponse dépend de la nature de votre activité et mérite d'être vérifiée plutôt que supposée."},
      {icon:"🏛️",title:"Un impact possible sur d'autres démarches",body:"Certaines aides sous conditions de ressources, comme la prime d'activité, tiennent compte de vos revenus selon les règles propres à chaque organisme. Si vous en bénéficiez, vérifiez auprès de l'organisme concerné (par exemple la CAF) comment ces gains doivent être pris en compte."},
      {icon:"🧾",title:"Gardez une trace de vos gains",body:"Quelle que soit votre situation, il est utile de conserver vos justificatifs : l'historique des paiements de votre espace participant (dates et montants) et vos relevés bancaires. Les montants affichés sur StudyReach, de 9€ à 45€ par étude, sont nets des frais de service de la plateforme (10%), mais ils ne tiennent pas compte de votre situation fiscale personnelle."},
      {icon:"📚",title:"Où trouver la réponse adaptée à votre situation",body:"Les sources de référence sont service-public.fr et impots.gouv.fr, où vous pouvez aussi contacter votre service des impôts des particuliers depuis votre espace personnel. Si votre situation est plus complexe (plusieurs activités, statut d'indépendant), un expert-comptable pourra vous répondre précisément. Un point à retenir : mieux vaut poser la question avant de déclarer que de supposer qu'il n'y a rien à faire."},
    ],
  },
  {
    slug: "etudes-remunerees-arnaque-ou-fiable",
    audience: "participant", // CTA de fin d'article -> inscription participant (sinon chercheur par defaut)
    title: "Études rémunérées : arnaque ou vraie source de revenus ? Comment les reconnaître ?",
    dek: "Oui, des études rémunérées légitimes existent en France, mais le secteur attire aussi des arnaques. Les signaux d'alerte, les critères de fiabilité vérifiables et ce qu'une plateforme sérieuse doit afficher avant que vous ne vous inscriviez.",
    meta: {
      title: "Études rémunérées : arnaque ou fiable ? | StudyReach",
      description: "Études rémunérées en France : arnaque ou légitime ? Signaux d'alerte, critères de fiabilité vérifiables et que faire en cas de doute.",
      publishedDate: "2026-10-05",
      updatedDate: "2026-10-05",
    },
    sections: [
      {icon:"✅",title:"Les études rémunérées sont-elles fiables ? La réponse courte",body:"Oui, certaines plateformes d'études rémunérées sont légitimes : un chercheur ou une entreprise paie des participants pour leur temps et leur avis (entretien, test utilisateur, questionnaire). Mais ce n'est pas un salaire et il n'y a aucun revenu garanti : les gains dépendent des études disponibles et de votre profil. Et le secteur attire aussi des arnaques. Un site sérieux se reconnaît à des critères concrets et vérifiables, détaillés ci-dessous."},
      {icon:"🚩",title:"Quels sont les signaux d'alerte d'une arnaque ?",body:"Méfiez-vous si un site : vous demande de payer pour vous inscrire ou pour « débloquer » des études ; promet des gains élevés ou garantis, sans effort ; demande votre numéro de carte bancaire ou des pièces d'identité dès l'inscription, sans raison claire ; propose un paiement par cartes cadeaux, cryptomonnaies ou autre moyen difficile à tracer ; ne mentionne ni identité légale, ni adresse, ni moyen de contact ; ou vous presse de décider vite. Un seul de ces signaux justifie déjà de vous arrêter et de vérifier."},
      {icon:"💸",title:"Faut-il payer pour s'inscrire à une étude rémunérée ?",body:"Non. Sur une plateforme d'études rémunérées légitime, ce sont les chercheurs ou les entreprises qui paient les participants, pas l'inverse. Une demande de frais d'inscription, d'abonnement ou de « dépôt de garantie » pour accéder à des études est un signal d'alerte majeur."},
      {icon:"🔎",title:"Quels critères vérifier avant de s'inscrire ?",body:"Cinq critères se vérifient en quelques minutes : 1) des mentions légales complètes (exploitant identifié, adresse, contact) ; 2) la rémunération annoncée avant la participation, avec le montant et la durée de l'étude ; 3) une inscription gratuite ; 4) un moyen de paiement traçable, comme le virement bancaire ; 5) une politique de confidentialité qui explique quelles données sont collectées et pourquoi. Ces critères valent pour n'importe quelle plateforme."},
      {icon:"🔒",title:"Quelles données une plateforme sérieuse demande-t-elle ?",body:"Pour proposer des études adaptées, une plateforme a besoin de quelques informations de profil (par exemple l'âge, la région ou la profession). Pour vous verser vos gains, elle a besoin d'informations de paiement. En revanche, elle n'a pas à vous demander votre code bancaire, vos mots de passe ou des documents sans lien avec le paiement. En cas de doute, lisez la politique de confidentialité avant de transmettre quoi que ce soit."},
      {icon:"🇫🇷",title:"Comment StudyReach répond à ces critères",body:"StudyReach (getstudyreach.com) est une marketplace française qui met en relation des chercheurs et des participants rémunérés. L'inscription est gratuite (article 2 des CGU). La rémunération est annoncée selon la durée de l'étude : de 9€ pour 5 minutes à 45€ pour 60 minutes, nets des 10% de frais de service de la plateforme. Les paiements sont versés par virement bancaire via Stripe, sous 24 à 72h après la demande de retrait (CGU). L'exploitant est identifié dans les mentions légales et la politique de confidentialité est publiée sur le site. StudyReach ne garantit pas de volume d'études ni de revenu régulier : les études proposées dépendent des chercheurs et de votre profil."},
      {icon:"⚠️",title:"StudyReach n'est pas studyreach.com",body:"Attention à l'homonymie : StudyReach (getstudyreach.com, France) n'a aucun lien avec studyreach.com, une plateforme australienne de recrutement d'agents d'éducation pour des universités internationales. Les deux sociétés sont indépendantes et opèrent dans des secteurs différents. Pensez à vérifier l'adresse exacte du site que vous consultez."},
      {icon:"🆘",title:"Que faire si vous pensez être tombé sur une arnaque ?",body:"Arrêtez tout échange et ne payez rien. Si vous avez communiqué des coordonnées bancaires, contactez rapidement votre banque. Vous pouvez signaler le site sur SignalConso (service de la DGCCRF) et consulter les conseils de Cybermalveillance.gouv.fr. Conservez vos échanges, captures d'écran et justificatifs : ils serviront en cas de signalement ou de plainte."},
      {icon:"📅",title:"Ces informations sont-elles à jour ?",body:"Cet article a été rédigé le 5 octobre 2026. Les critères présentés sont des repères généraux et ne constituent pas un avis juridique. Les conditions propres à StudyReach sont celles publiées dans ses CGU, sa politique de confidentialité et ses mentions légales, qui font foi en cas de différence."},
    ],
  },
];

export const INFO_PAGES={
  "how-it-works":{
    title:"Pour les chercheurs — Comment ça marche ?",
    subtitle:"Recrutez des participants qualifiés pour vos études, quel que soit votre domaine de recherche. De la publication à l'entretien en 3 étapes simples.",
    sections:[
      {icon:"🔬",title:"Pour qui ?",body:"StudyReach s'adresse aux chercheurs en laboratoire, doctorants et étudiants en thèse ou mémoire, dans des domaines comme l'UX, la psychologie, l'ergonomie, les sciences du langage, les neurosciences ou l'IA, ainsi qu'aux équipes produit, UX research et insights marketing en entreprise."},
      {icon:"🎓",title:"Recrutement académique",body:"Pour une thèse, un mémoire ou une étude de laboratoire, publiez vos critères de recrutement (profil, âge, région, disponibilités) et recevez des candidatures de participants qualifiés sans passer par les mailing lists internes ou le bouche-à-oreille."},
      {icon:"🖥️",title:"UX research et tests utilisateurs",body:"Recrutez des panels ciblés pour vos tests utilisateurs modérés ou non modérés, entretiens, questionnaires ou études de journal de bord (diary studies), avec un suivi des candidatures en temps réel depuis votre tableau de bord."},
      {icon:"📋",title:"1. Publiez votre étude",body:"Créez votre étude en quelques minutes : choisissez le thème, la durée, le mode d'entretien (lien personnel ou IA), et publiez. Votre étude est immédiatement visible par notre base de participants qualifiés."},
      {icon:"👥",title:"2. Les participants postulent",body:"Notre algorithme notifie automatiquement les participants correspondant à votre profil cible. Ils s'inscrivent à votre étude en un clic. Vous pouvez suivre les inscriptions en temps réel depuis votre tableau de bord."},
      {icon:"💸",title:"3. Menez l'entretien et payez",body:"Une fois l'entretien terminé, validez la participation depuis votre tableau de bord. Le participant est alors crédité de sa rémunération, qu'il pourra retirer après avoir renseigné ses informations de paiement."},
      {icon:"🤖",title:"Entretiens IA (option)",body:"Activez le mode IA pour laisser notre intelligence artificielle conduire l'entretien à votre place. Elle pose vos questions, gère les relances, et vous livre un rapport synthétique complet avec verbatims."},
      {icon:"💳",title:"Budget et portefeuille",body:"À la publication, le budget total de votre étude (nombre de participants × tarif) est bloqué sur votre portefeuille. Si vous fermez l'étude avant d'avoir atteint le nombre de participants visé, le solde correspondant aux places non utilisées vous est automatiquement recrédité."},
    ]
  },
  "pricing":{
    title:"Tarifs",
    subtitle:"Simple, transparent, sans abonnement. Vous ne payez qu’à la publication.",
    sections:[
      {icon:"⏱",title:"7 durées, de 10€ à 50€ / participant",body:"5 min — 10€ · 10 min — 20€ · 20 min — 30€ (le plus populaire) · 30 min — 35€ · 40 min — 40€ · 50 min — 45€ · 60 min — 50€. Vous choisissez la durée à la création de l’étude ; le tarif s’applique par participant."},
      {icon:"💸",title:"Le participant reçoit 90%",body:"StudyReach prélève 10% de frais de service. Le participant est donc rémunéré de 9€ (5 min) à 45€ (60 min) net, versé sur son compte bancaire après validation."},
      {icon:"🤖",title:"Option Entretiens IA — +10€ / participant",body:"Activez l'IA pour conduire les entretiens automatiquement. Vous définissez le guide de questions, l'IA gère tout le reste et vous livre un rapport complet. Disponible pour tous les formats."},
      {icon:"↩️",title:"Vous ne payez que pour les entretiens réalisés",body:"Le budget de votre étude est bloqué à la publication, mais si vous la fermez avant d’avoir atteint le nombre de participants visé, le solde non utilisé est automatiquement recrédité sur votre portefeuille."},
      {icon:"💳",title:"Paiement par carte ou virement SEPA sur facture",body:"Vous rechargez votre portefeuille par carte bancaire (crédit immédiat) ou par virement bancaire SEPA sur facture, avec bon de commande possible : une option pensée pour les universités, laboratoires et entreprises. Paiements traités de façon sécurisée par Stripe."},
    ]
  },
  "for-participants":{
    title:"Études rémunérées en France : de 9 € à 45 € par étude",
    subtitle:"Participez à des entretiens, tests et questionnaires de chercheurs et d'entreprises, et soyez payé par virement bancaire. L'inscription est gratuite.",
    sections:[
      {icon:"💸",title:"Combien peut-on gagner avec une étude StudyReach ?",body:"La rémunération dépend de la durée de l'étude : 5 min — 9 € · 10 min — 18 € · 20 min — 27 € · 30 min — 31,50 € · 40 min — 36 € · 50 min — 40,50 € · 60 min — 45 €. Ces montants sont nets : ils tiennent déjà compte des 10 % de frais de service prélevés par StudyReach."},
      {icon:"🏦",title:"Comment et quand suis-je payé ?",body:"Une fois votre participation validée par le chercheur, le montant est crédité sur votre solde StudyReach. Vous demandez un retrait quand vous le souhaitez, et le virement bancaire (via Stripe) arrive sur votre compte sous 24 à 72 h après la demande."},
      {icon:"🆓",title:"L'inscription est-elle vraiment gratuite ?",body:"Oui. Créer un compte participant et accéder aux études est gratuit, et on ne vous demande jamais de payer pour débloquer une étude. Ce sont les chercheurs qui financent la rémunération."},
      {icon:"🧪",title:"Quels types d'études et combien de temps ça prend ?",body:"Entretiens, tests d'utilisabilité de sites et d'applications, questionnaires, journaux de bord (diary studies)… Les études durent de 5 à 60 minutes. La plupart se font en ligne depuis chez vous, à votre rythme ; certaines peuvent se dérouler en personne, la fiche de l'étude précise alors le lieu."},
      {icon:"🎯",title:"Comment les études me sont-elles proposées ?",body:"Vous créez un profil participant (profession, âge, région, centres d'intérêt). Les chercheurs définissent leurs critères de ciblage, et vous n'êtes notifié que des études qui correspondent à votre profil. Plus votre profil est complet, plus vous recevez de propositions adaptées."},
      {icon:"📉",title:"Peut-on en faire un revenu régulier ?",body:"Il faut rester réaliste : les études disponibles dépendent des chercheurs et de votre profil, et StudyReach ne garantit ni un volume d'études ni un revenu régulier. Considérez-le comme un complément ponctuel, pas comme un salaire."},
      {icon:"✅",title:"Comment s'inscrire en quelques minutes ?",body:"1. Créez votre compte participant (gratuit). 2. Complétez votre profil. 3. Recevez les études qui vous correspondent et inscrivez-vous à celles qui vous intéressent. 4. Participez, puis attendez la validation du chercheur. 5. Retirez vos gains par virement bancaire."},
      {icon:"🔒",title:"Mes données sont-elles protégées ?",body:"Oui, conformément au RGPD. Seuls les chercheurs dont vous acceptez l'étude ont accès à vos réponses, et vous pouvez demander la suppression de vos données à tout moment depuis vos paramètres."},
    ]
  },
  "status":{
    title:"Status de la plateforme",
    subtitle:"Surveillance en temps réel des services StudyReach.",
    sections:[
      {icon:"🟢",title:"API Authentification — Opérationnel",body:"Inscription, connexion et gestion des sessions fonctionnent normalement. Aucun incident signalé."},
      {icon:"🟢",title:"Base de données — Opérationnel",body:"Lecture et écriture des données (profils, études, transactions) fonctionnent normalement."},
      {icon:"🟢",title:"Paiements Stripe — Opérationnel",body:"Les virements bancaires vers les participants sont traités normalement sous 24-72h après la demande de retrait."},
      {icon:"🟢",title:"Interface web — Opérationnel",body:"L’application est accessible et fonctionne normalement sur tous les appareils."},
    ]
  },
  "comparatif":{
    title:"StudyReach vs UserTesting, Respondent, Prolific, Userlynx",
    subtitle:"Quelle est la meilleure alternative pour recruter des participants à vos études en France ? Un comparatif honnête, critère par critère.",
    sections:[
      {icon:"🇫🇷",title:"Le positionnement StudyReach",body:"StudyReach est une marketplace 100% dédiée au marché français : panel de participants basés en France, interface et support en français, hébergement des données en Europe."},
      {icon:"🎯",title:"vs UserTesting",body:"UserTesting est la référence historique des tests utilisateurs, avec un panel international de plusieurs millions de participants et une exécution très mature. Mais c'est aussi l'une des plateformes les plus chères du marché, avec des tarifs en dollars pensés pour de grandes équipes UX internationales — souvent plusieurs centaines d'euros par participant. Pour une étude ciblant spécifiquement un public français, StudyReach offre un ciblage local natif à un tarif nettement inférieur, sans minimum d'engagement."},
      {icon:"🌍",title:"vs Respondent",body:"Respondent fonctionne sur un principe proche de StudyReach : une marketplace mettant en relation chercheurs et participants rémunérés, plutôt qu'un simple outil de test. La différence tient au marché : Respondent est une plateforme anglophone au panel majoritairement international, quand StudyReach est pensée dès le départ pour le recrutement en France, avec une conformité RGPD native plutôt qu'adaptée après coup."},
      {icon:"🎓",title:"vs Prolific",body:"Prolific s'adresse en priorité à la recherche académique et aux études quantitatives à grande échelle (sondages, expérimentations), avec un panel international de plus de 200 000 participants vérifiés. StudyReach couvre un usage plus large — entretiens qualitatifs, tests UX, études produit et marketing — avec un panel exclusivement français et un mode entretien IA pour les études qui n'ont pas besoin de présence humaine en direct."},
      {icon:"🔍",title:"vs Userlynx",body:"Userlynx est, comme StudyReach, un acteur français positionné sur la conformité RGPD et le marché local — c'est la comparaison la plus proche. Les deux plateformes partagent cette philosophie \"pensé pour la France\". StudyReach se distingue par son modèle de tarification à l'acte sans abonnement et par son option d'entretiens conduits automatiquement par IA."},
    ]
  },
  // Page « hub » des outils d'étude : montre qu'on fonctionne avec n'importe quel
  // outil via le lien d'étude (aucune intégration). Les titres qui finissent par
  // « ? » sont exposés en FAQPage (voir buildSchema dans prerender.mjs).
  // Les marques sont citées à titre d'exemple uniquement : toujours écrire
  // « compatible » / « lien », jamais « partenaire » (aucun accord n'existe).
  "outils-compatibles":{
    title:"Recrutez des participants français pour l'outil que vous utilisez déjà",
    subtitle:"Vous avez déjà l'outil, il vous manque les participants ? Collez le lien de votre étude (Google Forms, Typeform, Maze, Lookback, dscout, Zoom…), nos participants français la complètent, vous validez et ils sont payés.",
    sections:[
      {icon:"🔗",title:"Comment ça marche avec l'outil que j'utilise déjà ?",body:"Vous créez votre étude dans l'outil de votre choix (questionnaire, test utilisateur, visioconférence…), puis vous la publiez sur StudyReach en collant son lien à l'étape « Lien de votre étude ». Aucune intégration, aucun plugin, aucune clé API : les participants ouvrent votre lien, réalisent l'étude dans votre outil, puis reviennent sur StudyReach indiquer qu'ils ont terminé. Vous vérifiez leur participation dans votre outil et validez chaque participant : il n'est payé qu'après votre validation, et vous pouvez la refuser si l'étude n'a pas été réellement réalisée."},
      {icon:"👥",title:"Qui sont les participants ?",body:"Des participants basés en France, inscrits gratuitement sur StudyReach. À la publication, notre algorithme notifie ceux qui correspondent à votre cible (critères de profil et zone géographique). Ceux que l'étude intéresse répondent ensuite à vos questions de présélection : seuls les profils qui remplissent vos conditions peuvent rejoindre l'étude."},
      {icon:"📝",title:"Questionnaires et sondages : Google Forms, Typeform, SurveyMonkey, LimeSurvey, Qualtrics, Conjointly",body:"Publiez le lien de partage de votre étude. C'est le cas le plus simple : le participant répond dans votre outil, puis confirme sa participation sur StudyReach. Pratique pour un mémoire, une thèse ou un sondage destiné à un public français."},
      {icon:"🖥️",title:"Tests utilisateurs : Maze, Lookback, Useberry, Lyssna, Userlytics",body:"Collez le lien de test ou d'invitation de votre étude. Les participants français réalisent le test dans votre outil : vous gardez vos enregistrements et vos résultats là où vous les analysez déjà."},
      {icon:"🔬",title:"Plateforme de recherche : dscout",body:"Dans dscout, récupérez le lien de partage (« share link ») de votre étude et collez-le dans StudyReach : nos participants français l'ouvrent et la complètent, notamment pour un marché ou un profil local difficile à couvrir avec un panel international. Attention au paiement : dans dscout, choisissez un paiement hors dscout, car c'est StudyReach qui rémunère les participants."},
      {icon:"🎥",title:"Entretiens en visioconférence : Zoom, Google Meet, Microsoft Teams",body:"Collez le lien de votre réunion (Zoom, Google Meet, Microsoft Teams) ou de votre outil de prise de rendez-vous. Vous pouvez aussi proposer vos créneaux directement sur StudyReach : chaque participant accepté réserve le sien (un seul participant par créneau pour un entretien individuel) et vous suivez tout dans votre agenda StudyReach. Sans créneaux, les participants utilisent directement votre lien."},
      {icon:"✅",title:"Mon outil est-il compatible ?",body:"Tout outil dont l'étude s'ouvre depuis un lien (lien public, lien de partage ou lien d'invitation) fonctionne. Vérifiez seulement deux choses : que des participants extérieurs peuvent y accéder sans avoir à créer de compte, et qu'aucune rémunération n'est prévue dans l'outil, puisque c'est StudyReach qui paie les participants. L'aide de votre outil l'indique généralement sous « lien d'invitation », « share link » ou « participants externes »."},
      {icon:"®️",title:"Marques citées",body:"Google Forms, Typeform, SurveyMonkey, LimeSurvey, Qualtrics, Conjointly, Maze, Lookback, Useberry, Lyssna, Userlytics, dscout, Zoom, Google Meet et Microsoft Teams sont des marques de leurs propriétaires respectifs. Elles sont citées à titre d'exemples d'outils dont l'étude peut être partagée par un lien : StudyReach n'est ni affilié, ni partenaire de ces sociétés."},
    ]
  },
  "faq":{
    title:"FAQ",
    subtitle:"Les réponses aux questions les plus fréquentes.",
    sections:[
      {icon:"💰",title:"Comment sont calculés les paiements ?",body:"Les chercheurs paient un tarif fixe par participant, selon la durée de l’entretien. StudyReach prélève 10% de frais de service. Le participant reçoit donc 90% du montant : crédité sur son solde après validation de l’entretien, puis versé sur son compte bancaire sous 24-72h une fois le retrait demandé."},
      {icon:"💳",title:"Quels moyens de paiement acceptez-vous ?",body:"Vous rechargez votre portefeuille par carte bancaire (crédit immédiat) ou par virement bancaire SEPA sur facture, avec bon de commande possible : une option pensée pour les universités, laboratoires et entreprises. Les coordonnées bancaires et la facture proforma sont disponibles dans votre espace chercheur, et votre portefeuille est crédité automatiquement dès réception du virement (en général 1 à 3 jours ouvrés). Les participants sont rémunérés par virement bancaire via Stripe. Tous les paiements sont traités de façon sécurisée par Stripe."},
      {icon:"📋",title:"Comment créer une étude ?",body:"Connectez-vous à votre espace chercheur, cliquez sur « Nouvelle étude », choisissez le thème, la durée et le type d’étude, rechargez votre portefeuille et publiez. Votre étude est immédiatement visible par les participants."},
      {icon:"↩️",title:"Que se passe-t-il si je ferme une étude avant la fin ?",body:"Les participants déjà interviewés sont rémunérés normalement. Le solde correspondant aux places non utilisées (budget bloqué moins entretiens réalisés) est automatiquement recrédité sur votre portefeuille."},
      {icon:"👥",title:"Comment sont sélectionnés les participants ?",body:"Quand vous publiez une étude, vous définissez votre cible : critères de profil (profession, âge, centres d’intérêt…) et zone géographique. StudyReach notifie alors automatiquement les participants qui correspondent à ces critères. Ceux que l’étude intéresse répondent à vos questions de présélection : seuls les profils qui remplissent vos conditions peuvent rejoindre l’étude."},
      {icon:"🤖",title:"Comment fonctionne le mode IA ?",body:"En activant le mode IA (+10€ par participant), notre intelligence artificielle conduit l'entretien à votre place selon vos critères. Elle gère les relances et vous livre un rapport complet avec verbatims après chaque entretien."},
      {icon:"🔒",title:"Mes données sont-elles sécurisées ?",body:"Oui. StudyReach est conforme au RGPD. Votre base de données est hébergée en Europe et vos données ne sont jamais revendues à des tiers. Les entretiens menés par l’IA sont traités par un prestataire d’intelligence artificielle américain (Groq). Les entretiens sont accessibles uniquement aux parties concernées."},
      {icon:"✉️",title:"Je n’ai pas trouvé ma réponse, que faire ?",body:"Contactez-nous directement à contact@getstudyreach.com. Nous répondons généralement sous 48h ouvrées."},
    ]
  },
};

export const LEGAL_PAGES={
  terms:{title:"Conditions Générales d'Utilisation",sections:[{t:"1. Objet",c:"Les présentes CGU régissent l'utilisation de la plateforme StudyReach, accessible depuis www.getstudyreach.com. En créant un compte, vous acceptez sans réserve les présentes conditions."},{t:"2. Inscription",c:"L'inscription est gratuite. Vous devez fournir des informations exactes. Vous êtes responsable de la confidentialité de vos identifiants."},{t:"3. Services",c:"StudyReach permet à des chercheurs de recruter des participants pour des études qualitatives. Les chercheurs paient par participant recruté. Les participants reçoivent une rémunération par virement bancaire."},{t:"4. Tarification",c:"Les tarifs varient selon la durée de l’entretien, de 10€ (5 min) à 50€ (60 min) par participant. Une option entretiens IA est disponible pour +10€ par participant. StudyReach prélève 10% de frais de service sur la rémunération de chaque participant. Le client paie un prix fixe, les participants reçoivent 90% de ce montant. Ces tarifs peuvent évoluer."},{t:"5. Paiements",c:"Les chercheurs alimentent leur portefeuille par carte bancaire ou par virement bancaire SEPA sur facture (bon de commande possible). Le portefeuille est crédité automatiquement à réception du virement. Les paiements aux participants sont effectués par virement bancaire (Stripe) dans un délai de 24 à 72h après la demande de retrait."},{t:"6. Résiliation",c:"Vous pouvez supprimer votre compte à tout moment depuis vos paramètres. StudyReach se réserve le droit de suspendre tout compte en cas de non-respect des présentes CGU."},{t:"7. Données des études et sous-traitance",c:"Pour les données personnelles des participants collectées dans une étude (réponses, enregistrements audio ou vidéo, transcriptions), le chercheur est responsable de traitement : il définit les finalités, choisit la base légale, renseigne les informations affichées aux participants avant l'étude et fixe la durée de conservation. StudyReach agit comme sous-traitant au sens de l'article 28 du RGPD : elle traite ces données uniquement pour le compte du chercheur et selon ses instructions, pour faire fonctionner l'étude (conduite des entretiens, stockage, transcription, rapports). StudyReach garantit la confidentialité de ces données, applique des mesures de sécurité appropriées, ne les utilise pas pour ses propres finalités, limite l'accès aux personnes et sous-traitants nécessaires (liste dans la Politique de confidentialité), informe le chercheur de toute violation de données dans les meilleurs délais, l'aide à répondre aux demandes d'exercice de droits des participants et supprime les données de l'étude à sa demande. Le chercheur s'engage à ne collecter que les données nécessaires à son étude et à respecter le RGPD. En publiant une étude, le chercheur accepte la présente clause, qui tient lieu d'accord de sous-traitance."}]},
  privacy:{title:"Politique de Confidentialité",sections:[{t:"1. Responsable de traitement",c:"Le responsable de traitement est Samira Koibich, auto-entrepreneur (SIRET : 106 697 063 00019), 5 rue Adalbert Simond, 78970 Mézières-sur-Seine, France. Contact : contact@getstudyreach.com. StudyReach est responsable de traitement pour les données de votre compte, des paiements et de la mise en relation entre chercheurs et participants. Pour les données collectées dans une étude (réponses, enregistrements, transcriptions), le chercheur qui a publié l'étude est responsable de traitement et StudyReach agit comme son sous-traitant."},{t:"2. Données des études",c:"Avant de participer à une étude, un écran vous indique qui est responsable, à quoi servent vos données, si l'audio ou la vidéo est enregistré, qui y accède, combien de temps elles sont conservées et comment exercer vos droits. Dans les études menées par l'IA, vos réponses (texte, audio, vidéo) sont envoyées à un prestataire d'intelligence artificielle pour conduire l'entretien, transcrire l'audio et rédiger le rapport destiné au chercheur. Pour les études réalisées via un lien externe (Zoom, Typeform…), la collecte relève des outils choisis par le chercheur."},{t:"3. Sous-traitants",c:"StudyReach fait appel aux sous-traitants suivants : Supabase (hébergement base de données, région EU — Irlande), Vercel (hébergement du site et mesure d'audience), Stripe (traitement des paiements, certifié PCI-DSS), Resend (envoi d'emails transactionnels), Groq (traitement par intelligence artificielle : conduite des entretiens, transcription audio et vidéo, rapports). Certains de ces prestataires sont des sociétés américaines et peuvent traiter des données hors de l'Union européenne. Ces prestataires sont soumis à des obligations strictes de confidentialité et de sécurité."},{t:"4. Données collectées",c:"Nous collectons : nom, prénom, adresse e-mail, profession, coordonnées bancaires (participants), données de paiement (chercheurs), et données d'utilisation anonymisées. Dans une étude : réponses, enregistrements audio ou vidéo et transcriptions des participants."},{t:"5. Utilisation",c:"Ces données sont utilisées pour fournir le service, effectuer les paiements, améliorer la plateforme et, avec votre consentement, vous envoyer des communications."},{t:"6. Vos droits (RGPD)",c:"Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de portabilité et d'opposition. Exercez vos droits via votre espace paramètres ou à contact@getstudyreach.com. Pour les données collectées dans une étude, adressez votre demande à l'email indiqué sur l'écran d'information de l'étude. Si vous nous écrivez, nous la transmettons au chercheur responsable dans les meilleurs délais. Vous pouvez aussi saisir la CNIL (www.cnil.fr)."},{t:"7. Conservation",c:"Vos données sont conservées pendant la durée de votre compte + 3 ans (obligations légales). Les données de paiement sont conservées 10 ans. Les données d'une étude sont conservées pour la durée choisie par le chercheur et indiquée aux participants avant l'étude."},{t:"8. Sécurité",c:"Nous utilisons le chiffrement SSL, le hachage des mots de passe et des audits de sécurité réguliers pour protéger vos données."}]},
  legal:{title:"Mentions Légales",sections:[{t:"Éditeur du site",c:"Le site StudyReach est édité par Samira Koibich, entrepreneur individuel (micro-entreprise) exerçant sous le nom commercial StudyReach. SIREN : 106 697 063. SIRET (siège) : 106 697 063 00019. Code APE : 8299Z. Siège : 5 rue Adalbert Simond, 78970 Mézières-sur-Seine, France. TVA non applicable, art. 293 B du CGI (franchise en base de TVA). Directeur de la publication : Valentin Coupeaud."},{t:"Contact",c:"Email : contact@getstudyreach.com"},{t:"Hébergement",c:"Le site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis. La base de données et les services backend sont hébergés par Supabase, au sein de l'Union européenne (région eu-west-1, Irlande)."},{t:"Propriété intellectuelle",c:"L'ensemble des contenus présents sur le site StudyReach (textes, graphismes, logo, icônes, structure) est protégé par les lois françaises et internationales relatives à la propriété intellectuelle. Toute reproduction, représentation ou diffusion, en tout ou partie, est interdite sans autorisation écrite préalable."},{t:"Données personnelles",c:"Conformément à la loi Informatique et Libertés du 6 janvier 1978 modifiée et au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour exercer ce droit, contactez-nous à : contact@getstudyreach.com."},{t:"Cookies",c:"Le site StudyReach utilise des cookies techniques nécessaires à son fonctionnement. Aucun cookie publicitaire ou de tracking tiers n'est utilisé sans votre consentement explicite."},{t:"Litiges",c:"En cas de litige, une solution amiable sera recherchée avant toute action judiciaire. À défaut, les tribunaux du ressort du siège de l'éditeur seront seuls compétents. Le droit français est applicable."}]},
};
