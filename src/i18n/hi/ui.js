// Hindi for the header, footer, page metadata and shared labels.
// Same shape as the English in src/data/; anything left out shows in English.
// Product, brand and farm names stay in English. Review: HINDI_REVIEW.md.

export const ui = {
  skipLink: 'मुख्य सामग्री पर जाएँ',
  openMenu: 'मेन्यू खोलें',
  closeMenu: 'मेन्यू बंद करें',
  home: 'होम',
  whatsapp: 'WhatsApp',
  visitWebsite: 'वेबसाइट देखें',
  illustrativePhoto: 'उदाहरण के लिए फ़ोटो, KVI का प्रोजेक्ट नहीं।',
  photoCredit: 'फ़ोटो सौजन्य',
  illustrativePhotos: 'उदाहरण के लिए फ़ोटो, KVI के फ़ार्म या प्रोजेक्ट नहीं।',
}

// The language switch, shown in the header on every page.
export const langSwitch = {
  toHindi: { label: 'हिंदी', aria: 'यह पेज हिंदी में पढ़ें' },
  toEnglish: { label: 'English', aria: 'Read this page in English' },
}

// Header links, in the same order as data/navigation.js.
export const primaryNav = [
  { label: 'हमारा फ़ार्म' },
  { label: 'हम कैसे काम करते हैं' },
  { label: 'प्रोडक्ट' },
  { label: 'प्रोजेक्ट' },
  { label: 'लेख' },
]
export const navCta = { label: 'हमसे बात करें' }

export const footerNav = [
  { label: 'होम' },
  { label: 'KVI के बारे में' },
  { label: 'हम कैसे काम करते हैं' },
  { label: 'प्रोजेक्ट' },
  { label: 'इनोवेशन' },
  { label: 'लेख' },
  { label: 'संपर्क' },
]

export const footer = {
  summary: 'KVI कैमूर, भारत की एक फ़ार्म कंपनी है। हम अपनी ज़मीन पर खेती करते हैं, फ़ार्म का ढाँचा बनाते हैं और उसे चलाने वाला सॉफ़्टवेयर लिखते हैं।',
  cta: 'हमसे बात करें',
  columns: { company: 'कंपनी', work: 'हमारा काम', farms: 'Kaimur Farms', products: 'प्रोडक्ट', contact: 'संपर्क' },
  farms: [{ label: 'Madurna' }, { label: 'Dhangarha' }, { label: 'Kamta' }, { label: 'Betari' }],
  allProducts: 'सभी प्रोडक्ट',
  photoNote:
    'जिन फ़ोटो के नीचे Kaimur Farms लिखा है, वे KVI के अपने हैं, हमारे Madurna और Dhangarha फ़ार्म से। बाक़ी फ़ोटो और साइट प्लान उदाहरण के लिए हैं, वे KVI के प्रोजेक्ट नहीं दिखाते।',
  legal: [{ label: 'प्राइवेसी' }, { label: 'शर्तें' }, { label: 'फ़ोटो सौजन्य' }],
}

export const registrationText = {
  footerStatus: 'उद्यम रजिस्टर्ड उद्यम',
  footerAuthority: 'सूक्ष्म, लघु एवं मध्यम उद्यम मंत्रालय, भारत सरकार के तहत रजिस्टर्ड।',
  footerLine: 'GST रजिस्टर्ड · बिहार, भारत',
}

export const company = {
  origin: 'कैमूर',
  region: 'भारत',
}

// Project statuses (data/projects.js).
export const statuses = {
  operational: { label: 'चालू', meaning: 'आज काम कर रहा है' },
  development: { label: 'काम जारी', meaning: 'काम चल रहा है, अभी पूरा नहीं' },
  planned: { label: 'योजना में', meaning: 'तय दिशा, काम अभी शुरू नहीं' },
  research: { label: 'अध्ययन में', meaning: 'कोई वादा करने से पहले अध्ययन' },
}

// Product statuses (data/products.js).
export const statusLabels = { live: 'चालू', beta: 'बीटा', soon: 'जल्द आ रहा है', development: 'बन रहा है' }

export const notFound = {
  title: 'पेज नहीं मिला।',
  lead: 'हमारी साइट पर यह पता मौजूद नहीं है। हो सकता है पेज कहीं और चला गया हो।',
  cta: 'होम पेज पर जाएँ',
}

// Page metadata for the Hindi pages (data/seo.js).
export const seo = {
  home: {
    title: 'कैमूर, भारत की एक फ़ार्म कंपनी',
    description:
      'KVI कैमूर, भारत की एक फ़ार्म कंपनी है। हम अपनी ज़मीन पर खेती करते हैं, फ़ार्म का ढाँचा बनाते हैं और उसे चलाने वाला सॉफ़्टवेयर लिखते हैं, फिर जो काम करता है उसे दूसरे फ़ार्म और कारोबारों तक पहुँचाते हैं।',
  },
  rice: {
    title: 'KVI Greens का मोकरी गोविंदभोग चावल',
    description:
      'मोकरी गोविंदभोग चावल KVI Greens का छोटे दाने वाला ख़ुशबूदार चावल है, जो मोकरी, कैमूर, भारत में उगता है। अभी लॉन्च से पहले का दौर है, 500 ग्राम और 1 किलो के पैक आएँगे।',
  },
  products: {
    title: 'सॉफ़्टवेयर प्रोडक्ट',
    description:
      'KVI Tech के सॉफ़्टवेयर: खेती के लिए FarmGrid, रेस्टोरेंट के लिए DineGrid, और बिलिंग, स्कूल-कॉलेज, ईंट भट्ठा, सरकारी ठेकेदारों और इंटीरियर डिज़ाइन के लिए प्रोडक्ट।',
  },
  contact: {
    title: 'संपर्क',
    description:
      'खेती में साझेदारी, फ़ार्म डेवलपमेंट, सॉफ़्टवेयर, इंफ़्रास्ट्रक्चर प्रोजेक्ट या प्रोडक्ट साझेदारी के लिए KV Innovations से संपर्क करें।',
  },
}
