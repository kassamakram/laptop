export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware',
  'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
  'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah',
  'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];

export const CATEGORIES_DATA = [
  {
    category: 'Food',
    title: 'Food & Grocery Assistance',
    desc: 'Check food support programs including SNAP, WIC, summer meal benefits and free or reduced price school meals.',
    link: 'Explore Food Assistance',
    iconId: 'i-cart'
  },
  {
    category: 'Health',
    title: 'Healthcare & Medical Coverage',
    desc: 'Learn about healthcare coverage options including Medicaid, CHIP and other programs that may help with medical expenses.',
    link: 'Explore Health Coverage',
    iconId: 'i-heart'
  },
  {
    category: 'Cash',
    title: 'Cash & Disability Benefits',
    desc: 'Understand financial assistance and disability programs including SSI, SSDI and other income support resources.',
    link: 'Explore Cash & Disability',
    iconId: 'i-users'
  },
  {
    category: 'Energy',
    title: 'Utility & Energy Assistance',
    desc: 'Find programs that help eligible households manage electricity, heating, cooling and other essential utility costs.',
    link: 'Explore Utility Help',
    iconId: 'i-bolt'
  },
  {
    category: 'Education',
    title: 'Education Support',
    desc: 'It\u2019s about scholarships, grants, student aid, adult education opportunities and workforce training resources.',
    link: 'Explore Education Funding',
    iconId: 'i-cap'
  },
  {
    category: 'Technology',
    title: 'Internet & Technology',
    desc: 'Explore affordable phone and internet options, free or low cost laptop and other technology assistance programs.',
    link: 'Explore Technology Help',
    iconId: 'i-laptop'
  }
];

export const POPULAR_PROGRAMS_DATA = [
  {
    code: '01',
    badge: 'Guide',
    toneClass: 'tone-snap',
    iconEmoji: '🛒',
    title: 'SNAP & EBT',
    desc: 'Learn how SNAP helps eligible households pay for groceries, how EBT works and what to know about income limits and applications.',
    linkText: 'Check SNAP & EBT →',
    query: 'SNAP'
  },
  {
    code: '02',
    badge: 'Program overview',
    toneClass: 'tone-medicaid',
    iconEmoji: '♡',
    title: 'Medicaid',
    desc: 'Check Medicaid health coverage including income requirements, enrollment rules, covered services and how eligibility works in your state.',
    linkText: 'Learn More About Medicaid →',
    query: 'Medicaid'
  },
  {
    code: '03',
    badge: 'Guide',
    toneClass: 'tone-wic',
    iconEmoji: '◫',
    title: 'WIC',
    desc: 'It is nutrition assistance for pregnant women, new mothers, infants and young children including food benefits and participation requirements.',
    linkText: 'Explore WIC →',
    query: 'WIC'
  },
  {
    code: '04',
    badge: 'Program overview',
    toneClass: 'tone-ssi',
    iconEmoji: '◔',
    title: 'SSI',
    desc: 'Understand Supplemental Security Income, who may qualify based on income, resources, age or disability and how to apply.',
    linkText: 'Explore SSI →',
    query: 'SSI'
  },
  {
    code: '05',
    badge: 'Guide',
    toneClass: 'tone-ssdi',
    iconEmoji: '◎',
    title: 'SSDI',
    desc: 'Learn how Social Security Disability Insurance works including work credits, disability requirements, benefit basics and application process.',
    linkText: 'Check SSDI Benefits →',
    query: 'SSDI'
  },
  {
    code: '06',
    badge: 'State resource',
    toneClass: 'tone-sun',
    iconEmoji: '☀',
    title: 'SUN Bucks',
    desc: 'Learn about summer grocery benefits for eligible school aged children including payment details, eligibility rules and state specific information.',
    linkText: 'Explore SUN Bucks →',
    query: 'SUN Bucks'
  },
  {
    code: '07',
    badge: 'Program overview',
    toneClass: 'tone-liheap',
    iconEmoji: '⚡',
    title: 'LIHEAP',
    desc: 'Explore energy assistance that may help eligible households with heating, cooling and energy bills. Understand income guidelines and how to apply.',
    linkText: 'LIHEAP Benefits →',
    query: 'LIHEAP'
  }
];

