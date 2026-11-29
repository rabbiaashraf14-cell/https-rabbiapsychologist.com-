export interface PressRelease {
  slug: string;
  title: string;
  headline: string;
  subheadline: string;
  category: 'Accreditation' | 'Symposium' | 'Facilitation' | 'Research' | 'Workshop' | 'Community';
  categoryLabel: string;
  date: string;
  displayDate: string;
  location: string;
  institution: string;
  badge: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  featured: boolean;
  cmeOrHours?: string;
  credentialsSigners?: string[];
  keyPoints: string[];
  quote: {
    text: string;
    author: string;
    role: string;
  };
}

export const pressReleases: PressRelease[] = [
  {
    slug: 'rabbia-ashraf-certified-ados-2-practitioner-autism-assessment',
    title: 'Rabbia Ashraf Attains International Accreditation as Certified ADOS-2 Clinical Practitioner',
    headline: 'Rabbia Ashraf Attains International Accreditation as Certified ADOS-2 Clinical Practitioner',
    subheadline: 'The milestone credential reinforces Rabbia Psychologist Child Development Services as a regional and international center of clinical excellence for gold-standard autism observational assessment.',
    category: 'Accreditation',
    categoryLabel: 'Gold-Standard Clinical Accreditation',
    date: '2026-10-20',
    displayDate: 'October 20, 2026',
    location: 'Lahore & International',
    institution: 'Autism Assessment KC, GAIN (University of Kansas) & Thompson Center (University of Missouri)',
    badge: 'Clinical Gold Standard',
    image: '/images/press/rabbia-ashraf-ados-2-clinical-certification.webp',
    imageAlt: 'ADOS-2 Clinical Training Verification Letter for Rabbia Ashraf from Autism Assessment KC',
    excerpt: 'Clinical Child Psychologist Rabbia Ashraf achieves certified practitioner credentials in the ADOS-2 (Autism Diagnostic Observation Schedule, Second Edition), setting a benchmark for gold-standard autism evaluation.',
    featured: true,
    cmeOrHours: '16 Clinical Hours',
    credentialsSigners: [
      'Kourtney Nigh, Ph.D. — Director of GAIN, University of Kansas',
      'Stephen M. Kanne, Ph.D., ABPP — Professor, Thompson Center for Autism, University of Missouri'
    ],
    keyPoints: [
      'Comprehensive clinical administration across ADOS-2 Modules 1 through 4.',
      'Rigorous diagnostic fidelity and inter-rater reliability eliminating subjective assessment bias.',
      'Translating clinical observation into actionable IEP accommodations and home sensory plans.'
    ],
    quote: {
      text: 'An autism assessment should never be a tick-box exercise or an intimidating barrier for parents. Accurate, neurodiversity-affirming, and clinically rigorous observation with the ADOS-2 gives families a compassionate blueprint of how their child communicates, interacts, and perceives the world.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Child Psychologist & Certified ADOS-2 Practitioner'
    }
  },
  {
    slug: 'rabbia-ashraf-international-behavior-therapist-ibt-certification',
    title: 'Rabbia Ashraf Completes 40-Hour International Behavior Therapist (IBT) Professional Certification',
    headline: 'Rabbia Ashraf Achieves International Behavior Therapist (IBT) Certification for Neurodiversity-Informed Care',
    subheadline: 'Advanced 40-hour clinical program through Behavior Webinars LLC and IBAO Approved Content Provider elevates compassionate, evidence-based behavioral intervention standards.',
    category: 'Accreditation',
    categoryLabel: 'Behavioral Accreditation',
    date: '2026-08-12',
    displayDate: 'August 12, 2026',
    location: 'International Telehealth & Clinical Center',
    institution: 'Behavior Webinars, LLC & International Behavior Analysis Organization (IBAO)',
    badge: 'IBAO Approved Course',
    image: '/images/press/rabbia-ashraf-ibt-international-behavior-therapist-certification.webp',
    imageAlt: 'International Behavior Therapist (IBT) Training Course Certificate for Rabbia Ashraf',
    excerpt: 'Completion of the intensive 40-hour International Behavior Therapist training reinforces a progressive, child-centered approach to pediatric behavioral therapy and emotional co-regulation.',
    featured: true,
    cmeOrHours: '40:01 Hours',
    credentialsSigners: [
      'Dr. Jaime Flowers, Ph.D., BCBA #12-10032 — Behavior Webinars, LLC'
    ],
    keyPoints: [
      '40+ hours in expanded International Behavior Therapist (IBT) clinical curriculum.',
      'Focus on ethical, trauma-informed Applied Behavior Analysis and assent-based therapy.',
      'Integration of functional behavior assessment (FBA) with gentle parent-mediated coaching.'
    ],
    quote: {
      text: 'True behavioral support is never about forcing compliance or extinguishing harmless self-soothing behaviors. It is about understanding the communicative need underneath distress, equipping the child with functional language, and helping caregivers build calm, predictable environments.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Child Psychologist & IBT Practitioner'
    }
  },
  {
    slug: 'rabbia-ashraf-vb-mapp-assessment-intervention-certification',
    title: 'Rabbia Ashraf Completes Advanced VB-MAPP Protocols: From Assessment to Intervention',
    headline: 'Mastering VB-MAPP Protocols: Rabbia Ashraf Certified in Pediatric Verbal Behavior Assessment',
    subheadline: 'Specialized 3-day intensive clinical training provides deep diagnostic precision in mapping early expressive language, verbal operants, and classroom barriers.',
    category: 'Workshop',
    categoryLabel: 'Language & Milestone Assessment',
    date: '2026-07-31',
    displayDate: 'July 31, 2026',
    location: 'Lahore & Telehealth Hub',
    institution: 'Therapy Zone & Behaviour Analysis Insights',
    badge: '5 ABA CEUs',
    image: '/images/press/rabbia-ashraf-vb-mapp-assessment-intervention-certificate.webp',
    imageAlt: 'Mastering VB-MAPP Protocols Certificate awarded to Rabbia Ashraf by Therapy Zone',
    excerpt: 'Rabbia Ashraf completes rigorous clinical training in the Verbal Behavior Milestones Assessment and Placement Program (VB-MAPP), bridging pediatric speech delays and neurodevelopmental intervention.',
    featured: false,
    cmeOrHours: '5 Continuing Education Units (CEUs)',
    credentialsSigners: [
      'Muhammad Ismail Masood — M.Phil Psychology, International Behavior Analyst',
      'Mishal Shabbir — International Behavior Analyst',
      'Rabia Azmat (SLP) — CEO & Founder, Therapy Zone'
    ],
    keyPoints: [
      '170 verbal milestones tracked across 3 developmental stages (0–48 months).',
      'In-depth evaluation of 24 common learning and language barriers including prompt dependency and scrolling.',
      'Direct translation of assessment matrices into individualized verbal behavior programs.'
    ],
    quote: {
      text: 'The VB-MAPP is extraordinary because it dissects communication into functional components—mand, tact, intraverbal, and echoic. It allows us to pinpoint exactly where a non-speaking or language-delayed child is getting stuck and build a joyful ladder toward expressive autonomy.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Child Psychologist'
    }
  },
  {
    slug: 'rabbia-ashraf-ablls-r-assessment-certification',
    title: 'Rabbia Ashraf Completes ABLLS-R Assessment Protocols Certification for Pediatric Learning & Language Skills',
    headline: 'Advanced Clinical Certification in ABLLS-R (Assessment of Basic Language & Learning Skills)',
    subheadline: 'Three-day professional intensive enhances diagnostic curriculum development for children with autism and developmental learning differences.',
    category: 'Workshop',
    categoryLabel: 'Curriculum & Skills Assessment',
    date: '2026-02-28',
    displayDate: 'February 28, 2026',
    location: 'SPEAK Inclusive Institute',
    institution: 'SPEAK Inclusive Institute',
    badge: 'Verified Assessment Credential',
    image: '/images/press/rabbia-ashraf-ablls-r-professional-workshop-certificate.webp',
    imageAlt: 'ABLLS-R Professional Workshop Certificate of Participation for Rabbia Ashraf',
    excerpt: 'Rabbia Ashraf completes specialized training in administering and scoring the ABLLS-R, a premier developmental tool for measuring 544 foundational language, academic, and self-help skills.',
    featured: false,
    cmeOrHours: '3-Day Intensive Workshop',
    credentialsSigners: [
      'Saleena Yaseen — Clinical Psychologist & Speech-Language Therapist, SPEAK'
    ],
    keyPoints: [
      'Mastery of 25 skill areas across language, motor, academic, and self-help domains.',
      'Tracking progress longitudinally to inform multidisciplinary school IEPs and home routines.',
      'Criterion-referenced assessment tailored for children with neurodevelopmental delays.'
    ],
    quote: {
      text: 'ABLLS-R turns vague concerns like "my child struggles to learn" into an exact visual grid of 544 specific capabilities. It gives parents, teachers, and therapists a unified language and a clear path of sequential milestones.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Child Psychologist'
    }
  },
  {
    slug: 'rabbia-ashraf-facilitator-6th-international-developmental-behavioral-pediatrics-symposium',
    title: 'Rabbia Ashraf Facilitates 6th International Developmental Behavioral Pediatrics Symposium on Neurodiversity',
    headline: 'Rabbia Ashraf Serves as Facilitator at 6th International Developmental Behavioral Pediatrics Symposium',
    subheadline: 'Preeminent academic gathering at The Children’s Hospital Lahore and UNICEF unites pediatric leaders under the theme "Shaping Futures: ECD and Neurodiversity".',
    category: 'Facilitation',
    categoryLabel: 'Symposium Facilitation & Leadership',
    date: '2026-05-21',
    displayDate: 'May 21, 2026',
    location: 'University of Child Health Sciences, The Children’s Hospital, Lahore',
    institution: 'University of Child Health Sciences (UCHS), The Children’s Hospital Lahore, UNICEF & Pakistan Pediatric Association',
    badge: '5 CME Hours Accredited',
    image: '/images/press/rabbia-ashraf-dbp-symposium-facilitation-certificate.webp',
    imageAlt: 'Certificate of Facilitation presented to Ms. Rabbia Ashraf at 6th International DBP Symposium',
    excerpt: 'Ms. Rabbia Ashraf awarded official Certificate of Facilitation for her active leadership and clinical contributions at the prestigious 6th International Developmental Behavioral Pediatrics Symposium.',
    featured: true,
    cmeOrHours: '5 CME Hours (CME Accreditation#: 1757/UCHS-CCH)',
    credentialsSigners: [
      'Dr. Aisha Farid — Chair Organizing Committee, HOD & Chairperson DBP UCHS-CH',
      'Prof. Shazia Maqbool — Patron & Professor Emeritus, UCHS-CH',
      'Prof. Tipu Sultan — Medical Director, The Children’s Hospital UCHS',
      'Prof. Masood Sadiq — Patron in Chief & Vice Chancellor, UCHS-CH'
    ],
    keyPoints: [
      'Facilitated clinical dialogues on early childhood neurodevelopment and neurodiversity inclusion.',
      'Collaborated with senior pediatricians, neurologists, and international child health delegates.',
      'Highlighted family-centered parent guidance and evidence-based developmental screenings.'
    ],
    quote: {
      text: 'Facilitating this international symposium alongside pediatric visionaries like Prof. Shazia Maqbool and Prof. Masood Sadiq underscored the critical necessity of multidisciplinary alignment. When pediatricians and clinical psychologists unite, neurodivergent children receive earlier diagnosis and far better lifetime outcomes.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Psychologist & Symposium Facilitator'
    }
  },
  {
    slug: 'rabbia-ashraf-facilitates-autism-puberty-transition-seminar-umt',
    title: 'Rabbia Ashraf Awarded Facilitator Honors at Landmark Seminar on "Autism & Puberty: A Less-Explored Transition"',
    headline: 'Autism & Puberty: Rabbia Ashraf Facilitates Groundbreaking Academic Seminar on Adolescent Transition',
    subheadline: 'Collaborative initiative between University of Management and Technology (UMT) and Children’s Hospital Lahore tackles the neglected biological and psychosocial crossroads of neurodivergent youth.',
    category: 'Facilitation',
    categoryLabel: 'Academic Seminar Facilitation',
    date: '2024-06-04',
    displayDate: 'June 4, 2024',
    location: 'University of Management and Technology (UMT), Lahore',
    institution: 'UMT Department of Education & University of Child Health Sciences (UCHS)',
    badge: 'Official Seminar Facilitator',
    image: '/images/press/rabbia-ashraf-autism-puberty-transition-facilitator-certificate.webp',
    imageAlt: 'Certificate of Facilitator awarded to Rabbia Ashraf on Autism & Puberty Seminar',
    excerpt: 'Honored as an expert facilitator at UMT and UCHS Children’s Hospital, Rabbia Ashraf spearheaded critical discussions on sensory overload, hormonal surges, and emotional vulnerability during autistic puberty.',
    featured: true,
    credentialsSigners: [
      'Dr. Amna Arif — Organizer & Associate Professor, UMT',
      'Prof. Dr. Rizwan Akram Rana — Chairman, Department of Education, UMT',
      'Prof. Dr. Masood Sadiq — Vice Chancellor, UCHS The Children’s Hospital Lahore'
    ],
    keyPoints: [
      'Navigating sensory sensitivities amplified by hormonal and physical transitions.',
      'Practical psychoeducation for families on body awareness, hygiene, privacy, and boundaries.',
      'Supporting schools and educators in handling adolescent dysregulation without punitive measures.'
    ],
    quote: {
      text: 'Puberty is challenging for every child, but for an autistic young person, sensory sensations change overnight, social expectations become drastically complex, and communication demands multiply. Families desperately need practical, shame-free guidance to navigate this critical transition with dignity.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Child Psychologist & Seminar Facilitator'
    }
  },
  {
    slug: 'rabbia-ashraf-oral-presentation-adolescent-resilience-pediatric-conference',
    title: 'Rabbia Ashraf Delivers Oral Research Presentation on Adolescent Psychological Resilience at 27th Biennial Pediatric Conference',
    headline: 'Empirical Research Spotlight: Rabbia Ashraf Presents at 27th Biennial International Pediatric Conference',
    subheadline: 'Keynote oral paper explores the mediating role of psychological resilience between family communication patterns and adolescent conflict management.',
    category: 'Research',
    categoryLabel: 'Original Research Presentation',
    date: '2024-11-03',
    displayDate: 'November 3, 2024',
    location: 'Pearl Continental Hotel, Lahore',
    institution: 'Pakistan Pediatric Association (PPA) 27th Biennial International Pediatric Conference',
    badge: 'Oral Research Presentation',
    image: '/images/press/rabbia-ashraf-oral-presentation-adolescent-resilience-pediatric-conference.webp',
    imageAlt: 'Certificate of Appreciation presented to Rabbia Ashraf for Oral Presentation at PPA Conference',
    excerpt: 'Awarded Certificate of Appreciation for her peer-reviewed oral research presentation examining how open family communication patterns foster psychological resilience and constructive conflict resolution in teenagers.',
    featured: true,
    credentialsSigners: [
      'Prof. Junaid Rashid — Executive Member PPA & Chairman Scientific Committee',
      'Prof. Masood Sadiq — President Elect PPA & Chairman Organizing Committee'
    ],
    keyPoints: [
      'Investigated structural equation modeling of family communication dimensions (conversation-orientation vs. conformity-orientation).',
      'Demonstrated how psychological resilience acts as a vital buffer against depressive symptomology and hostile conflict.',
      'Offered pediatric clinical implications for parent-adolescent co-regulation and relational repair.'
    ],
    quote: {
      text: 'When adolescents feel their perspectives are respected at home, their internal psychological resilience expands exponentially. Family communication is not merely about exchanging words—it is the foundational architecture of emotional regulation and life-long conflict resolution.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Psychologist & Research Presenter'
    }
  },
  {
    slug: 'rabbia-ashraf-pediatric-learning-disorders-symposium-training',
    title: 'Rabbia Ashraf Completes Specialized Pediatric Learning Disorders Clinical Workshop at UCHS Children’s Hospital',
    headline: 'Clinical Expertise in Pediatric Learning Disorders: Pre-Conference Workshop at UCHS',
    subheadline: 'Intensive clinical session equips psychologists with advanced diagnostic screening protocols for Dyslexia, Dyscalculia, and Executive Dysfunction.',
    category: 'Workshop',
    categoryLabel: 'Clinical Neurodevelopmental Training',
    date: '2024-10-12',
    displayDate: 'October 12, 2024',
    location: 'University of Child Health Sciences, The Children’s Hospital Lahore',
    institution: 'Developmental Behavioral Pediatrics Expert Group (PPA-DBP) & UCHS',
    badge: 'Specialist Clinical Training',
    image: '/images/press/rabbia-ashraf-learning-disorders-workshop-pediatric-conference.webp',
    imageAlt: 'Certificate of Participation in Workshop on Learning Disorders in Children presented to Rabbia Ashraf',
    excerpt: 'Comprehensive training under the Developmental Behavioral Pediatrics Department at UCHS Children’s Hospital on differential diagnosis of specific learning disorders and school accommodations.',
    featured: false,
    credentialsSigners: [
      'Prof. Shazia Maqbool — Patron PPA-DBP Expert Group, President DBPS, Ex Pro VC UCHS',
      'Dr. Naeem Zafar — President PPA (Punjab) & Secretary Organizing Committee',
      'Prof. Junaid Rashid — Chair Scientific Committee',
      'Prof. Masood Sadiq — Vice Chancellor UCHS & President Elect PPA'
    ],
    keyPoints: [
      'Differential assessment between learning disabilities and attention deficit challenges (ADHD vs Dyslexia).',
      'Multi-tiered school intervention frameworks and reasonable classroom accommodations.',
      'Translating neuropsychological scores into concrete learning plans for parents and teachers.'
    ],
    quote: {
      text: 'A child who cannot read or compute at grade level is rarely "lazy" or "unmotivated." In almost every case, there is an underlying processing or executive functioning difference that, once understood, unlocks their innate brilliance.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Child Psychologist'
    }
  },
  {
    slug: 'rabbia-ashraf-university-of-colorado-adhd-autism-school-management',
    title: 'Rabbia Ashraf Earns University of Colorado Credential in School-Based ADHD, Autism & Learning Disability Management',
    headline: 'University of Colorado System Certifies Rabbia Ashraf in School-Based Neurodevelopmental Support',
    subheadline: 'Rigorous medical and educational coursework authorized by University of Colorado School Health Team and verified through Coursera.',
    category: 'Accreditation',
    categoryLabel: 'International University Credential',
    date: '2024-02-24',
    displayDate: 'February 24, 2024',
    location: 'University of Colorado System / Coursera Global',
    institution: 'University of Colorado System & Coursera',
    badge: 'Coursera ID: LHDA6CARQLRA',
    image: '/images/press/rabbia-ashraf-university-of-colorado-adhd-autism-school-certificate.webp',
    imageAlt: 'University of Colorado Course Certificate for Rabbia Ashraf in ADHD, Autism, Learning Disabilities & Concussion',
    excerpt: 'Clinical child psychologist Rabbia Ashraf completes an authorized University of Colorado program specializing in multidisciplinary care for ADHD, Autism, Learning Disabilities, and Pediatric Concussion in schools.',
    featured: false,
    credentialsSigners: [
      'David Pollock, MD — University of Colorado School Health Team'
    ],
    keyPoints: [
      'Evidence-based educational modifications for attention deficit and autistic learners.',
      'Multidisciplinary school health collaboration between psychologists, pediatricians, and teachers.',
      'Protocols for cognitive rest and graduated school return following pediatric head trauma and concussions.'
    ],
    quote: {
      text: 'School environments can either exacerbate a child’s neurodevelopmental struggle or become an extraordinary engine of confidence. Mastering school-based clinical accommodation strategies bridges clinical evaluation with the realities of the modern classroom.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Child Psychologist'
    }
  },
  {
    slug: 'rabbia-ashraf-international-conference-psychiatry-fountain-house',
    title: 'Rabbia Ashraf Represents Clinical Psychology at International Conference on Psychiatry & Rehabilitation',
    headline: 'Fountain House & World Psychiatric Association: Rabbia Ashraf at International Conference on Psychiatry',
    subheadline: 'Four-day international gathering explores the Clubhouse Model, innovations in community mental health, and diverse treatment paradigms.',
    category: 'Symposium',
    categoryLabel: 'International Psychiatry Conference',
    date: '2021-08-01',
    displayDate: 'August 1, 2021',
    location: 'Fountain House, Lahore',
    institution: 'Fountain House Lahore, World Psychiatric Association (WPA) & Pakistan Psychiatric Society',
    badge: 'WPA & PPS Endorsed',
    image: '/images/press/rabbia-ashraf-fountain-house-international-psychiatry-conference-certificate.webp',
    imageAlt: 'Certificate of Participation in International Conference on Psychiatry awarded to Rabbia Ashraf',
    excerpt: 'Active participation in the International Conference on Psychiatry hosted by Fountain House in partnership with the World Psychiatric Association, reinforcing community mental health rehabilitation.',
    featured: false,
    credentialsSigners: [
      'Dr. Afzal Javed — President, World Psychiatric Association (WPA)',
      'Prof. M. Nasar Sayed Khan — Chairman Organizing Committee',
      'Prof. Khalid Mufti — Chairman Scientific Committee',
      'Prof. Imran Haider — Chairman Scientific Committee'
    ],
    keyPoints: [
      'Exploration of the international Clubhouse Model of psychosocial rehabilitation.',
      'Multidisciplinary integration of psychiatric treatment with compassionate psychological therapies.',
      'De-stigmatizing chronic mental health conditions and empowering community-based support structures.'
    ],
    quote: {
      text: 'Mental healthcare thrives when communities replace isolation with belonging. The Clubhouse Model taught us that dignified work, social belonging, and clinical compassion are inseparable pillars of long-term healing.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Psychologist'
    }
  },
  {
    slug: 'rabbia-ashraf-community-mental-health-youth-initiatives',
    title: 'Rabbia Ashraf Recognized for Community Mental Health Advocacy, Psycho Drama & Youth Empowerment',
    headline: 'Community Action in Focus: Rabbia Ashraf’s Grassroots Mental Health & Disability Inclusion Initiatives',
    subheadline: 'Multi-year leadership across Alkhidmat Youth Gathering "Rise Up Together", World Mental Health Day Psycho Drama, and PETALS Disability Innovation.',
    category: 'Community',
    categoryLabel: 'Community Health & Social Impact',
    date: '2023-11-12',
    displayDate: 'Community Impact Feature',
    location: 'Lahore & Gujranwala, Pakistan',
    institution: 'Alkhidmat Foundation, Social Welfare & Psychiatry Dept DHQ Hospital Gujranwala / GMC, PETALS',
    badge: 'Community Leadership',
    image: '/images/press/rabbia-ashraf-alkhidmat-youth-gathering-community-certificate.webp',
    imageAlt: 'Alkhidmat Youth Gathering Certificate of Recognition presented to Rabbia Ashraf',
    excerpt: 'From spearheading interactive Psycho Drama for public mental health awareness at DHQ Hospital to addressing disability innovation at Alhamra Art Council and mentoring youth, Rabbia Ashraf exemplifies dedication to community mental healthcare.',
    featured: true,
    credentialsSigners: [
      'Muhammad Abdus Shakoor — President, Alkhidmat Foundation Pakistan',
      'Dr. Saqib Bajwa — Assistant Professor Psychiatry, DHQ Hospital Gujranwala / GMC',
      'Adnan Riaz Butt — Medical Social Officer, Medical Social Services Project',
      'Muhammad Jarrar Ahmed — President, PETALS Society'
    ],
    keyPoints: [
      'Spearheaded interactive Psycho Drama at Chamber of Commerce Gujranwala to break societal mental health stigma.',
      'Active delegate at PETALS Disability Innovation & Social Barriers seminar at Alhamra Art Council Lahore.',
      'Youth mentor and participant in Alkhidmat "Rise Up Together" youth mobilization conference at Aiwan-e-Iqbal.'
    ],
    quote: {
      text: 'Clinical psychology cannot remain trapped inside private clinic walls. It must live in our schools, community centers, and public halls—breaking taboos, normalizing vulnerability, and ensuring that no child or family ever suffers alone.',
      author: 'Rabbia Ashraf',
      role: 'Clinical Child Psychologist & Community Mental Health Advocate'
    }
  },
  {
    slug: 'rabbia-psychologist-child-development-services-launch',
    title: 'Rabbia Psychologist Launches International Child Development & Telehealth Practice',
    headline: 'Rabbia Psychologist Child Development Services Expands Global Telehealth Consultations',
    subheadline: 'Dedicated clinical platform connects overseas Pakistani and international families in the UK, USA, Gulf, and Europe with culturally attuned pediatric psychology.',
    category: 'Accreditation',
    categoryLabel: 'Practice Milestone',
    date: '2026-10-07',
    displayDate: 'October 7, 2026',
    location: 'Lahore & Worldwide Telehealth',
    institution: 'Rabbia Psychologist Child Development Services',
    badge: 'Global Clinical Practice',
    image: '/brand/og-brand-card.jpg',
    imageAlt: 'Rabbia Psychologist Child Development Services Platform Launch',
    excerpt: 'Comprehensive online child development and parent guidance platform launched to provide responsive, evidence-based pediatric assessments, ADHD/ASD coaching, and school IEP advisory worldwide.',
    featured: false,
    keyPoints: [
      'Direct telehealth access across UK, European, US, and Gulf time zones with zero waiting lists.',
      'Culturally attuned parent guidance addressing the unique pressures of immigrant and diaspora families.',
      'Bridging complex developmental diagnosis with practical, actionable between-session roadmaps.'
    ],
    quote: {
      text: 'Every family deserves timely, compassionate, and scientifically rigorous clarity when navigating their child’s development—wherever they are in the world.',
      author: 'Rabbia Ashraf',
      role: 'Founder & Principal Clinical Psychologist'
    }
  }
];
