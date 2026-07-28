/** IMC Electric — single source of truth for NAP & integrations */
window.IMCConfig = {
  name: 'IMC Electric',
  legalName: 'IMC Electric — Installation & Maintenance Centre',
  phone: '(613) 618-3477',
  phoneTel: '+16136183477',
  email: 'elkhalil86@gmail.com',
  address: {
    street: 'Ottawa, ON',
    city: 'Ottawa',
    region: 'ON',
    postalCode: '',
    country: 'CA',
  },
  license: '7XXXXXX',
  /** When false, licence # is never shown on the public site (admin/internal use only). */
  showLicensePublic: false,
  licenseLabel: 'ECRA / ESA Certified Electrical Contractor',
  insurance: 'Fully Insured, Bonded, and WSIB Compliant',
  serviceRadius: 'Ottawa, Gatineau & Surrounding Areas',
  /** Public site (GitHub Pages) — enable in repo Settings → Pages → Deploy from branch */
  githubRepo: 'https://github.com/mahmoudelkhalill99-lab/Electrician-website-1',
  websiteUrl: 'https://mahmoudelkhalill99-lab.github.io/Electrician-website-1/',
  googleBusinessUrl: 'https://g.page/r/YOUR_GOOGLE_BUSINESS_ID/review',
  googlePlaceId: '',
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d179618.876987334!2d-76.048456!3d45.4215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cce05b25f5113af%3A0x70f842562962ae1e!2sOttawa%2C%20ON!5e0!3m2!1sen!2sca!4v1710000000000!5m2!1sen!2sca',
  googleReviewsApiKey: '',
  areas: [
    { slug: 'ottawa', label: 'Ottawa & Downtown' },
    { slug: 'kanata', label: 'Kanata' },
    { slug: 'nepean', label: 'Nepean' },
    { slug: 'orleans', label: 'Orléans' },
    { slug: 'glebe-westboro', label: 'Glebe & Westboro' },
    { slug: 'gatineau', label: 'Gatineau, QC' },
  ],
  services: [
    { slug: 'residential', label: 'Residential Electrical' },
    { slug: 'commercial', label: 'Commercial Electrical' },
    { slug: 'ev-modern', label: 'EV & Modern Systems' },
    { slug: 'emergency', label: 'Emergency Service' },
  ],
  heroHeadline: 'Our Residential & Commercial Electrical Services',
  heroIntro:
    'Our ESA-licensed Ottawa electricians share one standard on every job: prioritize safety, pay meticulous attention to detail, and deliver clear communication from quote to final inspection. We provide upfront pricing before work begins and stand behind code-compliant installs for homes and businesses across the National Capital Region.',
  ratingValue: '',
  ratingCount: '',
  /** Set true when Google Business Profile rating is ready to display */
  showGoogleRating: false,
  promiseTitle: 'The IMC Done Right Commitment',
  promiseText:
    'Every panel upgrade, repair, and fit-up is performed by licensed professionals who respect your property, explain options in plain language, and coordinate ESA inspections when required — so your Ottawa home or business stays safe and efficient.',
  primaryOffer: {
    title: 'Complimentary Electrical Safety Walkthrough',
    subtitle: 'With qualifying panel upgrades & service change quotes',
    detail: 'Mention this offer when you book. Visual inspection of visible panels, devices, and common hazard points — not a substitute for a formal ESA report.',
  },
  specialOffers: [
    {
      title: 'Complimentary Safety Walkthrough',
      line: 'With qualifying panel or service upgrade quotes',
      expires: 'Dec 31, 2026',
    },
    {
      title: '$50 Off First Service',
      line: 'New residential customers · one per household',
      expires: 'Dec 31, 2026',
    },
    {
      title: '10% Off for Community Heroes',
      line: 'First responders, teachers, seniors 60+, veterans & military · ID required',
      expires: 'Dec 31, 2026',
    },
  ],
  serviceCatalog: [
    {
      title: 'Residential',
      href: 'services/residential.html',
      teaser: 'Homes, condos, and renovations across Ottawa — panels, rewires, lighting, and code-compliant upgrades.',
      bullets: ['Panel & service upgrades', 'Whole-home rewiring', 'Kitchen & bathroom circuits', 'Renovation rough-ins'],
    },
    {
      title: 'Commercial',
      href: 'services/commercial.html',
      teaser: 'Offices, retail, restaurants, and tenant fit-ups with schedules that respect your business hours.',
      bullets: ['Tenant fit-ups', 'Restaurant & kitchen power', 'Retail & office lighting', 'Maintenance & repairs'],
    },
    {
      title: 'Emergency Electrician',
      href: 'services/emergency.html',
      teaser: '24/7 dispatch for urgent electrical faults, outages, and safety concerns in Ottawa & Gatineau.',
      bullets: ['Power loss & partial outages', 'Tripping breakers & hot panels', 'Burning smells & sparking', 'Storm & water-related faults'],
    },
    {
      title: 'Electrical',
      href: 'services/residential.html',
      teaser: 'General electrical repairs, troubleshooting, and upgrades for residential and light commercial properties.',
      bullets: ['Outlet & switch replacement', 'Circuit troubleshooting', 'Service calls & diagnostics', 'Code corrections'],
    },
    {
      title: 'Dedicated Circuits',
      href: 'services/residential.html',
      teaser: 'Separate circuits for appliances, workshops, and equipment that need reliable, dedicated power.',
      bullets: ['Ranges, dryers & microwaves', 'Home offices & servers', 'Basement suites', 'Workshop equipment'],
    },
    {
      title: 'Lighting',
      href: 'services/residential.html',
      teaser: 'Interior and exterior lighting design, installs, and LED upgrades for comfort and efficiency.',
      bullets: ['Recessed & pot lights', 'Under-cabinet LED', 'Exterior & security lighting', 'Dimming & smart controls'],
    },
    {
      title: 'Electric Vehicle Chargers',
      href: 'services/ev-modern.html',
      teaser: 'Level 2 EV charger installation with panel assessment, permits, and load management.',
      bullets: ['Home Level 2 chargers', 'Commercial EV stations', 'Panel capacity review', 'ESA coordination'],
    },
    {
      title: 'Smart Devices',
      href: 'services/ev-modern.html',
      teaser: 'Smart switches, thermostats, panels, and wiring for connected homes and businesses.',
      bullets: ['Smart switches & dimmers', 'Smart panels & monitoring', 'Home automation wiring', 'Device troubleshooting'],
    },
    {
      title: 'Attic Installation',
      href: 'services/residential.html',
      teaser: 'Attic fan wiring, ventilation circuits, and safe cable routing in finished and unfinished attics.',
      bullets: ['Attic exhaust fans', 'Whole-house fan circuits', 'Proper cable protection', 'Switch & timer controls'],
    },
    {
      title: 'Carbon Monoxide and Smoke Detectors',
      href: 'services/residential.html',
      teaser: 'Hardwired and interconnected smoke/CO detection to help meet Ontario safety requirements.',
      bullets: ['Hardwired smoke alarms', 'CO detector installs', 'Interconnected systems', 'Replacement & testing'],
    },
    {
      title: 'Fans',
      href: 'services/residential.html',
      teaser: 'Ceiling fan installs, bath fans, and ventilation for comfort and moisture control.',
      bullets: ['Ceiling fan replacement', 'Bathroom exhaust fans', 'Remote & wall controls', 'Balancing & noise checks'],
    },
  ],
};
