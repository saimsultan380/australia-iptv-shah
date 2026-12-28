/**
 * SOURCE OF TRUTH: 100% verbatim copy from content.md (lines 1–335).
 * Every heading, paragraph, feature, plan, price, table cell, note, FAQ, and CTA
 * is preserved word-for-word without deletion, shortening, or rewriting.
 */

export const SEO_CONTENT = {
  title: "IPTV Australia: Buy AU IPTV Subscription & Free IPTV Trial",
  description:
    "Buy IPTV Australia & save AUD 110. See AU IPTV subscription. Stream Australian TV, live sports, movies & series on compatible devices. Request IPTV free trial",
} as const;

export const HERO_CONTENT = {
  h1: "IPTV Australia: Buy IPTV Subscription Australia & Get AU IPTV",
  paragraphs: [
    "Bring your favourite entertainment together with Australia IPTV, an affordable IPTV Australia service designed for Australian viewers. Our premium AU IPTV subscription plans bring live television, sports, movies, TV series and international entertainment to compatible streaming devices.",
    "Enjoy flexible subscription packages, convenient setup and high-quality streaming from the comfort of your home. Whether you use a Smart TV, Firestick, smartphone or Android box, choose an IPTV subscription plan that suits your viewing needs or request an IPTV free trial.",
  ],
  primaryCta: "Buy AU IPTV Subscription",
  secondaryCta: "Get IPTV Free Trial",
} as const;

export const MARQUEE_ITEMS = [
  "Live Australian TV",
  "Australian Rules Football",
  "Rugby League & Rugby Union",
  "Live Cricket",
  "Movies & On-Demand Entertainment",
  "TV Shows & Series",
  "Amazon Firestick",
  "Samsung & LG Smart TV",
  "Apple TV & iPhone",
  "HD, Full HD & 4K",
  "Electronic Programme Guide (EPG)",
  "NBN & Broadband Compatibility",
] as const;

export const PROVIDER_CONTENT = {
  h2: "Buy IPTV Australia from the Best IPTV Providers in Australia",
  paragraphs: [
    "Access a world of digital entertainment without relying on traditional cable or satellite television. Our Australian IPTV service offers flexible subscription durations, affordable pricing and convenient internet-based streaming.",
    "From Sydney and Melbourne to Brisbane, Perth, Adelaide and beyond, Australia IPTV makes television more accessible for Australian households.",
  ],
  features: [
    {
      title: "Affordable IPTV Packages",
      description:
        "Choose from monthly, quarterly, half-yearly and annual IPTV subscription plans according to your budget.",
    },
    {
      title: "Australian & International Entertainment",
      description:
        "Explore local television, international programming and entertainment across different languages and categories.",
    },
    {
      title: "High-Quality IPTV Streaming",
      description:
        "Enjoy HD, Full HD and 4K Australian IPTV streaming where supported by the content, device and internet connection.",
    },
    {
      title: "Convenient IPTV Activation",
      description:
        "Get your subscription credentials and configure your preferred IPTV player with setup assistance.",
    },
  ],
  cta: "Explore IPTV Packages",
} as const;

export interface SubscriptionPlan {
  id: string;
  title: string;
  priceDisplay: string;
  priceNumeral: string;
  pricePeriod: string;
  badge?: string;
  featured?: boolean;
  features: readonly string[];
  cta: string;
}

