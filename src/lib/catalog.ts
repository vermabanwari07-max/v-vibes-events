export interface EventCategory {
  id: string;
  code: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  image: string;
  services: string[];
  highlights: string[];
}

export interface EventServiceGroup {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: "weddings",
    code: "A",
    title: "Wedding Events",
    slug: "wedding-events",
    shortDescription:
      "Royal Jaipur palace weddings, destination ceremonies, and bespoke rituals orchestrated with timeless grandeur.",
    description:
      "From heritage havelis in Jaipur to destination resorts across Rajasthan and India, V Vibes Events & Services designs and executes every wedding chapter—from intimate Haldi mornings to grand Sangeet and Reception galas.",
    image: "/images/event-wedding.jpg",
    services: [
      "Wedding Planning",
      "Engagement Ceremonies",
      "Ring Ceremonies",
      "Haldi & Mehndi Functions",
      "Sangeet Nights",
      "Reception Parties",
      "Destination Weddings",
      "Wedding Decoration",
    ],
    highlights: [
      "End-to-end palace, resort & garden venue sourcing",
      "Bespoke mandap, floral architecture & thematic lighting",
      "Dedicated hospitality, RSVP & guest logistics desk",
    ],
  },
  {
    id: "birthdays",
    code: "B",
    title: "Birthday Parties",
    slug: "birthday-parties",
    shortDescription:
      "Milestone celebrations, curated kids wonderlands, surprise soirées, and elegant anniversary evenings.",
    description:
      "Whether it is a whimsical first birthday carnival, a surprise milestone celebration, or a black-tie 50th anniversary dinner, we bring creative themes, engaging entertainment, and effortless hospitality together.",
    image: "/images/event-birthday.jpg",
    services: [
      "Kids Birthday Parties",
      "Adult Birthday Celebrations",
      "Theme Birthday Parties",
      "Surprise Birthday Parties",
      "Anniversary Celebrations",
    ],
    highlights: [
      "Custom theme fabrication, balloon art & photo corners",
      "Interactive games, magicians, live music & DJ setups",
      "Curated multi-cuisine & live snack counters",
    ],
  },
  {
    id: "corporate",
    code: "C",
    title: "Corporate Events",
    slug: "corporate-events",
    shortDescription:
      "High-impact conferences, product launches, award galas, and executive networking experiences.",
    description:
      "Precision, brand alignment, and flawless technical production define our corporate portfolio. We handle stage engineering, LED walls, AV synchronization, delegate hospitality, and executive coordination.",
    image: "/images/event-corporate.jpg",
    services: [
      "Corporate Meetings",
      "Conferences",
      "Product Launches",
      "Annual Functions",
      "Award Ceremonies",
      "Business Networking Events",
      "Corporate Parties",
      "Exhibition & Trade Shows",
    ],
    highlights: [
      "Seamless AV, stage truss, LED walls & live streaming",
      "Executive registration, branding & press-ready setups",
      "Turnkey banquet & conference hotel coordination",
    ],
  },
  {
    id: "private",
    code: "D",
    title: "Private Parties",
    slug: "private-parties",
    shortDescription:
      "Intimate cocktail soirées, farmhouse get-togethers, family reunions, and upscale festive gatherings.",
    description:
      "Celebrate life's personal milestones in style. From rooftop cocktail lounges to private farmhouse dinners in Jaipur, our team curates ambiance, music, gourmet catering, and discreet service.",
    image: "/images/event-private.jpg",
    services: [
      "Personal Celebrations",
      "Family Gatherings",
      "Theme Parties",
      "Cocktail Parties",
      "Get-Togethers",
      "Festive Celebrations",
    ],
    highlights: [
      "Bespoke lounge seating, mood lighting & floral tablescapes",
      "Signature mocktail/cocktail bars & gourmet grazing",
      "Curated acoustic artists, DJs & seamless guest care",
    ],
  },
  {
    id: "musical",
    code: "E",
    title: "Musical & Entertainment Events",
    slug: "musical-entertainment-events",
    shortDescription:
      "Soulful Ghazal evenings, Sufi concerts, celebrity nights, live bands, and concert-grade sound.",
    description:
      "Entertainment is at the heart of unforgettable gatherings. We produce concert-grade live band shows, intimate Ghazal & Sufi mehfils, Bollywood nights, and high-energy DJ productions.",
    image: "/images/event-musical.jpg",
    services: [
      "Live Band Shows",
      "Ghazal Nights",
      "Sufi Music Shows",
      "Bollywood Music Shows",
      "Celebrity Performances",
      "DJ Nights",
      "Orchestra",
      "Live Singing Performances",
    ],
    highlights: [
      "Acoustic-tuned line-array sound & concert stage lighting",
      "Verified Ghazal maestros, Sufi ensembles & celebrity booking",
      "Artist hospitality, backstage management & show-calling",
    ],
  },
  {
    id: "social",
    code: "F",
    title: "Social & Cultural Events",
    slug: "social-cultural-events",
    shortDescription:
      "Community festivals, cultural showcases, religious ceremonies, and institutional annual days.",
    description:
      "We honor heritage and community spirit with large-scale crowd management, traditional artistry, ceremonial decor, and dependable logistics for cultural, spiritual, and academic institutions.",
    image: "/images/event-cultural.jpg",
    services: [
      "Cultural Programmes",
      "Religious Celebrations",
      "Community Events",
      "Festivals",
      "School & College Events",
    ],
    highlights: [
      "High-capacity seating, barricading & trained event security",
      "Traditional folk troupes, stage production & sound",
      "Structured protocol, VIP management & hospitality",
    ],
  },
];