export const EDITORIAL_CONTENT = {
  sources: {
    num: '01',
    icon: '⌕',
    title: 'Know where the information comes from',
    description: 'Benefit rules vary by program and location. We identify the agencies responsible for each program and link directly to official resources so readers can check the details themselves.',
    points: [
      'Link to official agency resources',
      'Identify the relevant program and location',
      'Explain important limits and costs'
    ]
  },
  review: {
    num: '02',
    icon: '≡',
    title: 'Making it Easy to Digest',
    description: 'Readers should understand what a benefit offers, who may qualify and what to expect before applying. We break down complex details without changing their meaning.',
    points: [
      'Use simple, easy to follow explanations',
      'Separate our guidance from official applications',
      'Clarify eligibility rules and limitations'
    ]
  },
  updates: {
    num: '03',
    icon: '↻',
    title: 'Help Readers Understand What May Have Changed',
    description: 'Benefit rules, availability and requirements can change. We review important details, show when information was last checked and direct readers to current official sources for confirmation.',
    points: [
      'Display genuine review dates',
      'Check for policy and program changes',
      'Link to current official information'
    ]
  },
  corrections: {
    num: '04',
    icon: '✎',
    title: 'Give Readers A Way To Flag Incorrect Information',
    description: 'Even carefully researched guides may need corrections. We provide a clear way to report outdated or inaccurate details and review reported issues against reliable sources.',
    points: [
      'Provide an accessible feedback channel',
      'Verify reported issues against official sources',
      'Make relevant corrections transparently'
    ]
  }
};

export const SEARCH_INDEX = [
  { title: 'SNAP — Program information', category: 'Food', type: 'Program Overview', description: 'Learn about SNAP, common eligibility questions, and where to check official program details.', keywords: 'snap food stamps calfresh ebt' },
  { title: 'Medicaid — Program information', category: 'Health', type: 'Program Overview', description: 'Learn about Medicaid, common eligibility questions, and where to check official program details.', keywords: 'medicaid health coverage medi-cal chip' },
  { title: 'WIC — Program information', category: 'Food', type: 'Program Overview', description: 'Learn about WIC, common eligibility questions, and where to check official program details.', keywords: 'wic women infants children nutrition' },
  { title: 'SSI — Program information', category: 'Cash', type: 'Guide', description: 'Learn about SSI, common eligibility questions, and where to check official program details.', keywords: 'ssi supplemental security income disability' },
  { title: 'SSDI — Program information', category: 'Cash', type: 'Guide', description: 'Learn about SSDI, common eligibility questions, and where to check official program details.', keywords: 'ssdi social security disability insurance work history' },
  { title: 'SUN Bucks — Program information', category: 'Food', type: 'State Resource', description: 'Learn about SUN Bucks, common eligibility questions, and where to check official program details.', keywords: 'sun bucks summer ebt food children' },
  { title: 'LIHEAP — Program information', category: 'Energy', type: 'Program Overview', description: 'Learn about LIHEAP, common eligibility questions, and where to check official program details.', keywords: 'liheap energy utility heating cooling electricity' },
  { title: 'Food & Grocery Help', category: 'Food', type: 'Guide', description: 'Explore SNAP, WIC, summer food benefits, and school meal resources.', keywords: 'food grocery snap wic meals' },
  { title: 'Health Coverage', category: 'Health', type: 'Guide', description: 'Find helpful introductions to Medicaid, CHIP, and other health coverage options.', keywords: 'health coverage insurance medicaid chip' },
  { title: 'Cash & Disability Support', category: 'Cash', type: 'Guide', description: 'Learn about assistance programs and disability benefit resources.', keywords: 'cash disability ssi ssdi support' },
  { title: 'Utility & Energy Help', category: 'Energy', type: 'Guide', description: 'Understand resources that may help with heating, cooling, and energy bills.', keywords: 'utility energy heating cooling liheap bills' },
  { title: 'Education Funding', category: 'Education', type: 'Guide', description: 'Find grants, scholarships, adult education, and training resources.', keywords: 'education funding grants scholarships college aid' },
  { title: 'Technology Assistance', category: 'Technology', type: 'Guide', description: 'Explore phone, internet, and affordable technology resources.', keywords: 'technology phone internet laptop device connectivity' },
  { title: 'SNAP Benefit Estimator', category: 'Food', type: 'Calculator', description: 'Estimate-only tool preview for household food benefit scenarios.', keywords: 'food stamps snap estimate calculator' },
  { title: 'California — Benefits and Assistance', category: 'Food', state: 'California', type: 'State Resource', description: 'State overview with CalFresh and additional program categories.', keywords: 'california cal fresh food stamps medi-cal' },
  { title: 'College grants and scholarships', category: 'Education', type: 'Guide', description: 'A starting point for grants, financial aid, and scholarships.', keywords: 'student college grants scholarships adult education state education' },
  { title: 'Internet and phone assistance', category: 'Technology', type: 'Guide', description: 'Resources for affordable phone and connectivity services.', keywords: 'internet phone assistance lifeline acp devices' },
  { title: 'Application, documents, and renewals', category: 'Cash', type: 'Guide', description: 'Find common documents and application steps, and understand renewals or problems.', keywords: 'application help documents renewal renewals problems editorial' }
];
