import type { ComparisonItem } from './comparisons';

export interface AlternativeItem {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  badgeText: string;
  readTime: string;
  evidenceGrade: string;
  targetDilemma: string;
  whyFamiliesSeekAlternatives: string[];
  clinicalGuidelines: string[];
  peerReviewedCitations: { citation: string; doiOrUrl?: string }[];
  alternativesMatrix: {
    name: string;
    categoryType: string;
    costLevel: '$' | '$$' | '$$$' | 'Free / Low Cost' | string;
    timeframe: string;
    clinicalEvidence: string;
    bestSuitedFor: string;
    keyStrengths: string[];
    limitations: string[];
    recommendedFirstStep: string;
  }[];
  decisionPathwayFlowchart: {
    condition: string;
    action: string;
  }[];
  specialistPerspective: string;
  whenToSeekSpecialist: string[];
  faqList: {
    question: string;
    answer: string;
  }[];
  heroImage: string;
}

export interface RegionalCityCareProfile {
  cityName: string;
  citySlug: string;
  countryName: string;
  countrySlug: 'saudi-arabia' | 'singapore';
  regionLabel: string;
  tier: 'tier-1' | 'tier-2' | 'city-state';
  localHospitalOrHub: string;
  regulatorName: string;
  schoolContext: string;
  waitlistChallenge: string;
  languages: string;
  heroImage: string;
}

export const regionalCityCareProfiles: RegionalCityCareProfile[] = [
  // Saudi Arabia — Tier 1 (4 cities)
  {
    cityName: 'Riyadh',
    citySlug: 'riyadh',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Central Region (Riyadh Province)',
    tier: 'tier-1',
    localHospitalOrHub: 'King Faisal Specialist Hospital & Research Centre (KFSHRC) and SCFHS-licensed Riyadh developmental clinics',
    regulatorName: 'Saudi Commission for Health Specialties (SCFHS) & Saudi Health Council (SHC)',
    schoolContext: 'British, American, and IB international schools alongside Ministry of Education Vision 2030 inclusive classrooms',
    waitlistChallenge: 'Multi-month queues at major Riyadh tertiary centers and high demand for bilingual (Arabic/English/Urdu) behavioral specialists',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  },
  {
    cityName: 'Jeddah',
    citySlug: 'jeddah',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Makkah Province (Western Coast)',
    tier: 'tier-1',
    localHospitalOrHub: 'King Abdulaziz University Hospital, King Faisal Specialist Hospital (Jeddah), and private CBAHI-accredited centers',
    regulatorName: 'SCFHS & Ministry of Health (MoH)',
    schoolContext: 'Diverse Jeddah international schools (British, American, Indian, Pakistani curricula) and MoE inclusion programs',
    waitlistChallenge: 'Long waits for multidisciplinary ADOS-2/ADHD evaluations and fragmented communication between clinics and international schools',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/blog/screen-time-hero.jpg'
  },
  {
    cityName: 'Dammam',
    citySlug: 'dammam',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Eastern Province',
    tier: 'tier-1',
    localHospitalOrHub: 'King Fahad Specialist Hospital (Dammam) and Eastern Province MoH developmental clinics',
    regulatorName: 'SCFHS & CBAHI',
    schoolContext: 'Eastern Province international schools, Aramco-affiliated school communities, and MoE general education inclusion',
    waitlistChallenge: 'Extended waitlists for pediatric developmental assessments and limited parent-coaching availability after school hours',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/press/rabbia-ashraf-ados-2-clinical-certification.webp'
  },
  {
    cityName: 'Khobar',
    citySlug: 'khobar',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Eastern Province (Al-Khobar)',
    tier: 'tier-1',
    localHospitalOrHub: 'King Fahd University Hospital (Khobar) and private Eastern Province pediatric centers',
    regulatorName: 'SCFHS & Saudi Health Council',
    schoolContext: 'High-demand expatriate and international schools in Al-Khobar requiring formal psychoeducational documentation for SEN support',
    waitlistChallenge: 'High demand from expatriate families needing fast, English-fluent parent guidance and school IEP preparation',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/press/rabbia-ashraf-university-of-colorado-adhd-autism-school-certificate.webp'
  },
  // Saudi Arabia — Tier 2 (11 cities)
  {
    cityName: 'Mecca',
    citySlug: 'mecca',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Makkah Province',
    tier: 'tier-2',
    localHospitalOrHub: 'Maternity and Children Hospital (Mecca) and tertiary referrals to Jeddah developmental centers',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'Local public schools under MoE disability inclusion policies and private/international schools in Makkah',
    waitlistChallenge: 'Specialist shortages requiring families to commute to Jeddah for multidisciplinary evaluations',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  },
  {
    cityName: 'Medina',
    citySlug: 'medina',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Al-Madinah Province',
    tier: 'tier-2',
    localHospitalOrHub: 'Medina Maternity and Children Hospital and regional MoH pediatric clinics',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'MoE inclusive classrooms and growing international/community schools across Medina',
    waitlistChallenge: 'Limited availability of specialized ADHD/autism parent coaching and multi-month tertiary referral queues',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/blog/screen-time-hero.jpg'
  },
  {
    cityName: 'Taif',
    citySlug: 'taif',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Makkah Province (Highland Region)',
    tier: 'tier-2',
    localHospitalOrHub: 'King Abdulaziz Specialist Hospital (Taif) and referrals to Jeddah/Riyadh pediatric neurology',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'MoE mainstream schools and regional private schools navigating classroom behavioral accommodations',
    waitlistChallenge: 'Long travel to Jeddah or Riyadh for specialized neurodevelopmental testing and lack of ongoing home support',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  },
  {
    cityName: 'Tabuk',
    citySlug: 'tabuk',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Tabuk Province (Northwestern KSA)',
    tier: 'tier-2',
    localHospitalOrHub: 'King Fahad Specialist Hospital (Tabuk) and Armed Forces Hospital pediatric clinics',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'MoE schools and international/expat schools serving families in Tabuk and regional development hubs',
    waitlistChallenge: 'Geographic distance from Riyadh/Jeddah tertiary centers and scarce English/Urdu-speaking child specialists',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/press/rabbia-ashraf-ibt-international-behavior-therapist-certification.webp'
  },
  {
    cityName: 'Buraidah',
    citySlug: 'buraidah',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Al-Qassim Province',
    tier: 'tier-2',
    localHospitalOrHub: 'Maternity and Children Hospital (Buraidah) and Qassim regional MoH clinics',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'Qassim MoE schools implementing Vision 2030 inclusion goals alongside private academies',
    waitlistChallenge: 'Families often travel to Riyadh for comprehensive diagnostic second opinions and structured parent training',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/press/rabbia-ashraf-ablls-r-professional-workshop-certificate.webp'
  },
  {
    cityName: 'Khamis Mushait',
    citySlug: 'khamis-mushait',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Asir Province (Southern KSA)',
    tier: 'tier-2',
    localHospitalOrHub: 'Khamis Mushait Maternity and Children Hospital and Armed Forces Hospital Southern Region',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'MoE schools and regional international schools in the Asir region',
    waitlistChallenge: 'Limited local access to neurodiversity-affirming parent coaching and long waitlists for pediatric subspecialists',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  },
  {
    cityName: 'Abha',
    citySlug: 'abha',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Asir Province (Abha)',
    tier: 'tier-2',
    localHospitalOrHub: 'Abha Maternity and Children Hospital and Asir Central Hospital',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'MoE general education inclusion programs and private schools across Abha',
    waitlistChallenge: 'Wait times for specialist developmental pediatricians and need for practical home routines without flying to Riyadh',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/blog/screen-time-hero.jpg'
  },
  {
    cityName: 'Najran',
    citySlug: 'najran',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Najran Province (Southern KSA)',
    tier: 'tier-2',
    localHospitalOrHub: 'Najran Maternity and Children Hospital and King Khalid Hospital (Najran)',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'MoE schools and regional community schools supporting students with learning and attention differences',
    waitlistChallenge: 'Remote access barriers to specialized child psychologists and bilingual report interpretation',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/press/rabbia-ashraf-ados-2-clinical-certification.webp'
  },
  {
    cityName: 'Yanbu',
    citySlug: 'yanbu',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Al-Madinah Province (Red Sea Industrial Hub)',
    tier: 'tier-2',
    localHospitalOrHub: 'Royal Commission Medical Center (Yanbu) and Yanbu General Hospital',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'Royal Commission international/expat schools and MoE schools in Yanbu Industrial City',
    waitlistChallenge: 'Expatriate and industrial-sector families needing English-medium school IEP guidance without commuting to Jeddah',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/press/rabbia-ashraf-university-of-colorado-adhd-autism-school-certificate.webp'
  },
  {
    cityName: 'Jubail',
    citySlug: 'jubail',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Eastern Province (Jubail Industrial City)',
    tier: 'tier-2',
    localHospitalOrHub: 'Royal Commission Hospital (Jubail) and referrals to Dammam/Khobar developmental centers',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'Royal Commission international schools and Eastern Province private/MoE schools',
    waitlistChallenge: 'Commuting to Dammam/Khobar for specialist appointments while needing immediate weekday classroom and home support',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  },
  {
    cityName: 'Hail',
    citySlug: 'hail',
    countryName: 'Saudi Arabia',
    countrySlug: 'saudi-arabia',
    regionLabel: 'Hail Province (Northern KSA)',
    tier: 'tier-2',
    localHospitalOrHub: 'Hail Maternity and Children Hospital and King Salman Specialist Hospital (Hail)',
    regulatorName: 'SCFHS & MoH',
    schoolContext: 'MoE inclusive education programs and local private schools across Hail',
    waitlistChallenge: 'Limited local subspecialty developmental clinics and long travel to Riyadh for second opinions',
    languages: 'Arabic, English, and Urdu',
    heroImage: '/images/blog/screen-time-hero.jpg'
  },
  // Singapore — City-State
  {
    cityName: 'Singapore',
    citySlug: 'singapore',
    countryName: 'Singapore',
    countrySlug: 'singapore',
    regionLabel: 'Singapore (Nationwide)',
    tier: 'city-state',
    localHospitalOrHub: 'KK Women\'s and Children\'s Hospital (KKH) Department of Child Development & NUH Child Development Unit (CDU)',
    regulatorName: 'Singapore Ministry of Health (MOH), Singapore Medical Council (SMC) & Ministry of Education (MOE)',
    schoolContext: 'MOE mainstream schools with Allied Educators (LBS), SPED schools, EIPIC centers, and international schools (IB/British/American)',
    waitlistChallenge: 'Multi-month to 12+ month polyclinic-to-KKH/NUH CDU queues and high academic pressure in primary school transitions',
    languages: 'English, Mandarin, Malay, Tamil, and Urdu',
    heroImage: '/images/press/rabbia-ashraf-ibt-international-behavior-therapist-certification.webp'
  }
];