export const COMPLETE_EVENT_SERVICES: EventServiceGroup[] = [
  {
    id: "venue-location",
    number: "01",
    title: "Venue & Location",
    subtitle: "Iconic Jaipur Spaces & Destination Properties",
    description:
      "Access Jaipur's finest heritage palaces, luxury resorts, sprawling marriage gardens, private farmhouses, and modern convention venues—shortlisted and negotiated for your guest count and budget.",
    image: "/images/service-venue.jpg",
    items: [
      { name: "Banquet Halls", detail: "Climate-controlled luxury halls for receptions, conferences, and dinners." },
      { name: "Hotels & Resorts", detail: "5-star palaces and boutique resorts with room blocks and hospitality." },
      { name: "Marriage Gardens", detail: "Expansive manicured lawns tailored for royal weddings and mega gatherings." },
      { name: "Farmhouses", detail: "Private, serene settings for intimate celebrations, Haldi, and cocktail nights." },
      { name: "Conference Halls", detail: "Acoustic-ready corporate auditoriums and executive boardrooms." },
      { name: "Outdoor Event Locations", detail: "Courtyards, heritage forts, and open-air terraces with custom setups." },
      { name: "Destination Venues", detail: "Curated destination properties across Udaipur, Jodhpur, Goa, and beyond." },
    ],
  },
  {
    id: "catering-food",
    number: "02",
    title: "Catering & Food",
    subtitle: "Culinary Excellence & Live Gastronomy",
    description:
      "Delight every palate with hygienic, flavour-forward menus crafted by master chefs—from royal Rajasthani feasts to global multi-cuisine spreads and theatrical live counters.",
    image: "/images/service-catering.jpg",
    items: [
      { name: "Vegetarian Catering", detail: "Pure vegetarian, Jain-friendly, and regional royal delicacies." },
      { name: "Non-Vegetarian Catering", detail: "Mughlai, North Indian, Tandoor, and continental gourmet spreads." },
      { name: "Multi-Cuisine Food", detail: "Italian, Pan-Asian, Mexican, Mediterranean, and Indian fusion menus." },
      { name: "Live Food Counters", detail: "Interactive chaat, wood-fired pizza, dim sum, pasta, and dessert bars." },
      { name: "Wedding Catering", detail: "Multi-day wedding dining curation across Haldi, Sangeet, and Reception." },
      { name: "Snacks & Beverages", detail: "Signature mocktails, artisanal coffee bars, and curated hi-tea platters." },
      { name: "Food Presentation", detail: "Chafing elegance, uniformed service staff, and themed buffet styling." },
    ],
  },
  {
    id: "decoration-designing",
    number: "03",
    title: "Decoration & Designing",
    subtitle: "Architectural Scenography & Floral Artistry",
    description:
      "Transform any blank canvas into a breathtaking atmosphere. Our in-house designers and master florists craft immersive entrances, grand stages, and ambient lighting designs.",
    image: "/images/service-decor.jpg",
    items: [
      { name: "Wedding Decoration", detail: "Bespoke mandaps, varmala stages, pheras, and royal floral canopies." },
      { name: "Stage Decoration", detail: "Custom 3D backdrops, corporate podiums, and concert-ready focal stages." },
      { name: "Flower Decoration", detail: "Fresh exotic blooms, garlands, centerpieces, and suspended installations." },
      { name: "Theme Decoration", detail: "Rajasthani heritage, Gatsby black-gold, pastel botanical, or custom concepts." },
      { name: "Entrance Decoration", detail: "Grand welcoming tunnels, floral arches, signage, and red-carpet passages." },
      { name: "Lighting Decoration", detail: "Architectural uplighting, fairy-light canopies, chandeliers, and intelligent beams." },
      { name: "Balloon Decoration", detail: "Organic balloon garlands, milestone numbers, and playful party installations." },
    ],
  },
  {
    id: "music-entertainment",
    number: "04",
    title: "Music & Entertainment",
    subtitle: "Soulful Performances & High-Energy Sound",
    description:
      "From refined Ghazal and Sufi mehfils to electrifying DJ sets and celebrity concerts, we book, brief, and coordinate top-tier performers across India.",
    image: "/images/service-music.jpg",
    items: [
      { name: "Live Bands", detail: "Bollywood, indie-pop, fusion, and acoustic bands for dynamic evenings." },
      { name: "Professional Singers", detail: "Versatile playback-grade vocalists for weddings, receptions, and galas." },
      { name: "Ghazal Artists", detail: "Acclaimed Ghazal maestros for serene, sophisticated mehfil nights." },
      { name: "DJs", detail: "Club and wedding DJs with curated playlists, percussionists, and console setups." },
      { name: "Dhol & Traditional Music", detail: "Punjabi dhol, shehnai, nagada, and Rajasthani Manganiyar folk ensembles." },
      { name: "Orchestra", detail: "Full instrumental ensembles for grand receptions and cultural evenings." },
      { name: "Anchor & Hosts", detail: "Charismatic bilingual emcees to keep ceremonies and corporate awards engaging." },
      { name: "Celebrity Artists", detail: "End-to-end talent booking, rider management, and stage production." },
    ],
  },
  {
    id: "photography-videography",
    number: "05",
    title: "Photography & Videography",
    subtitle: "Editorial Storytelling & Cinematic Films",
    description:
      "Every glance, ritual, and applause captured in timeless detail by seasoned visual storytellers equipped with cinema cameras, drones, and live broadcast rigs.",
    image: "/images/service-photo.jpg",
    items: [
      { name: "Wedding Photography", detail: "Candid, editorial, and traditional coverage across every wedding ritual." },
      { name: "Cinematic Videography", detail: "4K highlight films, same-day edits, and documentary event coverage." },
      { name: "Pre-Wedding Shoots", detail: "Styled location shoots across Jaipur palaces, forts, and scenic retreats." },
      { name: "Drone Photography", detail: "Licensed aerial sweeps of baraats, palace venues, and large gatherings." },
      { name: "Event Coverage", detail: "Fast-turnaround press and corporate media photography packages." },
      { name: "Live Streaming", detail: "Multi-camera HD streaming for global guests and hybrid conferences." },
    ],
  },
  {
    id: "other-arrangements",
    number: "06",
    title: "Other Event Arrangements",
    subtitle: "Complete Production, Hospitality & Logistics",
    description:
      "Every behind-the-scenes detail handled seamlessly under one roof—technical production, guest logistics, bridal styling, invitations, security, and special effects.",
    image: "/images/service-production.jpg",
    items: [
      { name: "Sound Systems", detail: "Line-array speakers, wireless mics, mixers, and dedicated sound engineers." },
      { name: "LED Screens", detail: "High-brightness indoor/outdoor P2–P4 LED walls and live visual feeds." },
      { name: "Stage & Truss", detail: "Engineered box-truss rigs, multi-level platforms, and waterproof pandals." },
      { name: "Lighting Equipment", detail: "Sharpy beams, wash lights, profile spots, DMX consoles, and ambient rigging." },
      { name: "Furniture & Seating", detail: "Royal velvet sofas, banquet tables, chiavari chairs, and lounge pods." },
      { name: "Flower Arrangements", detail: "Jaimalas, table bouquets, car floral styling, and VIP welcome garlands." },
      { name: "Invitation Cards", detail: "Bespoke luxury boxed invites, digital video invites, and e-RSVPs." },
      { name: "Event Staff", detail: "Uniformed coordinators, ushers, runners, and backstage crew." },
      { name: "Guest Management", detail: "Airport pickups, hotel check-ins, welcome hampers, and 24/7 helpdesk." },
      { name: "Transportation", detail: "Luxury fleet sedans, vintage wedding cars, tempo travellers, and coaches." },
      { name: "Security Arrangements", detail: "Licensed bouncers, VIP close protection, access control, and marshals." },
      { name: "Hospitality Services", detail: "Concierge desks, shadow coordinators, and ceremonial guest care." },
      { name: "Makeup Artists", detail: "Bridal, family, and celebrity hair & makeup artists on location." },
      { name: "Special Effects", detail: "Cold pyro, low-lying dry ice fog, CO2 jets, confetti cannons, and fireworks." },
    ],
  },
];