export const PRICING_CONTENT = {
  h2: "IPTV Australia Subscription Plans – Affordable Packages for Every Australian Viewer",
  intro:
    "Choose the right IPTV subscription in Australia without overspending on your entertainment. Compare our four subscription packages, select your preferred duration, and enjoy convenient streaming on compatible devices.",
  plans: [
    {
      id: "1-month",
      title: "1 Month IPTV Subscription",
      priceDisplay: "AUD 12 / Month",
      priceNumeral: "12",
      pricePeriod: "/ Month",
      features: [
        "30-day IPTV access",
        "Australian and international entertainment",
        "Live TV streaming",
        "Movies and TV series",
        "Compatible IPTV player support",
        "Installation assistance",
      ],
      cta: "Buy 1 Month IPTV",
    },
    {
      id: "3-months",
      title: "3 Months IPTV Subscription",
      priceDisplay: "AUD 15 / 3 Months",
      priceNumeral: "15",
      pricePeriod: "/ 3 Months",
      features: [
        "90-day subscription access",
        "Live television and sports categories",
        "On-demand entertainment",
        "Supported HD and Full HD streaming",
        "Smart TV and streaming device compatibility",
        "Account setup assistance",
      ],
      cta: "Buy 3 Months IPTV",
    },
    {
      id: "6-months",
      title: "6 Months IPTV Subscription",
      priceDisplay: "AUD 45 / 6 Months",
      priceNumeral: "45",
      pricePeriod: "/ 6 Months",
      features: [
        "Six months of IPTV access",
        "Australian and international programming",
        "Movies, series and documentaries",
        "Supported high-resolution streaming",
        "M3U and Xtream Codes compatibility",
        "Technical assistance",
      ],
      cta: "Buy 6 Months IPTV",
    },
    {
      id: "12-months",
      title: "12 Months IPTV Subscription",
      priceDisplay: "AUD 55 / Year",
      priceNumeral: "55",
      pricePeriod: "/ Year",
      badge: "Best Annual Value",
      featured: true,
      features: [
        "Full year of IPTV access",
        "Live TV and on-demand entertainment",
        "Local and international sports categories",
        "Supported HD, Full HD and 4K streaming",
        "Compatible IPTV applications",
        "Subscription and technical assistance",
      ],
      cta: "Buy 12 Months IPTV",
    },
  ] as readonly SubscriptionPlan[],
  comparison: {
    heading: "Compare Australia IPTV Subscription Prices",
    columns: [
      "Subscription",
      "Total Price",
      "Monthly Equivalent",
      "Duration",
    ] as const,
    rows: [
      {
        subscription: "1 Month",
        totalPrice: "AUD 12",
        monthlyEquivalent: "AUD 12.00",
        duration: "30 days",
      },
      {
        subscription: "3 Months",
        totalPrice: "AUD 15",
        monthlyEquivalent: "AUD 5.00",
        duration: "3 months",
      },
      {
        subscription: "6 Months",
        totalPrice: "AUD 45",
        monthlyEquivalent: "AUD 7.50",
        duration: "6 months",
      },
      {
        subscription: "12 Months",
        totalPrice: "AUD 55",
        monthlyEquivalent: "AUD 4.58",
        duration: "1 year",
      },
    ] as const,
  },
  annualValue: {
    heading: "Get Better Value with Our 12-Month IPTV Subscription",
    body: "Enjoy a full year of entertainment for just AUD 55. Our annual IPTV subscription offers the lowest monthly equivalent at approximately AUD 4.58, saving you up to 62% compared with renewing the monthly package throughout the year.",
    cta: "Subscribe for 12 Months – Only AUD 55",
  },
} as const;

export type DeviceCategoryKey =
  | "all"
  | "smart-tv"
  | "streaming-boxes"
  | "apple-mobile"
  | "pc-iptv-boxes";

export interface CompatibleDeviceRow {
  device: string;
  players: string;
  category: Exclude<DeviceCategoryKey, "all">;
}