export const nationalComparisons: ComparisonItem[] = [
  {
    slug: 'public-hospital-assessment-vs-private-telehealth-saudi-arabia',
    title: 'Saudi Arabia Public Hospital Waitlists vs. Private Clinics & Online Parent Guidance',
    metaDescription: 'Compare Saudi MoH & KFSHRC diagnostic queues with SCFHS private clinics and online telehealth parent guidance across Riyadh, Jeddah, Dammam, and all KSA.',
    category: 'Regional Care Pathways',
    badgeText: 'Saudi Arabia National Guide',
    readTime: '8 min read',
    evidenceGrade: 'Saudi Health Council (SHC) / SCFHS / NICE CG128',
    clinicalGuidelines: [
      'Saudi Commission for Health Specialties (SCFHS) Licensing Standards for Diagnostic Practitioners',
      'Saudi Expert Consensus-Based Autism Spectrum Disorder Statement (PMC9496905)',
      'NICE CG128 Section 1.5: Do not delay behavioral/environmental support while awaiting diagnosis'
    ],
    peerReviewedCitations: [
      { citation: 'Al-Nemary, F. M., et al. (2022). Saudi Expert Consensus-Based Autism Spectrum Disorder Statement. PMC9496905.', doiOrUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9496905/' },
      { citation: 'AGREEing on Clinical Practice Guidelines for Autism Spectrum Disorders in Children in Saudi Arabia (2022). MDPI.' }
    ],
    subjectA: {
      name: 'Public Hospital & Tertiary Diagnostic Pathways (MoH / KFSHRC)',
      subheading: 'Formal Statutory & Medical Evaluation in Saudi Arabia',
      underlyingNeurology: 'Comprehensive medical, genetic, and multidisciplinary ADOS-2/DSM-5-TR diagnostic evaluation conducted in-person by SCFHS-licensed pediatricians, psychiatrists, and psychologists.',
      primarySymptoms: [
        'Required when families need a formal, locally recognized medical diagnosis in Saudi Arabia',
        'Includes access to medical/genetic screening and government disability support registration',
        'Waitlists in Riyadh, Jeddah, and Dammam can span several months; Tier-2 cities often require travel',
        'Appointments are typically spaced far apart with limited day-to-day parent coaching'
      ],
      whatHelps: [
        'Obtaining a GP/pediatrician referral early while starting interim home strategies',
        'Keeping organized developmental milestone logs and school observation notes',
        'Combining tertiary medical evaluations with ongoing online parent strategy sessions'
      ],
      whatHarms: [
        'Waiting passively for 6–12+ months without implementing sensory or routine adjustments at home',
        'Relying on fragmented advice rather than structured behavioral tracking'
      ]
    },
    subjectB: {
      name: 'Online Telehealth Parent Guidance & Report Review (KSA-Wide)',
      subheading: 'Immediate Parent-Directed Behavioral & School Strategy',
      underlyingNeurology: 'Evidence-based parent coaching, sensory modulation planning, executive function scaffolding, and psychological report interpretation delivered online across all 15+ Saudi cities.',
      primarySymptoms: [
        'Zero waitlist: families in Riyadh, Jeddah, Abha, Tabuk, or Hail can begin within days',
        'Parent-directed educational support in English and Urdu with cultural fluency for Gulf & expat homes',
        'Translates complex clinic reports into practical home routines and school IEP requests',
        'Does NOT replace locally licensed SCFHS in-person medical diagnosis or prescription care'
      ],
      whatHelps: [
        'Immediate meltdown de-escalation, sleep routines, and homework scaffolding',
        'Preparing structured evidence packets before your local hospital or school meeting',
        'Supporting multilingual (Arabic/English/Urdu) households without travel'
      ],
      whatHarms: [
        'Expecting an online consultation to issue a statutory Saudi medical diagnosis',
        'Delaying local pediatric checkups when medical or neurological red flags exist'
      ]
    },
    keyDifferencesTable: [
      {
        domain: 'Access & Wait Time Across KSA',
        subjectAObservation: '3 to 12+ months at major MoH/KFSHRC hubs; Tier-2 cities often require travel to Riyadh or Jeddah.',
        subjectBObservation: 'Immediate online access (days) from any city in Saudi Arabia—Riyadh, Jeddah, Dammam, Mecca, Abha, Tabuk, and beyond.',
        clinicalSignificance: 'Parents can protect early neuroplasticity immediately instead of losing months on queues.'
      },
      {
        domain: 'Formal Medical Diagnosis (SCFHS)',
        subjectAObservation: 'Issues legally recognized medical/psychiatric diagnoses and medication oversight.',
        subjectBObservation: 'Educational & parent-directed only; does not issue formal cross-border diagnoses.',
        clinicalSignificance: 'Use local SCFHS clinics for formal diagnosis and telehealth for daily behavioral execution.'
      },
      {
        domain: 'School IEP & Report Translation',
        subjectAObservation: 'Clinical reports are often dense and medicalized, leaving parents unsure what to ask teachers.',
        subjectBObservation: 'Dedicated report review and actionable classroom accommodation scripts for international & MoE schools.',
        clinicalSignificance: 'Bridges the gap between a diagnostic summary and Monday-morning classroom support.'
      }
    ],
    atHomeDifferentiatorProtocol: [
      {
        stepNumber: 1,
        title: 'Dual-Track Action Plan',
        action: 'Submit your local referral to an SCFHS-licensed pediatric center in your province while starting structured home sensory and visual-schedule routines this week.',
        observationTip: 'Document 14 days of sleep, meltdown triggers, and homework focus—this accelerates your eventual hospital intake.'
      },
      {
        stepNumber: 2,
        title: 'School Evidence Packet',
        action: 'Request a brief written observation from your child\'s homeroom teacher covering attention, transitions, and peer play.',
        observationTip: 'Multi-setting observations (home + school) are essential for both local Saudi clinicians and international school SENCOs.'
      }
    ],
    clinicalVerdict: 'Saudi families get the best outcomes by pairing local SCFHS-licensed diagnostic pathways with immediate online parent guidance—so your child receives daily home and school support now rather than waiting months for a hospital slot.',
    whenToSeekSpecialist: [
      'Your child is on a 3+ month waitlist in Riyadh, Jeddah, Dammam, or a regional Saudi city',
      'You already have a clinical report and need help translating it into home routines and school accommodations',
      'Daily meltdowns, homework battles, or school refusal are straining family wellbeing'
    ],
    faqList: [
      {
        question: 'Can online parent guidance replace a Saudi hospital diagnosis?',
        answer: 'No. Formal medical or psychiatric diagnoses in Saudi Arabia must be conducted by locally licensed SCFHS practitioners. Online parent guidance complements local care by giving you immediate behavioral strategies, report interpretation, and school-meeting preparation.'
      },
      {
        question: 'Is this available outside Riyadh and Jeddah?',
        answer: 'Yes. Because sessions are delivered via secure telehealth in Asia/Riyadh time, families in Dammam, Khobar, Mecca, Medina, Taif, Tabuk, Buraidah, Abha, Khamis Mushait, Najran, Yanbu, Jubail, and Hail have identical access without travelling.'
      }
    ],
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  },
  {
    slug: 'international-school-iep-vs-moe-inclusion-saudi-arabia',
    title: 'International School IEP Support vs. Saudi MoE Inclusive Education Pathways',
    metaDescription: 'Compare British, American, and IB international school SEN/IEP frameworks in Saudi Arabia with Ministry of Education Vision 2030 inclusive education policies.',
    category: 'Regional Care Pathways',
    badgeText: 'Saudi Education Pathways',
    readTime: '7 min read',
    evidenceGrade: 'Saudi MoE Disability Policy / Vision 2030 / International SEN Standards',
    clinicalGuidelines: [
      'Saudi Ministry of Education People with Disabilities Policy',
      'Saudi Vision 2030 Inclusive Education Framework',
      'International British/IB/American Learning Support (SEN/IEP) Best Practices'
    ],
    peerReviewedCitations: [
      { citation: 'Alquraini, T. (2018). Inclusive education and policy in Saudi Arabia. International Journal of Inclusive Education.', doiOrUrl: 'https://www.tandfonline.com/doi/abs/10.1080/13603116.2010.496193' }
    ],
    subjectA: {
      name: 'International School SEN / IEP Frameworks (British, American, IB)',
      subheading: 'Private & Expatriate School Learning Support in KSA',
      underlyingNeurology: 'Individualized Education Plans (IEPs), classroom accommodations, and learning support assistants implemented within private international curricula across Riyadh, Jeddah, Khobar, Yanbu, and Jubail.',
      primarySymptoms: [
        'Often requires an external psychoeducational or developmental report before allocating 1-to-1 support',
        'Structured around British SEND, US IDEA-style IEPs, or IB Learning Diversity guidelines',
        'Parents frequently face high additional fees for shadow teachers or learning support tiers',
        'Strong emphasis on English-medium academic pacing and standardized testing'
      ],
      whatHelps: [
        'Bringing a clear functional observation log and translated clinical recommendations to the SENCO',
        'Requesting low-cost, high-impact accommodations first (preferential seating, visual schedules, movement breaks)',
        'Preparing culturally and clinically grounded parent-teacher meeting scripts'
      ],
      whatHarms: [
        'Waiting until term-end failing grades before requesting a formal learning support review',
        'Assuming a shadow teacher alone replaces executive function or sensory scaffolding at home'
      ]
    },
    subjectB: {
      name: 'Saudi Ministry of Education (MoE) Inclusive Education Pathway',
      subheading: 'National Vision 2030 Mainstream & Resource-Room Integration',
      underlyingNeurology: 'Public and national-curriculum school integration governed by Saudi MoE disability policies, offering resource rooms, modified curricula, and specialized support units.',
      primarySymptoms: [
        'Anchored in national Vision 2030 commitments to equal learning opportunities',
        'Typically relies on local MoH/SCFHS diagnostic documentation for formal resource-room placement',
        'Arabic-medium instruction with varying availability of specialized SEN staff across regions',
        'Stronger availability in major hubs (Riyadh, Jeddah, Dammam) than in smaller provinces'
      ],
      whatHelps: [
        'Aligning local medical documentation with clear functional classroom goals',
        'Coaching parents on advocating respectfully for sensory and attention accommodations',
        'Supporting bilingual Arabic/English/Urdu transitions at home'
      ],
      whatHarms: [
        'Assuming behavioral struggles are pure defiance rather than executive or sensory overload',
        'Lack of coordination between home routines and classroom expectations'
      ]
    },
    keyDifferencesTable: [
      {
        domain: 'Documentation Required',
        subjectAObservation: 'Accepts comprehensive psychoeducational reports and functional classroom observations for tiered SEN support.',
        subjectBObservation: 'Typically requires local MoH/SCFHS medical or psychological evaluation for formal resource-room eligibility.',
        clinicalSignificance: 'Parents should match their documentation strategy to their child\'s exact school type.'
      },
      {
        domain: 'Language & Curriculum Pressure',
        subjectAObservation: 'English-medium British/American/IB pacing; bilingual children may mask or experience cognitive fatigue.',
        subjectBObservation: 'Arabic-medium national curriculum; English/Urdu expat families may need extra translation support.',
        clinicalSignificance: 'Multilingualism does not cause speech delay or ADHD, but dual-language classrooms increase executive load.'
      },
      {
        domain: 'Accommodation Flexibility',
        subjectAObservation: 'Often offers sensory corners, extra exam time, and chunked tasks via a Learning Support department.',
        subjectBObservation: 'Uses resource rooms and individualized educational plans within MoE guidelines.',
        clinicalSignificance: 'Structured parent-teacher collaboration unlocks accommodations faster in both systems.'
      }
    ],
    atHomeDifferentiatorProtocol: [
      {
        stepNumber: 1,
        title: 'Audit Your School\'s Inclusion Policy',
        action: 'Request your school\'s Learning Support / Inclusion Policy in writing and ask which specific classroom adjustments can start immediately without waiting for a hospital letter.',
        observationTip: 'Many international schools can implement movement breaks, visual timers, and seating adjustments right away.'
      },
      {
        stepNumber: 2,
        title: 'Translate Clinical Findings into Classroom Actions',
        action: 'Convert any diagnostic or teacher notes into 3 concrete classroom requests (e.g., 10-minute task chunks, quiet testing space, non-punitive sensory breaks).',
        observationTip: 'Teachers respond best to practical, low-effort adjustments rather than broad diagnostic labels.'
      }
    ],
    clinicalVerdict: 'Whether your child attends an international school in Riyadh or Khobar or an MoE school in Abha or Medina, clear functional documentation and collaborative parent-teacher communication are the fastest way to secure classroom support.',
    whenToSeekSpecialist: [
      'Your child\'s school has requested an external report review or behavioral plan',
      'You are preparing for a high-stakes IEP or Learning Support meeting in Saudi Arabia',
      'Your child behaves well at school but experiences severe after-school restraint collapse at home'
    ],
    faqList: [
      {
        question: 'Can an online consultation help with my child\'s school IEP in Saudi Arabia?',
        answer: 'Yes. We help parents interpret existing assessment reports, draft practical accommodation requests, and prepare structured scripts for parent-teacher and SENCO meetings in both international and local school settings.'
      }
    ],
    heroImage: '/images/press/rabbia-ashraf-university-of-colorado-adhd-autism-school-certificate.webp'
  },
  {
    slug: 'bilingual-speech-therapy-vs-monolingual-intervention-saudi-arabia',
    title: 'Bilingual Language Support vs. Monolingual Advice in Saudi Arabia',
    metaDescription: 'Should bilingual Arabic-English-Urdu families in Saudi Arabia drop a home language? Compare evidence-based bilingual neurodevelopmental support vs. outdated monolingual advice.',
    category: 'Regional Care Pathways',
    badgeText: 'Multilingual KSA Guidance',
    readTime: '6 min read',
    evidenceGrade: 'Peer-Reviewed Bilingualism & Autism/ADHD Consensus',
    clinicalGuidelines: [
      'Royal College of Speech and Language Therapists (RCSLT) Bilingualism Guidelines',
      'APA Multicultural & Multilingual Practice Standards'
    ],
    peerReviewedCitations: [
      { citation: 'Drysdale, H., et al. (2015). Bilingualism in children with autism spectrum disorder: A systematic review. Research in Autism Spectrum Disorders.' }
    ],
    subjectA: {
      name: 'Evidence-Based Bilingual Support (Arabic / English / Urdu)',
      subheading: 'Preserving Home Languages While Building Communication',
      underlyingNeurology: 'Neurodevelopmental research consistently demonstrates that exposing autistic or ADHD children to two or three languages does NOT cause speech delay or worsen language outcomes.',
      primarySymptoms: [
        'Parents speak in their most emotionally natural, fluent language (Arabic or Urdu)',
        'Maintains strong attachment, joint family bonding, and cultural identity',
        'Supports code-switching and total communication (gestures, visuals, spoken words)'
      ],
      whatHelps: [
        'One-parent-one-language or context-consistent routines without rigid pressure',
        'Visual supports paired with clear, warm spoken language in the parent\'s strongest tongue',
        'Culturally fluent parent coaching in English or Urdu'
      ],
      whatHarms: [
        'Forcing parents to speak broken English at home when they are more fluent in Arabic or Urdu',
        'Blaming multilingualism for underlying social-communication or speech-motor differences'
      ]
    },
    subjectB: {
      name: 'Outdated "Drop to One Language" Advice',
      subheading: 'Monolingual-Only Restriction in Multilingual Households',
      underlyingNeurology: 'An outdated clinical myth assuming a child\'s brain cannot process multiple languages, often leading to reduced parent-child interaction and social isolation.',
      primarySymptoms: [
        'Parents feel anxious speaking naturally to their child at home',
        'Grandparents and extended family become disconnected from the child',
        'Reduces total daily language input, which actually slows communication growth'
      ],
      whatHelps: [
        'Replacing language restriction with rich, responsive play and visual communication',
        'Focusing on two-way interaction rather than vocabulary drilling'
      ],
      whatHarms: [
        'Cutting off a child from their heritage language and family emotional warmth',
        'Delaying autism or speech-motor assessment by blaming bilingualism'
      ]
    },
    keyDifferencesTable: [
      {
        domain: 'Impact on Speech Development',
        subjectAObservation: 'Supports equivalent vocabulary growth and stronger executive flexibility over time.',
        subjectBObservation: 'Often reduces total language exposure at home and increases parent stress.',
        clinicalSignificance: 'Rich, natural interaction in the parent\'s strongest language builds neural language pathways.'
      },
      {
        domain: 'Family & Grandparent Inclusion',
        subjectAObservation: 'Keeps grandparents and extended family actively connected in Arabic or Urdu.',
        subjectBObservation: 'Creates communication barriers within multi-generational Saudi and expat households.',
        clinicalSignificance: 'Extended family alignment reduces caregiver burnout.'
      }
    ],
    atHomeDifferentiatorProtocol: [
      {
        stepNumber: 1,
        title: 'Natural Language Audit',
        action: 'Speak to your child in the language where you naturally express warmth, humor, and clear boundaries.',
        observationTip: 'Track whether your child responds better to gestures + short phrases in your native language vs. English.'
      }
    ],
    clinicalVerdict: 'Do not drop your home language. Bilingualism does not cause autism or speech delay; culturally fluent, responsive communication in your strongest language is clinically superior.',
    whenToSeekSpecialist: [
      'Your child is not using two-way gestures, eye contact, or functional words by 18–24 months',
      'A clinic advised you to stop speaking Arabic or Urdu at home and you want a second opinion'
    ],
    faqList: [
      {
        question: 'Does speaking Arabic and English at home cause autism or speech delay?',
        answer: 'No. Peer-reviewed studies show bilingualism does not cause speech delay, autism, or ADHD. If a child has a communication delay, it appears across all languages and benefits from responsive, natural communication.'
      }
    ],
    heroImage: '/images/press/rabbia-ashraf-ados-2-clinical-certification.webp'
  },
  {
    slug: 'kkh-nuh-public-assessment-vs-private-clinic-singapore',
    title: 'Singapore KKH / NUH Public Waitlists vs. Private Clinics & Online Support',
    metaDescription: 'Compare Singapore KKH and NUH Child Development Unit (CDU) public pathways with private clinics and immediate online parent guidance for ADHD, autism, and school support.',
    category: 'Regional Care Pathways',
    badgeText: 'Singapore National Guide',
    readTime: '8 min read',
    evidenceGrade: 'Singapore MOH / NICE CG128 / Clinical Practice Standards',
    clinicalGuidelines: [
      'Singapore Ministry of Health (MOH) Clinical Practice Guidelines on Autism Spectrum Disorder',
      'NICE CG128 Section 1.5: Immediate support without waiting for diagnostic completion'
    ],
    peerReviewedCitations: [
      { citation: 'Ministry of Health Singapore. Autism Spectrum Disorders in Pre-School Children: Clinical Practice Guidelines.', doiOrUrl: 'https://www.moh.gov.sg/' },
      { citation: 'French, L., & Kennedy, E. M. (2018). Early intervention for infants and young children with, or at risk of, ASD. J Child Psychol Psychiatry.', doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/29193083/' }
    ],
    subjectA: {
      name: 'Public Hospital CDUs (KKH & NUH Child Development Units)',
      subheading: 'Subsidized Polyclinic-Referred Developmental Pathways in Singapore',
      underlyingNeurology: 'Multidisciplinary medical and developmental evaluations (pediatricians, psychologists, therapists) accessed via polyclinic referral in Singapore.',
      primarySymptoms: [
        'Subsidized pathway for Singapore Citizens and Permanent Residents',
        'Required for statutory government-subsidized EIPIC and SPED placements',
        'Wait times from polyclinic referral to full diagnostic feedback often span 6 to 12+ months',
        'High caseloads mean limited weekly parent coaching between clinic reviews'
      ],
      whatHelps: [
        'Securing your polyclinic referral early so your place in the KKH/NUH queue is active',
        'Pairing public waitlists with immediate home routines and MOE school-based support',
        'Bringing structured home video clips and teacher notes to your CDU appointment'
      ],
      whatHarms: [
        'Waiting passively for months while primary school behavioral or attention stress escalates',
        'Relying solely on punitive homework discipline during the waitlist period'
      ]
    },
    subjectB: {
      name: 'Private Clinics & Online Telehealth Parent Guidance (Singapore)',
      subheading: 'Fast-Track Evaluation & Immediate Home/School Coaching',
      underlyingNeurology: 'Private Singapore clinics handle formal in-person local diagnoses; online telehealth parent guidance delivers immediate behavioral routines, emotional regulation tools, and report reviews.',
      primarySymptoms: [
        'Zero waitlist for online parent guidance—begin within days from anywhere in Singapore',
        'Private clinics in Singapore reduce wait times to weeks, though at higher out-of-pocket fees',
        'Telehealth parent coaching translates KKH/NUH or private reports into daily home & MOE school routines',
        'Telehealth is parent-directed and does NOT replace locally registered SMC/MOH medical diagnosis'
      ],
      whatHelps: [
        'Immediate executive function, bedtime, and screen-time transition strategies',
        'Preparing clear documentation for MOE Allied Educators (LBS) or international school SENCOs',
        'Culturally fluent support for local and expat families (including English & Urdu)'
      ],
      whatHarms: [
        'Expecting an overseas online consultation to substitute for a Singapore statutory SPED/EIPIC medical letter',
        'Delaying local medical checkups if acute developmental regression occurs'
      ]
    },
    keyDifferencesTable: [
      {
        domain: 'Wait Time & Subsidies',
        subjectAObservation: 'Subsidized for SC/PR via polyclinic referral, but waitlists often reach 6–12+ months.',
        subjectBObservation: 'Private clinics take weeks ($$$); online parent guidance starts in days ($) with zero waitlist.',
        clinicalSignificance: 'Parents can keep their public KKH/NUH queue while starting home strategies immediately.'
      },
      {
        domain: 'Statutory EIPIC / SPED Eligibility',
        subjectAObservation: 'Directly unlocks government-subsidized EIPIC and SPED school pathways.',
        subjectBObservation: 'Private Singapore clinics can issue local reports; online guidance supports daily execution & school prep.',
        clinicalSignificance: 'Use public/local Singapore clinicians for statutory paperwork and telehealth for daily coaching.'
      },
      {
        domain: 'Day-to-Day Parent Coaching',
        subjectAObservation: 'Appointments are periodic; parents often leave with a summary but few daily scripts.',
        subjectBObservation: 'Hands-on weekly/bi-weekly behavioral, sensory, and homework routines tailored to Singapore life.',
        clinicalSignificance: 'Consistent home scaffolding reduces family stress and after-school meltdowns.'
      }
    ],
    atHomeDifferentiatorProtocol: [
      {
        stepNumber: 1,
        title: 'Keep Your Public Queue + Start Home Scaffolding',
        action: 'Obtain your polyclinic referral to KKH or NUH CDU, and immediately implement visual schedules, movement breaks, and calm-down routines at home.',
        observationTip: 'Keeping a 2-week ABC behavior log gives your KKH/NUH pediatrician objective data.'
      },
      {
        stepNumber: 2,
        title: 'Engage Your School Early',
        action: 'Share functional observations with your child\'s preschool teacher or MOE school Allied Educator without waiting for the final diagnostic letter.',
        observationTip: 'Early classroom adjustments prevent school anxiety and academic burnout.'
      }
    ],
    clinicalVerdict: 'You do not have to choose between waiting a year for KKH/NUH and doing nothing. Maintain your public referral while using immediate parent coaching and school-based support to help your child thrive today.',
    whenToSeekSpecialist: [
      'Your child is waiting 6+ months for a KKH or NUH Child Development Unit appointment',
      'You have received a Singapore clinical report and need help translating percentiles into home routines',
      'Primary school homework battles, PSLE stress, or emotional meltdowns are escalating'
    ],
    faqList: [
      {
        question: 'Does online parent guidance remove my child from the KKH or NUH waitlist?',
        answer: 'No. Receiving private online parent coaching or a report review does not affect your public KKH/NUH queue or polyclinic referral status.'
      },
      {
        question: 'Can you issue a Singapore SPED or EIPIC diagnostic letter?',
        answer: 'No. Statutory diagnoses for Singapore government-funded EIPIC or SPED placements must be completed in person by locally registered medical or psychological practitioners in Singapore. Our online service focuses on parent coaching, behavioral strategies, and report review.'
      }
    ],
    heroImage: '/images/press/rabbia-ashraf-ibt-international-behavior-therapist-certification.webp'
  },
  {
    slug: 'moe-mainstream-sen-support-vs-sped-international-singapore',
    title: 'Singapore MOE Mainstream SEN Support vs. SPED & International School Pathways',
    metaDescription: 'Compare MOE mainstream school Allied Educator (LBS) support in Singapore with SPED schools and international school learning support programs.',
    category: 'Regional Care Pathways',
    badgeText: 'Singapore Education Pathways',
    readTime: '7 min read',
    evidenceGrade: 'Singapore MOE SEN Guidelines / International Inclusion Standards',
    clinicalGuidelines: [
      'Singapore Ministry of Education (MOE) Special Educational Needs (SEN) Support Framework',
      'International Baccalaureate / British / American Learning Diversity Standards'
    ],
    peerReviewedCitations: [
      { citation: 'Ministry of Education Singapore. Supporting Students with Special Educational Needs in Mainstream Schools.', doiOrUrl: 'https://www.moe.gov.sg/special-educational-needs' }
    ],
    subjectA: {
      name: 'MOE Mainstream School Support (Allied Educators / SEN Officers)',
      subheading: 'Mainstream Primary & Secondary Accommodations in Singapore',
      underlyingNeurology: 'Designed for neurodivergent students (ADHD, mild-to-moderate ASD, dyslexia) who can access the mainstream curriculum with structured classroom and exam accommodations.',
      primarySymptoms: [
        'Access to Allied Educators (Learning and Behavioural Support) and SEN Officers',
        'Structured exam accommodations (e.g., extra time, quiet room) for PSLE and school exams',
        'High academic pacing and large class sizes can still overwhelm sensory-sensitive children',
        'Requires clear clinical documentation for formal Access Arrangements'
      ],
      whatHelps: [
        'Proactive communication with your child\'s Form Teacher and SEN Officer before exam years',
        'Teaching executive function and emotional regulation skills at home',
        'Translating clinical reports into specific classroom requests'
      ],
      whatHarms: [
        'Waiting until P5/P6 PSLE preparation to request formal learning accommodations',
        'Over-scheduling tuition when the child is experiencing sensory or executive exhaustion'
      ]
    },
    subjectB: {
      name: 'SPED Schools & International School Learning Support',
      subheading: 'Specialized Small-Group or Alternative Curriculum Pathways',
      underlyingNeurology: 'SPED schools provide customized, high-support curricula for moderate-to-high support needs; international schools offer smaller classes and flexible IB/British/American SEN plans.',
      primarySymptoms: [
        'Lower student-to-teacher ratios and individualized pacing',
        'SPED requires local MOE/KKH/NUH diagnostic eligibility; international schools require private fees',
        'Greater emphasis on life skills, sensory regulation, and holistic pacing'
      ],
      whatHelps: [
        'Objective comparison of your child\'s sensory load, social needs, and academic profile',
        'Preparing smooth school transition plans and home-school communication logs'
      ],
      whatHarms: [
        'Choosing a school placement based purely on prestige rather than nervous-system fit',
        'Sudden transitions without visual schedules and emotional preparation'
      ]
    },
    keyDifferencesTable: [
      {
        domain: 'Class Size & Sensory Load',
        subjectAObservation: 'Larger mainstream classrooms (30–40 students) with high academic tempo.',
        subjectBObservation: 'Smaller classes and specialized learning support units or SPED ratios.',
        clinicalSignificance: 'Sensory-sensitive or high-anxiety learners may need stronger accommodations in mainstream rooms.'
      },
      {
        domain: 'Cost & Eligibility',
        subjectAObservation: 'Publicly funded MOE pathway for Citizens/PRs; SEN support available across mainstream schools.',
        subjectBObservation: 'SPED is subsidized via MOE referral; international schools carry private tuition + SEN fees.',
        clinicalSignificance: 'Families should weigh both long-term academic goals and daily emotional wellbeing.'
      }
    ],
    atHomeDifferentiatorProtocol: [
      {
        stepNumber: 1,
        title: 'Assess After-School Restraint Collapse',
        action: 'Observe your child for the first 60 minutes after returning from school in Singapore.',
        observationTip: 'If your child is "holding it together" all day at school and melting down at home, classroom sensory load—not home discipline—is the primary trigger.'
      }
    ],
    clinicalVerdict: 'Many ADHD and autistic students thrive in MOE mainstream schools when paired with early SEN Officer collaboration and home executive-function scaffolding; others flourish in SPED or smaller international settings. Match the environment to your child\'s nervous system.',
    whenToSeekSpecialist: [
      'You are deciding between MOE mainstream, SPED, or an international school in Singapore',
      'Your child is experiencing school refusal, severe homework exhaustion, or PSLE anxiety'
    ],
    faqList: [
      {
        question: 'How can online parent coaching help with Singapore MOE schools?',
        answer: 'We help you organize teacher observations, interpret psychological reports, and prepare clear, collaborative requests for your school\'s Form Teacher and SEN Officer / Allied Educator.'
      }
    ],
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  },
  {
    slug: 'eipic-early-intervention-vs-home-sensory-scaffolding-singapore',
    title: 'EIPIC Early Intervention Queues vs. Home Sensory Scaffolding in Singapore',
    metaDescription: 'Stuck waiting for an EIPIC slot in Singapore? Compare center-based early intervention with immediate neuro-affirming home sensory and play routines.',
    category: 'Regional Care Pathways',
    badgeText: 'Singapore Early Years',
    readTime: '6 min read',
    evidenceGrade: 'ECDA Singapore / NICE CG128 Early Intervention Evidence',
    clinicalGuidelines: [
      'ECDA Singapore Early Intervention Programme for Infants & Children (EIPIC) Framework',
      'NICE CG128 Early Social Communication & Sensory Support Standards'
    ],
    peerReviewedCitations: [
      { citation: 'French, L., & Kennedy, E. M. (2018). Early intervention for infants and young children with, or at risk of, ASD. J Child Psychol Psychiatry.', doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/29193083/' }
    ],
    subjectA: {
      name: 'EIPIC Center-Based Intervention (Singapore)',
      subheading: 'Subsidized Group & Multidisciplinary Early Intervention',
      underlyingNeurology: 'Structured center-based speech, occupational, and developmental therapy for children under 7 referred via KKH/NUH.',
      primarySymptoms: [
        'Highly valued subsidized program, but popular centers often have 4–9+ month waitlists',
        'Focuses on group readiness, preschool transition, and multidisciplinary therapy',
        'Limited hours per week compared to total waking hours spent at home'
      ],
      whatHelps: [
        'Accepting the earliest suitable EIPIC placement while empowering parents at home',
        'Sharing home sensory preferences with EIPIC therapists'
      ],
      whatHarms: [
        'Treating EIPIC waitlists as "dead time" during peak early neuroplasticity (ages 2–6)'
      ]
    },
    subjectB: {
      name: 'Immediate Parent-Led Home Sensory & Play Scaffolding',
      subheading: 'Daily Neuro-Affirming Co-Regulation at Home',
      underlyingNeurology: 'Parents are a child\'s highest-dosage communication and regulation partners—15 minutes of daily responsive play and sensory regulation outperforms passive waiting.',
      primarySymptoms: [
        'Can start tonight with zero waitlist in any Singapore HDB, condo, or landed home',
        'Builds joint attention, communication, and emotional safety during mealtimes, bath, and play',
        'Reduces toddler meltdowns and sensory overwhelm immediately'
      ],
      whatHelps: [
        'Floor-time responsive play following your child\'s lead',
        'Visual first-then boards and predictable sensory breaks'
      ],
      whatHarms: [
        'Drilling flashcards or demanding eye contact when a toddler is dysregulated'
      ]
    },
    keyDifferencesTable: [
      {
        domain: 'Start Time',
        subjectAObservation: 'Subject to KKH/NUH referral and center slot availability (often months).',
        subjectBObservation: 'Immediate—parents can begin tonight.',
        clinicalSignificance: 'Ages 2–6 represent peak neuroplasticity; every month of home connection counts.'
      },
      {
        domain: 'Weekly Dosage',
        subjectAObservation: 'Typically a few hours per week at an external center.',
        subjectBObservation: 'Embedded into 100% of daily home routines (meals, transitions, bedtime).',
        clinicalSignificance: 'Parent-mediated strategies generalize fastest into real-world family life.'
      }
    ],
    atHomeDifferentiatorProtocol: [
      {
        stepNumber: 1,
        title: 'The 15-Minute Floor-Time Connection',
        action: 'Sit at your child\'s eye level for 15 minutes daily without phones or questions; narrate and join whatever toy or sensory interest they choose.',
        observationTip: 'Notice how spontaneous eye contact and vocalizations increase when performance pressure is removed.'
      }
    ],
    clinicalVerdict: 'EIPIC centers provide valuable preschool readiness, but parents do not need to wait for a center slot to transform their child\'s communication and regulation at home.',
    whenToSeekSpecialist: [
      'Your toddler is on an EIPIC waitlist in Singapore and meltdowns or speech delays are worrying you',
      'You want practical, play-based home strategies tailored to your child\'s sensory profile'
    ],
    faqList: [
      {
        question: 'Can parent coaching help my toddler while we wait for EIPIC?',
        answer: 'Yes. Research shows parent-mediated play and sensory routines are among the highest-impact early interventions for toddlers with speech delay, sensory differences, or early autism traits.'
      }
    ],
    heroImage: '/images/blog/screen-time-hero.jpg'
  },
  {
    slug: 'iep-vs-section-504-plan-usa',
    title: 'US IEP (IDEA) vs. Section 504 Plan: Eligibility, Accommodations & Parent Guide',
    metaDescription: 'Compare a US Individualized Education Program (IEP under IDEA) vs. a Section 504 Plan for ADHD, autism, and learning differences—plus how to prepare for ARD/504 meetings.',
    category: 'Regional Care Pathways',
    badgeText: 'USA School Law Guide',
    readTime: '8 min read',
    evidenceGrade: 'US IDEA (20 U.S.C. § 1400) / Section 504 Rehabilitation Act',
    clinicalGuidelines: [
      'Individuals with Disabilities Education Act (IDEA) Evaluation & IEP Standards',
      'Section 504 of the Rehabilitation Act: Equal Access & Classroom Accommodations'
    ],
    peerReviewedCitations: [
      { citation: 'U.S. Department of Education. (2023). Protecting Students With Disabilities: Section 504 & IDEA Guidance.', doiOrUrl: 'https://www2.ed.gov/about/offices/list/ocr/504faq.html' }
    ],
    subjectA: {
      name: 'IEP (Individualized Education Program under IDEA)',
      subheading: 'Specialized Instruction & Measurable Annual Goals',
      underlyingNeurology: 'A legally binding special education plan under federal IDEA law for students whose disability adversely affects educational performance and requires specialized instruction.',
      primarySymptoms: [
        'Includes specialized instruction (speech, OT, resource support) plus accommodations',
        'Requires a formal multi-disciplinary school evaluation across 13 IDEA categories',
        'Includes measurable annual goals, progress reporting, and formal ARD/IEP team reviews'
      ],
      whatHelps: [
        'Submitting a written request for a Full Individual Evaluation (FIE) to your school district',
        'Translating external clinical psychology reports into specific classroom goals'
      ],
      whatHarms: [
        'Verbal-only requests that leave no legal timeline trail',
        'Relying on generic goals without measurable executive-function or sensory supports'
      ]
    },
    subjectB: {
      name: 'Section 504 Accommodation Plan',
      subheading: 'Equal Classroom Access Without Specialized Instruction',
      underlyingNeurology: 'A civil-rights accommodation plan under Section 504 for students with ADHD, anxiety, or autism who can access the general curriculum with environmental modifications.',
      primarySymptoms: [
        'Focuses on accommodations (extra time, movement breaks, preferential seating, chunked tasks)',
        'Broader eligibility threshold than IDEA; faster to implement in many districts',
        'Does not provide specialized remedial instruction or speech/OT minutes'
      ],
      whatHelps: [
        'Presenting concrete functional triggers (homework fatigue, sensory overwhelm, time blindness)',
        'Pairing 504 school accommodations with structured home executive-function routines'
      ],
      whatHarms: [
        'Accepting a 504 plan when a child actually needs specialized reading/executive instruction under an IEP'
      ]
    },
    keyDifferencesTable: [
      {
        domain: 'Core Purpose',
        subjectAObservation: 'Specialized instruction + measurable goals + accommodations.',
        subjectBObservation: 'Classroom & testing accommodations for equal access.',
        clinicalSignificance: 'Match the plan to whether your child needs modified teaching or environmental access.'
      },
      {
        domain: 'Eligibility Threshold',
        subjectAObservation: 'Must meet 1 of 13 IDEA categories AND need specialized instruction.',
        subjectBObservation: 'Any physical or mental impairment substantially limiting a major life activity (learning, concentrating).',
        clinicalSignificance: 'High-achieving ADHD/autistic students often qualify for 504 even with passing grades.'
      }
    ],
    atHomeDifferentiatorProtocol: [
      {
        stepNumber: 1,
        title: 'Submit a Written Evaluation Request',
        action: 'Email your school principal and special education coordinator requesting a formal evaluation in writing (starts the statutory district timeline).',
        observationTip: 'Attach 2 weeks of home homework-duration logs and teacher emails.'
      }
    ],
    clinicalVerdict: 'If your child needs specialized instruction or behavioral goals, pursue an IEP; if they are keeping up academically with extra effort and need sensory/focus accommodations, a Section 504 plan is often the fastest bridge.',
    whenToSeekSpecialist: [
      'Your US school district denied an evaluation because your child gets passing grades',
      'You need help translating an external clinical report into concrete IEP/504 accommodations'
    ],
    faqList: [
      {
        question: 'Can an international parent-coaching consultation help prepare for a US IEP or 504 meeting?',
        answer: 'Yes. We review existing clinical/school reports and draft clear, practical classroom accommodation briefs and parent-meeting scripts, while formal legal eligibility remains with your local US school district team.'
      }
    ],
    heroImage: '/images/press/rabbia-ashraf-university-of-colorado-adhd-autism-school-certificate.webp'
  },
  {
    slug: 'fba-vs-bip-school-behavior-plan-usa',
    title: 'US School FBA vs. BIP: Functional Behavioral Assessment vs. Behavior Intervention Plan',
    metaDescription: 'Understand the difference between a Functional Behavioral Assessment (FBA) and a Behavior Intervention Plan (BIP) in US schools—and how to prevent punitive suspensions.',
    category: 'Regional Care Pathways',
    badgeText: 'USA Behavior Advocacy',
    readTime: '7 min read',
    evidenceGrade: 'US IDEA Positive Behavioral Interventions & Supports (PBIS)',
    clinicalGuidelines: [
      'US IDEA Requirement for FBA & BIP in Behavioral Escalation & Manifestation Determination'
    ],
    peerReviewedCitations: [
      { citation: 'Center on PBIS. (2023). Supporting and Responding to Student Behavior: Evidence-Based Classroom Strategies.', doiOrUrl: 'https://www.pbis.org/' }
    ],
    subjectA: {
      name: 'FBA (Functional Behavioral Assessment)',
      subheading: 'Data-Driven Root Cause Investigation',
      underlyingNeurology: 'A systematic evaluation identifying the antecedent triggers, sensory environment, and function (Escape, Sensory, Attention, Tangible) driving challenging behavior.',
      primarySymptoms: [
        'Collects ABC (Antecedent-Behavior-Consequence) data across classrooms and transitions',
        'Answers WHY the behavior is occurring before prescribing consequences',
        'Must be completed before designing an effective BIP'
      ],
      whatHelps: [
        'Tracking whether meltdowns peak during loud transitions, unstructured recess, or writing demands'
      ],
      whatHarms: [
        'Skipping the FBA and jumping straight to detention, suspension, or reward charts'
      ]
    },
    subjectB: {
      name: 'BIP (Behavior Intervention Plan)',
      subheading: 'Proactive Environmental & Replacement-Skill Plan',
      underlyingNeurology: 'A written action plan built from FBA data that modifies classroom triggers, teaches replacement self-regulation skills, and trains staff on calm de-escalation.',
      primarySymptoms: [
        'Specifies proactive sensory breaks, visual cues, and non-punitive de-escalation steps',
        'Replaces punitive exclusions with skill-building and co-regulation',
        'Becomes legally enforceable when attached to an IEP'
      ],
      whatHelps: [
        'Ensuring the BIP includes adult de-escalation steps—not just consequences for the child'
      ],
      whatHarms: [
        'Cookie-cutter BIPs that punish sensory meltdowns or executive-function overwhelm'
      ]
    },
    keyDifferencesTable: [
      {
        domain: 'Role in School Support',
        subjectAObservation: 'Diagnostic data-gathering (the "Why").',
        subjectBObservation: 'Written intervention roadmap (the "What we do differently").',
        clinicalSignificance: 'A BIP without a thorough FBA rarely reduces meltdowns.'
      }
    ],
    atHomeDifferentiatorProtocol: [
      {
        stepNumber: 1,
        title: 'Run a 7-Day Home ABC Log',
        action: 'Record what happened right before, during, and after each after-school outburst using a simple ABC tracker.',
        observationTip: 'Bring this log to your US school team to request a formal FBA.'
      }
    ],
    clinicalVerdict: 'If your child is being sent home or suspended in a US school, request a formal FBA in writing immediately so the resulting BIP addresses root sensory and executive triggers rather than punishing nervous-system overwhelm.',
    whenToSeekSpecialist: [
      'Your child is facing repeated disciplinary referrals, in-school suspension, or shortened school days'
    ],
    faqList: [
      {
        question: 'When should US parents request an FBA?',
        answer: 'Any time classroom behaviors interfere with learning or lead to repeated disciplinary removals—ideally before a Manifestation Determination Review (MDR) becomes necessary.'
      }
    ],
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  },
  {
    slug: 'ebsa-school-refusal-vs-truancy-uk',
    title: 'UK EBSA (Emotionally Based School Avoidance) vs. Truancy: Clinical Differences & SEN Support',
    metaDescription: 'Is your child refusing school due to anxiety, autism, or ADHD burnout? Compare UK Emotionally Based School Avoidance (EBSA) vs. truancy and learn SEND support steps.',
    category: 'Regional Care Pathways',
    badgeText: 'UK SEND & EBSA Guide',
    readTime: '7 min read',
    evidenceGrade: 'UK SEND Code of Practice / NICE Guidelines',
    clinicalGuidelines: [
      'UK Department for Education Working Together to Improve School Attendance (Mental Health & EBSA)',
      'UK SEND Code of Practice: Graduated Approach (Assess, Plan, Do, Review)'
    ],
    peerReviewedCitations: [
      { citation: 'National Institute for Health and Care Excellence (NICE). (2017). Autism spectrum disorder in under 19s (CG128).', doiOrUrl: 'https://www.nice.org.uk/guidance/cg128' }
    ],
    subjectA: {
      name: 'EBSA (Emotionally Based School Avoidance)',
      subheading: 'Nervous-System Threat & Sensory Burnout',
      underlyingNeurology: 'Severe emotional distress, sensory overload, or autistic/ADHD masking exhaustion that triggers genuine physiological panic (stomachaches, freeze response, meltdowns) at the prospect of school.',
      primarySymptoms: [
        'Child wants to succeed but physically freezes or panics at the school gate',
        'Often affects masked, bright, or quiet neurodivergent learners',
        'Escalates when met with attendance fines or punitive pressure'
      ],
      whatHelps: [
        'Graduated re-entry plans, quiet morning arrival rooms, and SENCO Assess-Plan-Do-Review adjustments'
      ],
      whatHarms: [
        'Threatening parents with UK council attendance fines while ignoring sensory/anxiety triggers'
      ]
    },
    subjectB: {
      name: 'Behavioral Truancy',
      subheading: 'Non-Anxious Avoidance of Rules',
      underlyingNeurology: 'Intentional skipping of school without underlying panic, sensory distress, or physiological overwhelm.',
      primarySymptoms: [
        'Child leaves home normally and spends the day elsewhere without separation or sensory panic',
        'Absence of morning somatic distress or masking exhaustion'
      ],
      whatHelps: [
        'Clear boundaries, mentoring, and engagement-focused routines'
      ],
      whatHarms: [
        'Mislabeling genuine EBSA as truancy, which deepens school trauma'
      ]
    },
    keyDifferencesTable: [
      {
        domain: 'Morning Presentation',
        subjectAObservation: 'Severe somatic panic (nausea, crying, freeze) despite parent encouragement.',
        subjectBObservation: 'Calm departure followed by unexcused absence.',
        clinicalSignificance: 'EBSA requires SEN/mental-health accommodations, not punitive fines.'
      }
    ],
    atHomeDifferentiatorProtocol: [
      {
        stepNumber: 1,
        title: 'Document Morning Somatic & Sensory Triggers',
        action: 'Log exact physical symptoms, sensory complaints (uniform, assembly noise, cafeteria), and recovery time for 10 days.',
        observationTip: 'Share this log with your UK SENCO and GP to document EBSA formally.'
      }
    ],
    clinicalVerdict: 'EBSA is a nervous-system distress response—not bad parenting or truancy. Documenting sensory and anxiety triggers unlocks collaborative UK SENCO support and gentle re-entry.',
    whenToSeekSpecialist: [
      'Your child has missed multiple school days due to morning panic or sensory exhaustion'
    ],
    faqList: [
      {
        question: 'Do UK schools have to support EBSA without an EHCP?',
        answer: 'Yes. Under the UK SEND Code of Practice, schools must provide SEN Support via the graduated approach based on functional need without waiting for an EHCP or NHS diagnosis.'
      }
    ],
    heroImage: '/images/blog/screen-time-hero.jpg'
  }
];

export const nationalAlternatives: AlternativeItem[] = [
  {
    slug: 'alternatives-to-autism-adhd-waitlists-saudi-arabia',
    title: 'Alternatives to Long Autism & ADHD Assessment Waitlists in Saudi Arabia',
    metaDescription: 'Facing long waitlists at Saudi hospitals or clinics? Discover immediate home scaffolding, SCFHS private pathways, school SEN plans, and online parent guidance across KSA.',
    category: 'Assessment & Waitlist Navigation',
    badgeText: 'Saudi Arabia National Guide',
    readTime: '8 min read',
    evidenceGrade: 'NICE CG128 / Saudi Health Council (SHC) Guidelines',
    targetDilemma: 'Families across Riyadh, Jeddah, Dammam, and regional Saudi cities often face multi-month waits for formal pediatric developmental evaluations—or must travel across provinces—while their child struggles daily at home and school.',
    whyFamiliesSeekAlternatives: [
      'Early brain neuroplasticity between ages 2 and 7 cannot afford 6–12 months of passive waiting',
      'International and MoE schools often ask for immediate classroom strategies before formal reports arrive',
      'Families in Tier-2 cities (Abha, Tabuk, Hail, Najran, Taif) face long travel to Riyadh or Jeddah',
      'Parents need culturally fluent guidance in English or Urdu alongside local Arabic medical care'
    ],
    clinicalGuidelines: [
      'NICE CG128 Section 1.5: "Do not delay intervention or support while awaiting formal assessment."',
      'Saudi Commission for Health Specialties (SCFHS): Local licensing standards for formal medical diagnosis.'
    ],
    peerReviewedCitations: [
      { citation: 'Al-Nemary, F. M., et al. (2022). Saudi Expert Consensus-Based Autism Spectrum Disorder Statement. PMC9496905.', doiOrUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9496905/' },
      { citation: 'French, L., & Kennedy, E. M. (2018). Early intervention for infants and young children with, or at risk of, ASD. J Child Psychol Psychiatry.', doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/29193083/' }
    ],
    alternativesMatrix: [
      {
        name: 'Immediate Home Sensory & Executive-Function Scaffolding',
        categoryType: 'At-Home Clinical Protocol',
        costLevel: 'Free / Low Cost',
        timeframe: 'Immediate (1 to 3 days)',
        clinicalEvidence: 'NICE CG128 Tier 1 Evidence (Immediate environmental support requires no diagnostic code)',
        bestSuitedFor: 'Every family in Saudi Arabia currently waiting for a clinic appointment.',
        keyStrengths: [
          'Zero wait time; starts tonight in any Saudi city',
          'Reduces homework battles, bedtime resistance, and sensory meltdowns',
          'Creates structured observation logs that help your eventual local specialist'
        ],
        limitations: [
          'Does not issue a formal SCFHS medical diagnosis',
          'Requires consistent parent implementation at home'
        ],
        recommendedFirstStep: 'Introduce a visual afternoon/evening schedule, dim harsh overhead lighting before bed, and build a 10-minute movement break before homework.'
      },
      {
        name: 'Online Telehealth Parent Guidance & Report Review',
        categoryType: 'International Specialist Consultation',
        costLevel: '$$',
        timeframe: '3 to 7 Days',
        clinicalEvidence: 'APA & BPS Telepsychology Standards for Parent-Mediated Intervention',
        bestSuitedFor: 'Parents across all 15+ Saudi cities needing immediate strategies, bilingual cultural fluency, or report interpretation.',
        keyStrengths: [
          'No travel to Riyadh or Jeddah required—accessible from anywhere in KSA',
          'Available in English and Urdu with deep familiarity with Gulf & expat family dynamics',
          'Translates existing pediatric/school notes into actionable home & IEP plans'
        ],
        limitations: [
          'Parent-directed educational guidance only; does not replace local SCFHS medical diagnosis'
        ],
        recommendedFirstStep: 'Gather existing school teacher feedback, pediatric notes, and 2–3 short home play/homework videos for a structured consultation.'
      },
      {
        name: 'Private SCFHS-Licensed Multidisciplinary Clinics',
        categoryType: 'Local Private Clinical Diagnosis',
        costLevel: '$$$',
        timeframe: '2 to 8 Weeks',
        clinicalEvidence: 'SCFHS & CBAHI-Accredited In-Person Diagnostic Evaluations',
        bestSuitedFor: 'Families in Riyadh, Jeddah, or Dammam/Khobar needing a formal local diagnostic letter quickly.',
        keyStrengths: [
          'Faster than public tertiary queues',
          'Issues locally recognized Saudi medical documentation'
        ],
        limitations: [
          'Higher out-of-pocket costs and limited availability in smaller Tier-2 provinces'
        ],
        recommendedFirstStep: 'Verify that the clinic and evaluating clinician hold active SCFHS licensing and CBAHI accreditation.'
      },
      {
        name: 'School-Based Interim SEN / Inclusion Support',
        categoryType: 'Educational Scaffolding',
        costLevel: 'Free / Low Cost',
        timeframe: '1 to 3 Weeks',
        clinicalEvidence: 'Saudi MoE Inclusive Education Policy & International SEN Best Practices',
        bestSuitedFor: 'School-age children struggling with focus, sensory overload, or classroom transitions.',
        keyStrengths: [
          'Many international schools can provide seating, movement breaks, and visual cues immediately',
          'Builds documented evidence for formal IEP or MoE resource-room support'
        ],
        limitations: [
          'Varies by school SENCO capacity and curriculum'
        ],
        recommendedFirstStep: 'Request a collaborative meeting with your child\'s teacher and Learning Support Coordinator focusing on observable functional needs.'
      }
    ],
    decisionPathwayFlowchart: [
      {
        condition: 'Family is in a Tier-2 Saudi city (e.g., Abha, Tabuk, Hail, Najran, Taif) with limited local specialists',
        action: 'Start Online Parent Guidance immediately while scheduling a local or regional SCFHS referral'
      },
      {
        condition: 'Family is in Riyadh, Jeddah, Dammam, or Khobar on a 3–12 month hospital queue',
        action: 'Keep your hospital queue + implement home scaffolding + request interim international school SEN adjustments'
      }
    ],
    specialistPerspective: 'In Saudi Arabia, families often feel stuck between long hospital queues and expensive private centers. You never need to wait for a formal paper diagnosis to lower your child\'s daily stress, protect your family peace, and give teachers practical strategies.',
    whenToSeekSpecialist: [
      'You are waiting months for an appointment at KFSHRC or a regional MoH clinic',
      'You want culturally sensitive, English or Urdu parent coaching tailored to Saudi school expectations'
    ],
    faqList: [
      {
        question: 'Can we use online parent guidance while staying on a Saudi public hospital waitlist?',
        answer: 'Yes. Online parent guidance does not affect your local hospital referral and gives your family immediate tools while you wait.'
      }
    ],
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  },
  {
    slug: 'alternatives-to-traditional-aba-therapy-saudi-arabia',
    title: 'Neurodiversity-Affirming Alternatives to Traditional ABA in Saudi Arabia',
    metaDescription: 'Seeking gentle, respectful alternatives to compliance-based ABA therapy in Riyadh, Jeddah, and across Saudi Arabia? Explore DIR/Floortime, Sensory OT, and parent-led coaching.',
    category: 'Therapeutic Alternatives',
    badgeText: 'Neuro-Affirming KSA Care',
    readTime: '7 min read',
    evidenceGrade: 'Developmental & Neurodiversity-Affirming Evidence (NICE / AOTA)',
    targetDilemma: 'Many families in Riyadh, Jeddah, and across Saudi Arabia are offered high-hour, compliance-based ABA as the only option, yet notice their child becoming more anxious, shut down, or resistant.',
    whyFamiliesSeekAlternatives: [
      'Children experience emotional distress or burnout from rigid table-top compliance drills',
      'Parents want therapies that respect sensory boundaries and build genuine two-way connection',
      'Families want practical strategies they can use naturally at home rather than relying on 20–40 hours/week of clinic drills'
    ],
    clinicalGuidelines: [
      'NICE CG170: Developmental, play-based social-communication interventions over aversive compliance',
      'AOTA Sensory Integration & Neuro-Affirming Practice Standards'
    ],
    peerReviewedCitations: [
      { citation: 'Sandbank, M., et al. (2020). Project AIM: Autism intervention meta-analysis for studies of young children. Psychological Bulletin.', doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/31763860/' }
    ],
    alternativesMatrix: [
      {
        name: 'DIR / Floortime & Play-Based Co-Regulation',
        categoryType: 'Developmental Relationship Therapy',
        costLevel: '$$',
        timeframe: 'Immediate Start',
        clinicalEvidence: 'Strong RCT support for Naturalistic Developmental Behavioral Interventions (NDBIs)',
        bestSuitedFor: 'Autistic children and toddlers who shut down under rigid adult demands.',
        keyStrengths: [
          'Follows the child\'s interests to build spontaneous communication',
          'Strengthens parent-child trust and emotional regulation'
        ],
        limitations: [
          'Requires active parent participation rather than passive drop-off'
        ],
        recommendedFirstStep: 'Replace 15 minutes of flashcard drilling with child-led floor play today.'
      },
      {
        name: 'Sensory Integration & Occupational Therapy Coaching',
        categoryType: 'Nervous System Regulation',
        costLevel: '$$',
        timeframe: '1 to 2 Weeks',
        clinicalEvidence: 'AOTA Sensory Integration Framework',
        bestSuitedFor: 'Children with meltdowns, sensory seeking, picky eating, or motor restlessness.',
        keyStrengths: [
          'Addresses root physiological dysregulation rather than punishing surface behavior',
          'Easily integrated into home and Saudi school routines'
        ],
        limitations: [
          'Requires identifying each child\'s unique sensory triggers'
        ],
        recommendedFirstStep: 'Map whether your child is sensory-avoiding (sound/light/textures) or sensory-seeking (movement/pressure).'
      }
    ],
    decisionPathwayFlowchart: [
      {
        condition: 'Child cries, masks, or shuts down after traditional compliance-based sessions',
        action: 'Pause high-demand drills and transition to parent-led co-regulation and sensory-first scaffolding'
      }
    ],
    specialistPerspective: 'True progress comes from emotional safety, not forced eye contact or quiet hands. When Saudi families shift from compliance to connection, communication and learning accelerate naturally.',
    whenToSeekSpecialist: [
      'Your child is showing signs of therapy burnout or increased meltdowns',
      'You want a neurodiversity-affirming home plan tailored to your family'
    ],
    faqList: [
      {
        question: 'Is there an alternative to 30-hour-per-week ABA in Saudi Arabia?',
        answer: 'Yes. Naturalistic developmental approaches (like DIR/Floortime), sensory-informed routines, and parent-mediated coaching build lasting communication and regulation without compliance burnout.'
      }
    ],
    heroImage: '/images/blog/screen-time-hero.jpg'
  },
  {
    slug: 'alternatives-to-kkh-nuh-waitlists-singapore',
    title: 'Alternatives to KKH & NUH Child Development Waitlists in Singapore',
    metaDescription: 'Waiting 6–12+ months for KKH or NUH in Singapore? Explore immediate home routines, MOE Allied Educator support, private Singapore clinics, and online parent guidance.',
    category: 'Assessment & Waitlist Navigation',
    badgeText: 'Singapore Waitlist Guide',
    readTime: '8 min read',
    evidenceGrade: 'NICE CG128 / Singapore MOH & MOE Frameworks',
    targetDilemma: 'Parents in Singapore frequently wait 6 to 12+ months after a polyclinic referral to reach KKH or NUH Child Development Units—losing critical early-childhood or primary-school months while meltdowns and homework stress mount.',
    whyFamiliesSeekAlternatives: [
      'High academic demands in Singapore preschools and primary schools punish executive or sensory struggles early',
      'Long queues for subsidized KKH/NUH and EIPIC placements',
      'Working parents need practical, realistic strategies for HDB/condo family life and helper/grandparent alignment'
    ],
    clinicalGuidelines: [
      'NICE CG128 Section 1.5: Immediate non-pharmacological support while awaiting formal diagnosis',
      'Singapore MOE SEN Support Guidelines for Mainstream Schools'
    ],
    peerReviewedCitations: [
      { citation: 'French, L., & Kennedy, E. M. (2018). Early intervention for infants and young children with, or at risk of, ASD. J Child Psychol Psychiatry.', doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/29193083/' }
    ],
    alternativesMatrix: [
      {
        name: 'Immediate Home Sensory & Executive Scaffolding',
        categoryType: 'At-Home Clinical Protocol',
        costLevel: 'Free / Low Cost',
        timeframe: 'Immediate (1 to 3 days)',
        clinicalEvidence: 'NICE CG128 Tier 1 Evidence',
        bestSuitedFor: 'Every Singapore family on a KKH/NUH or EIPIC waitlist.',
        keyStrengths: [
          'Zero cost and immediate relief for bedtime, screen-time, and homework battles',
          'Aligns parents, grandparents, and domestic helpers around one calm routine'
        ],
        limitations: [
          'Does not replace a formal local medical report for SPED/EIPIC subsidies'
        ],
        recommendedFirstStep: 'Create a visual after-school decompression routine (snack + 15-min movement before homework).'
      },
      {
        name: 'Online Telehealth Parent Guidance & Report Review',
        categoryType: 'Specialist Telehealth Coaching',
        costLevel: '$$',
        timeframe: '3 to 7 Days',
        clinicalEvidence: 'APA / BPS Telepsychology Standards',
        bestSuitedFor: 'Local and expat families in Singapore needing fast clarity, school-meeting prep, or report translation.',
        keyStrengths: [
          'Zero waitlist; scheduled in Singapore Time (SGT)',
          'Translates KKH/NUH or private clinic reports into actionable MOE & international school requests',
          'Available in English and Urdu for South Asian & expat households'
        ],
        limitations: [
          'Educational & parent-directed; does not issue statutory Singapore medical diagnoses'
        ],
        recommendedFirstStep: 'Book a structured consultation with your child\'s school feedback and any prior screening notes.'
      },
      {
        name: 'MOE Mainstream School Allied Educator (LBS) Support',
        categoryType: 'School-Based Intervention',
        costLevel: 'Free / Low Cost',
        timeframe: '2 to 4 Weeks',
        clinicalEvidence: 'Singapore MOE SEN Support Framework',
        bestSuitedFor: 'Primary and secondary students struggling with attention, literacy, or classroom anxiety.',
        keyStrengths: [
          'Accessible within mainstream MOE schools without waiting for external hospital completion',
          'Provides structured classroom and exam scaffolding'
        ],
        limitations: [
          'Formal PSLE Access Arrangements still require local diagnostic documentation'
        ],
        recommendedFirstStep: 'Email your child\'s Form Teacher to request a meeting with the school\'s SEN Officer / Allied Educator.'
      },
      {
        name: 'Private Multidisciplinary Clinics in Singapore',
        categoryType: 'Local Private Fast-Track',
        costLevel: '$$$',
        timeframe: '2 to 6 Weeks',
        clinicalEvidence: 'SMC / MOH-Registered In-Person Clinical Evaluation',
        bestSuitedFor: 'Families needing an urgent formal Singapore diagnostic letter for school placement or PSLE exemptions.',
        keyStrengths: [
          'Rapid turnaround compared to public hospital CDUs',
          'Locally recognized medical/psychological documentation'
        ],
        limitations: [
          'Significant private consultation and testing fees'
        ],
        recommendedFirstStep: 'Confirm whether your target school or MOE program accepts private specialist reports for the specific accommodation needed.'
      }
    ],
    decisionPathwayFlowchart: [
      {
        condition: 'Waiting 6+ months for KKH/NUH CDU appointment',
        action: 'Maintain your public queue + start Home Scaffolding + book Online Parent Guidance for immediate weekly strategies'
      },
      {
        condition: 'Urgent school exam or placement deadline in Singapore',
        action: 'Consult a private SMC/MOH-registered Singapore clinic for formal paperwork + use telehealth for daily execution'
      }
    ],
    specialistPerspective: 'Singapore parents are often told to "wait for KKH" while primary school pressure builds every week. Keeping your public queue while starting parent-led regulation at home gives your child immediate relief without losing subsidized eligibility.',
    whenToSeekSpecialist: [
      'Your child is on a KKH, NUH, or EIPIC waitlist and daily meltdowns are escalating',
      'You need help preparing for an MOE SEN Officer or international school learning support meeting'
    ],
    faqList: [
      {
        question: 'Can we start parent coaching before our KKH or NUH appointment?',
        answer: 'Yes. Starting parent-directed home and school strategies immediately does not affect your KKH/NUH referral and helps your child right away.'
      }
    ],
    heroImage: '/images/press/rabbia-ashraf-university-of-colorado-adhd-autism-school-certificate.webp'
  },
  {
    slug: 'alternatives-to-traditional-aba-therapy-singapore',
    title: 'Neurodiversity-Affirming Alternatives to Traditional ABA in Singapore',
    metaDescription: 'Looking for respectful, play-based alternatives to compliance-driven ABA in Singapore? Explore DIR/Floortime, sensory OT, and parent-mediated coaching.',
    category: 'Therapeutic Alternatives',
    badgeText: 'Neuro-Affirming Singapore',
    readTime: '7 min read',
    evidenceGrade: 'NICE CG170 / NDBI & Sensory Integration Evidence',
    targetDilemma: 'Many Singapore parents feel pressured into intensive, compliance-heavy ABA schedules on top of preschool or enrichment classes, leaving children exhausted and anxious.',
    whyFamiliesSeekAlternatives: [
      'Intensive drill-based hours cause sensory overload and masking burnout',
      'Parents prefer approaches that respect autonomy, sensory needs, and emotional connection'
    ],
    clinicalGuidelines: [
      'NICE CG170: Play-based social-communication and developmental interventions'
    ],
    peerReviewedCitations: [
      { citation: 'Sandbank, M., et al. (2020). Project AIM: Autism intervention meta-analysis for studies of young children. Psychological Bulletin.', doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/31763860/' }
    ],
    alternativesMatrix: [
      {
        name: 'DIR / Floortime & Play-Based Co-Regulation',
        categoryType: 'Developmental Relationship Therapy',
        costLevel: '$$',
        timeframe: 'Immediate',
        clinicalEvidence: 'Strong evidence for Naturalistic Developmental Behavioral Interventions',
        bestSuitedFor: 'Toddlers and primary-age children who resist rigid table-top drills.',
        keyStrengths: [
          'Builds genuine social motivation and expressive language',
          'Fits naturally into Singapore family routines'
        ],
        limitations: [
          'Requires shifting from adult-led drilling to child-led engagement'
        ],
        recommendedFirstStep: 'Schedule 15 minutes of unhurried, child-led play every evening after school.'
      },
      {
        name: 'Sensory-Informed Parent Coaching',
        categoryType: 'Telehealth Parent Empowerment',
        costLevel: '$$',
        timeframe: '3 to 7 Days',
        clinicalEvidence: 'AOTA Sensory Integration & NICE Parent-Mediated Guidelines',
        bestSuitedFor: 'Families wanting practical regulation tools without adding another commute.',
        keyStrengths: [
          'Zero extra commute across Singapore',
          'Equips parents, grandparents, and helpers with consistent strategies'
        ],
        limitations: [
          'Parent-implemented rather than drop-off clinic hours'
        ],
        recommendedFirstStep: 'Track your child\'s top 3 sensory triggers across home and school for one week.'
      }
    ],
    decisionPathwayFlowchart: [
      {
        condition: 'Child is exhausted or melting down after intensive compliance therapy',
        action: 'Reduce drill hours and prioritize sensory regulation, play-based communication, and parent co-regulation'
      }
    ],
    specialistPerspective: 'In Singapore\'s high-pressure environment, children need a safe harbor at home—not a second shift of compliance drills. Play, sensory regulation, and warm co-regulation build lasting skills.',
    whenToSeekSpecialist: [
      'You want to transition away from compliance-heavy therapy toward neuro-affirming support'
    ],
    faqList: [
      {
        question: 'Do neuro-affirming therapies still help with school readiness in Singapore?',
        answer: 'Yes. Regulated, emotionally safe children learn attention, flexibility, and social communication far more effectively than burned-out children forced through compliance drills.'
      }
    ],
    heroImage: '/images/press/rabbia-ashraf-ablls-r-professional-workshop-certificate.webp'
  },
  {
    slug: 'alternatives-to-us-developmental-pediatrician-waitlists',
    title: 'Alternatives to 6–12 Month US Developmental Pediatrician Waitlists',
    metaDescription: 'Stuck on a 6–12 month waitlist for a US developmental pediatrician? Explore immediate home scaffolding, IDEA Child Find school evaluations, and online parent coaching.',
    category: 'Assessment & Waitlist Navigation',
    badgeText: 'USA Waitlist Guide',
    readTime: '8 min read',
    evidenceGrade: 'AAP Early Intervention / US IDEA Child Find Guidelines',
    targetDilemma: 'US families routinely face 6 to 12+ month waitlists at university medical centers and developmental pediatricians, losing valuable months while homework and school behavior struggles escalate.',
    whyFamiliesSeekAlternatives: [
      'Children enter elementary school without 504 or IEP accommodations while waiting for medical slots',
      'Out-of-pocket private neuropsych evaluations can cost $3,000–$6,000+ USD',
      'Parents need immediate, evidence-based routines tonight—not a 9-month countdown'
    ],
    clinicalGuidelines: [
      'American Academy of Pediatrics (AAP): Initiate behavioral parent training and school support without delaying for subspecialty confirmation',
      'US IDEA Child Find Mandate: Public school districts must evaluate suspected disabilities at no cost to families'
    ],
    peerReviewedCitations: [
      { citation: 'French, L., & Kennedy, E. M. (2018). Early intervention for infants and young children with, or at risk of, ASD. J Child Psychol Psychiatry.', doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/29193083/' }
    ],
    alternativesMatrix: [
      {
        name: 'US School District "Child Find" Evaluation (Free)',
        categoryType: 'Statutory Educational Evaluation',
        costLevel: 'Free / Low Cost',
        timeframe: '45 to 60 School Days',
        clinicalEvidence: 'Federal IDEA Child Find Statutory Mandate',
        bestSuitedFor: 'Children ages 3–18 struggling in school or preschool.',
        keyStrengths: [
          'Completely free through your local US public school district (even if enrolled in private school)',
          'Directly unlocks IEP or Section 504 classroom accommodations'
        ],
        limitations: [
          'Determines educational eligibility rather than a medical diagnosis'
        ],
        recommendedFirstStep: 'Submit a dated written request for a Full Individual Evaluation to your school principal.'
      },
      {
        name: 'Online Parent-Mediated Coaching & Report Review',
        categoryType: 'Immediate Telehealth Coaching',
        costLevel: '$',
        timeframe: '3 to 7 Days',
        clinicalEvidence: 'Parent-Mediated Behavioral & Executive Function Frameworks',
        bestSuitedFor: 'US parents needing immediate evening routines, meltdown de-escalation, and IEP/504 meeting preparation.',
        keyStrengths: [
          'Zero waitlist with morning US-time slots available',
          'Includes 1-page Home & School Action Brief within 48 hours'
        ],
        limitations: [
          'Educational parent guidance only; does not replace local US state-licensed medical diagnosis or insurance billing'
        ],
        recommendedFirstStep: 'Book a 50-minute strategy session with your 2-week trigger log and teacher notes.'
      }
    ],
    decisionPathwayFlowchart: [
      {
        condition: 'Waitlist at US children\'s hospital exceeds 4 months',
        action: 'Keep hospital queue + submit written IDEA Child Find request + start online parent coaching this week'
      }
    ],
    specialistPerspective: 'In the US, parents often think they must wait for a developmental pediatrician before their school can help or before home life gets calmer. Federal Child Find evaluations and immediate parent-led routines can start this week.',
    whenToSeekSpecialist: [
      'Your US hospital waitlist is 6+ months and school or home stress is escalating'
    ],
    faqList: [
      {
        question: 'Does starting parent coaching affect our US hospital waitlist?',
        answer: 'No. You keep your exact spot on the developmental pediatrician waitlist while implementing calm home routines and school prep immediately.'
      }
    ],
    heroImage: '/images/blog/adhd-vs-hyperactivity-hero.jpg'
  }
];

export function buildCityComparisons(): ComparisonItem[] {
  return regionalCityCareProfiles.map((city) => {
    const isSingapore = city.countrySlug === 'singapore';
    const isTier2 = city.tier === 'tier-2';
    const locationLabel = isSingapore ? 'Singapore' : `${city.cityName}, Saudi Arabia`;

    return {
      slug: `local-clinic-waitlist-vs-online-parent-guidance-${city.citySlug}`,
      title: `${city.cityName} Clinic Waitlists vs. Online Parent Guidance (${city.countryName})`,
      metaDescription: `Compare local ${city.cityName} diagnostic waitlists (${city.localHospitalOrHub}) with immediate online parent guidance, report review, and school support in ${city.countryName}.`,
      category: 'Regional Care Pathways',
      badgeText: `${city.cityName} Care Matrix`,
      readTime: '6 min read',
      evidenceGrade: `${city.regulatorName} / NICE CG128`,
      clinicalGuidelines: [
        `${city.regulatorName} Local Licensing & Clinical Standards`,
        'NICE CG128 Section 1.5: Do not delay behavioral/environmental support while awaiting formal diagnosis'
      ],
      peerReviewedCitations: isSingapore
        ? [
            { citation: 'Ministry of Health Singapore. Autism Spectrum Disorders in Pre-School Children: Clinical Practice Guidelines.', doiOrUrl: 'https://www.moh.gov.sg/' },
            { citation: 'French, L., & Kennedy, E. M. (2018). Early intervention for infants and young children with, or at risk of, ASD. J Child Psychol Psychiatry.', doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/29193083/' }
          ]
        : [
            { citation: 'Al-Nemary, F. M., et al. (2022). Saudi Expert Consensus-Based Autism Spectrum Disorder Statement. PMC9496905.', doiOrUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9496905/' },
            { citation: 'Alquraini, T. (2018). Inclusive education and policy in Saudi Arabia. International Journal of Inclusive Education.', doiOrUrl: 'https://www.tandfonline.com/doi/abs/10.1080/13603116.2010.496193' }
          ],
      subjectA: {
        name: `Local In-Person Clinics & Hospitals in ${city.cityName}`,
        subheading: `Formal Statutory & Medical Diagnosis (${city.regionLabel})`,
        underlyingNeurology: `In-person medical, neurological, and formal diagnostic assessments conducted by locally licensed practitioners at ${city.localHospitalOrHub}.`,
        primarySymptoms: [
          `Essential for formal local medical diagnoses under ${city.regulatorName}`,
          city.waitlistChallenge,
          isTier2
            ? `Families in ${city.cityName} frequently face specialist travel or multi-month referral queues`
            : `High demand across ${city.cityName} can delay initial feedback by months`,
          'Typically focuses on diagnosis rather than week-to-week home routine coaching'
        ],
        whatHelps: [
          `Securing a referral to ${city.localHospitalOrHub} early`,
          'Preparing structured teacher and parent observation logs prior to your appointment',
          'Pairing local diagnostic queues with immediate home scaffolding'
        ],
        whatHarms: [
          'Waiting passively without adjusting home sensory or homework routines',
          'Entering school meetings without translated, actionable recommendations'
        ]
      },
      subjectB: {
        name: `Online Parent Guidance for ${city.cityName} Families`,
        subheading: `Immediate Behavioral, Sensory & School Support (${city.languages})`,
        underlyingNeurology: `Structured telehealth parent coaching, emotional regulation planning, and report reviews tailored to ${locationLabel} families—delivered online with zero commute.`,
        primarySymptoms: [
          `Zero waitlist for families in ${city.cityName}—begin within days`,
          `Supports ${city.schoolContext}`,
          `Culturally fluent coaching in English and Urdu alongside respect for ${city.languages} homes`,
          'Parent-directed educational service; does NOT issue local medical diagnoses'
        ],
        whatHelps: [
          'Immediate meltdown de-escalation, sleep structure, and executive-function routines',
          'Translating complex assessment reports into practical classroom accommodation requests',
          'Eliminating inter-city travel while keeping your local medical referral active'
        ],
        whatHarms: [
          'Expecting an online consultation to replace a local statutory medical certificate',
          'Skipping local pediatric checkups for medical or neurological concerns'
        ]
      },
      keyDifferencesTable: [
        {
          domain: `Wait Time in ${city.cityName}`,
          subjectAObservation: city.waitlistChallenge,
          subjectBObservation: `Immediate online scheduling (days) adapted to ${city.cityName} local time.`,
          clinicalSignificance: 'Protects early developmental windows and lowers family stress immediately.'
        },
        {
          domain: 'Regulatory & Diagnostic Scope',
          subjectAObservation: `Conducted under ${city.regulatorName} for formal local medical diagnosis.`,
          subjectBObservation: 'Educational & parent-directed coaching, report review, and school-meeting prep.',
          clinicalSignificance: 'Both pathways complement each other cleanly without overlap.'
        },
        {
          domain: 'School & Language Fit',
          subjectAObservation: 'Reports can be technical and hard to apply in Monday-morning classrooms.',
          subjectBObservation: `Tailored to ${city.schoolContext} and ${city.languages} households.`,
          clinicalSignificance: 'Turns clinical findings into practical daily habits and teacher collaboration.'
        }
      ],
      atHomeDifferentiatorProtocol: [
        {
          stepNumber: 1,
          title: `Combine Your ${city.cityName} Queue with Tonight's Routine`,
          action: `Keep your referral with ${city.localHospitalOrHub} while introducing visual schedules, movement breaks, and calm decompression tonight.`,
          observationTip: 'Record 14 days of behavior patterns so your eventual local clinician sees clear, objective data.'
        },
        {
          stepNumber: 2,
          title: 'Prepare Your School Packet',
          action: `Request brief written notes from your child's teacher in ${city.cityName} covering attention, transitions, and peer play.`,
          observationTip: 'Multi-setting notes strengthen both local clinic evaluations and school support requests.'
        }
      ],
      clinicalVerdict: `Families in ${locationLabel} do not have to choose between waiting months for ${city.localHospitalOrHub} and struggling alone at home. Pair local diagnostic pathways with immediate online parent guidance.`,
      whenToSeekSpecialist: [
        `Your family in ${city.cityName} is facing a long clinic waitlist or specialist shortage`,
        'You need help translating an existing report for your child\'s school',
        'Daily meltdowns, homework battles, or school anxiety are disrupting family peace'
      ],
      faqList: [
        {
          question: `Do you operate a physical clinic in ${city.cityName}?`,
          answer: `No. All services for families in ${city.cityName} are delivered 100% online via secure telehealth parent guidance. Formal in-person medical diagnoses must be completed by locally licensed practitioners in ${city.countryName}.`
        },
        {
          question: `Can online parent guidance help while we wait for ${city.localHospitalOrHub}?`,
          answer: `Yes. NICE Guideline CG128 recommends starting environmental and behavioral support immediately without waiting for diagnostic completion.`
        }
      ],
      heroImage: city.heroImage
    };
  });
}

export function buildCityAlternatives(): AlternativeItem[] {
  return regionalCityCareProfiles.map((city) => {
    const isSingapore = city.countrySlug === 'singapore';
    const locationLabel = isSingapore ? 'Singapore' : `${city.cityName}, Saudi Arabia`;

    return {
      slug: `alternatives-to-assessment-waitlists-${city.citySlug}`,
      title: `Alternatives to Assessment Waitlists in ${city.cityName} (${city.countryName})`,
      metaDescription: `Stuck on a developmental assessment waitlist in ${city.cityName}? Explore immediate home scaffolding, school SEN support, private options, and online parent guidance in ${city.countryName}.`,
      category: 'Assessment & Waitlist Navigation',
      badgeText: `${city.cityName} Action Plan`,
      readTime: '7 min read',
      evidenceGrade: `NICE CG128 / ${city.regulatorName}`,
      targetDilemma: `Families in ${locationLabel} often encounter ${city.waitlistChallenge.toLowerCase()}, leaving parents unsure how to support their child at home and school right now.`,
      whyFamiliesSeekAlternatives: [
        `Waitlists at ${city.localHospitalOrHub} can delay formal feedback for months`,
        `Children in ${city.schoolContext} need classroom accommodations today, not next year`,
        `Parents in ${city.cityName} want culturally fluent guidance suited to ${city.languages} households`
      ],
      clinicalGuidelines: [
        'NICE CG128 Section 1.5: "Do not delay intervention or support while awaiting formal assessment."',
        `${city.regulatorName}: Standards for formal in-person local diagnosis.`
      ],
      peerReviewedCitations: isSingapore
        ? [
            { citation: 'Ministry of Health Singapore. Autism Spectrum Disorders in Pre-School Children: Clinical Practice Guidelines.', doiOrUrl: 'https://www.moh.gov.sg/' },
            { citation: 'French, L., & Kennedy, E. M. (2018). Early intervention for infants and young children with, or at risk of, ASD. J Child Psychol Psychiatry.', doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/29193083/' }
          ]
        : [
            { citation: 'Al-Nemary, F. M., et al. (2022). Saudi Expert Consensus-Based Autism Spectrum Disorder Statement. PMC9496905.', doiOrUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9496905/' },
            { citation: 'AGREEing on Clinical Practice Guidelines for Autism Spectrum Disorders in Children in Saudi Arabia (2022). MDPI.' }
          ],
      alternativesMatrix: [
        {
          name: `Immediate Home Scaffolding in ${city.cityName}`,
          categoryType: 'At-Home Clinical Protocol',
          costLevel: 'Free / Low Cost',
          timeframe: 'Immediate (1 to 3 days)',
          clinicalEvidence: 'NICE CG128 Tier 1 Evidence',
          bestSuitedFor: `Every family in ${city.cityName} waiting for a clinic or hospital slot.`,
          keyStrengths: [
            'Zero wait time; starts tonight at home',
            'Lowers cortisol, bedtime resistance, and homework meltdowns',
            'Builds clear behavioral logs for your upcoming local evaluation'
          ],
          limitations: [
            'Does not issue a formal statutory medical diagnosis'
          ],
          recommendedFirstStep: 'Set up a visual daily schedule, warm evening lighting, and a 10-minute sensory break before homework.'
        },
        {
          name: `Online Telehealth Parent Guidance & Report Review`,
          categoryType: 'Specialist Telehealth Coaching',
          costLevel: '$$',
          timeframe: '3 to 7 Days',
          clinicalEvidence: 'APA / BPS Telepsychology Standards',
          bestSuitedFor: `Parents in ${city.cityName} seeking fast behavioral strategies, school-meeting prep, or report interpretation.`,
          keyStrengths: [
            `Convenient online scheduling in ${city.cityName} local time with zero commute`,
            'Culturally fluent guidance in English and Urdu',
            `Actionable strategies tailored to ${city.schoolContext}`
          ],
          limitations: [
            `Educational and parent-directed; formal medical diagnosis remains with local ${city.regulatorName} practitioners`
          ],
          recommendedFirstStep: 'Collect recent school feedback and 2–3 short videos of home routines for a focused consultation.'
        },
        {
          name: `School-Based SEN / Inclusion Support in ${city.cityName}`,
          categoryType: 'Educational Scaffolding',
          costLevel: 'Free / Low Cost',
          timeframe: '2 to 4 Weeks',
          clinicalEvidence: isSingapore ? 'Singapore MOE SEN Support Guidelines' : 'Saudi MoE Vision 2030 & International SEN Standards',
          bestSuitedFor: 'Children struggling with focus, sensory overwhelm, or transitions in class.',
          keyStrengths: [
            'Provides immediate classroom adjustments (seating, visual cues, movement breaks)',
            'Creates documented school evidence for formal evaluations'
          ],
          limitations: [
            'Scope depends on individual school staffing and resources'
          ],
          recommendedFirstStep: 'Request a collaborative meeting with your child\'s teacher and learning support lead focusing on observable needs.'
        },
        {
          name: `Private Local Clinical Evaluation (${city.countryName})`,
          categoryType: 'Local Private Fast-Track',
          costLevel: '$$$',
          timeframe: '2 to 8 Weeks',
          clinicalEvidence: `In-person ${city.regulatorName}-licensed evaluation`,
          bestSuitedFor: `Families in ${city.cityName} needing an urgent formal local diagnostic letter.`,
          keyStrengths: [
            'Faster than public hospital queues',
            `Issues locally recognized documentation under ${city.regulatorName}`
          ],
          limitations: [
            'Higher out-of-pocket fees; availability varies outside Tier-1 hubs'
          ],
          recommendedFirstStep: `Verify clinician licensing under ${city.regulatorName} before booking.`
        }
      ],
      decisionPathwayFlowchart: [
        {
          condition: `Child in ${city.cityName} is experiencing daily meltdowns or school distress while on a waitlist`,
          action: 'Start Immediate Home Scaffolding + book Online Parent Guidance + request a school support meeting'
        },
        {
          condition: `Family needs formal local paperwork under ${city.regulatorName}`,
          action: `Maintain your ${city.localHospitalOrHub} referral or consult a locally licensed private clinic`
        }
      ],
      specialistPerspective: `Families in ${locationLabel} should never feel forced to pause their child's support while waiting for an assessment slot. Starting structured home routines and school collaboration today protects your child's confidence and development.`,
      whenToSeekSpecialist: [
        `You are facing waitlists at ${city.localHospitalOrHub}`,
        'You need practical behavioral strategies or help interpreting an existing report'
      ],
      faqList: [
        {
          question: `Does online parent coaching replace a local clinic in ${city.cityName}?`,
          answer: `No. Formal medical diagnoses must be conducted in person by locally licensed clinicians in ${city.countryName}. Online parent coaching provides immediate behavioral strategies, report review, and school-meeting prep.`
        }
      ],
      heroImage: city.heroImage
    };
  });
}

export interface RegionalResourceLink {
  label: string;
  href: string;
  badge: string;
}

export function getRegionalLinksForLocation(countrySlug?: string, citySlug?: string): {
  comparisons: RegionalResourceLink[];
  alternatives: RegionalResourceLink[];
} {
  const cSlug = countrySlug?.toLowerCase();
  const ctSlug = citySlug?.toLowerCase();

  if (cSlug !== 'saudi-arabia' && cSlug !== 'singapore') {
    return { comparisons: [], alternatives: [] };
  }

  const cityProfile = regionalCityCareProfiles.find(
    (c) => c.countrySlug === cSlug && c.citySlug === ctSlug
  );

  if (cSlug === 'saudi-arabia') {
    const comparisons: RegionalResourceLink[] = [
      ...(cityProfile
        ? [
            {
              label: `${cityProfile.cityName} Clinic Waitlists vs. Online Parent Guidance`,
              href: `/compare/local-clinic-waitlist-vs-online-parent-guidance-${cityProfile.citySlug}/`,
              badge: cityProfile.cityName
            }
          ]
        : []),
      {
        label: 'Saudi Public Hospitals vs. Private Clinics & Telehealth',
        href: '/compare/public-hospital-assessment-vs-private-telehealth-saudi-arabia/',
        badge: 'Saudi Arabia'
      },
      {
        label: 'International School IEP vs. Saudi MoE Inclusion',
        href: '/compare/international-school-iep-vs-moe-inclusion-saudi-arabia/',
        badge: 'Education'
      }
    ];

    const alternatives: RegionalResourceLink[] = [
      ...(cityProfile
        ? [
            {
              label: `Alternatives to Assessment Waitlists in ${cityProfile.cityName}`,
              href: `/alternatives/alternatives-to-assessment-waitlists-${cityProfile.citySlug}/`,
              badge: cityProfile.cityName
            }
          ]
        : []),
      {
        label: 'Alternatives to Long Autism & ADHD Waitlists in Saudi Arabia',
        href: '/alternatives/alternatives-to-autism-adhd-waitlists-saudi-arabia/',
        badge: 'Waitlist Plan'
      },
      {
        label: 'Neurodiversity-Affirming Alternatives to ABA in Saudi Arabia',
        href: '/alternatives/alternatives-to-traditional-aba-therapy-saudi-arabia/',
        badge: 'Therapy'
      }
    ];

    return { comparisons, alternatives };
  }

  // Singapore
  return {
    comparisons: [
      {
        label: 'Singapore KKH / NUH Waitlists vs. Private & Online Support',
        href: '/compare/kkh-nuh-public-assessment-vs-private-clinic-singapore/',
        badge: 'Healthcare'
      },
      {
        label: 'MOE Mainstream SEN Support vs. SPED & International Schools',
        href: '/compare/moe-mainstream-sen-support-vs-sped-international-singapore/',
        badge: 'Education'
      },
      {
        label: 'EIPIC Early Intervention Queues vs. Home Sensory Scaffolding',
        href: '/compare/eipic-early-intervention-vs-home-sensory-scaffolding-singapore/',
        badge: 'Early Years'
      },
      {
        label: 'Singapore Clinic Waitlists vs. Online Parent Guidance',
        href: '/compare/local-clinic-waitlist-vs-online-parent-guidance-singapore/',
        badge: 'Singapore'
      }
    ],
    alternatives: [
      {
        label: 'Alternatives to KKH & NUH Child Development Waitlists',
        href: '/alternatives/alternatives-to-kkh-nuh-waitlists-singapore/',
        badge: 'Waitlist Plan'
      },
      {
        label: 'Neurodiversity-Affirming Alternatives to ABA in Singapore',
        href: '/alternatives/alternatives-to-traditional-aba-therapy-singapore/',
        badge: 'Therapy'
      },
      {
        label: 'Alternatives to Assessment Waitlists in Singapore',
        href: '/alternatives/alternatives-to-assessment-waitlists-singapore/',
        badge: 'Action Plan'
      }
    ]
  };
}
