/**
 * Default division records. Used ONLY to populate an empty database (first
 * boot or a fresh environment). Once a division exists in MongoDB the admin
 * panel owns it — nothing here ever overwrites a live record.
 */
export const defaultBusinessUnits = [
  {
    slug: 'agriculture',
    name: 'Vrushahi Agriculture',
    shortLabel: 'Agriculture',
    cluster: 'Agri & Market',
    heroImage: '/images/units/agriculture.png',
    heroImageAlt: 'Freshly harvested farm produce being sorted for export',
    summary:
      'Integrated agri-business — sourcing, sorting and exporting quality produce direct from farmers around Sangli.',
    body: [
      'We are engaged in integrated business development.',
      'We have two pronged approach, to export with pleasure and represent overseas interest to import gap based merchandises to serve domestic demands and to our business interest group in India as well.',
      'Under Agri Division "we have dedicated strategies for serving our overseas clients with good quality produces at the best competitive prices". We have dedicated Arrangement personnel to collect produces from farmers and sort it for export as per specifications, and pack it and send it to Airport, or sea Port with no loss of TRANSIT TIME.',
      'We are located near Agriculture Collection and integrated Market centre in Sangli or other region. So we don’t entertain any middlemen for cargo sorting or collection. Thereby we take customized care to sort the produces "export-worthy" and see that our customers are served well.',
      'We also have arrangement with bulk farming community for regular cargo for certain produces. For example "lemon" — we can supply as much as you want.',
      'Regarding your requirement, we have asked few other details, plz send clarification along with your brief co profile and the product basket you plan to import at a regular basis.',
    ],
    subPage: {
      label: 'Read: Contract Farming',
      to: '/group/agriculture/contract-farming',
      description:
        'How contract farming works in India, how small farmers benefit, and what makes an agreement succeed.',
    },
    externalSiteUrl: 'https://agri.vrushahi.com',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 1,
  },
  {
    slug: 'vru-market',
    name: 'VRU Market',
    shortLabel: 'VRU Market',
    cluster: 'Digital Platforms & Mobility',
    heroImage: '/images/units/vru-market.png',
    heroImageAlt: 'VRU Market online superstore and retail storefront',
    summary:
      'VRU Market — your trusted digital supermarket and reliable online store for quality consumer products.',
    body: [
      'VRU Market is an integrated retail superstore and online marketplace offering a comprehensive selection of groceries, personal care, and daily household items.',
      'Dedicated to delivering maximum value for money, VRU Market guarantees authentic products, swift local delivery, and exceptional customer service.',
    ],
    externalSiteUrl: 'http://vrumarket.com',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 2,
  },
  {
    slug: 'beverages',
    name: 'Vrushahi Beverages',
    shortLabel: 'Beverages',
    cluster: 'Trade & Resources',
    heroImage: '/images/units/beverages.png',
    heroImageAlt: 'Vrushahi Beverages product range',
    summary: 'Detailed information about this division is being prepared and will be published here shortly.',
    body: [
      'Detailed information about this division is being prepared and will be published here shortly.',
      'In the meantime, please get in touch and we will connect you with the right team within the Vrushahi Group.',
    ],
    externalSiteUrl: null,
    contentStatus: 'placeholder',
    imageStatus: 'final',
    order: 3,
  },
  {
    slug: 'digital-marketing',
    name: 'Vrushahi Digital Marketing Services',
    shortLabel: 'Digital Marketing',
    cluster: 'Technologies',
    heroImage: '/images/units/digital-marketing.png',
    heroImageAlt: 'Digital marketing team reviewing campaign analytics',
    summary:
      'Full-service digital marketing — SEO, paid search, social media, content and strategy.',
    body: [
      'Our full-service digital marketing agency offers affordable and effective digital marketing plans. We work to deliver improved rankings, increased traffic and, in turn, more business.',
    ],
    sections: [
      {
        title: 'What we do',
        items: [
          {
            title: 'Search Engine Optimization',
            body: 'We help you improve your Google ranking and increase your organic (non-paid) website traffic. SEO is more than just incorporating keywords and we can help to optimize all elements.',
          },
          {
            title: 'Search Engine Advertising',
            body: 'Search engine advertising, also known as pay-per-click advertising, helps you reach new customers and guarantees a consistent traffic flow to your website.',
          },
          {
            title: 'Social Media Marketing',
            body: 'We help you with social media management and advertising to help you grow your business and reach new clients.',
          },
          {
            title: 'Content Marketing',
            body: 'Content marketing helps you increase online visibility, traffic and brand awareness. We offer effective SEO-copywriting that resonates with your target audience.',
          },
          {
            title: 'Digital Marketing Strategy',
            body: 'Get your own digital marketing strategy built from scratch. Schedule a free consultation to get started.',
            cta: { label: 'Schedule a free consultation', to: '/contact' },
          },
        ],
      },
    ],
    externalSiteUrl: 'https://digital.vrushahi.com',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 4,
  },
  {
    slug: 'events',
    name: 'Lightning Bug Events',
    shortLabel: 'Events',
    cluster: 'Events & Entertainment',
    heroImage: '/images/units/events.png',
    heroImageAlt: 'A styled event space set up by Lightning Bug Events',
    summary:
      'Event planning and production under the Lightning Bug Events banner — from luxury weddings to corporate showcases.',
    body: [
      'Lightning Bug Events is part of the Vrushahi Group. Founded in 2019, Lightning Bug Event Planners & Productions is an event planning and décor company that has redefined full service. As the only company around to both plan and produce, Lightning Bug Events is capable of bringing dream-like, breathtaking visions to life like no other. From luxury weddings to lavish social and corporate events, our team is committed to customizing and personalizing each and every one of our clients’ occasions. And with a headquarters in Sangli [MH] INDIA, as well as branches/affiliates across the India,',
      'Lightning Bug Events has absolutely no limitations. Our outstanding team of planners, designers, florists, coordinators and technical staff ensure our clients a stress-free experience and an awe-inspiring, magnificent event.',
    ],
    externalSiteUrl: 'https://lightningbugevents.vrushahi.com',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 5,
  },
  {
    slug: 'entertainment-world',
    name: 'Vrushahi Entertainment World',
    shortLabel: 'Entertainment World',
    cluster: 'Events & Entertainment',
    heroImage: '/images/units/entertainment-world.png',
    heroImageAlt: 'Film and television production set with lighting rigs',
    summary:
      'Entertainment, media and production across Marathi, Hindi and English — film, TV, radio, music and theatre.',
    body: [
      'Production Company. Vrushahi Entertainment World is Entertainment, media and Production Company. It aggregates Marathi, Hindi and English entertainment produces for channels. The company operates as a content, which includes programs/film rights/feeds/music rights, Music production, Film and TV production, Radio production, Theater production, Event production.',
    ],
    externalSiteUrl: 'https://entertainment.vrushahi.com',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 6,
  },
  {
    slug: 'jhumaroo',
    name: 'Jhumaroo Digital Entertainment & Short Video Platform',
    shortLabel: 'Jhumaroo',
    cluster: 'Digital Entertainment',
    heroImage: '/images/units/jhumaroo.png',
    heroImageAlt: 'Creators filming short video reels and live streaming on Jhumaroo entertainment platform',
    summary:
      'Short-video social entertainment platform — share videos, stream live content, and connect with creators.',
    body: [
      'Jhumaroo is Vrushahi Group’s short-video social entertainment and digital creator platform, enabling users to create, share, and discover trending short-form video content.',
      'Designed for high engagement and creative expression, Jhumaroo connects digital creators, influencers, and audiences through real-time video feeds, sound effects, and interactive social features.',
      'Express your talent, build your community, and experience non-stop digital video entertainment anywhere, anytime.',
    ],
    sections: [
      {
        title: 'Platform Features & Content Ecosystem',
        body: [
          'Jhumaroo provides a high-performance entertainment space designed for short-form content creators, digital influencers, and vibrant online communities.',
        ],
        items: [
          {
            title: 'Trending Short Video Reels',
            body: 'Personalized video discovery engine serving high-definition short videos, dance challenges, music covers, and comedic sketches.',
          },
          {
            title: 'Live Streaming & Interactive Gifting',
            body: 'Direct real-time video broadcasting connecting creators with fans through live chat, audience interactions, and virtual applause.',
          },
          {
            title: 'Audio Library & Sound Studio',
            body: 'Extensive sound catalog featuring trending music, voice dubbing tools, background score filters, and audio mixing.',
          },
          {
            title: 'Creator Monetization & Community',
            body: 'Built-in creator monetization features, brand collaborations, and community analytics to help digital talent grow.',
          },
        ],
      },
    ],
    externalSiteUrl: 'http://jhumaroo.in',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 7,
  },
  {
    slug: 'mines-and-minerals',
    name: 'Vrushahi Mines & Minerals',
    shortLabel: 'Mines & Minerals',
    cluster: 'Trade & Resources',
    heroImage: '/images/units/mines-and-minerals.png',
    heroImageAlt: 'Haul trucks working an open-cast mining site',
    summary: 'Detailed information about this division is being prepared and will be published here shortly.',
    body: [
      'Detailed information about this division is being prepared and will be published here shortly.',
      'In the meantime, please get in touch and we will connect you with the right team within the Vrushahi Group.',
    ],
    externalSiteUrl: null,
    contentStatus: 'placeholder',
    imageStatus: 'final',
    order: 8,
  },
  {
    slug: 'import-export',
    name: 'Vrushahi Import & Export',
    shortLabel: 'Import & Export',
    cluster: 'Trade & Resources',
    heroImage: '/images/units/import-export.png',
    heroImageAlt: 'Export cargo being prepared for international shipment',
    summary:
      'Exporting Indian spices, nuts, vegetables, handicrafts and coir-based products worldwide.',
    body: [
      'Exporting Indian spices, nuts, vegetables, handicrafts and coir based products. Having ventured into the activity of export and import, the organization has emerged as one of the key players in exporting agro based commodities based on the requirement of clients. Our company executes services at par with international standards. We deal in distributing agro based products based on "Best value for money" basis and are looking to expand our servicing areas. We are one of the most recognized export companies to export Indian food products all over the globe. We are servicing for the spices, herbs, dry fruits, natural honey, and handicraft care clients who require import and export business in India.',
    ],
    externalSiteUrl: 'https://impex.vrushahi.com',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 9,
  },
  {
    slug: 'vrushahi-impex',
    name: 'Vrushahi Impex',
    shortLabel: 'Vrushahi Impex',
    cluster: 'Trade & Resources',
    heroImage: '/images/units/vrushahi-impex.jpg',
    heroImageAlt: 'Export trade hub with Indian spices, fresh produce and dry fruits packed for global shipment',
    summary:
      'APEDA and Spices Board certified merchant exporter of Indian spices, dry fruits, nuts, millets, fresh produce, honey and handicrafts, established in 2020.',
    body: [
      'Vrushahi Impex is a merchant export company established in 2020 and based in Sangli, Maharashtra. It exports Indian spices, nuts, vegetables, handicrafts and coir-based products, and has become one of the key exporters of agro-based commodities, supplied to each client’s requirements.',
      'Vrushahi Impex is certified by the Spices Board of India and APEDA to export Indian spices, fresh fruits, vegetables, condiments and other food products worldwide. Consignments go through controlled sterilisation for food safety, strict quality control and physical and microbiological testing before shipment, and are delivered on time.',
      'From spices and honey to herbs, dry fruits, millets and fresh produce, buyers get premium-quality products under one roof, at competitive prices, with a focus on sustainable practices and long-term relationships.',
    ],
    sections: [
      {
        title: 'Mission & Vision',
        items: [
          {
            title: 'Our Mission',
            body: 'To deliver benchmark agricultural products and spices globally while maintaining purity, physical and microbiological safety, and ethical trade relationships that empower local farmers and satisfy international buyers.',
          },
          {
            title: 'Our Vision',
            body: 'To be recognised as India’s most dependable, quality-driven merchant exporter, setting benchmarks in agricultural logistics, food safety and customer satisfaction.',
          },
        ],
      },
      {
        title: 'What we export',
        body: [
          'Indian Spices · Dry Fruits · Nuts & Nut Products · Healthy Millets · Indian Herbs · Natural Honey · Fresh Fruits · Fresh Vegetables · Handicraft Products',
        ],
      },
      {
        title: 'Why global importers choose Vrushahi Impex',
        items: [
          {
            title: 'Micro-sterilised quality',
            body: 'Advanced sterilisation techniques control micro-contamination to international food-safety parameters.',
          },
          {
            title: 'Government certified',
            body: 'Registered with and certified by the Spices Board of India and APEDA for the export of agricultural commodities.',
          },
          {
            title: 'Global supply chain',
            body: 'Efficient logistics and cold-chain management for timely, fresh delivery to ports across North America, Europe, the Middle East, Southeast Asia and Australia, with customs and phytosanitary documentation handled end to end.',
          },
          {
            title: 'Custom & private-label packaging',
            body: 'Vacuum sealing, jute bags, food-grade pouches and buyer-branded private-label packaging on request.',
          },
          {
            title: 'Talk to the trade desk',
            body: 'Shop no. 1, near Vasant Dada Kusti Kendra, 100 Ft Street, Vasant Nagar, Sangli 416416. Phone/WhatsApp +91 88067 37015 · info@vrushahiimpex.com',
            cta: { label: 'Send an export enquiry', to: '/contact' },
          },
        ],
      },
    ],
    externalSiteUrl: 'https://vrushahiimpex.com',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 9,
  },
  {
    slug: 'industries',
    name: 'Vrushahi Industries',
    shortLabel: 'Industries',
    cluster: 'Industries & Health',
    heroImage: '/images/units/industries.png',
    heroImageAlt: 'Sur Kapur® premium camphor manufacturing and packaging by Vrushahi Industries',
    summary: 'Vrushahi Industries manufactures and refines premium Sur Kapur® (Camphor / कपूर) — delivering 100% pure, soot-free, high-aroma camphor for sacred puja rituals, spiritual ceremonies, Ayurvedic wellness, and industrial uses.',
    body: [
      'Vrushahi Industries is the specialized manufacturing and chemical processing enterprise under Vrushahi Group, dedicated to the production of high-grade, refined Sur Kapur® (Camphor / कपूर).',
      'Kapur (also known as Kapoor or Camphor) holds a sacred place in Indian culture and spiritual traditions. Used extensively in daily Pujas, Aarti, Hawans, and temple rituals, burning pure Kapur symbolizes the complete destruction of human ego before the divine light. Because pure camphor burns completely without leaving behind ash or toxic residue, it represents absolute purity, dispelling negative energies and surrounding the space with a holy, calming aroma.',
      'Under our premier brand Sur Kapur®, Vrushahi Industries maintains strict quality control to manufacture 100% pure camphor tablets and blocks. Our specialized process ensures high crystal density, uniform tablet shape, zero soot emission, and long-lasting aromatic diffusion.',
      'Beyond religious ceremonies, our refined Kapur products are widely utilized in Ayurvedic medicine, joint pain relief formulations, therapeutic vapor inhalants, room air purification, and natural insect repellent.',
    ],
    externalSiteUrl: 'https://vrushahi.com',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 10,
  },

  {
    slug: 'information-technologies',
    name: 'Vrushahi Information Technologies',
    shortLabel: 'Information Technologies',
    cluster: 'Technologies',
    heroImage: '/images/units/information-technologies.png',
    heroImageAlt: 'Software development team working at a bank of screens',
    summary: 'Detailed information about this division is being prepared and will be published here shortly.',
    body: [
      'Detailed information about this division is being prepared and will be published here shortly.',
      'In the meantime, please get in touch and we will connect you with the right team within the Vrushahi Group.',
    ],
    externalSiteUrl: null,
    contentStatus: 'placeholder',
    imageStatus: 'final',
    order: 13,
  },
  {
    slug: 'nowstay',
    name: 'NowStay Hotel & Staycation Bookings',
    shortLabel: 'NowStay',
    cluster: 'Digital Platforms & Mobility',
    heroImage: '/images/units/nowstay.png',
    heroImageAlt: 'NowStay hotel and staycation booking mobile platform',
    summary:
      'Instant hotel, luxury resort, and staycation reservation platform offering seamless bookings across India.',
    body: [
      'NowStay is Vrushahi Group’s premier online accommodation and hotel booking platform.',
      'We connect travelers with verified hotels, luxury resorts, boutique homestays, and staycation rentals at competitive rates.',
      'Featuring instant booking confirmation, transparent pricing, and 24/7 guest support, NowStay makes travel planning effortless.',
    ],
    externalSiteUrl: 'https://nowstay.in',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 14,
  },
  {
    slug: 'grhapoch',
    name: 'Grhapoch Doorstep Home Delivery',
    shortLabel: 'Grhapoch',
    cluster: 'Digital Platforms & Mobility',
    heroImage: '/images/units/grhapoch.png',
    heroImageAlt: 'Grhapoch doorstep grocery and household delivery service',
    summary:
      'Hyperlocal doorstep delivery service bringing fresh groceries, farm produce, and daily essentials right to your home.',
    body: [
      'Grhapoch (गृहपोच) delivers fresh groceries, organic farm produce, dairy, and essential household items directly from local markets to your doorstep.',
      'Our quick, reliable delivery network empowers local vendors and ensures families receive farm-fresh quality with guaranteed hygiene.',
      'Experience hassle-free ordering, real-time tracking, and scheduled deliveries tailored to your daily household needs.',
    ],
    externalSiteUrl: 'http://grhapoch.com/',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 15,
  },
  {
    slug: 'now-cars-booking',
    name: 'Now Cars Mobility & Rental Booking',
    shortLabel: 'Now Cars Booking',
    cluster: 'Digital Platforms & Mobility',
    heroImage: '/images/units/now-cars-booking.png',
    heroImageAlt: 'Luxury chauffeur-driven vehicles and modern car rental fleet',
    summary:
      'On-demand car rental, outstation cab booking, and urban chauffeur mobility services for personal and corporate travel.',
    body: [
      'Now Cars is a tech-driven mobility and car booking platform providing transparent, reliable vehicle rental services.',
      'From daily city rides and outstation cab bookings to luxury corporate fleets, Now Cars ensures well-maintained vehicles and verified drivers.',
      'Book your ride seamlessly with instant driver allocation, live GPS tracking, and fixed transparent pricing.',
    ],
    externalSiteUrl: 'http://nowcarsbooking.com',
    contentStatus: 'complete',
    imageStatus: 'final',
    order: 16,
  },
]
