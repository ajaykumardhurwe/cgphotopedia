import { createContext, useContext } from 'react';

export type Lang = 'en' | 'hi';

// [english, hindi]
const dict = {
  // Nav
  home: ['Home', 'होम'],
  work: ['Our Work', 'हमारा काम'],
  post: ['Post', 'पोस्ट'],
  posts: ['Community Board', 'कम्युनिटी बोर्ड'],
  services: ['Services', 'सेवाएँ'],
  more: ['More', 'और'],
  explore: ['Explore', 'एक्सप्लोर करें'],

  // Home
  heroTitle: ['Every frame, a story worth keeping', 'हर फ्रेम, एक कहानी जो सदा रहे'],
  heroTag: ['Chhattisgarh', 'छत्तीसगढ़'],
  districts: ['Districts', 'जिले'],
  eventsShot: ['Events shot', 'इवेंट शूट'],
  avgRating: ['Avg rating', 'औसत रेटिंग'],
  findEditor: ['Find Editors', 'एडिटर खोजें'],
  findEditorDesc: ['Photo & video editors near you, district-wise', 'आपके जिले के फोटो और वीडियो एडिटर'],
  cameraRent: ['Camera on Rent', 'कैमरा किराए पर'],
  cameraRentDesc: ['Sony cameras & lenses at market rates', 'सोनी कैमरे और लेंस बाज़ार भाव पर'],
  workDesc: ['Photo stories and film reels from real shoots', 'असली शूट की फोटो कहानियाँ और फिल्म रील'],
  postDesc: ['Request a service or offer yours, district-wise', 'सेवा माँगें या बताएं, जिलेवार'],
  servicesDesc: ['Photography & cinematography plans in 3 levels', '3 लेवल में फोटोग्राफी और सिनेमैटोग्राफी प्लान'],
  moreDesc: ['About, FAQ, contact details and settings', 'अबाउट, सवाल-जवाब, संपर्क और सेटिंग्स'],
  photographerCta: ['Are you a photographer?', 'क्या आप फोटोग्राफर हैं?'],
  photographerCtaSub: ['Post your services for your district, free.', 'अपने जिले के लिए मुफ्त में अपनी सेवा पोस्ट करें।'],
  getStarted: ['Get started', 'शुरू करें'],

  // Work
  workTitle: ['Our Work', 'हमारा काम'],
  workSub: ['Recent weddings, films and reels across Chhattisgarh.', 'छत्तीसगढ़ भर की हाल की शादियाँ, फिल्में और रील।'],
  allTypes: ['All', 'सभी'],
  photo: ['Photo', 'फोटो'],
  video: ['Video', 'वीडियो'],
  cinematic: ['Cinematic', 'सिनेमैटिक'],
  candid: ['Candid', 'कैंडिड'],
  allDistricts: ['All districts', 'सभी जिले'],

  // Post
  postTitle: ['Post', 'पोस्ट करें'],
  postSub: ['Ask for a photography service, or offer yours — visible district-wise.', 'फोटोग्राफी सेवा माँगें या अपनी सेवा बताएं — जिलेवार दिखेगा।'],
  iNeed: ['I need a service', 'मुझे सेवा चाहिए'],
  iOffer: ['I offer a service', 'मैं सेवा देता/देती हूँ'],
  yourName: ['Your name', 'आपका नाम'],
  waNumber: ['WhatsApp number', 'व्हाट्सऐप नंबर'],
  phonePh: ['10-digit mobile', '10 अंकों का मोबाइल'],
  district: ['District', 'जिला'],
  select: ['Select', 'चुनें'],
  category: ['Category', 'श्रेणी'],
  whatNeed: ['What do you need?', 'आपको क्या चाहिए?'],
  whatOffer: ['What do you offer?', 'आप क्या देते/देती हैं?'],
  publish: ['Publish post', 'पोस्ट करें'],
  saving: ['Saving...', 'सेव हो रहा है...'],
  posted: ['Posted!', 'पोस्ट हो गया!'],
  postedMsg: ['Your post has been saved and will show up in your district soon.', 'आपकी पोस्ट सेव हो गई है और जल्द आपके जिले में दिखेगी।'],
  sheetFailNote: ['Saved to the app, but the Google Sheet could not be reached. The owner may need to re-publish the sheet\'s Apps Script with access set to "Anyone".', 'ऐप में सेव हो गया, पर गूगल शीट तक नहीं पहुँच पाया। शीट के ऐप्स स्क्रिप्ट को "Anyone" एक्सेस के साथ दोबारा पब्लिश करना होगा।'],
  viewAllPosts: ['View all posts', 'सभी पोस्ट देखें'],
  writeAnother: ['Write another post', 'और पोस्ट लिखें'],
  postFail: ['Could not save your post. Please try again.', 'आपकी पोस्ट सेव नहीं हो सकी। दोबारा कोशिश करें।'],
  postFooter: ['Posts are saved district-wise and appear on the community board.', 'पोस्ट जिलेवार सेव होती हैं और कम्युनिटी बोर्ड पर दिखती हैं।'],
  reqPh: ['e.g. Need a wedding photographer for 2 days in December...', 'जैसे: दिसंबर में 2 दिन के लिए वेडिंग फोटोग्राफर चाहिए...'],
  offPh: ['e.g. Candid wedding photography with drone, 5 years experience...', 'जैसे: कैंडिड वेडिंग फोटोग्राफी, ड्रोन के साथ, 5 साल का अनुभव...'],

  // Board
  boardTitle: ['Community Board', 'कम्युनिटी बोर्ड'],
  boardSub: ['Live posts from across Chhattisgarh.', 'छत्तीसगढ़ भर की लाइव पोस्ट।'],
  search: ['Search posts...', 'पोस्ट खोजें...'],
  needed: ['Service needed', 'सेवा चाहिए'],
  offered: ['Service offered', 'सेवा दी जाती है'],
  reply: ['Reply on WhatsApp', 'व्हाट्सऐप पर जवाब दें'],
  noPosts: ['No posts here yet. Be the first to post!', 'यहाँ अभी कोई पोस्ट नहीं है। पहली पोस्ट आप करें!'],
  loadFail: ["Couldn't load posts", 'पोस्ट लोड नहीं हो सकीं'],
  loadFailSub: ['Check your connection and try again.', 'कनेक्शन जाँचें और दोबारा कोशिश करें।'],
  retry: ['Retry', 'फिर कोशिश करें'],

  // Services
  servicesTitle: ['Services', 'सेवाएँ'],
  servicesSub: ['Photography & cinematography plans in three levels — details fetched automatically per plan.', 'तीन लेवल के फोटोग्राफी और सिनेमैटोग्राफी प्लान — हर प्लान की पूरी जानकारी।'],
  downloadPdf: ['Download PDF', 'पीडीएफ डाउनलोड करें'],
  bookWa: ['Book on WhatsApp', 'व्हाट्सऐप पर बुक करें'],
  details: ['View plan details', 'प्लान डिटेल देखें'],
  noPlans: ['No plans match these filters.', 'इन फ़िल्टरों से कोई प्लान नहीं मिला।'],
  photography: ['Photography', 'फोटोग्राफी'],
  cinematography: ['Cinematography', 'सिनेमैटोग्राफी'],
  basic: ['Basic', 'बेसिक'],
  premium: ['Premium', 'प्रीमियम'],
  elite: ['Elite', 'एलीट'],
  allLevels: ['All levels', 'सभी लेवल'],

  // More
  moreTitle: ['More', 'और'],
  moreSub: ['Everything else, in one place.', 'बाकी सब कुछ, एक जगह।'],
  getInTouch: ['Get in touch', 'संपर्क करें'],
  replySoon: ['We reply within a few hours.', 'हम कुछ घंटों में जवाब देते हैं।'],
  chatWa: ['Chat on WhatsApp', 'व्हाट्सऐप पर बात करें'],
  appearance: ['Appearance', 'दिखावट'],
  lightMode: ['Light mode', 'लाइट मोड'],
  darkMode: ['Dark mode', 'डार्क मोड'],
  themeNow: ['Currently using', 'अभी चालू है'],
  themeTap: ['theme — tap to switch', 'थीम — बदलने के लिए दबाएँ'],
  pages: ['Pages', 'पेज'],
  about: ['About cgphotopedia', 'cgphotopedia के बारे में'],
  aboutDesc: ['Who we are and what we do', 'हम कौन हैं और क्या करते हैं'],
  faq: ['FAQ', 'सवाल-जवाब'],
  faqDesc: ['Booking, pricing and delivery questions', 'बुकिंग, कीमत और डिलीवरी के सवाल'],
  terms: ['Terms of Service', 'सेवा की शर्तें'],
  termsDesc: ['The fine print', 'विस्तृत जानकारी'],
  privacy: ['Privacy Policy', 'प्राइवेसी पॉलिसी'],
  privacyDesc: ['How your data is handled', 'आपका डेटा कैसे सुरक्षित है'],
  editors: ['Find Editors', 'एडिटर खोजें'],
  cameraRentMore: ['Camera on Rent', 'कैमरा किराए पर'],
  madeWith: ['Made with care in Chhattisgarh', 'छत्तीसगढ़ में प्यार से बनाया गया'],

  // Editors
  editorsTitle: ['Find Editors', 'एडिटर खोजें'],
  editorsSub: ['Photo & video editors across Chhattisgarh. Register as one, or connect directly.', 'छत्तीसगढ़ भर के फोटो और वीडियो एडिटर। रजिस्टर करें या सीधे जुड़ें।'],
  registerEditor: ['Register as Editor', 'एडिटर के रूप में जोड़ें'],
  editName: ['Name', 'नाम'],
  mobile: ['Mobile number', 'मोबाइल नंबर'],
  email: ['Email', 'ईमेल'],
  instaId: ['Instagram ID', 'इंस्टाग्राम आईडी'],
  youtube: ['YouTube link', 'यूट्यूब लिंक'],
  fbId: ['Facebook ID', 'फेसबुक आईडी'],
  whatsapp: ['WhatsApp number', 'व्हाट्सऐप नंबर'],
  editorType: ['Editor type', 'एडिटर का प्रकार'],
  photoEditor: ['Photo editor', 'फोटो एडिटर'],
  videoEditor: ['Video editor', 'वीडियो एडिटर'],
  bothEditor: ['Photo + Video', 'फोटो + वीडियो'],
  optional: ['optional', 'वैकल्पिक'],
  submit: ['Submit', 'जमा करें'],
  registered: ['Registered!', 'जुड़ गया!'],
  registeredMsg: ['You are now listed in the editors directory for your district.', 'अब आप अपने जिले के एडिटर डायरेक्टरी में दिखेंगे।'],
  connectWa: ['WhatsApp', 'व्हाट्सऐप'],
  noEditors: ['No editors listed here yet.', 'यहाँ अभी कोई एडिटर नहीं है।'],

  // Camera rent
  rentTitle: ['Camera on Rent', 'कैमरा किराए पर'],
  rentSub: ['Sony cameras, lenses and accessories at market-standard rates. WhatsApp to book.', 'सोनी कैमरे, लेंस और एक्सेसरीज़ बाज़ार भाव पर। बुक करने के लिए व्हाट्सऐप करें।'],
  perDay: ['/day', '/दिन'],
  rentNote: ['Prices are indicative market rates. Security deposit and ID proof required.', 'कीमतें बाज़ार अनुसार हैं। सिक्योरिटी जमा और आईडी प्रमाण ज़रूरी है।'],

  // Photographers
  photographers: ['Our Photographers', 'हमारे फोटोग्राफर'],
  photographersSub: ['Photographers across Chhattisgarh. Register as one, or connect directly.', 'छत्तीसगढ़ भर के फोटोग्राफर। रजिस्टर करें या सीधे जुड़ें।'],
  registerPhotographer: ['Register as Photographer', 'फोटोग्राफर के रूप में जोड़ें'],
  studio: ['Studio / business name', 'स्टूडियो / व्यापार का नाम'],
  noPhotographers: ['No photographers listed here yet.', 'यहाँ अभी कोई फोटोग्राफर नहीं है।'],
  photographerReg: ['Register as Photographer', 'फोटोग्राफर के रूप में जोड़ें'],

  // Short films
  shortFilms: ['CG Short Film Series', 'सीजी शॉर्ट फिल्म सीरीज़'],
  shortFilmsSub: ['Short films and reels by CG creators. Watch, and submit yours.', 'छत्तीसगढ़ के क्रिएटर की शॉर्ट फिल्में और रील। देखें और अपनी भेजें।'],
  submitFilm: ['Submit your film', 'अपनी फिल्म भेजें'],
  filmTitle: ['Film / reel title', 'फिल्म / रील का नाम'],
  creator: ['Creator name', 'क्रिएटर का नाम'],
  videoLink: ['YouTube or Instagram link', 'यूट्यूब या इंस्टाग्राम लिंक'],
  linkPh: ['https://youtube.com/... or https://instagram.com/reel/...', 'https://youtube.com/... या https://instagram.com/reel/...'],
  description: ['Description', 'विवरण'],
  filmPosted: ['Submitted!', 'भेज दिया!'],
  filmPostedMsg: ['Your film is now live in the CG Short Film Series.', 'आपकी फिल्म अब सीजी शॉर्ट फिल्म सीरीज़ में दिख रही है।'],
  invalidLink: ['Please paste a valid YouTube or Instagram link.', 'कृपया सही यूट्यूब या इंस्टाग्राम लिंक चिपकाएँ।'],
  noFilms: ['No films here yet. Submit the first one!', 'यहाँ अभी कोई फिल्म नहीं है। पहली फिल्म आप भेजें!'],
  by: ['by', 'द्वारा'],
  watchFail: ['Open the original link', 'मूल लिंक खोलें'],
  latestPosts: ['Latest posts', 'ताज़ा पोस्ट'],
  boardCardDesc: ['See what people need & offer, live', 'देखें लोग क्या चाहते और पेश करते हैं, लाइव'],
} as const;

export type TKey = keyof typeof dict;

export const LangContext = createContext<{ lang: Lang }>({ lang: 'en' });

export function useLang() {
  const { lang } = useContext(LangContext);
  return {
    lang,
    setLang: (l: Lang) => {
      localStorage.setItem('cgp-lang', l);
      window.dispatchEvent(new CustomEvent('cgp-lang', { detail: l }));
    },
    t: (key: TKey): string => {
      const entry = dict[key];
      return entry ? entry[lang === 'hi' ? 1 : 0] : key;
    },
  };
}