export const VENDOR_CATEGORIES = [
  "Banquet Halls & Hotels",
  "Marriage Gardens",
  "Farmhouses",
  "Caterers",
  "Decorators",
  "Florists",
  "DJs",
  "Live Bands",
  "Singers & Musicians",
  "Ghazal Artists",
  "Photographers",
  "Videographers",
  "Makeup Artists",
  "Sound & Light Providers",
  "Stage Contractors",
  "Furniture Suppliers",
  "Transportation Providers",
  "Event Equipment Suppliers",
  "Security Agencies",
  "Event Staff & Manpower",
  "Other Event-Related Service Providers",
] as const;

export const ENQUIRY_STATUSES = [
  "New Enquiry",
  "Contacted",
  "Quotation Sent",
  "Confirmed",
  "Completed",
  "Cancelled",
] as const;

export const GALLERY_CATEGORIES = [
  "Weddings",
  "Birthday Parties",
  "Corporate Events",
  "Private Parties",
  "Ghazal Shows",
  "Live Music",
  "DJ Nights",
  "Decorations",
  "Catering",
  "Stage & Lighting",
] as const;

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Complete Event Solutions Under One Roof",
    description:
      "Venues, catering, decor, entertainment, photography, and logistics—coordinated through a single dedicated partner.",
    icon: "Layers",
  },
  {
    title: "Professional Event Coordination",
    description:
      "Minute-by-minute run sheets, experienced show-callers, and calm on-ground leadership from setup to wrap.",
    icon: "ClipboardCheck",
  },
  {
    title: "Trusted Vendor Network",
    description:
      "Every partner in our network is vetted for quality, punctuality, hygiene, and service standards.",
    icon: "ShieldCheck",
  },
  {
    title: "Multiple Event Categories",
    description:
      "Seamless expertise across royal weddings, corporate summits, private soirées, birthdays, and live musical nights.",
    icon: "Sparkles",
  },
  {
    title: "Creative Event Planning",
    description:
      "Original concepts, moodboards, spatial design, and entertainment curation tailored to your story.",
    icon: "Palette",
  },
  {
    title: "Quality-Focused Services",
    description:
      "Strict pre-event technical checks, culinary tastings, and premium finishing across every touchpoint.",
    icon: "Award",
  },
  {
    title: "Customised Event Solutions",
    description:
      "Flexible packages scaled around your guest count, venue, cultural traditions, and investment comfort.",
    icon: "SlidersHorizontal",
  },
  {
    title: "Dedicated Customer Support",
    description:
      "Direct phone, WhatsApp, and on-site coordinator access so your family or team stays completely stress-free.",
    icon: "Headphones",
  },
  {
    title: "Jaipur-Based Event Management",
    description:
      "Deep local relationships across Jaipur's palaces, resorts, and suppliers, extending smoothly across India.",
    icon: "MapPin",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Share Your Vision",
    description:
      "Tell us your occasion, preferred dates, guest count, and style via our enquiry form, phone, or WhatsApp.",
  },
  {
    step: "02",
    title: "Custom Concept & Proposal",
    description:
      "We curate venue options, creative moodboards, vendor lineups, and a transparent, itemised quotation.",
  },
  {
    step: "03",
    title: "Seamless Coordination",
    description:
      "Once confirmed, we lock every verified vendor, manage tastings, layouts, artist riders, and production timelines.",
  },
  {
    step: "04",
    title: "Flawless Execution",
    description:
      "Our on-ground directors oversee every cue—so you stay present with your guests and create lifelong memories.",
  },
] as const;

