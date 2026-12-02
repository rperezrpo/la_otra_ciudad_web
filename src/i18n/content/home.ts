export const homeContent = {
  es: {
    metaTitle: 'Inicio',
    metaDescription: 'Corporación La Otra Ciudad — co-creamos ciudades más biodiversas, justas y saludables junto a comunidades de Medellín, Colombia.',
    jsonLdDescription: 'Corporación sin ánimo de lucro que co-crea ciudades más justas, sostenibles y saludables en Medellín, Colombia.',

    heroTitle: 'Construimos ciudades más biodiversas, justas y saludables',
    heroScrollAria: 'Desplazarse hacia abajo',

    impactoTitle: 'Co-diseño de impacto para contextos que urgen transformaciones profundas',
    impactoImgAlt: 'Comunidad San Rafael',
    impactoBody: 'Las ciudades son ecosistemas vivos. Son redes que conectan a personas, naturaleza y espacios. LOC transforma ciudades colaborando con estas redes e implementando soluciones basadas en la naturaleza, diseño participativo, intervenciones artísticas y fortalecimiento del tejido social.',

    // Agregados de toda la organización. Deben ser SIEMPRE ≥ que la suma de los
    // proyectos que la propia web enumera; si se añade un proyecto con cifras,
    // hay que recalcularlos aquí, en proyectos.ts y en la tira de paisajes
    // (servicios-detalle.ts → 'paisajes-regenerativos'.cifras).
    //   1.265 m² = 650 Barrios Vivos (San Rafael + Alto Las Flores)
    //            + 600 Ecos de la Matea + 15 AulaViva
    //   641 plantas = 45 San Rafael + 146 Alto Las Flores + 450 Ecos de la Matea
    //   21 talleres: sin cambio — 8 Barrios Vivos + 4 AulaViva + Llanaditas,
    //                Ecos y Parque El Bosque (estos tres sin cifra publicada).
    stats: [
      ['1.265+', 'm² de espacio público transformado'],
      ['641',    'Plantas nativas sembradas'],
      ['21',     'Talleres con comunidades'],
      ['2',      'Premios internacionales'],
    ] as [string, string][],


    featuredTitle: 'Transformaciones recientes',
    featuredVerTodos: 'Todos los proyectos',
    donarTitle: 'Mejoremos juntos nuestra ciudad',
    donarText: 'Cada aporte, por pequeño que sea, llega directamente a nuestros programas comunitarios.',
  },
  en: {
    metaTitle: 'Home',
    metaDescription: 'Corporación La Otra Ciudad: we co-create more biodiverse, fair and healthy cities together with communities in Medellín, Colombia.',
    jsonLdDescription: 'Non-profit organisation co-creating fairer, more sustainable and healthier cities in Medellín, Colombia.',

    heroTitle: 'We build more biodiverse, fair and healthy cities',
    heroScrollAria: 'Scroll down',

    impactoTitle: 'Impact-driven co-design for contexts that call for deep transformation',
    impactoImgAlt: 'San Rafael community',
    impactoBody: 'Cities are living ecosystems. They are networks that connect people, nature and places. LOC transforms cities by working with these networks and implementing nature-based solutions, participatory design, artistic interventions and the strengthening of the social fabric.',

    stats: [
      ['1,265+', 'm² of public space transformed'],
      ['641',    'Native plants planted'],
      ['21',     'Workshops with communities'],
      ['2',      'International awards'],
    ] as [string, string][],


    featuredTitle: 'Recent transformations',
    featuredVerTodos: 'All projects',
    donarTitle: 'Join us in building better cities',
    donarText: 'Every contribution, however small, goes directly to our community programmes.',
  },
} as const;
