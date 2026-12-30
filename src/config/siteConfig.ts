export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  examples: string;
  image?: string;
  imageAlt?: string;
  motif: 'apparel' | 'jewellery' | 'gifts' | 'resin' | 'crochet' | 'decor' | 'artwork' | 'accessories';
  featured?: boolean;
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
}

export interface CommercialTerm {
  label: string;
  value: string;
  isPlaceholder: boolean;
  note?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isPlaceholderNote?: boolean;
}

/**
 * Central configuration file for ALOSTARY.
 * Update bracketed placeholders (e.g., "[INSERT OFFICIAL EMAIL]") and
 * formIntegration.endpointUrl before publishing publicly.
 */
export const siteConfig = {
  brand: {
    name: 'ALOSTARY',
    parentConcept: 'CCIP (Custom Commerce Infrastructure Platform)',
    tagline: 'Find what feels like you.',
    announcement:
      'Building our initial creator community in Bikaner. Join us in shaping the future of customised commerce.',
    stageLabel: 'Pre-launch · Initial Creator Acquisition',
    initialMarket: 'Bikaner, Rajasthan, India',
    shortDescription:
      'A customised commerce marketplace being built to connect buyers looking for personalised, handmade, and made-to-order products with independent creators and small businesses.',
    copyrightYear: new Date().getFullYear(),
  },

  /**
   * Replace these placeholders with verified contact information.
   * Links automatically become clickable once real values replace the placeholders.
   */
  contact: {
    email: 'alostary2026@gmail.com',
    whatsapp: '9664349257',
    instagramLabel: 'alostary_',
    instagramUrl: 'https://www.instagram.com/alostary_',
    location: 'Bikaner, Rajasthan, India',
  },

  /**
   * Legal copy placeholders — replace with reviewed policy URLs or text.
   */
  legal: {
    privacyPolicyNotice:
      'Privacy Policy placeholder: Before going live, publish a verified privacy policy explaining how creator application details are collected, stored, used, and deleted upon request.',
    termsNotice:
      'Terms and Conditions placeholder: Before going live, publish verified terms governing creator participation, marketplace usage, intellectual property, pricing discussions, and order fulfilment.',
  },

  /**
   * Commercial policy items shown in the Commercial Transparency section.
   * Keep values as placeholders until confirmed by leadership.
   */
  commercialTerms: [
    {
      label: 'Joining Fee',
      value: '₹0',
      isPlaceholder: true,
      note: 'To be confirmed and shared directly before onboarding.',
    },
    {
      label: 'Marketplace Commission',
      value: '8% - 15%',
      isPlaceholder: true,
      note: 'Any applicable fee structure will be agreed upon transparently in advance.',
    },
    {
      label: 'Payment Process',
      value: '0%',
      isPlaceholder: true,
      note: 'Settlement timelines and payout methods are being finalised for the launch phase.',
    },
    {
      label: 'Order Fulfilment',
      value: 'Discussed and agreed with each creator.',
      isPlaceholder: false,
      note: 'Lead times, packaging, and dispatch expectations depend on the product type.',
    },
    {
      label: 'Cancellation and Refunds',
      value: 'Governed by the applicable order policy.',
      isPlaceholder: false,
      note: 'Customised and made-to-order items require clear confirmation before production begins.',
    },
  ] as CommercialTerm[],

  /**
   * Creator application form backend configuration.
   * Leave endpointUrl empty until a real endpoint (e.g., Formspree, Web3Forms,
   * or your own server route) is connected. While empty, the form validates input
   * and clearly tells the applicant that submission is not yet connected to a server.
   */
  formIntegration: {
    endpointUrl: import.meta.env.VITE_GOOGLE_WEBHOOK_URL || '',
    method: 'POST' as const,
    providerLabel: 'Configurable Form Backend',
  },

  hero: {
    kicker: 'Bikaner, Rajasthan · Pre-Launch Creator Network',
    headline: 'Your creativity deserves a bigger marketplace.',
    supportingCopy:
      'From handmade creations to personalised products, ALOSTARY is building a place where customers discover unique creations and connect with the people who make them.',
    primaryCta: 'Become an Early Creator',
    secondaryCta: 'Explore How It Works',
    image: '/src/assets/images/hero_artisan_showcase_1798207716220.jpg',
    imageAlt:
      'Curated Indian handmade and customised products on warm linen and Rajasthani sandstone, including an embroidered cotton kurta, beaded brass necklace, marigold-tied kraft gift box, botanical resin coaster, and stoneware mug.',
    imageCaption: 'Handmade apparel, jewellery, gifting, resin art, and home essentials',
  },

  navLinks: [
    { label: 'About Us', href: '#about' },
    { label: 'For Creators', href: '#why-join' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],

  categories: [
    {
      id: 'custom-apparel',
      title: 'Custom Apparel',
      description:
        'Made-to-order clothing, hand embroidery, custom stitching, and personalised fabric pieces tailored to buyer preferences.',
      examples: 'Kurtas · Hand embroidery · Custom fits',
      image: '/src/assets/images/cat_custom_apparel_1798207717166.jpg',
      imageAlt:
        'Hand-embroidered off-white cotton garment and canvas tote bag with wooden embroidery hoop, natural threads, and brass shears.',
      motif: 'apparel',
      featured: true,
    },
    {
      id: 'handmade-jewellery',
      title: 'Handmade Jewellery',
      description:
        'Small-batch earrings, necklaces, bangles, and artisan accessories shaped with thoughtful materials and finishing.',
      examples: 'Brass · Beaded work · Statement sets',
      image: '/src/assets/images/cat_handmade_jewellery_1798207716090.jpg',
      imageAlt:
        'Antique hammered brass jhumka earrings, ivory beaded bracelet, and kundan-inspired pendant resting on pale travertine stone.',
      motif: 'jewellery',
      featured: true,
    },
    {
      id: 'personalised-gifts',
      title: 'Personalised Gifts',
      description:
        'Curated hampers, custom keepsakes, festive gifting boxes, and made-to-order presents designed for specific occasions.',
      examples: 'Gift hampers · Keepsakes · Festive sets',
      image: '/src/assets/images/cat_personalised_gifts_1798207718012.jpg',
      imageAlt:
        'Open natural kraft gift hamper box holding an amber soy candle, dried flowers, folded cotton napkin, and blank wax-sealed note card.',
      motif: 'gifts',
      featured: true,
    },
    {
      id: 'resin-art',
      title: 'Resin Art',
      description:
        'Botanical preservation, decorative serving trays, custom coasters, and personalised keepsakes crafted in resin.',
      examples: 'Preserved florals · Trays · Coasters',
      image: '/src/assets/images/cat_resin_art_1798207718106.jpg',
      imageAlt:
        'Clear botanical resin serving tray and scalloped coasters preserving dried marigold petals, eucalyptus leaves, and copper flakes.',
      motif: 'resin',
      featured: true,
    },
    {
      id: 'crochet-crafts',
      title: 'Crochet & Handmade Crafts',
      description:
        'Hand-knotted totes, crochet florals, fabric crafts, and slow-made everyday objects built stitch by stitch.',
      examples: 'Crochet bags · Florals · Textile crafts',
      image: '/src/assets/images/cat_crochet_crafts_1798207717989.jpg',
      imageAlt:
        'Ivory and terracotta striped crochet tote bag alongside a wrapped crochet daisy bouquet and cotton yarn skeins on sandstone.',
      motif: 'crochet',
      featured: true,
    },
    {
      id: 'home-decor',
      title: 'Home Décor',
      description:
        'Handcrafted accents, custom frames, table pieces, wall art, and ceramic or wooden items made for living spaces.',
      examples: 'Wall accents · Tableware · Custom frames',
      motif: 'decor',
      featured: false,
    },
    {
      id: 'artwork-illustrations',
      title: 'Artwork & Illustrations',
      description:
        'Custom portraits, calligraphy, hand-painted stationery, and original illustrations commissioned directly from artists.',
      examples: 'Portraits · Calligraphy · Prints',
      motif: 'artwork',
      featured: false,
    },
    {
      id: 'fashion-accessories',
      title: 'Fashion Accessories',
      description:
        'Hand-finished scarves, hair accessories, pouches, keychains, and thoughtful everyday pieces designed to be customised.',
      examples: 'Hairpieces · Pouches · Everyday carry',
      motif: 'accessories',
      featured: false,
    },
  ] as CategoryItem[],

  categoryDropdownOptions: [
    'Custom Apparel',
    'Handmade Jewellery',
    'Personalised Gifts',
    'Resin Art',
    'Crochet & Handmade Crafts',
    'Home Décor',
    'Artwork & Illustrations',
    'Fashion Accessories',
    'Other Handmade / Made-to-Order Products',
  ],

  benefits: [
    {
      number: '01',
      title: 'Additional Visibility',
      description:
        'Present your creations in a dedicated marketplace designed around customers looking specifically for customised products.',
    },
    {
      number: '02',
      title: 'Customer Discovery',
      description:
        'Make it easier for potential buyers beyond your immediate social media circle or word-of-mouth network to discover your work.',
    },
    {
      number: '03',
      title: 'Custom Order Opportunities',
      description:
        'Receive structured enquiries for personalised, occasion-specific, and made-to-order pieces aligned with what you make.',
    },
    {
      number: '04',
      title: 'Organised Order Journey',
      description:
        'Move away from scattered chat threads towards a clearer way of capturing requirements, confirming pricing, and tracking orders.',
    },
    {
      number: '05',
      title: 'Early Creator Participation',
      description:
        'Take part in shaping the initial marketplace by sharing practical feedback from how your studio actually communicates and fulfils work.',
    },
  ] as BenefitItem[],

  workflowSteps: [
    {
      step: 'Step 1',
      title: 'Join the Creator Network',
      description: 'Submit basic creator and business information to introduce your work.',
    },
    {
      step: 'Step 2',
      title: 'Showcase Your Products',
      description: 'Share genuine product photographs, descriptions, pricing, and available customisation options.',
    },
    {
      step: 'Step 3',
      title: 'Get Discovered',
      description: 'Customers explore products by category and discover creators suited to their requirements.',
    },
    {
      step: 'Step 4',
      title: 'Receive Customer Requests',
      description: 'Review requirements, communicate with the buyer, discuss customisation details, and confirm pricing.',
    },
    {
      step: 'Step 5',
      title: 'Create and Fulfil',
      description: 'Prepare the product thoughtfully and fulfil the order according to the agreed terms.',
    },
  ] as StepItem[],

  eligibilityCriteria: [
    'You create, craft, or manufacture your own products.',
    'You offer customised or personalised products, or are open to exploring custom requests.',
    'You can provide genuine photographs of your actual work.',
    'You can communicate clearly with customers about design and order requirements.',
    'You can prepare and fulfil accepted orders reliably within agreed timelines.',
  ],

  onboardingSteps: [
    {
      step: '01',
      title: 'Submit an application',
      description: 'Share a brief overview of what you create and how buyers can explore your work.',
    },
    {
      step: '02',
      title: 'Our team reviews your information',
      description: 'We look over each submission to understand product fit and category coverage.',
    },
    {
      step: '03',
      title: 'We connect with you',
      description: 'A member of our team reaches out to learn more about your creations and process.',
    },
    {
      step: '04',
      title: 'Discuss catalogue & customisation',
      description: 'Together we cover product details, pricing approach, and customisation capabilities.',
    },
    {
      step: '05',
      title: 'Initial network invitation',
      description: 'Eligible creators are invited to join ALOSTARY’s initial creator community.',
    },
  ] as StepItem[],

  founder: {
    name: 'Vishnu Chandak',
    role: 'Founder, ALOSTARY',
    location: 'Bikaner, Rajasthan',
    statement:
      'ALOSTARY started with a simple thought: talented creators should have a better way to reach people who are looking for something unique and personal. We are building a marketplace that brings discovery, creativity and customised commerce together.',
    photoUrl: '',
  },

  faqs: [
    {
      id: 'what-is-alostary',
      question: 'What is ALOSTARY?',
      answer:
        'ALOSTARY is a customised commerce marketplace currently under development under the CCIP (Custom Commerce Infrastructure Platform) concept. It is being built to connect customers looking for personalised, handmade, and made-to-order products with independent creators, artisans, and small businesses.',
    },
    {
      id: 'who-can-join',
      question: 'Who can become a creator?',
      answer:
        'Independent artists, handmade product creators, custom apparel studios, jewellery designers, resin artists, crochet makers, personalised gift creators, home décor makers, and small businesses offering their own made-to-order products are welcome to apply. We are currently focusing on Bikaner and nearby towns.',
    },
    {
      id: 'currently-operational',
      question: 'Is ALOSTARY currently operational?',
      answer:
        'Not yet. ALOSTARY is currently in its pre-launch stage. Right now, we are speaking with potential creators and building our initial creator network before opening the full marketplace to a wider customer base.',
    },
    {
      id: 'pay-to-join',
      question: 'Do I need to pay to join?',
      answer:
        'There is no joining fees.',
      // isPlaceholderNote: true,
    },
    {
      id: 'guarantee-orders',
      question: 'Will ALOSTARY guarantee me orders?',
      answer:
        'No. ALOSTARY cannot guarantee orders, sales, income, or customer traffic. Our goal is to build a focused discovery and order workflow for customised products, and we believe in setting honest expectations from the start.',
    },
    {
      id: 'receive-enquiries',
      question: 'How will I receive customer enquiries?',
      answer:
        'In the intended marketplace workflow, customers will discover your products and send structured customisation requests. You will be able to review requirements, discuss specifics directly with the buyer, and confirm pricing before accepting an order. Exact communication channels will be confirmed ahead of launch.',
    },
    {
      id: 'made-to-order',
      question: 'Can I sell made-to-order products?',
      answer:
        'Yes. Made-to-order, personalised, and customised products are at the core of what ALOSTARY is being designed for. During onboarding, we will discuss typical lead times and how you handle custom requests.',
    },
    {
      id: 'who-decides-pricing',
      question: 'Who decides product pricing?',
      answer:
        'Creators understand their materials, labour, and customisation effort best. Pricing for products and custom requests will be set and confirmed by you during the customer discussion. Details on any marketplace commission will be shared clearly before launch.',
      // isPlaceholderNote: true,
    },
    {
      id: 'delivery-service',
      question: "Is delivery service provided?",
      answer: "Yes! We provide you delivery service.",
    },
    {
      id: 'how-payments-work',
      question: 'How will payments work?',
      answer:
        'We are finalising a clear payment coordination and settlement workflow designed for customised orders and will communicate exact terms before any orders go live.',
      // isPlaceholderNote: true,
    },
    {
      id: 'contact-team',
      question: 'How can I contact the ALOSTARY team?',
      answer:
        'You can reach out using the contact details in the Contact section below — email (alostary2026@gmail.com) or WhatsApp (9664349257) — or submit the Creator Application Form and our team will connect with you.',
      // isPlaceholderNote: true,
    },
  ] as FaqItem[],
} as const;
