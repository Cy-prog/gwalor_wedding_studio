import type {
  AboutContent,
  ServiceItem,
  Testimonial,
  WeddingPackage,
  WeddingStory,
} from '../types';

export const seedServices: ServiceItem[] = [
  {
    id: 'srv-1',
    slug: 'wedding-photography',
    name: 'Wedding Photography',
    nameHi: 'वेडिंग फ़ोटोग्राफ़ी',
    shortDescription: 'Editorial storytelling across every wedding ritual.',
    shortDescriptionHi: 'हर विवाह रस्म की कहानी-आधारित फ़ोटोग्राफ़ी।',
    description: 'Complete editorial & storytelling photography across your wedding functions, crafted so every ritual feels timeless.',
    descriptionHi: 'आपके विवाह के सभी समारोहों की संपूर्ण और कहानी-आधारित फ़ोटोग्राफ़ी, ताकि हर रस्म सदाबहार लगे।',
    imageUrl: 'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Camera',
    enabled: true,
    sortOrder: 1,
  },
  {
    id: 'srv-2',
    slug: 'traditional-photography',
    name: 'Traditional Photography',
    nameHi: 'ट्रेडिशनल फ़ोटोग्राफ़ी',
    shortDescription: 'Clear, respectful portraits of family and elders.',
    shortDescriptionHi: 'परिवार और बुजुर्गों के स्पष्ट पारंपरिक पोर्ट्रेट।',
    description: 'Warm, well-lit portraits of every family member, elder, and sacred ritual so everyone has treasured keepsakes.',
    descriptionHi: 'परिवार के हर सदस्य, बुजुर्गों और पवित्र रस्मों के स्पष्ट और पारंपरिक फ़ोटो।',
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Users',
    enabled: true,
    sortOrder: 2,
  },
  {
    id: 'srv-3',
    slug: 'candid-photography',
    name: 'Candid Photography',
    nameHi: 'कैंडिड फ़ोटोग्राफ़ी',
    shortDescription: 'Unposed laughter, happy tears, and real moments.',
    shortDescriptionHi: 'बिना पोज़ के सच्ची हँसी और भावनाओं के पल।',
    description: 'Unposed laughter, happy tears, and genuine emotions captured unobtrusively without interrupting your celebration.',
    descriptionHi: 'बिना पोज़ के स्वाभाविक मुस्कान, खुशी के आँसू और सच्ची भावनाओं के पल।',
    imageUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Heart',
    enabled: true,
    sortOrder: 3,
  },
  {
    id: 'srv-4',
    slug: 'wedding-cinematography',
    name: 'Wedding Cinematography',
    nameHi: 'वेडिंग सिनेमैटोग्राफ़ी',
    shortDescription: 'Heartfelt films woven with family voices and music.',
    shortDescriptionHi: 'परिवार की आवाज़ और संगीत से सजी सिनेमाई फ़िल्म।',
    description: 'Heartfelt cinematic wedding films with authentic vows, music, and family voices edited into a lasting heirloom.',
    descriptionHi: 'सच्चे संवाद, संगीत और परिवार की आवाज़ के साथ सिनेमाई वेडिंग फ़िल्में।',
    imageUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    ],
    sampleVideoUrl: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    iconName: 'Film',
    enabled: true,
    sortOrder: 4,
  },
  {
    id: 'srv-5',
    slug: 'traditional-videography',
    name: 'Traditional Videography',
    nameHi: 'ट्रेडिशनल वीडियोग्राफ़ी',
    shortDescription: 'Complete ceremony video so no blessing is missed.',
    shortDescriptionHi: 'हर रस्म और आशीर्वाद की पूर्ण वीडियो रिकॉर्डिंग।',
    description: 'Full-length documentation of ceremonies so no ritual, song, or elder blessing is ever missed.',
    descriptionHi: 'सभी रस्मों और आशीर्वादों की पूर्ण लंबाई की पारंपरिक वीडियो रिकॉर्डिंग।',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Video',
    enabled: true,
    sortOrder: 5,
  },
  {
    id: 'srv-6',
    slug: 'pre-wedding-photography',
    name: 'Pre-Wedding Photography',
    nameHi: 'प्री-वेडिंग फ़ोटोग्राफ़ी',
    shortDescription: 'Relaxed couple portraits in golden-hour light.',
    shortDescriptionHi: 'सुनहरी शाम में सहज और आत्मीय कपल पोर्ट्रेट।',
    description: 'Relaxed couple portraits at heritage spots in Gwalior or destination locations to build comfort before the wedding.',
    descriptionHi: 'ग्वालियर के ऐतिहासिक स्थलों या डेस्टिनेशन लोकेशन पर सहज कपल पोर्ट्रेट।',
    imageUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Sparkles',
    enabled: true,
    sortOrder: 6,
  },
  {
    id: 'srv-7',
    slug: 'pre-wedding-cinematography',
    name: 'Pre-Wedding Cinematography',
    nameHi: 'प्री-वेडिंग सिनेमैटोग्राफ़ी',
    shortDescription: 'Poetic short pre-wedding films before the big week.',
    shortDescriptionHi: 'शादी से पहले आपकी कहानी पर आधारित शॉर्ट फ़िल्म।',
    description: 'Short, poetic pre-wedding films crafted to reflect your personalities and share with loved ones.',
    descriptionHi: 'आपके व्यक्तित्व और कहानी को दर्शाती संक्षिप्त प्री-वेडिंग फ़िल्म।',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    ],
    sampleVideoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    iconName: 'Clapperboard',
    enabled: true,
    sortOrder: 7,
  },
  {
    id: 'srv-8',
    slug: 'drone-photography-videography',
    name: 'Drone Photography & Videography',
    nameHi: 'ड्रोन फ़ोटोग्राफ़ी और वीडियोग्राफ़ी',
    shortDescription: 'Aerial views of baraat processions and venues.',
    shortDescriptionHi: 'बारात और वेन्यू के भव्य एरियल दृश्य।',
    description: 'Sweeping aerial views of baraat processions and heritage venues, operated safely where permitted.',
    descriptionHi: 'बारात और वेन्यू के भव्य एरियल दृश्य (नियमानुसार अनुमति वाले क्षेत्रों में)।',
    imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Plane',
    enabled: true,
    sortOrder: 8,
  },
  {
    id: 'srv-9',
    slug: 'wedding-albums',
    name: 'Wedding Albums',
    nameHi: 'वेडिंग एल्बम',
    shortDescription: 'Handcrafted lay-flat albums built as heirlooms.',
    shortDescriptionHi: 'पीढ़ियों तक सहेजने योग्य प्रीमियम वेडिंग एल्बम।',
    description: 'Heirloom lay-flat printed albums with archival paper curated for generations of family to revisit.',
    descriptionHi: 'पीढ़ियों तक सहेजने योग्य प्रीमियम प्रिंटेड वेडिंग एल्बम।',
    imageUrl: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'BookOpen',
    enabled: true,
    sortOrder: 9,
  },
  {
    id: 'srv-10',
    slug: 'instagram-reels-highlights',
    name: 'Instagram Reels & Highlight Videos',
    nameHi: 'इंस्टाग्राम रील्स और हाइलाइट वीडियो',
    shortDescription: 'Quick-turnaround reels ready to share with family.',
    shortDescriptionHi: 'परिवार के साथ तुरंत साझा करने के लिए शॉर्ट रील्स।',
    description: 'Quick-turnaround vertical reels and teasers ready to share with friends and family right after the celebrations.',
    descriptionHi: 'परिवार और दोस्तों के साथ तुरंत साझा करने के लिए शॉर्ट रील्स और टीज़र।',
    imageUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
    samplePhotos: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=800&q=80',
    ],
    iconName: 'Smartphone',
    enabled: true,
    sortOrder: 10,
  },
];