export const DEVICES_CONTENT = {
  h2: "AU IPTV Compatible Devices & Recommended IPTV Players",
  intro:
    "Watch IPTV in Australia on your preferred television, streaming device, smartphone, or computer. Our IPTV service is designed for compatible applications supporting standard IPTV streaming formats.",
  columns: ["Compatible Devices", "Recommended IPTV Players"] as const,
  rows: [
    {
      device: "Amazon Firestick",
      players: "TiviMate, IPTV Smarters Pro, XCIPTV",
      category: "streaming-boxes",
    },
    {
      device: "Amazon Fire TV Cube",
      players: "TiviMate, IPTV Smarters Pro",
      category: "streaming-boxes",
    },
    {
      device: "Android TV",
      players: "TiviMate, OTT Navigator, IPTV Smarters Pro",
      category: "smart-tv",
    },
    {
      device: "Google TV",
      players: "TiviMate, IPTV Smarters Pro",
      category: "smart-tv",
    },
    {
      device: "Android TV Box",
      players: "XCIPTV, TiviMate, OTT Navigator",
      category: "streaming-boxes",
    },
    {
      device: "Samsung Smart TV",
      players: "IBO Player, Smart IPTV, SmartOne IPTV",
      category: "smart-tv",
    },
    {
      device: "LG Smart TV",
      players: "IBO Player, SmartOne IPTV, SS IPTV",
      category: "smart-tv",
    },
    {
      device: "Sony Smart TV",
      players: "TiviMate, IPTV Smarters Pro",
      category: "smart-tv",
    },
    {
      device: "Hisense Smart TV",
      players: "IBO Player, supported IPTV apps",
      category: "smart-tv",
    },
    {
      device: "TCL Smart TV",
      players: "TiviMate, IBO Player, IPTV Smarters Pro",
      category: "smart-tv",
    },
    {
      device: "NVIDIA Shield TV",
      players: "TiviMate, OTT Navigator",
      category: "streaming-boxes",
    },
    {
      device: "Xiaomi TV Box",
      players: "TiviMate, IPTV Smarters Pro",
      category: "streaming-boxes",
    },
    {
      device: "Chromecast with Google TV",
      players: "TiviMate, IPTV Smarters Pro",
      category: "streaming-boxes",
    },
    {
      device: "Apple TV",
      players: "UHF, IPTVX, iPlayTV",
      category: "apple-mobile",
    },
    {
      device: "iPhone & iPad",
      players: "UHF, IPTVX, GSE Smart IPTV",
      category: "apple-mobile",
    },
    {
      device: "Android Phones & Tablets",
      players: "Televizo, XCIPTV, IPTV Smarters Pro",
      category: "apple-mobile",
    },
    {
      device: "Windows PC & Laptop",
      players: "VLC Media Player, MyIPTV Player",
      category: "pc-iptv-boxes",
    },
    {
      device: "Mac & MacBook",
      players: "VLC Media Player, IPTVX",
      category: "pc-iptv-boxes",
    },
    {
      device: "MAG Box",
      players: "Supported IPTV portal",
      category: "pc-iptv-boxes",
    },
    {
      device: "Formuler Box",
      players: "MYTVOnline",
      category: "pc-iptv-boxes",
    },
    {
      device: "Enigma2 Devices",
      players: "Supported IPTV plugins",
      category: "pc-iptv-boxes",
    },
  ] as const satisfies readonly CompatibleDeviceRow[],
  primaryCta: "View IPTV Installation Guide",
  secondaryCta: "Check Device Compatibility",
} as const;

export const WHY_CHOOSE_CONTENT = {
  h2: "Why Choose IPTV Australia TV as Your Australian IPTV Service Provider?",
  intro:
    "Choosing the right IPTV provider involves more than comparing subscription prices. Device compatibility, playback quality, content availability, and technical assistance all contribute to a better viewing experience.",
  benefits: [
    {
      tag: "1–12M",
      title: "Flexible Subscription Options",
      description:
        "Select a short-term package or secure annual access without committing to an expensive monthly television service.",
    },
    {
      tag: "LIVE + VOD",
      title: "Organised IPTV Channel Categories",
      description:
        "Find your preferred entertainment through dedicated categories for television, sports, movies, news and international programming.",
    },
    {
      tag: "SD · HD · 4K",
      title: "Multiple Streaming Resolutions",
      description:
        "Select a supported streaming resolution according to your screen size, device capabilities and internet speed.",
    },
    {
      tag: "NBN · 5G",
      title: "NBN & Broadband Compatibility",
      description:
        "Use compatible IPTV applications over NBN, fibre, Wi-Fi, 4G or 5G internet connections with sufficient bandwidth.",
    },
    {
      tag: "EPG",
      title: "Electronic Programme Guide (EPG)",
      description:
        "Browse available programme schedules and discover upcoming television shows through supported electronic TV guides.",
    },
    {
      tag: "M3U · XC",
      title: "M3U & Xtream Codes Support",
      description:
        "Configure compatible IPTV players using supported playlist URLs or Xtream Codes login credentials.",
    },
    {
      tag: "SUPPORT",
      title: "Customer & Technical Assistance",
      description:
        "Get guidance with account activation, application configuration, login issues, and common streaming problems.",
    },
    {
      tag: "TRIAL",
      title: "IPTV Free Trial Before Purchasing",
      description:
        "Evaluate device compatibility and streaming performance before selecting a paid subscription.",
    },
  ],
  cta: "Experience AU IPTV Today",
} as const;

