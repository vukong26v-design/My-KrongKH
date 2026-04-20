export const appModes = [
  {
    title: 'Education Mode',
    desc: 'រៀនភាសាខ្មែរ និងវប្បធម៌តាម AI tutor, quiz និង AR cultural cards.'
  },
  {
    title: 'Art Mode',
    desc: 'បង្កើត lyric video, logo Khmer motif និង storytelling scene ដោយ AI.'
  },
  {
    title: 'Community Mode',
    desc: 'បង្កើតក្រុមសិក្សា Startup Pods និង campaign Crowdfunding.'
  }
];

export const sections = [
  {
    id: 'auth',
    title: '1) Authentication & Identity',
    items: [
      'Kh-ID Blockchain Login (Wallet + DID)',
      'Biometric Access (Face/Fingerprint via LocalAuth)',
      'Multi-language onboarding (KM / EN / CN)'
    ]
  },
  {
    id: 'spaces',
    title: '2) Community Spaces (AR/VR)',
    items: [
      'Virtual Pagoda for cultural and spiritual talks',
      'Cyber Market for VR buy/sell stalls',
      'Future Café for networking and digital art showcases'
    ]
  },
  {
    id: 'translator',
    title: '3) AI Cultural Translator',
    items: [
      'Real-time chat translation Khmer ↔ English ↔ Global languages',
      'Cultural context mode for idioms and traditional sayings',
      'Voice-to-Voice translation workflow'
    ]
  },
  {
    id: 'studio',
    title: '4) Creative Studio',
    items: [
      'Lyric generator (Traditional instruments + EDM/Lo-Fi)',
      'Story builder (Khmer narration + watercolor frames)',
      'Logo & motif designer with Khmer visual language'
    ]
  },
  {
    id: 'empower',
    title: '5) Community Empowerment Tools',
    items: [
      'Startup Pods for idea incubation',
      'Crowdfunding integration for community-backed projects',
      'Skill Exchange marketplace for service swapping'
    ]
  },
  {
    id: 'uiux',
    title: '6) UI/UX Design',
    items: [
      'Cyberpunk + Glassmorphism interface system',
      'Khmer motifs in cards, dividers, and icon frames',
      'Adaptive layouts for mobile, tablet, and VR companion screens'
    ]
  }
];

export const localeText = {
  km: {
    title: 'KrongKH FutureLink',
    subtitle: 'Prototype ទម្រង់ជាក់ស្តែងសម្រាប់សហគមន៍វប្បធម៌ខ្មែរនៅអនាគត',
    connect: 'ភ្ជាប់ Kh-ID',
    biometric: 'សាកល្បង Biometric',
    translatorPlaceholder: 'វាយបញ្ចូលសារ... (ខ្មែរ / English / 中文)'
  },
  en: {
    title: 'KrongKH FutureLink',
    subtitle: 'A practical prototype for Khmer culture, creativity, and community',
    connect: 'Connect Kh-ID',
    biometric: 'Try Biometric',
    translatorPlaceholder: 'Type a message... (Khmer / English / Chinese)'
  },
  cn: {
    title: 'KrongKH FutureLink',
    subtitle: '融合高棉文化、创作与社区的未来原型',
    connect: '连接 Kh-ID',
    biometric: '生物识别',
    translatorPlaceholder: '输入消息... (高棉语 / 英语 / 中文)'
  }
};
