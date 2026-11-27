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
    title: 'Food & Grocery Help',
    desc: 'Explore SNAP, WIC, summer food benefits, and school meal resources.',
    link: 'Explore Food Assistance',
    iconId: 'i-cart'
  },
  {
    category: 'Health',
    title: 'Health Coverage',
    desc: 'Find helpful introductions to Medicaid, CHIP, and other health coverage options.',
    link: 'Explore Health Coverage',
    iconId: 'i-heart'
  },
  {
    category: 'Cash',
    title: 'Cash & Disability Support',
    desc: 'Learn about assistance programs and disability benefit resources.',
    link: 'Explore Cash & Disability',
    iconId: 'i-users'
  },
  {
    category: 'Energy',
    title: 'Utility & Energy Help',
    desc: 'Understand resources that may help with heating, cooling, and energy bills.',
    link: 'Explore Utility Help',
    iconId: 'i-bolt'
  },
  {
    category: 'Education',
    title: 'Education Funding',
    desc: 'Find grants, scholarships, adult education, and training resources.',
    link: 'Explore Education Funding',
    iconId: 'i-cap'
  },
  {
    category: 'Technology',
    title: 'Technology Assistance',
    desc: 'Explore phone, internet, and affordable technology resources.',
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
    desc: 'Food assistance for groceries, eligibility basics, and what to expect before applying.',
    linkText: 'Read SNAP Guide →',
    query: 'SNAP'
  },
  {
    code: '02',
    badge: 'Program overview',
    toneClass: 'tone-medicaid',
    iconEmoji: '♡',
    title: 'Medicaid',
    desc: 'Explore health coverage options, state differences, and the next step for your household.',
    linkText: 'Explore Medicaid →',
    query: 'Medicaid'
  },
  {
    code: '03',
    badge: 'Guide',
    toneClass: 'tone-wic',
    iconEmoji: '◫',
    title: 'WIC',
    desc: 'Nutrition support for women, infants, and children with practical guidance and requirements.',
    linkText: 'See WIC Details →',
    query: 'WIC'
  },
  {
    code: '04',
    badge: 'Program overview',
    toneClass: 'tone-ssi',
    iconEmoji: '◔',
    title: 'SSI',
    desc: 'Understand supplemental income support, who it may help, and key limitations to know.',
    linkText: 'View SSI Overview →',
    query: 'SSI'
  },
  {
    code: '05',
    badge: 'Guide',
    toneClass: 'tone-ssdi',
    iconEmoji: '◎',
    title: 'SSDI',
    desc: 'Learn how disability work history may affect SSDI and what information to prepare.',
    linkText: 'Open SSDI Guide →',
    query: 'SSDI'
  },
  {
    code: '06',
    badge: 'State resource',
    toneClass: 'tone-sun',
    iconEmoji: '☀',
    title: 'SUN Bucks',
    desc: 'Summer food support for children, state rollout notes, and guide links by location.',
    linkText: 'Browse SUN Bucks →',
    query: 'SUN Bucks'
  },
  {
    code: '07',
    badge: 'Program overview',
    toneClass: 'tone-liheap',
    iconEmoji: '⚡',
    title: 'LIHEAP',
    desc: 'Utility and energy assistance basics, state availability, and how to get started.',
    linkText: 'Explore LIHEAP →',
    query: 'LIHEAP'
  }
];

export const EDITORIAL_CONTENT = {
  sources: {
    num: '01',
    icon: '⌕',
    title: 'Know where information comes from.',
    description: 'Benefit rules may vary by program and location. A trustworthy guide should identify the responsible agency and make source material easy to open and check.',
    points: [
      'Link to the responsible agency',
      'Identify the program and location',
      'State important limits and costs'
    ]
  },
  review: {
    num: '02',
    icon: '≡',
    title: 'Turn complex rules into clear next steps.',
    description: 'Readers should be able to tell what a benefit offers, who may qualify, what it could cost, and where an official application begins.',
    points: [
      'Use plain-language explanations',
      'Separate guidance from official applications',
      'Clarify eligibility limitations'
    ]
  },
  updates: {
    num: '03',
    icon: '↻',
    title: 'Help readers spot what may have changed.',
    description: 'Benefit information can shift over time. Guides should show actual checked dates, flag state differences, and identify the rules that may need confirmation.',
    points: [
      'Show genuine reviewed dates',
      'Check for policy and program changes',
      'Link readers to current official details'
    ]
  },
  corrections: {
    num: '04',
    icon: '✎',
    title: 'Make it easy to raise a question.',
    description: 'A visible corrections pathway should allow readers to report inaccurate details and understand how concerns are reviewed and addressed.',
    points: [
      'Offer a clear feedback contact',
      'Review reported issues against sources',
      'Explain corrections transparently'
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