export const HOW_TO_BUY_CONTENT = {
  h2: "How to Buy an IPTV Subscription in Australia",
  intro:
    "Getting started with Australia IPTV requires a compatible device, an internet connection, and your subscription credentials. Follow these four simple steps.",
  steps: [
    {
      numeral: "01",
      heading: "01. Select Your IPTV Package",
      titleOnly: "Select Your IPTV Package",
      description:
        "Compare our 1, 3, 6 and 12-month plans and choose a subscription that matches your viewing requirements.",
    },
    {
      numeral: "02",
      heading: "02. Complete Your IPTV Order",
      titleOnly: "Complete Your IPTV Order",
      description:
        "Contact our team or proceed through the available ordering process to confirm your package and payment details.",
    },
    {
      numeral: "03",
      heading: "03. Receive Your IPTV Credentials",
      titleOnly: "Receive Your IPTV Credentials",
      description:
        "Obtain your subscription login details and the relevant configuration instructions for your IPTV player.",
    },
    {
      numeral: "04",
      heading: "04. Install, Connect & Start Streaming",
      titleOnly: "Install, Connect & Start Streaming",
      description:
        "Download a compatible IPTV application, enter your credentials, and load the available channel playlist.",
    },
  ],
  primaryCta: "Buy IPTV Now",
  secondaryCta: "Get Setup Assistance",
} as const;

export const LIVE_SPORTS_CONTENT = {
  h2: "Live Sports IPTV Australia – AFL, NRL, Cricket, Football & PPV Events",
  intro:
    "Bring match-day entertainment to your preferred screen with Australian IPTV. Explore domestic and international sports programming, live competitions, sporting highlights and available pay-per-view events.",
  categories: [
    {
      code: "01",
      title: "Australian Rules Football",
      description:
        "Follow AFL, AFLW and Australian rules football programming, including regular-season fixtures and finals where available.",
    },
    {
      code: "02",
      title: "Rugby League & Rugby Union",
      description:
        "Explore NRL, State of Origin, Super Rugby Pacific and international rugby coverage.",
    },
    {
      code: "03",
      title: "Live Cricket",
      description:
        "Discover Big Bash League, The Ashes, Test cricket, ICC tournaments, ODI and T20 cricket programming.",
    },
    {
      code: "04",
      title: "Football & Soccer",
      description:
        "Follow available A-League, English Premier League, UEFA Champions League, La Liga, Bundesliga, Serie A and international football coverage.",
    },
    {
      code: "05",
      title: "Motorsport & Racing",
      description:
        "Explore Formula 1, Supercars Championship, MotoGP, NASCAR and other motorsport events.",
    },
    {
      code: "06",
      title: "UFC, Boxing & PPV",
      description:
        "Discover mixed martial arts, boxing, professional wrestling and available pay-per-view sporting events.",
    },
    {
      code: "07",
      title: "Basketball & American Sports",
      description:
        "Explore NBL, NBA, NFL, MLB, NHL and international basketball programming.",
    },
    {
      code: "08",
      title: "Tennis, Golf & Other Sports",
      description:
        "Discover Australian Open, Wimbledon, ATP, WTA, PGA Tour, netball, cycling and other sporting competitions.",
    },
  ],
  popularChannels: {
    heading: "Popular Australian & International Sports Channels",
    body: "Australian sports viewers commonly follow broadcasters such as Fox Footy, Fox League, Fox Cricket, Fox Sports, ESPN, beIN SPORTS, Sky Sports, TNT Sports and Racing.com.",
    broadcasterTags: [
      "Fox Footy",
      "Fox League",
      "Fox Cricket",
      "Fox Sports",
      "ESPN",
      "beIN SPORTS",
      "Sky Sports",
      "TNT Sports",
      "Racing.com",
    ],
  },
  cta: "Explore Sports Channel Availability",
} as const;

