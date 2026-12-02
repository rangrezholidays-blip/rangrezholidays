import type { LocaleContent } from './types';

/**
 * Version française. Aucun prix, tarif ni montant : chaque page mène à une demande de devis
 * (formulaire, WhatsApp ou appel au +91 85272 21039).
 */
export const FR: LocaleContent = {
  ui: {
    enquireNow: "Demander un devis",
    whatsapp: "WhatsApp",
    call: "Appeler",
    whatsappMessage: "Bonjour Rangrez Holidays, je prépare un voyage en Inde et j'aimerais recevoir un devis personnalisé.",
    freeQuote: "Devis gratuit et sans engagement",
    viewTour: "Voir le circuit",
    home: "Accueil",
    tours: "Circuits",
    duration: "Durée",
    destinations: "Étapes",
    bestTime: "Meilleure période",
    groupSize: "Format du voyage",
    highlights: "Points forts",
    itinerary: "Programme jour par jour",
    day: "Jour",
    overnight: "Nuit",
    included: "Ce qui est inclus",
    notIncluded: "Non inclus",
    faqTitle: "Questions fréquentes",
    otherToursTitle: "Nos autres circuits en Inde",
    englishSiteNote: "D'autres circuits, excursions et guides pratiques sont disponibles sur notre site en anglais.",
    englishSiteLink: "Voir le site en anglais",
    languageLabel: "Langue",
  },

  home: {
    seoTitle: "Circuit Inde privé avec chauffeur | Rangrez Holidays",
    metaDescription:
      "Circuit Inde du Nord sur mesure avec chauffeur privé : Delhi, Taj Mahal, Rajasthan et Himalaya. Voyage en Inde 100 % privé, devis gratuit sur WhatsApp.",
    primaryKeyword: "circuit Inde",
    h1: "Circuit Inde sur mesure avec chauffeur privé",
    heroIntro:
      "Rangrez Holidays organise votre circuit Inde en toute liberté : une voiture climatisée avec votre propre chauffeur, des hôtels choisis selon vos envies et un itinéraire construit autour de vos dates. Delhi, le Taj Mahal à Agra, le Rajasthan, l'Uttarakhand ou l'Himachal : nous préparons un voyage sur mesure en Inde du Nord, au départ de New Delhi.",
    whyTitle: "Pourquoi voyager en Inde avec Rangrez Holidays",
    whyPoints: [
      {
        title: "Un voyage 100 % privé",
        text: "Pas de groupe ni d'horaires imposés : vous voyagez seul, en couple, en famille ou entre amis, à votre rythme.",
      },
      {
        title: "Votre chauffeur privé du début à la fin",
        text: "Le même chauffeur et la même voiture climatisée vous accompagnent d'une étape à l'autre. Ce sont nos propres véhicules et nos propres chauffeurs.",
      },
      {
        title: "Un itinéraire vraiment sur mesure",
        text: "Ajoutez une nuit, retirez une ville, changez l'ordre des étapes : chaque programme est ajusté à vos dates et à vos centres d'intérêt.",
      },
      {
        title: "Des hôtels selon vos envies",
        text: "Nous travaillons avec des hôtels partenaires en 3, 4 ou 5 étoiles, ainsi que des demeures de caractère au Rajasthan. Vous choisissez la catégorie.",
      },
      {
        title: "Des guides locaux agréés",
        text: "Sur les grands sites comme le Taj Mahal, le fort d'Amber ou Mehrangarh, un guide local agréé vous fait découvrir l'histoire des lieux.",
      },
      {
        title: "Un interlocuteur joignable à tout moment",
        text: "Avant et pendant le voyage, notre équipe à New Delhi répond sur WhatsApp ou par téléphone, 7 jours sur 7.",
      },
    ],
    howTitle: "Comment se passe la préparation de votre voyage",
    howSteps: [
      {
        title: "Envoyez-nous vos dates",
        text: "Indiquez vos dates, le nombre de voyageurs et les lieux qui vous font envie, via le formulaire ou sur WhatsApp.",
      },
      {
        title: "Recevez un programme personnalisé",
        text: "Nous vous proposons un itinéraire jour par jour, avec le type de véhicule, la catégorie d'hôtels et un devis détaillé.",
      },
      {
        title: "Ajustez jusqu'à ce qu'il vous ressemble",
        text: "Rythme, étapes, hôtels : nous modifions le programme avec vous autant de fois que nécessaire, sans engagement.",
      },
      {
        title: "Partez l'esprit tranquille",
        text: "Votre chauffeur vous attend à l'aéroport ou à votre hôtel, et notre équipe reste joignable pendant tout le voyage.",
      },
    ],
    toursTitle: "Nos circuits et excursions en Inde du Nord",
    regionsTitle: "Les régions que nous faisons découvrir",
    regions: [
      {
        name: "Delhi",
        text: "Point de départ de la plupart des voyages : les ruelles du Vieux Delhi, la Jama Masjid, le tombeau d'Humayun et le Qutub Minar.",
      },
      {
        name: "Agra",
        text: "Le Taj Mahal, le fort d'Agra et le jardin de Mehtab Bagh, à environ 3 h 30 de Delhi par l'autoroute Yamuna. Le Taj Mahal est fermé le vendredi.",
      },
      {
        name: "Rajasthan",
        text: "Jaipur, Pushkar, Jodhpur, Jaisalmer et Udaipur : forts, palais, haveli sculptées et une nuit sous tente dans le désert du Thar.",
      },
      {
        name: "Uttarakhand",
        text: "Haridwar et Rishikesh au bord du Gange, la Ganga Aarti du soir, le yoga, le rafting et les routes du Char Dham.",
      },
      {
        name: "Himachal",
        text: "Shimla, la vallée de Kullu, Manali, la vallée de Solang et le tunnel Atal : l'Himalaya accessible en voiture depuis Delhi.",
      },
    ],
    bestTimeTitle: "Quand partir en Inde du Nord ?",
    bestTimeText:
      "Pour Delhi, Agra et le Rajasthan, la meilleure saison s'étend d'octobre à mars : journées douces, ciel dégagé et nuits fraîches dans le désert. D'avril à juin, la chaleur devient très forte en plaine, surtout à Jodhpur et Jaisalmer. La mousson, de juillet à septembre, apporte des paysages verdoyants et moins de visiteurs, notamment à Udaipur, mais la plupart des camps du désert ferment. Côté montagne, Shimla et Manali se découvrent agréablement de mars à juin, et la neige est la plus probable de décembre à février. Le rafting à Rishikesh se pratique généralement de mi-septembre à juin. Dites-nous vos dates : nous vous conseillons l'itinéraire le mieux adapté à la saison.",
    faqs: [
      {
        question: "Faut-il un visa pour un voyage en Inde ?",
        answer:
          "Oui, les voyageurs français, belges, suisses et canadiens ont besoin d'un visa. Pour le tourisme, l'e-Visa se demande uniquement en ligne sur le portail officiel du gouvernement indien (indianvisaonline.gov.in). Méfiez-vous des sites intermédiaires qui imitent ce portail. Faites la demande quelques semaines avant le départ et vérifiez les conditions à jour directement sur le site officiel.",
      },
      {
        question: "L'Inde est-elle un pays sûr pour les touristes ?",
        answer:
          "Des millions de visiteurs voyagent chaque année en Inde sans difficulté. Voyager avec un chauffeur privé simplifie beaucoup les choses : vous n'avez pas à négocier de transport, votre chauffeur connaît les routes et vous dépose au plus près des sites. Appliquez les précautions habituelles (objets de valeur, eau en bouteille, tenue couvrante dans les lieux de culte) et notre équipe reste joignable pendant tout le séjour.",
      },
      {
        question: "Faut-il laisser un pourboire au chauffeur et au guide ?",
        answer:
          "Le pourboire est une coutume en Inde, mais il reste entièrement volontaire. Si vous êtes satisfait, il est d'usage d'en remettre un au chauffeur en fin de circuit et au guide après une visite. Le montant est libre et dépend de votre appréciation du service.",
      },
      {
        question: "Quelle est la meilleure période pour un circuit en Inde du Nord ?",
        answer:
          "D'octobre à mars pour Delhi, Agra et le Rajasthan. Pour l'Himachal, de mars à juin, ou de décembre à février si vous cherchez la neige. La mousson (juillet à septembre) convient à certaines régions comme Udaipur, mais pas aux camps du désert. Nous adaptons l'itinéraire à vos dates.",
      },
      {
        question: "Combien de jours prévoir pour un voyage en Inde ?",
        answer:
          "Une journée suffit pour une excursion au Taj Mahal depuis Delhi. Comptez 6 jours pour le Triangle d'Or (Delhi, Agra, Jaipur), environ 10 jours pour un circuit Rajasthan complet, 3 jours pour Haridwar et Rishikesh et 7 jours pour Shimla et Manali. Les circuits peuvent être combinés pour un voyage de deux ou trois semaines.",
      },
      {
        question: "Peut-on voyager en Inde avec des enfants ?",
        answer:
          "Oui, et le voyage privé s'y prête bien : vous faites des pauses quand vous le souhaitez, le rythme est adapté et le véhicule est choisi selon la taille de la famille. Prévenez-nous de l'âge des enfants et de vos besoins (siège enfant, chambre familiale, étapes plus courtes) pour que nous en tenions compte dans le programme.",
      },
      {
        question: "Comment est calculé le prix d'un circuit ?",
        answer:
          "Chaque voyage étant sur mesure, le prix dépend de vos dates, de la catégorie d'hôtels, du véhicule et du nombre de voyageurs. Envoyez-nous ces informations sur WhatsApp ou via le formulaire et nous vous adressons un devis personnalisé, gratuit et sans engagement.",
      },
      {
        question: "Venez-vous nous chercher à l'aéroport de Delhi ?",
        answer:
          "Oui. Votre chauffeur vous accueille à l'aéroport international de Delhi, dans une gare ou à votre hôtel, et vous y redépose en fin de voyage, en fonction de vos horaires de vol. Des guides francophones peuvent être proposés sur demande, selon les disponibilités.",
      },
    ],
    ctaTitle: "Parlons de votre voyage en Inde",
    ctaText:
      "Envoyez-nous vos dates et vos envies : nous vous répondons avec un itinéraire et un devis personnalisés. Écrivez-nous sur WhatsApp ou appelez le +91 85272 21039.",
  },

  tours: {
    "golden-triangle-classic": {
      seoTitle: "Triangle d'Or Inde : circuit privé de 6 jours",
      metaDescription:
        "Triangle d'Or Inde en 6 jours avec chauffeur privé : Delhi, Taj Mahal au lever du soleil, Fatehpur Sikri et Jaipur. Circuit sur mesure, devis gratuit.",
      primaryKeyword: "Triangle d'Or Inde",
      title: "Triangle d'Or Inde : Delhi, Agra et Jaipur en 6 jours",
      tagline: "Delhi, Agra et Jaipur en voiture privée avec chauffeur",
      duration: "5 nuits / 6 jours",
      destinations: ["New Delhi", "Agra", "Fatehpur Sikri", "Jaipur"],
      overview:
        "Le Triangle d'Or est le circuit idéal pour un premier voyage en Inde. En 5 nuits et 6 jours, vous reliez Delhi, Agra et Jaipur dans une voiture climatisée avec votre propre chauffeur, sans jamais dépendre d'un groupe. À Delhi, vous découvrez le tombeau d'Humayun, le Qutub Minar, puis les ruelles animées du Vieux Delhi en rickshaw autour de Chandni Chowk et de la Jama Masjid. À Agra, une nuit sur place vous permet d'admirer le Taj Mahal au lever du soleil, quand l'affluence est la plus faible, avant la visite du fort d'Agra. En route vers Jaipur, vous faites étape à Fatehpur Sikri, l'ancienne capitale moghole. Deux nuits dans la Ville rose laissent le temps de visiter le fort d'Amber, le City Palace, le Hawa Mahal et l'observatoire Jantar Mantar. Des guides locaux agréés vous accompagnent sur les principaux monuments. Le circuit commence et se termine à Delhi, avec transferts aéroport inclus.",
      highlights: [
        "Le Taj Mahal au lever du soleil, au moment où il y a le moins de monde",
        "Montée en jeep jusqu'aux remparts du fort d'Amber à Jaipur",
        "Balade en rickshaw dans les ruelles et les bazars du Vieux Delhi",
        "Visite de Fatehpur Sikri, la cité moghole abandonnée, et de sa porte Buland Darwaza",
        "Coucher de soleil sur le Taj Mahal depuis le jardin de Mehtab Bagh",
        "Hawa Mahal, City Palace et Jantar Mantar dans la Ville rose",
      ],
      bestTimeToVisit: "D'octobre à mars (saison la plus agréable pour les visites)",
      groupSize: "Circuit privé, pour couples, familles et amis",
      itinerary: [
        {
          day: 1,
          title: "Arrivée à New Delhi et monuments de la capitale",
          description:
            "Accueil traditionnel à l'aéroport international de Delhi et installation à l'hôtel. L'après-midi, visite du tombeau d'Humayun et du Qutub Minar, puis passage devant l'India Gate illuminée et le Rashtrapati Bhavan.",
          activities: ["Transfert privé depuis l'aéroport", "Tombeau d'Humayun, classé à l'UNESCO", "Passage en soirée devant l'India Gate"],
          overnight: "Hôtel à New Delhi",
        },
        {
          day: 2,
          title: "Le Vieux Delhi, puis route vers Agra",
          description:
            "Le matin, balade en rickshaw dans l'effervescence de Chandni Chowk et visite de la Jama Masjid. Après le déjeuner, route vers Agra par l'autoroute Yamuna dans votre berline ou SUV climatisé.",
          activities: ["Jama Masjid et marché aux épices", "Trajet par l'autoroute Yamuna", "Coucher de soleil sur le Taj Mahal depuis Mehtab Bagh, sur l'autre rive"],
          overnight: "Hôtel à Agra",
        },
        {
          day: 3,
          title: "Le Taj Mahal à l'aube, le fort d'Agra et route vers Jaipur",
          description:
            "Découvrez le Taj Mahal dans la lumière rose et dorée du petit matin. Retour pour le petit-déjeuner, visite des appartements royaux du fort d'Agra, puis route vers Jaipur avec un arrêt à Fatehpur Sikri, ancienne capitale moghole remarquablement préservée.",
          activities: ["Visite guidée du Taj Mahal au lever du soleil", "Visite du fort d'Agra", "Étapes à Fatehpur Sikri et au puits à degrés d'Abhaneri"],
          overnight: "Hôtel à Jaipur",
        },
        {
          day: 4,
          title: "Fort d'Amber, City Palace et Jantar Mantar",
          description:
            "Montée au fort d'Amber, avec vue sur le lac Maota. Visite du Sheesh Mahal (le palais des Miroirs), arrêt photo devant le Hawa Mahal (le palais des Vents) et découverte de l'observatoire astronomique Jantar Mantar.",
          activities: ["Visite du fort d'Amber", "Arrêt photo au Hawa Mahal", "Visite du musée du City Palace", "Rencontre d'artisans : pierres précieuses et impression au bloc"],
          overnight: "Hôtel à Jaipur",
        },
        {
          day: 5,
          title: "Jaipur à votre rythme et retour à Delhi",
          description:
            "Arrêt devant le Jal Mahal, le palais sur l'eau. Déjeuner rajasthani traditionnel, puis retour tranquille vers Delhi par la route.",
          activities: ["Point de vue sur le Jal Mahal", "Déjeuner thali rajasthani", "Route vers Delhi avec votre chauffeur"],
          overnight: "Hôtel à New Delhi (Aerocity)",
        },
        {
          day: 6,
          title: "Départ de Delhi",
          description:
            "Petit-déjeuner à votre rythme. Transfert privé vers l'aéroport, calé sur l'horaire de votre vol.",
          activities: ["Matinée libre", "Transfert privé vers l'aéroport"],
          overnight: "Départ",
        },
      ],
      inclusions: [
        "Véhicule climatisé avec chauffeur pendant tout le circuit (berline, Innova Crysta ou Tempo Traveller)",
        "Taxes routières entre États, péages, carburant, parking et indemnités du chauffeur",
        "Guides agréés anglophones ou d'autres langues sur chaque grand monument",
        "Accueil traditionnel avec guirlande de fleurs et aarti à l'arrivée",
        "Eau minérale dans le véhicule pendant tout le voyage",
        "Balade en rickshaw dans le Vieux Delhi et montée en jeep au fort d'Amber",
        "Assistance Rangrez Holidays joignable 24 h/24 pendant le circuit",
      ],
      exclusions: [
        "Billets d'entrée des monuments (nous pouvons vous aider à les réserver)",
        "Dépenses personnelles, blanchisserie et droits photo éventuels",
        "Vols internationaux et intérieurs",
      ],
      faqs: [
        {
          question: "Combien de jours faut-il pour le Triangle d'Or ?",
          answer:
            "Ce circuit dure 5 nuits et 6 jours, ce qui laisse un rythme détendu : Delhi, une nuit à Agra pour voir le Taj Mahal au lever du soleil, deux nuits à Jaipur et une dernière nuit près de l'aéroport de Delhi. Une version en 4 nuits est possible, et vous pouvez ajouter Ranthambore, Udaipur ou Varanasi.",
        },
        {
          question: "Le Taj Mahal est-il ouvert tous les jours ?",
          answer:
            "Non, le Taj Mahal est fermé au public tous les vendredis. Nous organisons la journée à Agra un autre jour de la semaine : indiquez-nous votre date d'arrivée et nous fixons l'ordre des villes en conséquence.",
        },
        {
          question: "Où commence et où se termine le circuit ?",
          answer:
            "Il commence et se termine à Delhi. Votre chauffeur vous accueille le premier jour à l'aéroport, à la gare ou à votre hôtel, et vous dépose à l'aéroport le sixième jour en fonction de votre vol.",
        },
        {
          question: "Quelles catégories d'hôtels peut-on choisir ?",
          answer:
            "Vous pouvez choisir des hôtels 3, 4 ou 5 étoiles, ou des demeures historiques à Jaipur. L'itinéraire reste le même, seuls les hôtels changent. Dites-nous votre préférence et nous établissons le devis pour cette catégorie.",
        },
        {
          question: "Comment est établi le prix du Triangle d'Or ?",
          answer:
            "Il dépend de vos dates, de la catégorie d'hôtels, du véhicule et du nombre de voyageurs. Envoyez-nous vos dates et le nombre de participants sur WhatsApp : nous vous répondons avec un devis personnalisé.",
        },
      ],
    },

    "rajasthan-royal-heritage": {
      seoTitle: "Circuit Rajasthan 10 jours avec chauffeur privé",
      metaDescription:
        "Circuit Rajasthan privé de 10 jours : Jaipur, Pushkar, Jodhpur, Jaisalmer, Ranakpur et Udaipur. Voyage Rajasthan sur mesure avec chauffeur, devis gratuit.",
      primaryKeyword: "circuit Rajasthan",
      title: "Circuit Rajasthan de 10 jours : forts, désert et palais",
      tagline: "Jaipur, Pushkar, Jodhpur, Jaisalmer et Udaipur, la terre des maharajas",
      duration: "9 nuits / 10 jours",
      destinations: ["Jaipur", "Pushkar", "Jodhpur", "Jaisalmer (désert du Thar)", "Ranakpur", "Udaipur"],
      overview:
        "Ce circuit Rajasthan de 9 nuits et 10 jours vous fait traverser la terre des maharajas en voiture privée, avec le même chauffeur du premier au dernier jour. Le départ se fait de Delhi ou de Jaipur. À Jaipur, la Ville rose, vous visitez le fort d'Amber, le fort de Jaigarh, le City Palace et le Jantar Mantar. La route passe ensuite par Pushkar, son lac sacré et son temple de Brahma, avant Jodhpur, la Ville bleue, dominée par l'immense fort de Mehrangarh. À Jaisalmer, vous découvrez un fort encore habité et les haveli sculptées de Patwon et de Salim Singh, puis vous passez une nuit sous tente dans les dunes de Sam, avec balade à dos de chameau. Sur la route d'Udaipur, le temple jaïn de Ranakpur et ses piliers de marbre ciselés sont une étape incontournable. Trois nuits à Udaipur concluent ce voyage Rajasthan : City Palace, promenade en bateau sur le lac Pichola et coucher de soleil au palais de la Mousson.",
      highlights: [
        "Promenade privée en bateau sur le lac Pichola, face au Lake Palace et au Jag Mandir",
        "Nuit sous tente dans le désert du Thar, avec balade à dos de chameau",
        "Visite des haveli de grès sculpté de Patwon et de Salim Singh à Jaisalmer",
        "Visite guidée du fort de Mehrangarh, qui domine la Ville bleue de Jodhpur",
        "Le temple jaïn de Ranakpur et ses 1 444 piliers de marbre",
        "Le lac sacré de Pushkar et son temple dédié à Brahma",
      ],
      bestTimeToVisit: "D'octobre à avril (climat agréable dans le désert et festivals)",
      groupSize: "Circuit privé, pour couples, familles et petits groupes",
      itinerary: [
        {
          day: 1,
          title: "Arrivée dans la Ville rose, Jaipur",
          description:
            "Prise en charge à votre hôtel ou à l'aéroport de Delhi (environ 5 heures de route jusqu'à Jaipur), ou à l'aéroport ou la gare de Jaipur. En soirée, visite du temple Birla puis dîner à Chokhi Dhani, avec cuisine rajasthanie, musique et danses folkloriques.",
          activities: ["Accueil à l'arrivée", "Soirée culturelle", "Musique et danses folkloriques du Rajasthan"],
          overnight: "Haveli à Jaipur",
        },
        {
          day: 2,
          title: "Forts et palais de Jaipur",
          description: "Journée complète de visite : fort d'Amber, fort de Jaigarh, City Palace et Jantar Mantar.",
          activities: ["Montée au fort d'Amber", "Visite du City Palace", "Balade photo dans la Ville rose"],
          overnight: "Haveli à Jaipur",
        },
        {
          day: 3,
          title: "Pushkar la sacrée et route vers Jodhpur",
          description:
            "Route vers le lac sacré de Pushkar et son temple de Brahma, l'un des très rares temples dédiés à ce dieu. Poursuite à travers les plaines désertiques jusqu'à Jodhpur.",
          activities: ["Promenade autour du lac et des ghats de Pushkar", "Visite du temple de Brahma", "Route vers Jodhpur"],
          overnight: "Hôtel à Jodhpur",
        },
        {
          day: 4,
          title: "Fort de Mehrangarh, Jaswant Thada et ruelles bleues",
          description:
            "Visite de l'imposant fort de Mehrangarh et du mémorial en marbre blanc de Jaswant Thada. Balade dans le dédale des ruelles bleues du quartier de Navchokiya.",
          activities: ["Visite du fort de Mehrangarh avec audioguide", "Jaswant Thada", "Tour de l'Horloge et marché Sadar"],
          overnight: "Hôtel à Jodhpur",
        },
        {
          day: 5,
          title: "De Jodhpur au fort doré de Jaisalmer",
          description:
            "Route à travers le désert vers Jaisalmer. En soirée, promenade dans les marchés animés de la ville de grès doré.",
          activities: ["Route du désert via Pokhran", "Coucher de soleil sur les remparts du fort doré"],
          overnight: "Hôtel à Jaisalmer",
        },
        {
          day: 6,
          title: "Le fort vivant de Jaisalmer et nuit dans les dunes de Sam",
          description:
            "Visite du fort doré de Jaisalmer, classé à l'UNESCO, et de ses temples jaïns sculptés. L'après-midi, transfert vers les dunes de Sam pour une balade à dos de chameau et une nuit au camp.",
          activities: ["Visite du Sonar Qila", "Patwon Ki Haveli", "Balade à dos de chameau dans le désert du Thar", "Danses kalbelia et feu de camp"],
          overnight: "Camp sous tente dans le désert du Thar",
        },
        {
          day: 7,
          title: "Lever de soleil sur les dunes, Ranakpur et Udaipur",
          description:
            "Lever de soleil sur les dunes, puis traversée des collines des Aravalli avec un arrêt au temple de marbre de Ranakpur, avant d'arriver à Udaipur.",
          activities: ["Thé au lever du soleil dans le désert", "Temple de Ranakpur et ses 1 444 piliers", "Route des collines des Aravalli"],
          overnight: "Hôtel au bord du lac à Udaipur",
        },
        {
          day: 8,
          title: "Udaipur, la ville des lacs : City Palace et Saheliyon Ki Bari",
          description:
            "Visite du City Palace qui surplombe le lac Pichola, du temple de Jagdish, puis pause dans le jardin royal aux fontaines de Saheliyon Ki Bari.",
          activities: ["Musée du City Palace", "Temple de Jagdish", "Jardin royal de Saheliyon Ki Bari"],
          overnight: "Hôtel au bord du lac à Udaipur",
        },
        {
          day: 9,
          title: "Bateau sur le lac Pichola et palais de la Mousson",
          description:
            "Promenade en bateau privé sur le lac Pichola avec visite du palais de l'île de Jag Mandir. L'après-midi, montée au palais de la Mousson de Sajjangarh pour un coucher de soleil à 360 degrés.",
          activities: ["Bateau privé sur le lac Pichola", "Visite du palais de Jag Mandir", "Coucher de soleil au palais de la Mousson"],
          overnight: "Hôtel au bord du lac à Udaipur",
        },
        {
          day: 10,
          title: "Départ d'Udaipur",
          description: "Petit-déjeuner avec vue sur les palais, puis transfert vers l'aéroport Maharana Pratap d'Udaipur.",
          activities: ["Petit-déjeuner à votre rythme", "Transfert privé vers l'aéroport"],
          overnight: "Départ",
        },
      ],
      inclusions: [
        "Véhicule climatisé privé pendant les 10 jours (Innova Crysta ou berline) avec chauffeur",
        "Péages, permis entre États, parkings et indemnités du chauffeur",
        "Une nuit sous tente dans le désert avec dîner et spectacle de danses",
        "Promenade privée en bateau au coucher du soleil sur le lac Pichola",
        "Balade à dos de chameau dans les dunes de Sam à Jaisalmer",
        "Guides locaux anglophones ou d'autres langues sur les principaux monuments",
        "Assistance Rangrez Holidays joignable 24 h/24 dans tout le Rajasthan",
      ],
      exclusions: ["Billets d'entrée des monuments", "Blanchisserie, boissons et pourboires"],
      faqs: [
        {
          question: "Ce circuit Rajasthan peut-il partir de Delhi ?",
          answer:
            "Oui. Nous venons vous chercher à Delhi le premier jour et rejoignons Jaipur en environ 5 heures par l'autoroute. Si vous êtes déjà à Jaipur, le circuit démarre directement de là.",
        },
        {
          question: "Où se termine le circuit et comment rentrer à Delhi ?",
          answer:
            "Le circuit se termine à Udaipur le dixième jour. La plupart des voyageurs prennent un vol ou un train de nuit vers Delhi ou Mumbai. Si vous préférez rentrer par la route, nous pouvons ajouter une nuit en chemin, par exemple à Pushkar ou à Jaipur.",
        },
        {
          question: "La nuit dans le désert est-elle incluse ?",
          answer:
            "Oui. Une nuit se passe dans un camp sous tente dans les dunes de Sam, près de Jaisalmer, avec balade à dos de chameau, musique folklorique et dîner. Les tentes ont une salle de bain privative et vous pouvez choisir un camp standard ou haut de gamme.",
        },
        {
          question: "Quelle est la meilleure période pour un voyage au Rajasthan ?",
          answer:
            "D'octobre à mars, le climat est le plus agréable. D'avril à juin, il fait très chaud, surtout à Jaisalmer et Jodhpur. La mousson (juillet à septembre) est plus calme et belle à Udaipur, mais la plupart des camps du désert sont fermés.",
        },
        {
          question: "Comment est établi le prix de ce circuit Rajasthan ?",
          answer:
            "Il dépend de vos dates, de la catégorie d'hôtels (standard, 4 étoiles, 5 étoiles ou palais historiques), du véhicule et du nombre de voyageurs. L'itinéraire peut aussi être raccourci ou modifié. Envoyez-nous vos dates sur WhatsApp pour recevoir un devis personnalisé.",
        },
      ],
    },

    "same-day-agra-taj-mahal": {
      seoTitle: "Excursion Taj Mahal depuis Delhi en voiture privée",
      metaDescription:
        "Excursion Taj Mahal depuis Delhi en une journée : voiture privée avec chauffeur, guide agréé à Agra, fort d'Agra et Mehtab Bagh. Devis gratuit sur WhatsApp.",
      primaryKeyword: "excursion Taj Mahal depuis Delhi",
      title: "Excursion Taj Mahal depuis Delhi en une journée",
      tagline: "Taj Mahal, fort d'Agra et Mehtab Bagh en voiture privée depuis Delhi (option train Gatimaan Express)",
      duration: "Une journée (12 à 14 heures)",
      destinations: ["Prise en charge à Delhi NCR", "Taj Mahal", "Fort d'Agra", "Mehtab Bagh", "Retour à Delhi"],
      overview:
        "Cette excursion Taj Mahal depuis Delhi vous permet de découvrir Agra en une seule journée, en voiture privée avec chauffeur. Départ vers 6 heures du matin de votre hôtel ou de votre domicile à Delhi, Noida ou Gurugram, puis environ 3 h 30 de route sur l'autoroute Yamuna. À Agra, un guide local agréé vous attend pour la visite du Taj Mahal, puis du fort d'Agra, la grande forteresse de grès rouge des empereurs moghols. En fin d'après-midi, vous admirez le Taj Mahal depuis le jardin de Mehtab Bagh, sur l'autre rive de la Yamuna, avant de reprendre la route. Retour à Delhi vers 21 heures, à votre hôtel ou à l'aéroport. Si vous préférez le train, le Gatimaan Express relie Delhi à Agra en moins de deux heures : notre voiture et votre guide vous attendent alors à la gare d'Agra. Attention, le Taj Mahal est fermé le vendredi : choisissez un autre jour de la semaine.",
      highlights: [
        "Prise en charge tôt le matin à votre porte, partout à Delhi, Noida ou Gurugram",
        "Aide pour réserver vos billets du Taj Mahal en ligne et éviter la file d'attente",
        "Visite détaillée du Diwan-i-Khas et du palais de Jahangir au fort d'Agra",
        "Pause déjeuner dans un bon restaurant ou dégustation de petha et de cuisine moghole",
        "Vue sur le Taj Mahal depuis Mehtab Bagh, de l'autre côté de la Yamuna",
        "Retour à votre hôtel ou à l'aéroport de Delhi le soir même",
      ],
      bestTimeToVisit: "Toute l'année (Taj Mahal fermé le vendredi)",
      groupSize: "Voyageurs seuls, couples, familles et groupes professionnels",
      itinerary: [
        {
          day: 1,
          title: "Aller-retour Delhi – Agra dans la journée",
          description:
            "6 h 00 : prise en charge à votre porte en berline ou Innova climatisée. 9 h 30 : arrivée à Agra et rencontre avec votre guide. 10 h 00 : visite guidée du Taj Mahal. 13 h 00 : déjeuner dans un restaurant réputé. 14 h 30 : visite du fort d'Agra en grès rouge. 16 h 30 : vue sur le Taj Mahal depuis Mehtab Bagh, de l'autre côté de la Yamuna. 17 h 30 : retour vers Delhi par l'autoroute. 21 h 00 : dépose à votre hôtel, domicile ou à l'aéroport.",
          activities: [
            "Prise en charge à domicile à Delhi NCR",
            "Trajet par l'autoroute Yamuna",
            "Visite guidée du Taj Mahal",
            "Appartements royaux du fort d'Agra",
            "Point de vue de Mehtab Bagh en fin de journée",
            "Retour à votre porte",
          ],
          overnight: "Retour le jour même",
        },
      ],
      inclusions: [
        "Véhicule privé climatisé aller-retour (berline ou Innova Crysta) avec chauffeur",
        "Péages, parkings et frais d'autoroute Yamuna",
        "Guide agréé anglophone ou d'une autre langue à Agra",
        "Bouteilles d'eau fraîche et lingettes dans la voiture",
        "Prise en charge et retour à votre porte à Delhi, Gurugram ou Noida",
      ],
      exclusions: ["Billets d'entrée des monuments", "Déjeuner et dépenses personnelles"],
      faqs: [
        {
          question: "Peut-on visiter le Taj Mahal un vendredi ?",
          answer:
            "Non, le Taj Mahal est fermé au public tous les vendredis. Le fort d'Agra et les autres monuments restent ouverts, mais nous vous conseillons de réserver cette excursion un autre jour.",
        },
        {
          question: "Combien de temps dure le trajet de Delhi à Agra ?",
          answer:
            "Environ 3 heures à 3 h 30 dans chaque sens par l'autoroute Yamuna, selon votre point de départ et la circulation. C'est pourquoi nous partons vers 6 heures et rentrons à Delhi vers 21 heures.",
        },
        {
          question: "Peut-on faire l'excursion en train plutôt qu'en voiture ?",
          answer:
            "Oui. Le Gatimaan Express part de la gare Hazrat Nizamuddin et rejoint Agra Cantt en moins de deux heures. Nous pouvons réserver les billets de train sur demande ; notre voiture et votre guide vous attendent à la gare d'Agra pour les visites.",
        },
        {
          question: "Le guide et les billets d'entrée sont-ils inclus ?",
          answer:
            "Un guide agréé anglophone est inclus à Agra (d'autres langues sur demande). Les billets d'entrée ne sont pas inclus car les tarifs diffèrent entre visiteurs étrangers et indiens ; nous vous aidons à les acheter en ligne à l'avance.",
        },
        {
          question: "Comment est établi le prix de l'excursion ?",
          answer:
            "Il dépend du véhicule (berline ou Innova Crysta), du nombre de personnes, de la langue du guide et du choix entre voiture et train. Envoyez-nous votre date sur WhatsApp et nous vous adressons un devis.",
        },
      ],
    },

    "same-day-delhi-heritage": {
      seoTitle: "Visite de Delhi en une journée avec chauffeur privé",
      metaDescription:
        "Visite de Delhi en une journée avec chauffeur privé : Vieux Delhi en rickshaw, Jama Masjid, India Gate, tombeau d'Humayun et Qutub Minar. Devis gratuit.",
      primaryKeyword: "visite de Delhi",
      title: "Visite de Delhi en une journée : Vieux et New Delhi",
      tagline: "Bazars du Vieux Delhi, Qutub Minar, tombeau d'Humayun et India Gate",
      duration: "Une journée (8 à 9 heures)",
      destinations: ["Fort Rouge (extérieur)", "Jama Masjid", "Chandni Chowk", "India Gate", "Tombeau d'Humayun", "Qutub Minar", "Temple du Lotus"],
      overview:
        "Cette visite de Delhi en une journée vous fait découvrir les deux visages de la capitale indienne, en voiture privée avec chauffeur. Le matin, un rickshaw à vélo vous emmène dans les ruelles du Vieux Delhi, autour de la Jama Masjid, de Chandni Chowk et du marché aux épices de Khari Baoli. Vous passez ensuite devant le Fort Rouge et le Raj Ghat. Après le déjeuner, place à New Delhi : les grandes avenues de Lutyens, l'India Gate, le Parlement et le Rashtrapati Bhavan, la résidence présidentielle. L'après-midi est consacré à deux sites classés au patrimoine mondial de l'UNESCO : le tombeau d'Humayun, précurseur du Taj Mahal, et le Qutub Minar, minaret de grès du XIIe siècle. Le programme dure environ 8 à 9 heures, avec prise en charge et retour à votre hôtel, à votre domicile ou à l'aéroport. Comme le circuit est privé, vous pouvez modifier les étapes, par exemple ajouter Akshardham ou le Gurudwara Bangla Sahib, et ajouter un guide sur demande.",
      highlights: [
        "Balade en rickshaw à vélo jusqu'au grand marché aux épices de Khari Baoli",
        "Les ruelles animées de Chandni Chowk et la Jama Masjid",
        "Deux sites classés à l'UNESCO : le Qutub Minar et le tombeau d'Humayun",
        "Traversée de la Delhi de Lutyens : India Gate, Parlement et Rashtrapati Bhavan",
        "Moment de calme au temple du Lotus, lieu de culte bahá'í",
      ],
      bestTimeToVisit: "Toute l'année (idéalement d'octobre à mars)",
      groupSize: "Visite privée avec chauffeur",
      itinerary: [
        {
          day: 1,
          title: "Une journée complète pour découvrir la capitale",
          description:
            "9 h 00 : prise en charge à votre hôtel. 9 h 30 : Jama Masjid et balade en rickshaw dans Chandni Chowk. 11 h 30 : passage devant le Fort Rouge et le Raj Ghat. 13 h 00 : déjeuner dans un restaurant typique de Delhi. 14 h 00 : India Gate et avenue présidentielle. 15 h 00 : tombeau d'Humayun. 16 h 30 : site du Qutub Minar. 18 h 00 : retour à votre hôtel.",
          activities: ["Rickshaw dans le Vieux Delhi", "Monuments coloniaux de la Delhi de Lutyens", "Tombeau d'Humayun", "Qutub Minar"],
          overnight: "Retour le jour même",
        },
      ],
      inclusions: [
        "Berline ou monospace climatisé avec chauffeur pour 8 heures / 80 km",
        "Péages, parkings et indemnités du chauffeur",
        "Balade en rickshaw à vélo dans le Vieux Delhi",
        "Bouteilles d'eau fraîche",
      ],
      exclusions: ["Billets d'entrée des monuments", "Repas et boissons"],
      faqs: [
        {
          question: "Quels monuments de Delhi sont fermés le lundi ?",
          answer:
            "Le Fort Rouge et le temple du Lotus sont fermés le lundi. Ce jour-là, nous passons tout de même devant le Fort Rouge et adaptons l'ordre des autres visites. La Jama Masjid ferme aux visiteurs pendant les heures de prière.",
        },
        {
          question: "Combien de temps dure la visite de Delhi ?",
          answer:
            "Environ 8 à 9 heures, avec jusqu'à 80 km de route, de 9 heures à 18 heures environ. Des heures supplémentaires peuvent être ajoutées pour Akshardham ou du shopping.",
        },
        {
          question: "Pouvez-vous me prendre à l'aéroport de Delhi pendant une escale ?",
          answer:
            "Oui, si votre escale est assez longue : nous conseillons au moins 10 à 12 heures, et les voyageurs étrangers doivent disposer d'un visa ou d'un e-Visa indien pour sortir de l'aéroport. Nous vous attendons au terminal et vous y ramenons à temps pour votre vol.",
        },
        {
          question: "Un guide est-il inclus ?",
          answer:
            "La visite comprend la voiture privée avec chauffeur et la balade en rickshaw dans le Vieux Delhi. Un guide agréé anglophone peut être ajouté sur demande, et d'autres langues sont possibles en prévenant à l'avance.",
        },
        {
          question: "Comment est établi le prix de la visite ?",
          answer:
            "Il dépend du véhicule, du nombre d'heures et de l'ajout éventuel d'un guide. Envoyez-nous votre date et le nombre de personnes sur WhatsApp pour recevoir un devis.",
        },
      ],
    },

    "haridwar-rishikesh-spiritual": {
      seoTitle: "Voyage Rishikesh : Haridwar et Rishikesh depuis Delhi",
      metaDescription:
        "Voyage Rishikesh de 3 jours : Haridwar Rishikesh depuis Delhi en voiture privée, Ganga Aarti, ashrams, yoga ou rafting sur le Gange. Devis gratuit.",
      primaryKeyword: "voyage Rishikesh",
      title: "Voyage Rishikesh : Haridwar et Rishikesh depuis Delhi en 3 jours",
      tagline: "Ganga Aarti à Har Ki Pauri et Parmarth Niketan, ghats de Rishikesh et rafting en option",
      duration: "2 nuits / 3 jours",
      destinations: ["Prise en charge à Delhi", "Haridwar", "Har Ki Pauri", "Rishikesh", "Quartier de Laxman Jhula et Ram Jhula", "Parmarth Niketan", "Retour à Delhi"],
      overview:
        "Ce voyage Rishikesh de 2 nuits et 3 jours vous emmène de Delhi jusqu'aux deux villes saintes du Gange, en voiture privée avec chauffeur. Le premier soir, vous assistez à la Ganga Aarti sur les marches de Har Ki Pauri, à Haridwar : une cérémonie de lampes et de chants au coucher du soleil, parmi les pèlerins. Le lendemain matin, un téléphérique vous mène au temple de Mansa Devi, au-dessus de la ville, avant la courte route vers Rishikesh. L'après-midi, vous traversez le Gange par le Ram Jhula pour flâner entre les ashrams, découvrez le quartier de Laxman Jhula et visitez l'ashram des Beatles, dans la forêt de Rajaji. Le soir, l'aarti de Parmarth Niketan offre une atmosphère plus intime. Le dernier matin, à vous de choisir : rafting sur le Gange depuis Shivpuri (selon la saison), cours de yoga ou simple moment au Triveni Ghat. Retour à Delhi l'après-midi. Un format simple pour découvrir Haridwar et Rishikesh depuis Delhi, adapté aux familles comme aux voyageurs plus âgés.",
      highlights: [
        "Ganga Aarti du soir à Har Ki Pauri, à Haridwar",
        "Téléphérique jusqu'au temple de Mansa Devi, au-dessus de Haridwar",
        "Traversée du Gange et balade entre les ashrams autour de Ram Jhula et Laxman Jhula",
        "L'ashram des Beatles (Chaurasi Kutia), dans la forêt de Rajaji",
        "Aarti du soir à Parmarth Niketan, à Rishikesh",
        "En option : rafting depuis Shivpuri ou cours de yoga le matin",
      ],
      bestTimeToVisit: "De septembre à juin (le rafting fonctionne généralement de mi-septembre à juin et s'arrête pendant la mousson)",
      groupSize: "Circuit privé pour familles, couples, seniors et amis",
      itinerary: [
        {
          day: 1,
          title: "De Delhi à Haridwar et Ganga Aarti à Har Ki Pauri",
          description:
            "Prise en charge tôt le matin à votre domicile, votre hôtel ou l'aéroport, à Delhi NCR. Environ 220 à 240 km de route (5 à 6 heures selon la circulation) jusqu'à Haridwar. Installation, repos, puis marche jusqu'à Har Ki Pauri pour trouver une place avant la Ganga Aarti du soir.",
          activities: ["Prise en charge à Delhi NCR", "Route vers Haridwar", "Ganga Aarti à Har Ki Pauri"],
          overnight: "Hôtel à Haridwar",
        },
        {
          day: 2,
          title: "Téléphérique de Mansa Devi, Rishikesh et aarti de Parmarth Niketan",
          description:
            "Le matin, téléphérique jusqu'au temple de Mansa Devi (Chandi Devi peut être ajouté). Départ pour Rishikesh, à environ 25 km. L'après-midi, traversée du Ram Jhula vers le quartier des ashrams, découverte du quartier de Laxman Jhula (l'ancien pont suspendu est fermé au public depuis 2019 et un nouveau pont est en construction à côté) et visite de l'ashram des Beatles. Le soir, aarti à Parmarth Niketan.",
          activities: ["Téléphérique de Mansa Devi", "Quartier de Ram Jhula et Laxman Jhula", "Ashram des Beatles", "Ganga Aarti à Parmarth Niketan"],
          overnight: "Hôtel à Rishikesh",
        },
        {
          day: 3,
          title: "Rafting ou yoga à Rishikesh et retour à Delhi",
          description:
            "Au choix le matin : rafting en eaux vives de Shivpuri à Rishikesh (selon la saison), cours de yoga ou moment de calme au Triveni Ghat. Après le déjeuner, route du retour vers Delhi (environ 6 à 7 heures) et dépose à votre domicile, votre hôtel ou l'aéroport.",
          activities: ["Rafting en option", "Cours de yoga en option", "Triveni Ghat", "Route du retour vers Delhi"],
          overnight: "Départ",
        },
      ],
      inclusions: [
        "Voiture privée climatisée (berline, SUV ou Tempo Traveller) avec chauffeur, aller-retour depuis Delhi",
        "Carburant, péages, parkings, taxe d'entrée dans l'État et indemnités du chauffeur",
        "1 nuit à Haridwar et 1 nuit à Rishikesh, dans la catégorie d'hôtel de votre choix",
        "Petit-déjeuner chaque jour",
        "Prise en charge et retour partout à Delhi, Noida, Gurugram ou à l'aéroport de Delhi",
      ],
      exclusions: [
        "Billets du téléphérique, offrandes et frais de puja",
        "Rafting et cours de yoga (réservés sur demande)",
        "Déjeuners, dîners et dépenses personnelles",
      ],
      faqs: [
        {
          question: "À quelle distance de Delhi se trouve Haridwar ?",
          answer:
            "Haridwar est à environ 220 à 240 km du centre de Delhi, soit en général 5 à 6 heures de voiture selon la circulation et votre point de départ. Rishikesh se trouve environ 25 km plus loin, à 45 minutes de Haridwar.",
        },
        {
          question: "À quelle heure a lieu la Ganga Aarti ?",
          answer:
            "À Har Ki Pauri comme à Parmarth Niketan, elle a lieu au coucher du soleil, donc l'horaire varie selon la saison : vers 18 heures en hiver et plutôt vers 19 heures en été. Har Ki Pauri est très fréquenté, votre chauffeur vous dépose donc assez tôt pour trouver une bonne place.",
        },
        {
          question: "Le rafting est-il inclus, et quand peut-on en faire ?",
          answer:
            "Le rafting est en option et se règle à part. Il se pratique généralement de mi-septembre à juin et s'arrête pendant la mousson. Le parcours le plus courant va de Shivpuri à Rishikesh. Nous réservons auprès d'un opérateur agréé sur demande.",
        },
        {
          question: "Ce voyage convient-il aux seniors ?",
          answer:
            "Oui. Les routes sont bonnes, il n'y a pas de randonnée et la voiture reste à votre disposition. Nous choisissons des hôtels proches des ghats pour limiter la marche, et le temple de Mansa Devi est accessible en téléphérique plutôt que par les escaliers.",
        },
        {
          question: "Comment est établi le prix de ce voyage ?",
          answer:
            "Il dépend de vos dates, de la catégorie d'hôtel, du véhicule (berline, SUV ou Tempo Traveller) et du nombre de voyageurs. Le circuit peut aussi être raccourci ou prolongé. Envoyez-nous vos dates sur WhatsApp pour un devis personnalisé.",
        },
      ],
    },

    "himachal-shimla-manali-delight": {
      seoTitle: "Circuit Shimla Manali de 7 jours depuis Delhi",
      metaDescription:
        "Circuit Shimla Manali de 7 jours en voiture privée depuis Delhi : Kufri, vallée de Kullu, Solang, tunnel Atal et Sissu. Voyage sur mesure, devis gratuit.",
      primaryKeyword: "circuit Shimla Manali",
      title: "Circuit Shimla Manali de 7 jours dans l'Himalaya",
      tagline: "Charme colonial, vallées de pins, neige et tunnel Atal",
      duration: "6 nuits / 7 jours",
      destinations: ["Prise en charge à Delhi", "Shimla (2 nuits)", "Vallée de Kullu", "Manali (3 nuits)", "Vallée de Solang et tunnel Atal", "Retour à Chandigarh ou Delhi"],
      overview:
        "Ce circuit Shimla Manali de 6 nuits et 7 jours vous emmène dans l'Himalaya indien en voiture privée, au départ de Delhi ou de Chandigarh, avec un chauffeur habitué aux routes de montagne. Vous passez d'abord deux nuits à Shimla, l'ancienne capitale d'été des Britanniques : promenade sur le Ridge et le Mall Road, Christ Church, temple de Jakhu et excursion à Kufri pour ses points de vue sur les sommets. La route longe ensuite la rivière Beas à travers la vallée de Kullu, avec un arrêt au barrage de Pandoh, jusqu'à Manali. Trois nuits sur place laissent le temps de découvrir le temple d'Hadimba au milieu des cèdres, les sources chaudes de Vashisht, les cafés du vieux Manali, puis la vallée de Solang et le tunnel Atal, qui mène à la cascade de Sissu dans la vallée de Lahaul. Une dernière nuit à Chandigarh coupe agréablement la route du retour vers Delhi.",
      highlights: [
        "Promenade sur le Ridge et devant Christ Church à Shimla",
        "Excursion à Kufri et ses points de vue sur l'Himalaya enneigé",
        "Route de la vallée de Kullu, rafting en option et ateliers de châles de Kullu",
        "Activités dans la neige et téléphérique dans la vallée de Solang",
        "Passage du tunnel Atal, à plus de 3 000 mètres, jusqu'à la cascade de Sissu",
        "Le temple d'Hadimba Devi dans sa forêt de cèdres et l'ambiance du vieux Manali",
      ],
      bestTimeToVisit: "De mars à juin (fleurs et douceur) et d'octobre à février (saison de la neige)",
      groupSize: "Couples, familles et petits groupes privés",
      itinerary: [
        {
          day: 1,
          title: "De Delhi ou Chandigarh à Shimla, l'ancienne capitale d'été britannique",
          description:
            "Prise en charge à Delhi ou à Chandigarh. Montée à travers les collines des Shivalik jusqu'à Shimla. Installation à l'hôtel et soirée libre sur le Mall Road.",
          activities: ["Route panoramique de montagne", "Promenade sur le Ridge et le Mall Road", "Balade au Lakkar Bazaar"],
          overnight: "Hôtel à Shimla",
        },
        {
          day: 2,
          title: "Shimla et excursion à Kufri",
          description:
            "Le matin, route vers Kufri pour une balade à cheval et des vues panoramiques sur la chaîne himalayenne. L'après-midi, visite de Christ Church, de style néogothique, et du temple de Jakhu.",
          activities: ["Point de vue de Kufri", "Téléphérique du temple de Jakhu", "Visite de Christ Church"],
          overnight: "Hôtel à Shimla",
        },
        {
          day: 3,
          title: "De Shimla à Manali par la vallée de Kullu et le barrage de Pandoh",
          description:
            "Une très belle route le long des méandres de la rivière Beas. Arrêt au barrage de Pandoh et dans un atelier de tissage de châles de Kullu. Arrivée à Manali, entourée de forêts de cèdres déodars.",
          activities: ["Route le long de la Beas", "Arrêt au barrage de Pandoh", "Rafting à Kullu en option"],
          overnight: "Hôtel à Manali",
        },
        {
          day: 4,
          title: "Manali, ses temples et le vieux Manali",
          description:
            "Visite du temple d'Hadimba Devi, pagode en bois vieille d'environ 450 ans, du temple de Manu, des sources chaudes sulfureuses de Vashisht et du monastère tibétain.",
          activities: ["Balade dans la forêt de cèdres du temple d'Hadimba", "Bain aux sources chaudes de Vashisht", "Cafés et artisanat du vieux Manali"],
          overnight: "Hôtel à Manali",
        },
        {
          day: 5,
          title: "Vallée de Solang et tunnel Atal jusqu'à Sissu",
          description:
            "Activités à sensations dans la vallée de Solang (zorbing, parapente, scooter des neiges). Traversée du tunnel Atal, prouesse d'ingénierie, jusqu'à la cascade de Sissu dans la vallée de Lahaul.",
          activities: ["Activités dans la neige à Solang", "Passage du tunnel Atal", "Cascade de Sissu et paysages du Lahaul"],
          overnight: "Hôtel à Manali",
        },
        {
          day: 6,
          title: "De Manali à Chandigarh",
          description:
            "Après un petit-déjeuner tranquille, descente à travers les vallées vers Chandigarh, la ville-jardin. En soirée, visite du lac Sukhna ou du Rock Garden.",
          activities: ["Descente des vallées", "Soirée détente à Chandigarh", "Dîner punjabi"],
          overnight: "Hôtel à Chandigarh",
        },
        {
          day: 7,
          title: "De Chandigarh à Delhi, départ",
          description:
            "Route du matin par l'autoroute nationale jusqu'à l'aéroport de Delhi ou votre domicile.",
          activities: ["Trajet par l'autoroute", "Dépose à l'aéroport selon l'horaire de votre vol"],
          overnight: "Départ",
        },
      ],
      inclusions: [
        "Véhicule climatisé adapté à la montagne (Toyota Innova Crysta ou berline Dzire) avec chauffeur",
        "Péages, permis entre États, taxe écologique et parkings en montagne",
        "Chauffeur expérimenté sur les routes de l'Himalaya",
        "Visites locales selon le programme",
        "Eau minérale pendant tout le trajet",
        "Assistance d'un coordinateur Rangrez Holidays 24 h/24",
      ],
      exclusions: [
        "Activités d'aventure (parapente, rafting)",
        "Permis spécial pour le col de Rohtang, si vous choisissez de l'ajouter",
        "Repas et boissons",
      ],
      faqs: [
        {
          question: "Combien de jours faut-il pour Shimla et Manali ?",
          answer:
            "Ce circuit dure 6 nuits et 7 jours : 2 nuits à Shimla, 3 à Manali et 1 à Chandigarh. Une version en 5 jours est possible, mais elle impose de longues routes un jour sur deux.",
        },
        {
          question: "Faut-il un permis pour le col de Rohtang ?",
          answer:
            "Oui. Le col de Rohtang demande un permis véhicule délivré en ligne par le gouvernement de l'Himachal, avec un quota quotidien, et il est généralement ouvert de mai jusqu'aux premières neiges. Ce circuit passe plutôt par le tunnel Atal jusqu'à Sissu, sans permis Rohtang. Nous pouvons en faire la demande si vous souhaitez l'ajouter.",
        },
        {
          question: "Quand peut-on voir de la neige ?",
          answer:
            "La neige est la plus probable de décembre à février à Kufri, dans la vallée de Solang et au-delà du tunnel Atal. De mars à juin, on la trouve en général plus haut, à Rohtang ou autour de Sissu.",
        },
        {
          question: "Le circuit peut-il partir de Chandigarh ?",
          answer:
            "Oui. Nous pouvons vous prendre à l'aéroport ou à la gare de Chandigarh le premier jour, ce qui économise environ 5 heures de route par rapport à un départ de Delhi.",
        },
        {
          question: "Comment est établi le prix du circuit Shimla Manali ?",
          answer:
            "Il dépend de vos dates, de la catégorie d'hôtels (3, 4 ou 5 étoiles, ou cottages de charme, souvent avec vue sur la vallée), du véhicule et du nombre de voyageurs. Envoyez-nous vos dates sur WhatsApp pour un devis personnalisé.",
        },
      ],
    },
  },
};