export const seedPackages: WeddingPackage[] = [
  {
    id: 'pkg-silver',
    tier: 'Silver',
    name: 'Silver',
    nameHi: 'सिल्वर',
    tagline: 'Essential Coverage',
    taglineHi: 'आवश्यक कवरेज',
    description:
      'Ideal for intimate weddings and families seeking clean, heartfelt photography and traditional video.',
    descriptionHi:
      'छोटे या आत्मीय विवाह समारोहों के लिए उपयुक्त, जहाँ स्पष्ट फ़ोटोग्राफ़ी और पारंपरिक वीडियो की आवश्यकता हो।',
    inclusions: [
      'Basic wedding photography',
      'Traditional videography',
      'Edited digital photographs',
      'Essential event coverage',
    ],
    inclusionsHi: [
      'बेसिक वेडिंग फ़ोटोग्राफ़ी',
      'ट्रेडिशनल वीडियोग्राफ़ी',
      'एडिटेड डिजिटल फ़ोटोग्राफ़्स',
      'मुख्य कार्यक्रमों की कवरेज',
    ],
    highlighted: false,
    pricingLabel: 'Price on Enquiry',
    pricingLabelHi: 'पूछताछ पर मूल्य',
    sortOrder: 1,
  },
  {
    id: 'pkg-gold',
    tier: 'Gold',
    name: 'Gold',
    nameHi: 'गोल्ड',
    tagline: 'Popular Storytelling',
    taglineHi: 'सबसे लोकप्रिय पैकेज',
    description:
      'Our most chosen tier — balancing candid storytelling, family portraits, pre-wedding, and a cinematic film.',
    descriptionHi:
      'हमारा सबसे लोकप्रिय पैकेज — कैंडिड फ़ोटोग्राफ़ी, पारिवारिक पोर्ट्रेट, प्री-वेडिंग और सिनेमाई फ़िल्म का संतुलन।',
    inclusions: [
      'Candid photography',
      'Traditional photography',
      'Cinematic wedding film',
      'Pre-wedding shoot',
    ],
    inclusionsHi: [
      'कैंडिड फ़ोटोग्राफ़ी',
      'ट्रेडिशनल फ़ोटोग्राफ़ी',
      'सिनेमैटिक वेडिंग फ़िल्म',
      'प्री-वेडिंग शूट',
    ],
    highlighted: true,
    pricingLabel: 'Price on Enquiry',
    pricingLabelHi: 'पूछताछ पर मूल्य',
    sortOrder: 2,
  },
  {
    id: 'pkg-platinum',
    tier: 'Platinum',
    name: 'Platinum',
    nameHi: 'प्लैटिनम',
    tagline: 'Complete Celebration',
    taglineHi: 'संपूर्ण उत्सव कवरेज',
    description:
      'Designed for multi-day celebrations with aerial views, a handcrafted album, and social highlight reels.',
    descriptionHi:
      'कई दिनों के भव्य समारोहों के लिए, ड्रोन दृश्य, प्रीमियम एल्बम और हाइलाइट रील्स के साथ।',
    inclusions: [
      'Complete photography coverage',
      'Cinematography',
      'Drone coverage (where permitted)',
      'Pre-wedding shoot',
      'Premium wedding album',
      'Highlight reels',
    ],
    inclusionsHi: [
      'संपूर्ण फ़ोटोग्राफ़ी कवरेज',
      'सिनेमैटोग्राफ़ी',
      'ड्रोन कवरेज (जहाँ अनुमति हो)',
      'प्री-वेडिंग शूट',
      'प्रीमियम वेडिंग एल्बम',
      'हाइलाइट रील्स',
    ],
    highlighted: false,
    pricingLabel: 'Price on Enquiry',
    pricingLabelHi: 'पूछताछ पर मूल्य',
    sortOrder: 3,
  },
  {
    id: 'pkg-diamond',
    tier: 'Diamond',
    name: 'Diamond',
    nameHi: 'डायमंड',
    tagline: 'Luxury Heirloom Experience',
    taglineHi: 'लक्ज़री हेरिटेज अनुभव',
    description:
      'Full multi-crew photography and cinema unit covering every function from first ritual to grand reception.',
    descriptionHi:
      'पहली रस्म से लेकर भव्य रिसेप्शन तक हर पल को सहेजने के लिए पूर्ण फ़ोटोग्राफ़ी और सिनेमा टीम।',
    inclusions: [
      'Full photography team',
      'Multiple cinematographers',
      'Premium cinematic film',
      'Drone cinematography',
      'Pre-wedding shoot',
      'Premium albums',
      'Social media reels',
      'Complete event coverage',
    ],
    inclusionsHi: [
      'पूर्ण फ़ोटोग्राफ़ी टीम',
      'मल्टीपल सिनेमैटोग्राफ़र्स',
      'प्रीमियम सिनेमैटिक फ़िल्म',
      'ड्रोन सिनेमैटोग्राफ़ी',
      'प्री-वेडिंग शूट',
      'प्रीमियम एल्बम्स',
      'सोशल मीडिया रील्स',
      'संपूर्ण कार्यक्रम कवरेज',
    ],
    highlighted: false,
    pricingLabel: 'Price on Enquiry',
    pricingLabelHi: 'पूछताछ पर मूल्य',
    sortOrder: 4,
  },
];