export const ENTERTAINMENT_CONTENT = {
  h2: "Australian IPTV Entertainment: Everything You Love to Watch in One Place",
  intro:
    "Discover entertainment for different interests, age groups and viewing preferences. From local television to international programming, our IPTV service brings multiple content categories together.",
  categories: [
    {
      title: "Live Australian TV",
      description:
        "Explore Australian television programming, daily broadcasts, lifestyle shows, entertainment and local content.",
    },
    {
      title: "Movies & On-Demand Entertainment",
      description:
        "Discover films across action, comedy, romance, thriller, drama, science fiction and other popular genres.",
    },
    {
      title: "TV Shows & Series",
      description:
        "Explore Australian and international television series, episodic entertainment and popular drama programmes.",
    },
    {
      title: "News & Current Affairs",
      description:
        "Stay informed with local, national and international news, business updates and current affairs programming.",
    },
    {
      title: "Kids & Family Entertainment",
      description:
        "Discover cartoons, animated series, educational programmes and family-friendly entertainment.",
    },
    {
      title: "Documentaries & Educational Content",
      description:
        "Explore nature, wildlife, science, history, travel, technology and factual entertainment.",
    },
    {
      title: "International & Multilingual TV",
      description:
        "Discover programming from different countries, cultures and languages to suit diverse Australian households.",
    },
    {
      title: "Lifestyle & Reality Television",
      description:
        "Enjoy cooking programmes, travel shows, home improvement, fashion and reality entertainment.",
    },
    {
      title: "Music & Entertainment",
      description:
        "Explore music programming, concerts, celebrity interviews and entertainment shows.",
    },
  ],
  cta: "Discover IPTV Channel Categories",
} as const;

export const CITIES_CONTENT = {
  h2: "IPTV for Australia: Stream Across Major Cities & Regional Areas",
  intro:
    "Australia IPTV provides internet-based entertainment for viewers using compatible devices and broadband connections throughout Australia.",
  locations: [
    { code: "NSW", label: "IPTV Sydney, New South Wales" },
    { code: "VIC", label: "IPTV Melbourne, Victoria" },
    { code: "QLD", label: "IPTV Brisbane, Queensland" },
    { code: "WA", label: "IPTV Perth, Western Australia" },
    { code: "SA", label: "IPTV Adelaide, South Australia" },
    { code: "ACT", label: "IPTV Canberra, ACT" },
    { code: "TAS", label: "IPTV Hobart, Tasmania" },
    { code: "NT", label: "IPTV Darwin, Northern Territory" },
    { code: "REG", label: "IPTV Gold Coast and regional Australia" },
  ],
  note: "Whether you live in a metropolitan city or a regional community, streaming performance depends on your internet connection and device capabilities.",
} as const;

export const STREAMING_QUALITY_CONTENT = {
  h2: "Enjoy HD, Full HD & 4K IPTV Streaming in Australia",
  intro:
    "Get more from your television with streaming resolutions suited to your device and internet connection. Supported IPTV players allow you to access available high-definition content for a more enjoyable viewing experience.",
  columns: ["Streaming Quality", "Recommended Internet Speed"] as const,
  rows: [
    {
      quality: "SD – Standard Definition",
      speed: "3–5 Mbps",
      barPercent: 22,
    },
    {
      quality: "HD – 720p",
      speed: "5–10 Mbps",
      barPercent: 42,
    },
    {
      quality: "Full HD – 1080p",
      speed: "10–15 Mbps",
      barPercent: 64,
    },
    {
      quality: "4K – Ultra HD",
      speed: "25 Mbps or higher",
      barPercent: 100,
    },
  ],
  note: "A stable connection, a suitable streaming device and a compatible application can help minimise playback interruptions. Actual bandwidth requirements vary by stream and network conditions.",
} as const;

