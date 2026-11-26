/**
 * Default site content, keyed by SiteSetting `key`.
 *
 * This is NOT what the website renders — the website renders whatever is in
 * MongoDB. These values are only used to fill an empty database (or to add a
 * newly-introduced field to an existing document). Once a value exists in the
 * database, the admin panel owns it and nothing here overwrites it.
 *
 * Text fields may use the token {count}, which the frontend replaces with the
 * live number of divisions.
 */

const EXPERIENCE_BODY =
  'The people of Vrushahi are crucial in the delivery of our services and flexible yet perfect solutions to our clients. In order to ensure that everyone is equipped with the right skill, knowledge and attitude. Regular trainings are held in place to constantly upgrade our team in technical and management skills. Vrushahi believes firmly in providing the right training, accredited certification and practical knowledge for our people, in order to execute perfect duties and respond efficiently.'

export const defaultSettings = {
  siteConfig: {
    name: 'Vrushahi Group',
    tagline: 'Technology With a Human Touch',
    description:
      'Vrushahi Group is a Sangli-based diversified conglomerate spanning agriculture and export, digital marketing, events and entertainment, mining, infrastructure, education and IT.',
    url: 'https://www.vrushahi.com',
    logo: {
      mark: '/logo-mark.png',
      full: '/logo-transparent.png',
      favicon: '/favicon.png',
      textPrimary: 'VRUSHAHI',
      textSecondary: 'GROUP',
    },
    contact: {
      phone: '+91 9970907005',
      email: 'info@vrushahi.com',
      address: {
        lines: ['1st Floor, 5 No. Rahul Apartment', 'Nagaraj Colony, Vishrambag'],
        city: 'Sangli',
        state: 'Maharashtra',
        postalCode: '415416',
        country: 'India',
      },
    },
    map: {
      latitude: 16.8446,
      longitude: 74.5898,
      zoom: 15,
      label: 'Vrushahi Group, Sangli, Maharashtra',
    },
    socials: [{ platform: 'facebook', href: 'https://www.facebook.com/vrushahigroup' }],
    copyright: {
      startYear: 2020,
      holder: 'Vrushahi Group',
      developerName: 'Vrushahi',
      developerUrl: 'https://www.vrushahi.com',
    },
  },

  navigation: {
    labels: {
      home: 'Home',
      about: 'About',
      group: 'Group',
      career: 'Career',
      contact: 'Contact Us',
      overview: 'Overview',
      allDivisions: 'All divisions',
      connect: 'Connect',
    },
    headerCtaLabel: 'Get in touch',
    aboutMenuHeading: 'About Vrushahi',
    groupMenu: {
      columns: [
        { title: 'Agri & Global Trade', clusters: ['Agri & Market', 'Trade & Resources'] },
        { title: 'Digital Platforms & Mobility', clusters: ['Digital Platforms & Mobility'] },
        { title: 'Media & Entertainment', clusters: ['Events & Entertainment', 'Digital Entertainment'] },
        { title: 'Technologies & Industry', clusters: ['Technologies', 'Industries & Health'] },
      ],
      promoTitle: 'divisions, one group',
      promoText: 'From agriculture and export to fintech, media, mining and digital entertainment.',
      promoButtonLabel: 'View all divisions',
    },
  },

  homePage: {
    seo: {
      title: 'Diversified Business Conglomerate in Sangli',
      description:
        'Vrushahi Group is a Sangli-based diversified conglomerate spanning agriculture and export, digital marketing, events and entertainment, mining, infrastructure, education and IT.',
    },
    hero: {
      eyebrow: 'Welcome to Vrushahi Group',
      headlineLines: ['Technology with', 'a human touch'],
      description:
        'Vrushahi Group is a Sangli-based diversified conglomerate spanning agriculture and export, digital marketing, events and entertainment, mining, infrastructure, education and IT.',
      image: '/images/hero-vrushahi.png',
      imageAlt: 'Establishing shot of Vrushahi Group corporate headquarters and modern operations',
      primaryCta: { label: 'Explore our {count} divisions', to: '/group' },
      secondaryCta: { label: 'Get in touch', to: '/contact' },
    },
    featured: {
      linkLabel: 'Learn more',
      items: [
        { slug: 'grhapoch', icon: 'shoppingBag' },
        { slug: 'now-cars-booking', icon: 'arrowUpRight' },
        { slug: 'nowstay', icon: 'building' },
      ],
    },
    experience: {
      eyebrow: 'Our Experience',
      title: 'The people behind every Vrushahi service',
      body: EXPERIENCE_BODY,
      image: '/images/experience-people.png',
      imageAlt: "Vrushahi team members in training or at work across the group's divisions",
      buttonLabel: 'About the group',
      buttonLink: '/about/company-profile',
    },
    groupSection: {
      eyebrow: 'Our Group',
      title: '{count} divisions, one group',
      description:
        'Vrushahi operates across agriculture and export, digital marketing, events and entertainment, mining, infrastructure, education and IT.',
    },
  },

  ctaBand: {
    eyebrow: 'Get in touch',
    title: 'Let’s talk about working together',
    description:
      'Whether you are a partner, a client or looking to join the team, we would like to hear from you.',
    primary: { label: 'Contact us', to: '/contact' },
    secondary: { label: 'View careers', to: '/career' },
  },

  aboutContent: {
    overview: {
      seoTitle: 'About',
      seoDescription:
        'Company profile, vision and mission, values and corporate strategies of the Vrushahi Group.',
      eyebrow: 'About Vrushahi',
      title: 'A group built on people, values and long-term thinking',
      description:
        'Vrushahi is a board-managed professional company committed to creating enduring value for the nation and the shareholder, with a culture rooted in respect for people and belief in empowerment.',
      image: '/images/about-company-profile.png',
      imageAlt: 'Vrushahi Group leadership corporate overview and architecture',
      readMoreLabel: 'Read more',
    },
    companyProfile: {
      title: 'Company Profile',
      navLabel: 'Company Profile',
      eyebrow: 'About Vrushahi',
      summary:
        'A diversified Indian group contributing across agriculture, hospitality and tourism, energy, import and export, information technology, healthcare, social service and education.',
      contentStatus: 'complete',
      image: '/images/about-company-profile.png',
      imageAlt: 'Vrushahi Group Corporate Head Office and Boardroom',
      sideImage: '/images/about-company-profile.png',
      sideImageAlt: 'Vrushahi Group leadership and team at the Sangli head office',
      paragraphs: [
        'Vrushahi has the leadership quality that comes from zeal for excellence in many projects handled by its team with the foresight of aspiring for infrastructures at the forefront by contributing to the sectors: namely, agriculture, hospitality and tourism, energy production, import and export of goods, information technology, healthcare and social service along with education.',
        'Our multi-cultured staff only strives to satisfy the clients so as to set examples for others by not only relying on our specialties and backgrounds but also for those of others in the world whenever appropriate. Our open culture encourages staff to seek answers in order to leverage the knowledge of our entire organization and beyond.',
        'Vrushahi knows that Diverse Projects Call for Creative Solutions. Our client-focused and open attitude brings into us flexible solutions in addressing today’s most challenging problems by providing professional answers that are of universal excellence applicable to particular environment.',
        'Vrushahi believes in the words, "perseverance leads to success!"',
      ],
    },
    visionMission: {
      title: 'Vision & Mission',
      navLabel: 'Vision & Mission',
      eyebrow: 'About Vrushahi',
      summary:
        'Sustaining Vrushahi’s position as one of India’s most valuable corporations, and enhancing the wealth-generating capability of the enterprise in a globalizing environment.',
      contentStatus: 'complete',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Strategic vision of Vrushahi Group soaring corporate architecture',
      statements: [
        {
          label: 'Vision',
          body: 'Sustain Vrushahi’s position as one of India’s most valuable corporations through world class performance, creating growing value for the Indian economy and the Company’s stakeholders',
        },
        {
          label: 'Mission',
          body: 'To enhance the wealth generating capability of the enterprise in a globalizing environment, delivering superior and sustainable stakeholder value',
        },
      ],
    },
    values: {
      title: 'Values',
      navLabel: 'Values',
      eyebrow: 'About Vrushahi',
      summary:
        'The three constituencies our values are built around: the clients we serve, our loyal and committed staff, and our shareholders.',
      contentStatus: 'complete',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Vrushahi Group core values and team partnership',
      pillars: [
        {
          title: 'The clients we serve',
          body: 'Our purpose is to create value for customers to earn their lifetime loyalty. This objective sits right at the heart of our business as one part of our Values – "No one tries harder for customers".',
        },
        {
          title: 'Our loyal and committed staff',
          body: 'We know that if we look after our staff, they will look after our customers. Work can be a large part of our lives so our people deserve an employer who cares. That’s why one of our values is "Treat people how we like to be treated". We are committed to providing opportunities for our people to get on and turn their jobs into careers, and across all of our markets we offer a wide range of competitive benefits.',
        },
        {
          title: 'Our Shareholders',
          body: 'As the owners of the business, it’s crucial that our shareholders value Vrushahi highly. Shareholders want a good return on their investment and that’s what we will continue to deliver for them. We offer sustainable, profitable growth from a combination of a strong business and exposure to rapidly growing emerging markets.',
        },
      ],
    },
    corporateStrategies: {
      title: 'Corporate Strategies',
      navLabel: 'Corporate Strategies',
      eyebrow: 'About Vrushahi',
      summary:
        'A board-managed professional company committed to creating enduring value for the nation and the shareholder, guided by seven corporate strategies.',
      contentStatus: 'complete',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
      imageAlt: 'Corporate Board Directors reviewing Vrushahi Group strategic goals',
      intro:
        'Vrushahi is a board-managed professional company, committed to creating enduring value for the nation and the shareholder. It has a rich organisational culture rooted in its core values of respect for people and belief in empowerment. Its philosophy of all-round value creation is backed by strong corporate governance policies and systems.',
      listIntro: 'Vrushahi corporate strategies are',
      strategies: [
        'Create multiple drivers of growth by developing a portfolio of world class businesses that best matches organisational capability with opportunities in domestic and export markets.',
        'Continue to focus on the chosen portfolio of Infrastructure, Energy, Agri Business and Information Technology.',
        'Benchmark the health of each business comprehensively across the criteria of Market Standing, Profitability and Internal Vitality.',
        'Ensure that each of its businesses is world class and internationally competitive.',
        'Enhance the competitive power of the portfolio through synergies derived by blending the diverse skills and capabilities residing in Vrushahi’s various businesses.',
        'Create distributed leadership within the organisation by nurturing talented and focused top management teams for each of the businesses.',
        'Continuously strengthen and refine Corporate Governance processes and systems to catalyse the entrepreneurial energies of management by striking the golden balance between executive freedom and the need for effective control and accountability.',
      ],
    },
    foundation: {
      title: 'Vrushahi Foundation',
      navLabel: 'Vrushahi Foundation',
      eyebrow: 'About Vrushahi',
      summary:
        'A registered society in Sangli, Maharashtra, working since 2017 with underprivileged children, women, senior citizens and disaster-affected families through education, healthcare, elder care and vocational training.',
      contentStatus: 'complete',
      image: '/images/about-foundation.jpg',
      imageAlt: 'Smiling children supported by Vrushahi Foundation programmes in Sangli',
      tagline: '“A life not lived for others is not a life.”',
      paragraphs: [
        'Vrushahi Foundation is the social-welfare arm of the Vrushahi Group. It was founded by social workers who were already active in health, education, sustainability, vocational training and child development around Sangli, and was registered as a society on 11 August 2017 under the Societies Registration Act, 1860 (Reg. No. Maharashtra/349/2017).',
        'The Foundation works among migrant families, abused women, neglected children, senior citizens, school drop-outs and Self-Help Groups across Sangli district. What began as a single Balwadi has grown into six standing programmes, and donations and volunteer hours go straight into those programmes with no middle layers.',
        'Its work on the ground includes a Balwadi (day-care and pre-school) for children in slum settlements, a pre-school at Tasgaon for deaf and hard-of-hearing children of migrant brick-kiln labourers, ongoing support for a residential children’s home and for senior citizens, and awareness seminars in colleges on the sexual harassment of girl students.',
      ],
      stats: [
        { value: '300+', label: 'Children supported through care and education programmes' },
        { value: '25', label: 'Senior citizens supported every day' },
        { value: '300', label: 'Children cared for at our partner children’s home' },
        { value: '100', label: 'Families aided after the Jammu & Kashmir calamity' },
      ],
      visionTitle: 'Our Vision',
      vision:
        'That the needy women, children and senior citizens we work with regain their human rights and are able to sustain themselves with dignity in society.',
      missionTitle: 'Our Mission',
      mission: [
        'Promote education, food, health and clothing for underprivileged children and women.',
        'Improve the quality of life of the people we work alongside.',
        'Promote sustainable social change by improving the living conditions of vulnerable populations.',
        'Identify and work with marginalised populations, especially underprivileged children.',
        'Give deserving youth an equal chance to become self-reliant, with a dignified and sustainable quality of life.',
      ],
      programsTitle: 'Our Programmes',
      programs: [
        {
          title: 'Education Support',
          body: 'Balwadi classes, girls’ education and scholarships for children in Sangli’s slum settlements.',
        },
        {
          title: 'Medical Support',
          body: 'Health camps, nutrition support and funding for critical surgeries for families who cannot afford them.',
        },
        {
          title: 'Old Age Support',
          body: 'Nutrition, shelter and companionship for senior citizens with nowhere else to turn.',
        },
        {
          title: 'Orphanage Support',
          body: 'Food, shelter, clothing and medical care for orphaned and semi-orphaned children.',
        },
        {
          title: 'Women Empowerment',
          body: 'Self-Help Groups and vocational training in tailoring, beautician skills and leatherwork.',
        },
        {
          title: 'Disaster Relief',
          body: 'Emergency aid for families affected by natural calamities, including the Jammu & Kashmir relief effort.',
        },
      ],
      websiteUrl: 'https://www.vrushahifoundation.org',
      contactEmail: 'info@vrushahifoundation.org',
      contactPhone: '+91 99709 07005',
    },
  },

  groupPage: {
    seoTitle: 'Our Group',
    seoDescription:
      'The {count} divisions of the Vrushahi Group, spanning agriculture and export, digital marketing, events and entertainment, mining, infrastructure, education and IT.',
    eyebrow: 'Our Group',
    title: '{count} divisions, one group',
    description:
      'Several divisions run their own operations and microsites. This is the full list, grouped the way the business is organised.',
    image: '/images/hero-vrushahi.png',
    imageAlt: 'Vrushahi Group multi-industry business divisions establishing view',
    clusterEyebrow: 'Cluster',
    standaloneEyebrow: 'Also in the group',
    standaloneTitle: 'Independent divisions',
  },

  contractFarming: {
    title: 'Contract Farming',
    eyebrow: 'Vrushahi Agriculture',
    parent: { label: 'Agriculture', to: '/group/agriculture' },
    summary:
      'How contract farming works in India, how small farmers benefit from it, and what makes a contract farming agreement succeed.',
    contentStatus: 'placeholder',
    image: '/images/contract-farming.png',
    imageAlt: 'Indian agricultural expert and local farmer in commercial farm field',
    pendingTitle: 'This article is awaiting its source text',
    pendingMessage:
      "The Contract Farming article existed on the legacy site's unlinked Agri1.html page. Its section structure is preserved below, but the body text was not captured in the migration document and needs to be supplied before this page goes live.",
    sections: [
      {
        title: 'Contract Farming',
        points: [],
        pendingNote:
          'Covers what contract farming is, its history in India across sugarcane, cotton, tea and coffee, the buy-back agreement model, and how risk is shared between farmer and company.',
      },
      {
        title: 'How can small farmers benefit from Contract Farming?',
        points: [],
        pendingNote:
          'Covers capital constraints, access to quality inputs, transfer of management skills, and reduction of risk for smallholders.',
      },
      {
        title: 'How can contract farming be successful?',
        points: [],
        pendingNote:
          'Covers farmer bargaining power, legal protection, and transparency of contract terms.',
      },
    ],
  },

  careerPage: {
    seoTitle: 'Career',
    seoDescription:
      'Apply to join the Vrushahi Group. Send us your details and resume and we’ll be in touch if there’s a match.',
    eyebrow: 'Career',
    title: 'Build your career with Vrushahi',
    description:
      'Send us your details and your resume, and we’ll be in touch if there’s a match across any of our divisions.',
    image: '/images/career-hero.png',
    imageAlt: 'Energetic professionals collaborating in modern Vrushahi Group workspace',
    whyTitle: 'Why Vrushahi',
    whyBody: EXPERIENCE_BODY,
    bullets: [
      '{count} divisions across agriculture, technology, media, infrastructure and education.',
      'Regular training to upgrade technical and management skills.',
      'Accredited certification and practical, on-the-job knowledge.',
    ],
    noteLead: 'No specific role in mind?',
    noteBody:
      'Apply anyway — tell us the kind of work you’re looking for in the “Role you’re applying for” field.',
    formTitle: 'Apply now',
    formSubtitle: 'All fields are required, including your resume.',
  },

  contactPage: {
    seoTitle: 'Contact Us',
    seoDescription:
      'Get in touch with the Vrushahi Group in Sangli, Maharashtra — by phone, email, or using the enquiry form.',
    eyebrow: 'Contact',
    title: 'Get in touch',
    description: 'Tell us what you need and we’ll route your enquiry to the right division.',
    image: '/images/contact-hero.png',
    imageAlt: 'Luxury Vrushahi Group corporate head office reception',
    detailsTitle: 'Contact details',
    detailsIntro: 'Our head office is in Sangli, Maharashtra. We normally reply within two working days.',
    followLabel: 'Follow us',
    formTitle: 'Send us a message',
    formSubtitle: 'All fields are required.',
  },

  privacyPolicy: {
    title: 'Privacy Policy',
    lastUpdated: 'August 2026',
    seoDescription: 'Vrushahi Group Privacy Policy and data protection terms.',
    content: [
      'Vrushahi Group ("we", "our", or "us") respects your privacy and is committed to protecting your personal data.',
      'Information We Collect: We collect information provided directly by you when filling out contact or career forms, including name, email address, phone number, and resume files.',
      'How We Use Your Data: Data submitted through our portal is strictly used to evaluate employment applications, respond to commercial enquiries, and provide requested services.',
      'Data Security: We implement standard administrative, technical, and physical safeguards to prevent unauthorized access, alteration, or disclosure of user data.',
      'Third-Party Sharing: We do not sell or rent personal information to third parties. Information may only be shared with authorized Group entities for service fulfillment.',
      'Contact Us: If you have questions regarding this Privacy Policy, please email info@vrushahi.com.',
    ],
  },

  termsAndConditions: {
    title: 'Terms & Conditions',
    lastUpdated: 'August 2026',
    seoDescription: 'Vrushahi Group Terms and Conditions of website usage.',
    content: [
      'Welcome to the official website of Vrushahi Group. By accessing or using this website, you agree to comply with and be bound by the following terms.',
      'Intellectual Property: All logos, trademarks, text, graphics, images, and content displayed on this website are the intellectual property of Vrushahi Group and protected under copyright laws.',
      'Use of Website: You agree to use this site for lawful purposes only and not to engage in any activity that impairs site security, performance, or availability.',
      'Limitation of Liability: While Vrushahi Group makes reasonable efforts to ensure accurate information, we accept no liability for temporary unavailability or typographical inaccuracies.',
      'Governing Law: These terms shall be governed and construed in accordance with the laws of India, under the jurisdiction of courts in Sangli/Maharashtra.',
    ],
  },
}

export const SETTING_KEYS = Object.keys(defaultSettings)