export const seedStories: WeddingStory[] = [
  {
    id: 'story-1',
    slug: 'sample-heritage-wedding-gwalior',
    title: '[Sample] A Heritage Courtyard Wedding in Gwalior',
    titleHi: '[सैंपल] ग्वालियर के ऐतिहासिक प्रांगण में शाही विवाह',
    coupleName: '[Sample Couple 1]',
    location: 'Gwalior, Madhya Pradesh',
    locationHi: 'ग्वालियर, मध्य प्रदेश',
    category: 'wedding-photography',
    coverImageUrl:
      'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=1200&q=80',
    coverImageAlt: 'Indian bride and groom during traditional wedding ceremony',
    summary:
      'A two-day winter celebration filled with warm marigold tones, folk melodies, and quiet family blessings.',
    summaryHi:
      'गेंदे के फूलों की सजावट, लोक गीतों और परिवार के आशीर्वाद से सजा दो दिवसीय शीतकालीन विवाह।',
    storyText:
      'Placeholder wedding story: Set against sandstone arches in Gwalior, this celebration brought two families together over three heartfelt events — an intimate morning haldi, a musical sangeet evening under the stars, and traditional pheras at dusk. Our focus remained on unhurried portraits and genuine family interactions.',
    storyTextHi:
      'प्लेसहोल्डर वेडिंग कहानी: ग्वालियर की ऐतिहासिक वास्तुकला के बीच तीन आत्मीय कार्यक्रमों — सुबह की हल्दी, संगीत संध्या और गोधूलि बेला में पारंपरिक फेरों में दो परिवारों का मिलन।',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    behindTheScenesText:
      'Shot with natural dusk light and compact prime lenses to keep family rituals undisturbed.',
    behindTheScenesTextHi:
      'रस्मों की सहजता बनाए रखने के लिए प्राकृतिक रोशनी और शांत कैमरा सेटअप का उपयोग किया गया।',
    behindTheScenesImageUrl:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    featured: true,
    publishedAt: '2026-02-15',
    photos: [
      {
        id: 'p-101',
        url: 'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=1200&q=80',
        alt: 'Bride and groom smiling together during wedding rituals',
        sortOrder: 1,
      },
      {
        id: 'p-102',
        url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
        alt: 'Traditional bridal portrait in red and gold attire',
        sortOrder: 2,
      },
      {
        id: 'p-103',
        url: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=1200&q=80',
        alt: 'Close-up of traditional mehendi and wedding bangles',
        sortOrder: 3,
      },
      {
        id: 'p-104',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
        alt: 'Decorated floral mandap setting before the ceremony',
        sortOrder: 4,
      },
    ],
  },
  {
    id: 'story-2',
    slug: 'sample-palace-wedding-film',
    title: '[Sample] Vows & Echoes — A Cinematic Wedding Film',
    titleHi: '[सैंपल] वचन और भावनाएँ — एक सिनेमाई वेडिंग फ़िल्म',
    coupleName: '[Sample Couple 2]',
    location: 'City Centre, Gwalior',
    locationHi: 'सिटी सेंटर, ग्वालियर',
    category: 'wedding-films',
    coverImageUrl:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    coverImageAlt: 'Indian wedding couple framed in warm evening light',
    summary:
      'Recorded live family speeches and traditional shehnai woven into a timeless wedding highlight film.',
    summaryHi:
      'परिवार के भावुक संदेशों और पारंपरिक शहनाई की धुनों के साथ बनी एक यादगार वेडिंग फ़िल्म।',
    storyText:
      'Placeholder wedding film story: Rather than staging dramatic scenes, our cinema team focused on capturing the parents’ blessings, playful sangeet rehearsals, and the quiet calm right before the varmala.',
    storyTextHi:
      'प्लेसहोल्डर फ़िल्म कहानी: बनावटी दृश्यों के बजाय हमारी टीम ने माता-पिता के आशीर्वाद, संगीत की मस्ती और वरमाला से पहले के शांत पलों को कैद किया।',
    videoUrl: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
    featured: true,
    publishedAt: '2026-01-22',
    photos: [
      {
        id: 'p-201',
        url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
        alt: 'Couple portrait during evening reception',
        sortOrder: 1,
      },
      {
        id: 'p-202',
        url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
        alt: 'Wedding celebration lights and candid moment',
        sortOrder: 2,
      },
      {
        id: 'p-203',
        url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
        alt: 'Floral wedding decor details',
        sortOrder: 3,
      },
    ],
  },
  {
    id: 'story-3',
    slug: 'sample-pre-wedding-golden-hour',
    title: '[Sample] Golden Hour Pre-Wedding Portraits',
    titleHi: '[सैंपल] सुनहरी शाम में प्री-वेडिंग पोर्ट्रेट्स',
    coupleName: '[Sample Couple 3]',
    location: 'Mitawali & Gwalior Fort Outskirts',
    locationHi: 'मितावली और ग्वालियर किला परिसर',
    category: 'pre-wedding',
    coverImageUrl:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    coverImageAlt: 'Couple walking together at golden hour',
    summary:
      'An effortless sunrise and sunset session celebrating Gwalior’s timeless stone architecture.',
    summaryHi:
      'ग्वालियर की ऐतिहासिक पाषाण वास्तुकला के बीच सूर्योदय और सूर्यास्त के समय सहज कपल शूट।',
    storyText:
      'Placeholder pre-wedding story: Designed to help the couple feel comfortable in front of the camera before the wedding week begins, this relaxed session used natural morning light and minimal styling.',
    storyTextHi:
      'प्लेसहोल्डर प्री-वेडिंग कहानी: शादी से पहले कैमरे के साथ सहज होने के लिए प्राकृतिक रोशनी में एक शांत और सरल सेशन।',
    featured: true,
    publishedAt: '2026-01-08',
    photos: [
      {
        id: 'p-301',
        url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
        alt: 'Couple walking outdoors in warm sunlight',
        sortOrder: 1,
      },
      {
        id: 'p-302',
        url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
        alt: 'Romantic pre-wedding couple portrait',
        sortOrder: 2,
      },
    ],
  },
  {
    id: 'story-4',
    slug: 'sample-traditional-haldi-candid',
    title: '[Sample] Morning Haldi & Traditional Rituals',
    titleHi: '[सैंपल] सुबह की हल्दी और पारंपरिक रस्में',
    coupleName: '[Sample Couple 4]',
    location: 'Lashkar, Gwalior',
    locationHi: 'लश्कर, ग्वालियर',
    category: 'traditional-candid',
    coverImageUrl:
      'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=1200&q=80',
    coverImageAlt: 'Traditional Indian bridal mehendi and ceremony details',
    summary:
      'Vibrant turmeric traditions, playful cousins, and heartfelt candid laughter at a family home wedding.',
    summaryHi:
      'पारिवारिक घर में आयोजित हल्दी की रस्म, अपनों की हँसी और पारंपरिक रीति-रिवाजों की झलक।',
    storyText:
      'Placeholder traditional & candid story: Home weddings carry an unmatched warmth. From elders singing traditional banna-banni songs to candid laughter during haldi, every frame celebrates togetherness.',
    storyTextHi:
      'प्लेसहोल्डर कहानी: घर में होने वाली शादियों की आत्मीयता अनोखी होती है — पारंपरिक गीतों से लेकर हल्दी की मस्ती तक हर पल को सहेजा गया।',
    featured: false,
    publishedAt: '2025-12-18',
    photos: [
      {
        id: 'p-401',
        url: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=1200&q=80',
        alt: 'Mehendi details and traditional bangles',
        sortOrder: 1,
      },
      {
        id: 'p-402',
        url: 'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=1200&q=80',
        alt: 'Couple smiling during traditional ceremony',
        sortOrder: 2,
      },
    ],
  },
];