export const HOME_FAQS = [
  {
    question: "How does V Vibes Events & Services work as a one-stop event partner?",
    answer:
      "Instead of coordinating separately with venues, caterers, decorators, photographers, and sound teams, you work with one dedicated V Vibes project director. We source, negotiate, schedule, and supervise all verified vendors under a unified plan.",
  },
  {
    question: "Do you handle events outside Jaipur as well?",
    answer:
      "Yes. While we are headquartered in Jaipur, Rajasthan, we regularly execute destination weddings, corporate conferences, and musical productions across Udaipur, Jodhpur, Pushkar, Delhi NCR, and major Indian cities.",
  },
  {
    question: "Can we book individual services such as Ghazal shows, catering, or wedding decor?",
    answer:
      "Absolutely. You can engage us for turnkey end-to-end event management or specific vertical services such as Ghazal & Sufi concerts, floral & stage decor, catering, photography, or sound and LED production.",
  },
  {
    question: "How far in advance should we book our event?",
    answer:
      "For destination weddings and large corporate conferences, we recommend reaching out 3 to 9 months ahead to secure preferred palace or resort dates. Birthday parties, private gatherings, and live music shows can often be arranged within 2 to 6 weeks.",
  },
  {
    question: "How can vendors join the V Vibes Vendor Network?",
    answer:
      "Professional service providers—from banquet halls and caterers to artists, photographers, and technical crews—can submit their profile through our Join Our Vendor Network page. After review and verification, approved partners are onboarded for upcoming events.",
  },
] as const;