export const RESELLER_CONTENT = {
  h2: "Become an IPTV Reseller in Australia & Grow Your Streaming Business",
  intro:
    "Start or expand your digital entertainment business with our IPTV Australia reseller programme. Explore reseller account options, subscription management and packages suited to your customer requirements.",
  features: [
    {
      title: "IPTV Reseller Panel",
      description:
        "Manage customer subscriptions, account durations and available reseller credits through a supported management panel.",
    },
    {
      title: "Flexible Reseller Packages",
      description:
        "Choose a reseller package according to your business requirements and anticipated customer demand.",
    },
    {
      title: "Subscription Management",
      description:
        "Create, renew and manage customer accounts according to the reseller programme's terms.",
    },
    {
      title: "Reseller Assistance",
      description:
        "Get guidance on account management, package selection and technical configuration.",
    },
  ],
  primaryCta: "Become an IPTV Reseller",
  secondaryCta: "Enquire About Reseller Plans",
} as const;

export const FREE_TRIAL_CONTENT = {
  h2: "IPTV Australia Free Trial to Test Our IPTV Service Before You Buy",
  intro:
    "Experience IPTV in Australia on your preferred device before purchasing a subscription. Our IPTV free trial allows you to evaluate available channels, application compatibility, picture quality, and streaming performance using your own internet connection.",
  checklist: [
    "Check IPTV player compatibility.",
    "Explore available entertainment categories.",
    "Evaluate live TV playback.",
    "Test streaming on your home internet.",
    "Choose your subscription with confidence.",
  ],
  closing:
    "Request your Australia IPTV free trial and discover whether our service meets your entertainment requirements.",
  primaryCta: "Get IPTV Free Trial",
  secondaryCta: "Contact Our Team",
} as const;