export const seedTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    clientName: '[Sample Client Family 1]',
    location: 'City Centre, Gwalior',
    quote:
      'Placeholder review: The team made our parents and elders feel completely comfortable throughout three busy wedding days. Looking at the photographs still brings tears of joy.',
    quoteHi:
      'प्लेसहोल्डर समीक्षा: पूरी टीम ने तीन दिनों के कार्यक्रम में हमारे माता-पिता और बुजुर्गों को बेहद सहज रखा। तस्वीरें देखकर आज भी खुशी के आँसू आ जाते हैं।',
    eventType: 'Wedding Photography & Film',
    enabled: true,
    sortOrder: 1,
  },
  {
    id: 'test-2',
    clientName: '[Sample Client Family 2]',
    location: 'Lashkar, Gwalior',
    quote:
      'Placeholder review: Simple communication, transparent package planning, and punctual delivery. Our wedding film felt deeply personal rather than overly staged.',
    quoteHi:
      'प्लेसहोल्डर समीक्षा: सरल संवाद, स्पष्ट पैकेज योजना और समय पर डिलीवरी। हमारी वेडिंग फ़िल्म बिल्कुल प्राकृतिक और आत्मीय लगी।',
    eventType: 'Gold Package',
    enabled: true,
    sortOrder: 2,
  },
  {
    id: 'test-3',
    clientName: '[Sample Client Family 3]',
    location: 'Jhansi Road, Gwalior',
    quote:
      'Placeholder review: From our pre-wedding shoot to the final printed album, everything was handled with warmth and care.',
    quoteHi:
      'प्लेसहोल्डर समीक्षा: प्री-वेडिंग शूट से लेकर अंतिम प्रिंटेड एल्बम तक, हर काम बेहद सलीके और अपनापन से किया गया।',
    eventType: 'Platinum Package',
    enabled: true,
    sortOrder: 3,
  },
];

