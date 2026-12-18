// Hindi for the contact page and form: data/content.js `contactPage` and
// `contactForm`, and data/contact.js enquiry types.
// Same shape as the English; anything left out shows in English.

import { company } from '../../../data/company.js'
import { deliversDirectly } from '../../../lib/submitContact.js'

export const contactPage = {
  title: 'हमसे बात करें।',
  lead: 'अपनी ज़मीन, फ़ार्म, प्रोजेक्ट या आइडिया के बारे में बताइए, हम ईमेल या फ़ोन से जवाब देंगे।',
  email: 'ईमेल',
  phone: 'फ़ोन और WhatsApp',
  companyLabel: 'कंपनी',
}

export const contactForm = {
  formLabel: 'पूछताछ फ़ॉर्म',
  type: 'पूछताछ का विषय',
  name: 'नाम',
  email: 'ईमेल',
  phone: 'फ़ोन (ज़रूरी नहीं)',
  organisation: 'संस्था या फ़ार्म (ज़रूरी नहीं)',
  message: 'संदेश',
  productMessage: (name) => `मुझे ${name} के बारे में और जानना है।`,
  errors: {
    name: 'अपना नाम लिखें।',
    email: 'अपना ईमेल लिखें।',
    emailInvalid: 'सही ईमेल पता लिखें।',
    message: 'थोड़ा और विस्तार से लिखें (कम से कम 10 अक्षर)।',
  },
  submit: 'पूछताछ भेजें',
  submitting: 'भेजा जा रहा है…',
  failed: `पूछताछ नहीं भेजी जा सकी। फिर से कोशिश करें, या हमें ${company.email} पर ईमेल करें।`,
  sentTitle: 'आपकी पूछताछ भेज दी गई है।',
  sentBody: (email) => `हम ${email} पर जवाब देंगे।`,
  draftTitle: 'एक क़दम और: इसे अपने ईमेल ऐप से भेजें।',
  draftBody: `आपका संदेश ${company.email} के लिए ईमेल के रूप में तैयार है। इसे अपने ईमेल ऐप में खोलें और भेजें दबाएँ। आप हमें फ़ोन या WhatsApp पर भी संपर्क कर सकते हैं।`,
  openEmail: 'ईमेल ऐप में खोलें',
  whatsappInstead: 'इसके बजाय WhatsApp',
  deliveryNote: deliversDirectly
    ? `आपकी पूछताछ KVI टीम को ${company.email} पर भेजी जाती है। हम ईमेल या फ़ोन से जवाब देते हैं।`
    : `भेजने पर आपकी पूछताछ आपके ईमेल ऐप में ${company.email} के लिए ईमेल के रूप में तैयार होती है। उसे भेजने के लिए वहाँ भेजें दबाएँ। हम ईमेल या फ़ोन से जवाब देते हैं।`,
}

// Enquiry type labels, in the order of data/contact.js.
export const enquiryTypes = [
  { label: 'आम पूछताछ' },
  { label: 'खेती में साझेदारी' },
  { label: 'फ़ार्म डेवलपमेंट' },
  { label: 'टेक्नोलॉजी और सॉफ़्टवेयर' },
  { label: 'इंफ़्रास्ट्रक्चर प्रोजेक्ट' },
  { label: 'प्रोडक्ट साझेदारी' },
  { label: 'नौकरी' },
]