export const FAQ_CONTENT = {
  h2: "Frequently Asked Questions About IPTV Australia",
  items: [
    {
      question: "1. What is IPTV Australia?",
      answer:
        "IPTV Australia refers to internet-based television services that deliver live TV, movies, series, and other video content to Australian viewers through compatible applications and streaming devices.",
    },
    {
      question: "2. How does AU IPTV work?",
      answer:
        "AU IPTV uses Internet Protocol Television technology to deliver available video content over an internet connection. Enter your subscription credentials into a compatible IPTV player to access the provided playlist.",
    },
    {
      question: "3. What is the best IPTV in Australia?",
      answer:
        "The best IPTV in Australia depends on content licensing, channel availability, subscription pricing, device compatibility, streaming performance, and customer support. Testing a service before purchasing helps you make an informed decision.",
    },
    {
      question: "4. How much does an IPTV subscription cost in Australia?",
      answer:
        "Our IPTV subscription Australia packages start at AUD 12 for one month. Three months cost AUD 15, six months cost AUD 45 and a 12-month subscription costs AUD 55.",
    },
    {
      question: "5. How do I buy IPTV in Australia?",
      answer:
        "Select your preferred subscription package, complete the ordering process, receive your IPTV credentials, and configure a compatible player on your streaming device.",
    },
    {
      question: "6. Does AU IPTV offer an IPTV free trial?",
      answer:
        "Yes. You can request an IPTV free trial to evaluate available content, streaming performance, and device compatibility before purchasing a subscription.",
    },
    {
      question: "7. Which devices support Australian IPTV?",
      answer:
        "Australian IPTV works with compatible Smart TVs, Amazon Firestick, Android TV, Google TV, Apple TV, smartphones, tablets, Windows computers, MacBooks and supported IPTV boxes.",
    },
    {
      question: "8. What is the best IPTV player for Australia IPTV?",
      answer:
        "TiviMate, IPTV Smarters Pro, IBO Player, XCIPTV, UHF, IPTVX and VLC Media Player are popular options. The most suitable IPTV player depends on your device and subscription login format.",
    },
    {
      question: "9. Can I watch AFL and NRL through IPTV in Australia?",
      answer:
        "IPTV can deliver AFL and NRL programming when the provider has the appropriate distribution rights. Check the current sports channel list and fixture availability before subscribing.",
    },
    {
      question:
        "10. Can I watch live sports and PPV with an IPTV subscription?",
      answer:
        "Some IPTV services offer licensed live sports and pay-per-view programming. Event availability and additional charges depend on the subscription package and broadcasting rights.",
    },
    {
      question: "11. Does Australia IPTV support 4K streaming?",
      answer:
        "Compatible IPTV players can support 4K streaming when the source content, streaming device, television, and internet connection meet the requirements.",
    },
    {
      question: "12. How much internet speed do I need for IPTV in Australia?",
      answer:
        "A stable connection of approximately 10–15 Mbps is generally suitable for Full HD streaming. For 4K IPTV, a connection of at least 25 Mbps is recommended.",
    },
    {
      question: "13. Does AU IPTV work with NBN internet?",
      answer:
        "Compatible IPTV applications can operate over NBN connections, including fibre and fixed wireless services, provided sufficient bandwidth and network stability are available.",
    },
    {
      question: "14. Is IPTV legal in Australia?",
      answer:
        "IPTV technology is legal in Australia. Providers must have appropriate rights to distribute copyrighted television channels, movies, sports and other programming.",
    },
    {
      question: "15. Can I use my IPTV subscription on multiple devices?",
      answer:
        "You may configure compatible devices according to your account terms. Simultaneous streaming depends on the number of connections included in your subscription.",
    },
    {
      question:
        "16. What is the difference between an IPTV provider and an IPTV player?",
      answer:
        "An IPTV provider supplies the subscription and available content. An IPTV player is an application that loads the subscription credentials and plays the supported streams.",
    },
    {
      question:
        "17. What should I consider when comparing IPTV providers in Australia?",
      answer:
        "Compare content authorisation, channel categories, subscription costs, supported devices, free trial availability, technical support and account connection limits.",
    },
    {
      question:
        "18. Are AUS IPTV and Aussie IPTV the same as Australian IPTV?",
      answer:
        "AUS IPTV and Aussie IPTV are commonly used search terms for internet-based television services intended for Australian audiences. Individual providers may offer different packages and content.",
    },
    {
      question: "19. How do I subscribe to IPTV and renew my account?",
      answer:
        "To subscribe to IPTV, choose a package and complete your order. Existing customers can contact their IPTV provider to arrange renewal before their subscription expires.",
    },
    {
      question: "20. Which AU IPTV subscription offers the best value?",
      answer:
        "Our 12-month IPTV subscription costs AUD 55, equivalent to approximately AUD 4.58 per month. It offers the lowest monthly equivalent among our four subscription packages.",
    },
    {
      question: "21. Can I become an IPTV reseller in Australia?",
      answer:
        "Yes. Contact our team to enquire about IPTV reseller packages, panel access, subscription management and available reseller terms.",
    },
    {
      question: "22. How can I fix IPTV buffering or channels not loading?",
      answer:
        "Check your internet connection, restart your streaming device, verify your login credentials, and update your IPTV player. Contact your IPTV provider if the problem continues.",
    },
  ],
} as const;

export const FINAL_CTA_CONTENT = {
  h2: "Your Screen. Your Entertainment. Your Australia IPTV Subscription.",
  paragraphs: [
    "Make every viewing session count with AU IPTV. Choose an affordable subscription, connect your preferred streaming device, and explore entertainment suited to your interests.",
    "Start with an IPTV free trial or secure 12 months of access for just AUD 55.",
  ],
  ctas: [
    "Buy IPTV Subscription – From AUD 12",
    "Claim Your IPTV Free Trial",
    "Contact IPTV Australia TV Support",
  ] as const,
} as const;