export const seedAboutContent: AboutContent = {
  headline: 'About Us',
  headlineHi: 'हमारे बारे में',
  heroImageUrl:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80',
  tagline: '[Tagline placeholder] Calm, heartfelt wedding storytelling in Gwalior.',
  taglineHi: '[टैगलाइन प्लेसहोल्डर] ग्वालियर में सहज और आत्मीय वेडिंग स्टोरीटेलिंग।',
  whyTitle: 'Why We Love What We Do',
  whyTitleHi: 'हम यह काम क्यों करते हैं',
  whyBody:
    '[Placeholder] Long after the mandap flowers fade, photographs and films are what bring your family back to the warmth of those days. We focus on quiet glances, proud parents, and real laughter that feel honest every time you look back.',
  whyBodyHi:
    '[प्लेसहोल्डर] मंडप के फूल मुरझाने के बाद भी तस्वीरें और फ़िल्में परिवार को उन खूबसूरत दिनों की गर्माहट लौटाती हैं। हम सच्ची मुस्कान, माता-पिता के गर्व और अनकहे पलों को संजोते हैं।',
  storySlices: [
    {
      id: 'slice-1',
      title: 'How We Started',
      titleHi: 'हमारी शुरुआत',
      text: '[Agency story goes here — How we started] Born in Gwalior with a love for unhurried, family-centred photography, our small studio grew alongside local families who wanted memories without camera stress.',
      textHi: '[एजेंसी की कहानी — हमारी शुरुआत] ग्वालियर में सहज और पारिवारिक फ़ोटोग्राफ़ी के प्यार के साथ हमारी शुरुआत हुई, ताकि परिवार बिना किसी तनाव के हर रस्म का आनंद ले सकें।',
      imageUrl:
        'https://images.unsplash.com/photo-1610173827043-9db50e0d8ef9?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Wedding ritual captured gently during ceremony',
    },
    {
      id: 'slice-2',
      title: 'How We Work',
      titleHi: 'हमारी कार्यशैली',
      text: '[Agency story goes here — How we work] Before the wedding week begins, we sit with your family to understand every ritual and timing. On the day, we blend in quietly so elders and couples feel completely at ease.',
      textHi: '[एजेंसी की कहानी — कार्यशैली] शादी से पहले हम परिवार के साथ हर रस्म और समय की योजना समझते हैं, और समारोह में शांत रहकर सहजता से काम करते हैं।',
      imageUrl:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Couple walking calmly during golden hour portraits',
    },
    {
      id: 'slice-3',
      title: 'What We Promise',
      titleHi: 'हमारा वादा',
      text: '[Agency story goes here — What we promise] Clear package communication, warm natural colours that never look dated, and punctual delivery you can count on from enquiry to printed album.',
      textHi: '[एजेंसी की कहानी — हमारा वादा] स्पष्ट संवाद, सदाबहार प्राकृतिक रंग और पूछताछ से लेकर एल्बम डिलीवरी तक समयबद्ध सेवा।',
      imageUrl:
        'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=1000&q=80',
      imageAlt: 'Traditional mehendi and wedding keepsake details',
    },
  ],
  closingLine:
    '[Closing placeholder] Planning a celebration in Gwalior or nearby? Let us sit down over a cup of tea and plan your wedding story.',
  closingLineHi:
    '[समापन प्लेसहोल्डर] ग्वालियर या आसपास शादी की योजना बना रहे हैं? आइए, साथ बैठकर आपकी शादी की कहानी की योजना बनाएं।',
  storyParagraphs: [
    '[Placeholder Agency Story Paragraph 1] Based in Gwalior, Madhya Pradesh, our studio was founded with a simple belief: wedding photography should feel calm, respectful, and deeply personal to every family.',
    '[Placeholder Agency Story Paragraph 2] Weddings in our region bring together treasured customs, multi-generational warmth, and vibrant celebrations. Instead of turning your wedding into a noisy film set, we blend in quietly so you can live every moment fully.',
  ],
  storyParagraphsHi: [
    '[प्लेसहोल्डर स्टूडियो परिचय 1] ग्वालियर, मध्य प्रदेश में स्थित हमारे स्टूडियो की शुरुआत एक सरल विचार से हुई: वेडिंग फ़ोटोग्राफ़ी हर परिवार के लिए सहज, सम्मानजनक और आत्मीय होनी चाहिए।',
    '[प्लेसहोल्डर स्टूडियो परिचय 2] हमारे क्षेत्र की शादियाँ परंपराओं, अपनों के स्नेह और उत्सव का संगम होती हैं। हम बिना शोर या दखल के हर खास पल को संजोते हैं ताकि आप खुलकर हर रस्म का आनंद ले सकें।',
  ],
  approachTitle: 'Our Creative Approach',
  approachTitleHi: 'हमारी रचनात्मक कार्यशैली',
  approachPoints: [
    '[Placeholder] Candid moments — capturing genuine laughter and unscripted family warmth.',
    '[Placeholder] Cinematic storytelling — heartfelt films paced around real rituals and voices.',
    '[Placeholder] On-time delivery — clear timelines from sneak peeks to archival albums.',
    '[Placeholder] Respect for every ritual — blending in quietly with elders and sacred traditions.',
  ],
  approachPointsHi: [
    '[प्लेसहोल्डर] कैंडिड पल — सच्ची मुस्कान और परिवार के स्वाभाविक स्नेह को संजोना।',
    '[प्लेसहोल्डर] सिनेमाई कहानी — रस्मों और भावनाओं के साथ सजी आत्मीय फ़िल्में।',
    '[प्लेसहोल्डर] समय पर डिलीवरी — टीज़र से लेकर एल्बम तक स्पष्ट समयसीमा।',
    '[प्लेसहोल्डर] हर रस्म का सम्मान — बुजुर्गों और परंपराओं के प्रति संवेदनशील उपस्थिति।',
  ],
  experienceSummary:
    '[Placeholder Experience Note] Serving families across Gwalior, Morena, Shivpuri, Datia, Jhansi, and destination venues across India. Update exact years of experience and studio milestones via the Admin Dashboard.',
  experienceSummaryHi:
    '[प्लेसहोल्डर अनुभव नोट] ग्वालियर, मुरैना, शिवपुरी, दतिया, झाँसी और भारत के विभिन्न डेस्टिनेशन वेन्यू पर सेवाएँ। एडमिन डैशबोर्ड से सटीक अनुभव और विवरण अपडेट करें।',
  teamMembers: [
    {
      id: 'team-1',
      name: '[Lead Photographer — Name Placeholder]',
      role: 'Lead Storyteller & Photographer',
      roleHi: 'प्रमुख स्टोरीटेलर और फ़ोटोग्राफ़र',
      bio: 'Placeholder bio: Leads candid storytelling, couple direction, and editorial curation.',
      bioHi: 'प्लेसहोल्डर परिचय: कैंडिड स्टोरीटेलिंग और कपल पोर्ट्रेट का नेतृत्व।',
      photoUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'team-2',
      name: '[Lead Cinematographer — Name Placeholder]',
      role: 'Director of Wedding Films',
      roleHi: 'वेडिंग फ़िल्म निर्देशक',
      bio: 'Placeholder bio: Directs cinematic wedding films, audio storytelling, and aerial framing.',
      bioHi: 'प्लेसहोल्डर परिचय: सिनेमाई वेडिंग फ़िल्में, ऑडियो स्टोरीटेलिंग और एडिटिंग निर्देशन।',
      photoUrl:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'team-3',
      name: '[Post-Production Lead — Name Placeholder]',
      role: 'Editing & Album Curation',
      roleHi: 'एडिटिंग और एल्बम क्यूरेटर',
      bio: 'Placeholder bio: Oversees natural colour grading, archival prints, and timely delivery.',
      bioHi: 'प्लेसहोल्डर परिचय: कलर ग्रेडिंग, एल्बम डिज़ाइन और समय पर डिलीवरी।',
      photoUrl:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    },
  ],
};
