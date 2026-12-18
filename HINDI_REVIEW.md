# Hindi review

The Hindi pages at /hi, /hi/products, /hi/products/<product>,
/hi/greens/mokari-gobindbhog-rice and /hi/contact read their text from
`src/i18n/hi/`. This file lists every Hindi string beside its English, for a
native speaker to check. It is generated: after changing a Hindi file, ask for
it to be generated again rather than editing it by hand.

**How to correct a line:** find it under its file below, change the Hindi in
that file (same place, same quotes), and keep the English untouched. A Hindi
string that is removed falls back to English on the page; nothing breaks.

## Choices to confirm

- **Style:** plain everyday Hindi, as people speak it, with common English
  words kept where they are what people say (फ़ार्म, सॉफ़्टवेयर, प्रोडक्ट, डेमो, बिल, GST).
- **Kept in English letters:** product names (FarmGrid, DineGrid and the rest),
  KVI, KVI Greens / Tech / Infra, KV Innovations, WhatsApp, and the farm names
  **Madurna, Dhangarha, Kamta and Betari**. I was not sure of the farms' Hindi
  spelling. If you want them in Devanagari, give the spellings and they will be
  changed everywhere.
- **Written in Hindi:** कैमूर, भभुआ, मोकरी, and the rice as
  **मोकरी गोविंदभोग चावल**. Please confirm this is how the pack and your
  customers name it.
- **Brick-kiln stages** use the trade words पथाई, भराई, जलाई, निकासी.
- **"Live" product status** is चालू; "In Development" is काम जारी.
- **Not translated:** photo credits and licences, place names on the 3D map,
  the registration details on /about, and pages that have no Hindi version yet.
- **Dates and numbers** are copied from the English; check that each Hindi date
  matches.
- WhatsApp messages sent from Hindi pages are in Hindi (product demo and rice
  pre-order). Your team will receive them in Hindi.

## Header, footer and shared

File: `src/i18n/hi/ui.js`

| Where | English | Hindi |
|---|---|---|
| ui.skipLink | Skip to content | मुख्य सामग्री पर जाएँ |
| ui.openMenu | Open menu | मेन्यू खोलें |
| ui.closeMenu | Close menu | मेन्यू बंद करें |
| ui.home | Home | होम |
| ui.whatsapp | WhatsApp | WhatsApp |
| ui.visitWebsite | Visit website | वेबसाइट देखें |
| ui.illustrativePhoto | Illustrative photograph, not a KVI project. | उदाहरण के लिए फ़ोटो, KVI का प्रोजेक्ट नहीं। |
| ui.photoCredit | Photo credit | फ़ोटो सौजन्य |
| ui.illustrativePhotos | Illustrative photographs, not KVI farms or projects. | उदाहरण के लिए फ़ोटो, KVI के फ़ार्म या प्रोजेक्ट नहीं। |
| langSwitch.toHindi.label |  | हिंदी |
| langSwitch.toHindi.aria |  | यह पेज हिंदी में पढ़ें |
| langSwitch.toEnglish.label |  | English |
| langSwitch.toEnglish.aria |  | Read this page in English |
| primaryNav[0].label | Our farm | हमारा फ़ार्म |
| primaryNav[1].label | How we work | हम कैसे काम करते हैं |
| primaryNav[2].label | Products | प्रोडक्ट |
| primaryNav[3].label | Projects | प्रोजेक्ट |
| primaryNav[4].label | Insights | लेख |
| navCta.label | Talk to us | हमसे बात करें |
| footerNav[0].label | Home | होम |
| footerNav[1].label | About KVI | KVI के बारे में |
| footerNav[2].label | How we work | हम कैसे काम करते हैं |
| footerNav[3].label | Projects | प्रोजेक्ट |
| footerNav[4].label | Innovation | इनोवेशन |
| footerNav[5].label | Insights | लेख |
| footerNav[6].label | Contact | संपर्क |
| footer.summary | KVI is a farm company from Kaimur. We grow, build what the farm needs, and write the software that runs it. | KVI कैमूर, भारत की एक फ़ार्म कंपनी है। हम अपनी ज़मीन पर खेती करते हैं, फ़ार्म का ढाँचा बनाते हैं और उसे चलाने वाला सॉफ़्टवेयर लिखते हैं। |
| footer.cta | Talk to us | हमसे बात करें |
| footer.columns.company | Company | कंपनी |
| footer.columns.work | Our work | हमारा काम |
| footer.columns.farms | Kaimur Farms | Kaimur Farms |
| footer.columns.products | Products | प्रोडक्ट |
| footer.columns.contact | Contact | संपर्क |
| footer.farms[0].label | Madurna | Madurna |
| footer.farms[1].label | Dhangarha | Dhangarha |
| footer.farms[2].label | Kamta | Kamta |
| footer.farms[3].label | Betari | Betari |
| footer.allProducts | All products | सभी प्रोडक्ट |
| footer.photoNote | Photographs captioned Kaimur Farms are KVI’s own, from our farms at Madurna and Dhangarha. Other photographs and site plans are illustrative and do not depict KVI projects. | जिन फ़ोटो के नीचे Kaimur Farms लिखा है, वे KVI के अपने हैं, हमारे Madurna और Dhangarha फ़ार्म से। बाक़ी फ़ोटो और साइट प्लान उदाहरण के लिए हैं, वे KVI के प्रोजेक्ट नहीं दिखाते। |
| footer.legal[0].label | Privacy | प्राइवेसी |
| footer.legal[1].label | Terms | शर्तें |
| footer.legal[2].label | Credits | फ़ोटो सौजन्य |
| registrationText.footerStatus | Udyam Registered Enterprise | उद्यम रजिस्टर्ड उद्यम |
| registrationText.footerAuthority | Registered under the Ministry of Micro, Small and Medium Enterprises, Government of India. | सूक्ष्म, लघु एवं मध्यम उद्यम मंत्रालय, भारत सरकार के तहत रजिस्टर्ड। |
| registrationText.footerLine | GST Registered · Bihar, India | GST रजिस्टर्ड · बिहार, भारत |
| company.origin | Kaimur | कैमूर |
| company.region | India | भारत |
| statuses.operational.label | Operational | चालू |
| statuses.operational.meaning | Running today | आज काम कर रहा है |
| statuses.development.label | In Development | काम जारी |
| statuses.development.meaning | Work under way, not yet complete | काम चल रहा है, अभी पूरा नहीं |
| statuses.planned.label | Planned | योजना में |
| statuses.planned.meaning | A stated direction, not yet started | तय दिशा, काम अभी शुरू नहीं |
| statuses.research.label | Research | अध्ययन में |
| statuses.research.meaning | Being studied before any commitment | कोई वादा करने से पहले अध्ययन |
| statusLabels.live | Live | चालू |
| statusLabels.beta | Beta | बीटा |
| statusLabels.soon | Coming soon | जल्द आ रहा है |
| statusLabels.development | In development | बन रहा है |
| notFound.title | Page not found. | पेज नहीं मिला। |
| notFound.lead | This address does not exist on our site. It may have moved. | हमारी साइट पर यह पता मौजूद नहीं है। हो सकता है पेज कहीं और चला गया हो। |
| notFound.cta | Go to the homepage | होम पेज पर जाएँ |
| seo.home.title |  | कैमूर, भारत की एक फ़ार्म कंपनी |
| seo.home.description | KVI is a farm company from Kaimur, India. We grow on our own land, build farm infrastructure and write the software that runs it, then offer what works to other farms and businesses. | KVI कैमूर, भारत की एक फ़ार्म कंपनी है। हम अपनी ज़मीन पर खेती करते हैं, फ़ार्म का ढाँचा बनाते हैं और उसे चलाने वाला सॉफ़्टवेयर लिखते हैं, फिर जो काम करता है उसे दूसरे फ़ार्म और कारोबारों तक पहुँचाते हैं। |
| seo.rice.title | Mokari Gobindbhog Rice from KVI Greens | KVI Greens का मोकरी गोविंदभोग चावल |
| seo.rice.description | Mokari Gobindbhog Rice is a short-grain aromatic rice from KVI Greens, grown in Mokari, Kaimur, India. In pre-launch, with 500 g and 1 kg packs planned. | मोकरी गोविंदभोग चावल KVI Greens का छोटे दाने वाला ख़ुशबूदार चावल है, जो मोकरी, कैमूर, भारत में उगता है। अभी लॉन्च से पहले का दौर है, 500 ग्राम और 1 किलो के पैक आएँगे। |
| seo.products.title | Software Products | सॉफ़्टवेयर प्रोडक्ट |
| seo.products.description | The KVI Tech software portfolio: FarmGrid for farm operations, DineGrid for restaurants, and products for billing, schools and colleges, brick kilns, civil contractors, interior design and family finance. | KVI Tech के सॉफ़्टवेयर: खेती के लिए FarmGrid, रेस्टोरेंट के लिए DineGrid, और बिलिंग, स्कूल-कॉलेज, ईंट भट्ठा, सरकारी ठेकेदारों और इंटीरियर डिज़ाइन के लिए प्रोडक्ट। |
| seo.contact.title | Contact | संपर्क |
| seo.contact.description | Contact Kaimur Valley Innovations about agricultural partnerships, farm development, technology solutions, infrastructure projects or product partnerships. | खेती में साझेदारी, फ़ार्म डेवलपमेंट, सॉफ़्टवेयर, इंफ़्रास्ट्रक्चर प्रोजेक्ट या प्रोडक्ट साझेदारी के लिए KV Innovations से संपर्क करें। |

## Home page

File: `src/i18n/hi/home.js`

| Where | English | Hindi |
|---|---|---|
| home.audience.title | What brings you here? | आप किस काम से आए हैं? |
| home.audience.options[0].label | I run a farm | मेरा फ़ार्म है |
| home.audience.options[0].note | FarmGrid | FarmGrid |
| home.audience.options[0].also.label | or partner with KVI Greens | या KVI Greens के साथ साझेदारी |
| home.audience.options[1].label | I run a business | मेरा कारोबार है |
| home.audience.options[1].note | Our software | हमारे सॉफ़्टवेयर |
| home.audience.options[2].label | I want to buy produce | मुझे अनाज-उपज ख़रीदनी है |
| home.audience.options[2].note | Mokari Gobindbhog Rice | मोकरी गोविंदभोग चावल |
| home.audience.options[3].label | I want to work with KVI | मुझे KVI के साथ काम करना है |
| home.audience.options[3].note | Partner or get in touch | साझेदारी या बातचीत |
| home.hero.eyebrow | A farm company · Kaimur, India | एक फ़ार्म कंपनी · कैमूर, भारत |
| home.hero.titleLines | It starts · on the farm. | शुरुआत · खेत से होती है। |
| home.hero.lead | KVI is a farm company from Kaimur. We grow on our own land, build the infrastructure our farm needs, and write the software that runs it. What works for us, we offer to other farms and businesses. | KVI कैमूर की एक फ़ार्म कंपनी है। हम अपनी ज़मीन पर खेती करते हैं, अपने फ़ार्म की ज़रूरत का ढाँचा बनाते हैं, और उसे चलाने वाला सॉफ़्टवेयर लिखते हैं। जो हमारे लिए काम करता है, वही हम दूसरे फ़ार्म और कारोबारों को देते हैं। |
| home.hero.primary.label | See how we work | देखें हम कैसे काम करते हैं |
| home.hero.secondary.label | WhatsApp us | WhatsApp करें |
| home.model.title | Farm first. Everything else grows from it. | पहले खेत। बाक़ी सब उसी से निकलता है। |
| home.model.side | We don't run separate businesses. We run a farm, and solve what the farm needs, in the order it needs it. | हम अलग-अलग कारोबार नहीं चलाते। हम एक फ़ार्म चलाते हैं, और फ़ार्म को जो चाहिए, उसी क्रम में उसका हल निकालते हैं। |
| home.model.steps[0].label | Grow | उगाना |
| home.model.steps[0].body | Crops, orchards, ponds and livestock on our own and partner farms, and produce sold under our own name. | अपने और साझेदार फ़ार्म पर फ़सलें, बाग़, तालाब और पशुपालन, और अपने नाम से बिकने वाली उपज। |
| home.model.steps[0].cta | See what we grow | देखें हम क्या उगाते हैं |
| home.model.steps[1].label | Build | बनाना |
| home.model.steps[1].body | The water, roads, power, sheds and structures a working farm stands on. Farm infrastructure, not general construction. | पानी, रास्ते, बिजली, शेड और ढाँचे, जिन पर एक चलता फ़ार्म टिका होता है। फ़ार्म का इंफ़्रास्ट्रक्चर, आम निर्माण का काम नहीं। |
| home.model.steps[1].cta | See what we build | देखें हम क्या बनाते हैं |
| home.model.steps[2].label | Run | चलाना |
| home.model.steps[2].body | Software that keeps land, labour, inputs, stock and cash in one place, starting with FarmGrid, which manages and operates farms. | ऐसा सॉफ़्टवेयर जो ज़मीन, मज़दूरी, खाद-बीज, स्टॉक और पैसे का हिसाब एक जगह रखे। शुरुआत FarmGrid से, जो फ़ार्म को मैनेज करता और चलाता है। |
| home.model.steps[2].cta | See the software | सॉफ़्टवेयर देखें |
| home.model.steps[3].label | Offer | देना |
| home.model.steps[3].title | To others | दूसरों के लिए |
| home.model.steps[3].body | What proves itself on our ground becomes a product or service for other farms and businesses. | जो हमारी ज़मीन पर खरा उतरता है, वह दूसरे फ़ार्म और कारोबारों के लिए प्रोडक्ट या सेवा बनता है। |
| home.model.steps[3].cta | See the products | प्रोडक्ट देखें |
| home.model.about.label | More about KVI | KVI के बारे में और जानें |
| home.farm.eyebrow | Kaimur Farms · KVI Greens | Kaimur Farms · KVI Greens |
| home.farm.title | Our farm, in Kaimur. | हमारा फ़ार्म, कैमूर में। |
| home.farm.body | Kaimur Farms is an integrated farm development project from KVI Greens in Kaimur, India, worked on four farms. | Kaimur Farms, KVI Greens का एक एकीकृत फ़ार्म डेवलपमेंट प्रोजेक्ट है, कैमूर, भारत में। इस पर चार फ़ार्म में काम होता है। |
| home.farm.scenes[0].body | Fish ponds, poultry and field crops such as paddy and mustard, worked together on one farm. | मछली के तालाब, मुर्ग़ी पालन, और धान-सरसों जैसी फ़सलें, सब एक ही फ़ार्म पर साथ-साथ। |
| home.farm.scenes[0].cover.alt | Green paddy fields, a pond and an irrigation line at Kaimur Farms - Madurna, with the Kaimur hills on the horizon | Kaimur Farms - Madurna में हरे धान के खेत, एक तालाब और सिंचाई की पाइप, और क्षितिज पर कैमूर की पहाड़ियाँ |
| home.farm.scenes[0].photos[0].alt | Two freshly harvested fish on the bank of a pond at Kaimur Farms - Madurna | Kaimur Farms - Madurna में तालाब के किनारे ताज़ा निकाली गई दो मछलियाँ |
| home.farm.scenes[0].photos[1].alt | Hens and roosters around a feeder inside the netted poultry run at Kaimur Farms - Madurna | Kaimur Farms - Madurna में जाली से घिरे बाड़े के अंदर दाने के बर्तन के पास मुर्ग़ियाँ और मुर्ग़े |
| home.farm.scenes[0].photos[2].alt | Mustard in flower beside a flooded field at Kaimur Farms - Madurna, with a hill behind | Kaimur Farms - Madurna में पानी भरे खेत के पास फूलती सरसों, पीछे एक पहाड़ी |
| home.farm.scenes[0].cta | See Madurna | Madurna देखें |
| home.farm.scenes[1].body | A pond below the hill, young plantings along a netted boundary, and fields being prepared. | पहाड़ी के नीचे एक तालाब, जाली वाली मेड़ के साथ लगे नए पौधे, और तैयार होते खेत। |
| home.farm.scenes[1].cover.alt | A pond at Kaimur Farms - Dhangarha in the evening, with a rock-topped hill behind and a thatched shed on the far bank | शाम के समय Kaimur Farms - Dhangarha का तालाब, पीछे चट्टानी चोटी वाली पहाड़ी और दूर किनारे पर फूस का शेड |
| home.farm.scenes[1].photos[0].alt | A mulched row of young plants beside a netted boundary at Kaimur Farms - Dhangarha, with the Kaimur hills in the evening light | Kaimur Farms - Dhangarha में जाली वाली मेड़ के पास मल्च बिछी नए पौधों की कतार, शाम की रोशनी में कैमूर की पहाड़ियाँ |
| home.farm.scenes[1].photos[1].alt | Young plants beside the boundary net with a tractor in the field beyond, at Kaimur Farms - Dhangarha | Kaimur Farms - Dhangarha में मेड़ की जाली के पास नए पौधे, आगे खेत में एक ट्रैक्टर |
| home.farm.scenes[1].photos[2].alt | The pond at Kaimur Farms - Dhangarha, with the shed on the bank and the hill behind | Kaimur Farms - Dhangarha का तालाब, किनारे पर शेड और पीछे पहाड़ी |
| home.farm.scenes[1].cta | See Dhangarha | Dhangarha देखें |
| home.farm.scenes[2].body | Our third farm, on the open plain north-east of Bhabua. | हमारा तीसरा फ़ार्म, भभुआ के उत्तर-पूर्व में खुले मैदान पर। |
| home.farm.scenes[2].view.alt | Satellite picture of green fields, villages and a winding river on the Kaimur plain, with a pin at Kaimur Farms - Kamta | कैमूर के मैदान की सैटेलाइट तस्वीर: हरे खेत, गाँव और घुमावदार नदी, Kaimur Farms - Kamta पर एक पिन |
| home.farm.scenes[2].view.caption | The fields around Kaimur Farms - Kamta from above, 26 October 2026. Contains modified Copernicus Sentinel data 2026. | ऊपर से Kaimur Farms - Kamta के आसपास के खेत, 26 अक्टूबर 2026। इसमें संशोधित Copernicus Sentinel डेटा 2026 शामिल है। |
| home.farm.scenes[2].cta | See Kamta | Kamta देखें |
| home.farm.scenes[3].body | Our fourth farm, on the plain west of Bhabua. It is under development. | हमारा चौथा फ़ार्म, भभुआ के पश्चिम में मैदान पर। इस पर काम चल रहा है। |
| home.farm.scenes[3].view.alt | Satellite picture of green fields and villages on the Kaimur plain, with a pin at Kaimur Farms - Betari | कैमूर के मैदान की सैटेलाइट तस्वीर: हरे खेत और गाँव, Kaimur Farms - Betari पर एक पिन |
| home.farm.scenes[3].view.caption | The fields around Kaimur Farms - Betari from above, 26 October 2026. Contains modified Copernicus Sentinel data 2026. | ऊपर से Kaimur Farms - Betari के आसपास के खेत, 26 अक्टूबर 2026। इसमें संशोधित Copernicus Sentinel डेटा 2026 शामिल है। |
| home.farm.scenes[3].cta | See Betari | Betari देखें |
| home.farm.cta.label | See Kaimur Farms | Kaimur Farms देखें |
| home.rice.chip | Pre-launch · first harvest | लॉन्च से पहले · पहली फ़सल |
| home.rice.title | Mokari Gobindbhog Rice | मोकरी गोविंदभोग चावल |
| home.rice.body | A fragrant, short-grain aromatic rice named for Mokari village in Kaimur. The first product our farm sends out under our own name. | ख़ुशबूदार, छोटे दाने वाला चावल, जिसका नाम कैमूर के मोकरी गाँव से है। यह पहला प्रोडक्ट है जो हमारा फ़ार्म अपने नाम से भेज रहा है। |
| home.rice.image.alt | Design of the 1 kg Mokari Gobindbhog Rice pack from KVI Greens: a kraft paper pouch with a window showing the short white grains, beside a bowl and a sack of rice | KVI Greens के 1 किलो मोकरी गोविंदभोग चावल के पैक का डिज़ाइन: खिड़की वाला क्राफ़्ट पेपर पाउच जिसमें छोटे सफ़ेद दाने दिखते हैं, पास में चावल का कटोरा और बोरी |
| home.rice.drawn.weight | Net weight 1 kg | कुल वज़न 1 किलो |
| home.rice.more.label | See the rice | चावल के बारे में देखें |
| home.tech.eyebrow | KVI Tech | KVI Tech |
| home.tech.title | Tested on our ground first. | पहले अपनी ज़मीन पर परखा। |
| home.tech.lead | FarmGrid manages and operates farms. The same way of working now runs other kinds of businesses too. | FarmGrid फ़ार्म को मैनेज करता और चलाता है। काम का वही तरीक़ा अब दूसरे तरह के कारोबार भी चलाता है। |
| home.tech.featured.eyebrow | Born on the farm | खेत पर जन्मा |
| home.tech.featured.body | Runs a farm as units (a field, an orchard block, a shed, a pond), each with its own activities, inputs, labour, costs and output, rolling up into one farm view. | फ़ार्म को यूनिट में बाँटकर चलाता है (एक खेत, बाग़ का एक हिस्सा, एक शेड, एक तालाब)। हर यूनिट का अपना काम, खाद-बीज, मज़दूरी, ख़र्च और पैदावार होता है, और सब मिलकर पूरे फ़ार्म की एक तस्वीर बनाते हैं। |
| home.tech.featured.visit | Visit FarmGrid | FarmGrid देखें |
| home.tech.featured.visitLabel | Visit FarmGrid (opens the FarmGrid website) | FarmGrid देखें (FarmGrid की वेबसाइट खुलेगी) |
| home.tech.featured.details.label | Product details | प्रोडक्ट की जानकारी |
| home.tech.featured.units | Field · Orchard · Shed · Pond | खेत · बाग़ · शेड · तालाब |
| home.tech.featured.oneView | One farm view | पूरे फ़ार्म की एक तस्वीर |
| home.tech.others | The same approach, on other businesses | वही तरीक़ा, दूसरे कारोबारों पर |
| home.work.title | Work under way. | अभी चल रहा काम। |
| home.work.verticalLabel.greens | Greens | Greens |
| home.work.verticalLabel.infra | Infra | Infra |
| home.work.verticalLabel.tech | Tech | Tech |
| home.work.lead | What we are building now, with its real status. | हम अभी क्या बना रहे हैं, उसकी असली स्थिति के साथ। |
| home.work.all.label | All projects and initiatives | सभी प्रोजेक्ट और पहल |
| home.closing.title | Have land, a farm or an operation to plan? | ज़मीन, फ़ार्म या कोई काम है जिसकी योजना बनानी है? |
| home.closing.sub | Let's start with the ground. | शुरुआत ज़मीन से करते हैं। |
| home.closing.whatsapp | WhatsApp +91 87559 48184 | WhatsApp +91 87559 48184 |
| home.closing.email | Email us | हमें ईमेल करें |
| projectTitles.mokari-gobindbhog-rice | Mokari Gobindbhog Rice | मोकरी गोविंदभोग चावल |
| projectTitles.greens-farm-model | Partner farm development model | साझेदार फ़ार्म डेवलपमेंट मॉडल |
| projectTitles.infra-farm-development | Integrated farm infrastructure practice | एकीकृत फ़ार्म इंफ़्रास्ट्रक्चर प्रैक्टिस |
| valleyCopy.loading | The Kaimur hills in three dimensions | कैमूर की पहाड़ियाँ, तीन आयामों में |
| valleyCopy.stageAlt | A three-dimensional map of the Kaimur valley: a flat plain of fields to the north, and the steep edge of the Kaimur hills to the south. Kaimur Farms, Madurna, Dhangarha, Kamta and Betari, are marked. | कैमूर घाटी का त्रि-आयामी नक़्शा: उत्तर में खेतों का समतल मैदान, और दक्षिण में कैमूर पहाड़ियों का खड़ा किनारा। Kaimur Farms के फ़ार्म, Madurna, Dhangarha, Kamta और Betari, नक़्शे पर दिखाए गए हैं। |
| valleyCopy.hud.place | Bhabua, Kaimur | भभुआ, कैमूर |
| valleyCopy.hud.up | Sun up | सूरज निकला है |
| valleyCopy.hud.down | Sun down | सूरज डूब चुका है |
| valleyCopy.caption.ground | Real ground: satellite elevation, height exaggerated. | असली ज़मीन: सैटेलाइट से ऊँचाई, ऊँचाई बढ़ाकर दिखाई गई है। |
| valleyCopy.caption.grow | Satellite picture, 26 October 2026. | सैटेलाइट तस्वीर, 26 अक्टूबर 2026। |
| valleyCopy.caption.growPins | The pins are our farms. | पिन हमारे फ़ार्म हैं। |
| valleyCopy.caption.build | Rivers, canals, roads and railway from OpenStreetMap. | नदियाँ, नहरें, सड़कें और रेल लाइन OpenStreetMap से। |
| valleyCopy.caption.run | Links are illustrative. Towns and villages from OpenStreetMap. | जोड़ने वाली रेखाएँ केवल उदाहरण हैं। क़स्बे और गाँव OpenStreetMap से। |
| valleyCopy.year.title | A year in Kaimur. | कैमूर में एक साल। |
| valleyCopy.year.lead | This is the ground we farm on. Move through the year and watch the plain change colour as the rain comes and goes. | यही वह ज़मीन है जिस पर हम खेती करते हैं। साल भर के महीने बदलकर देखिए, बारिश आने-जाने के साथ मैदान का रंग कैसे बदलता है। |
| valleyCopy.year.control | Month | महीना |
| valleyCopy.year.rain | Average rain a day | रोज़ की औसत बारिश |
| valleyCopy.year.temp | Average temperature | औसत तापमान |
| valleyCopy.year.picture | Satellite picture | सैटेलाइट तस्वीर |
| valleyCopy.year.source | Averages for 2001 to 2025, NASA POWER. Each month shows the nearest clear satellite picture we hold. | 2001 से 2025 का औसत, NASA POWER। हर महीने के साथ हमारे पास मौजूद सबसे नज़दीकी साफ़ सैटेलाइट तस्वीर दिखाई गई है। |
| valleyCopy.year.sources | Data sources | डेटा के स्रोत |
| valleyCopy.year.valueText |  | DineGrid: रोज़ 0.4 मिलीमीटर बारिश, 16.2 डिग्री सेल्सियस |
| monthNames | January · February · March · April · May · June · July · August · September · October · November · December | जनवरी · फ़रवरी · मार्च · अप्रैल · मई · जून · जुलाई · अगस्त · सितंबर · अक्टूबर · नवंबर · दिसंबर |
| pictures.feb.date | 18 February 2026 | 18 फ़रवरी 2026 |
| pictures.feb.note | The plain in its winter green. | सर्दियों की हरियाली में मैदान। |
| pictures.may.date | 14 May 2026 | 14 मई 2026 |
| pictures.may.note | Dry, bare and waiting for rain. | सूखा, ख़ाली, बारिश का इंतज़ार। |
| pictures.oct.date | 26 October 2026 | 26 अक्टूबर 2026 |
| pictures.oct.note | Green again after the monsoon. | मानसून के बाद फिर से हरा। |
| pictures.dec.date | 15 December 2026 | 15 दिसंबर 2026 |
| pictures.dec.note | Mostly bare ground, with low winter light on the hills. | ज़्यादातर ख़ाली ज़मीन, पहाड़ियों पर सर्दी की हल्की धूप। |
| films.Dhangarha.label | A tractor preparing a field at Kaimur Farms - Dhangarha | Kaimur Farms - Dhangarha में खेत तैयार करता एक ट्रैक्टर |
| films.Dhangarha.caption | A tractor preparing a field beside the boundary net. Kaimur Farms - Dhangarha, 10 seconds, no sound. | मेड़ की जाली के पास खेत तैयार करता ट्रैक्टर। Kaimur Farms - Dhangarha, 10 सेकंड, बिना आवाज़। |

## Products and product pages

File: `src/i18n/hi/products.js`

| Where | English | Hindi |
|---|---|---|
| productsPage.newEyebrow | New | नया |
| productsPage.title | Software that started on the farm. | सॉफ़्टवेयर जो खेत से शुरू हुआ। |
| productsPage.lead | FarmGrid runs farm operations. The rest of the portfolio carries the same approach to other industries. | FarmGrid फ़ार्म का काम चलाता है। बाक़ी प्रोडक्ट वही तरीक़ा दूसरे कारोबारों तक ले जाते हैं। |
| productsPage.details | Product details | प्रोडक्ट की जानकारी |
| productsPage.portfolioTitle | Technology portfolio | टेक्नोलॉजी प्रोडक्ट |
| productsPage.why | Why a farm company builds billing and school software: KVI Tech is a software team first. Building and running products for other industries keeps the engineering practice real, and FarmGrid benefits from it. These products are sold as software, not as agricultural businesses. | एक फ़ार्म कंपनी बिलिंग और स्कूल का सॉफ़्टवेयर क्यों बनाती है: KVI Tech सबसे पहले एक सॉफ़्टवेयर टीम है। दूसरे कारोबारों के लिए प्रोडक्ट बनाने और चलाने से इंजीनियरिंग असली काम पर टिकी रहती है, और इसका फ़ायदा FarmGrid को मिलता है। ये प्रोडक्ट सॉफ़्टवेयर के रूप में बिकते हैं, खेती के कारोबार के रूप में नहीं। |
| productsPage.aboutTech | About KVI Tech | KVI Tech के बारे में |
| productsNote | More products are in active development. | और प्रोडक्ट अभी बन रहे हैं। |
| productPage.attribution | A KVI Tech product. Restaurant ERP. | KVI Tech का प्रोडक्ट। Restaurant ERP। |
| productPage.demo | Book a demo on WhatsApp | WhatsApp पर डेमो बुक करें |
| productPage.demoLabel | Book a demo of DineGrid on WhatsApp (opens WhatsApp) | WhatsApp पर DineGrid का डेमो बुक करें (WhatsApp खुलेगा) |
| productPage.open | Open DineGrid | DineGrid खोलें |
| productPage.openLabel | Open DineGrid (its own website, opens in a new tab) | DineGrid खोलें (इसकी अपनी वेबसाइट, नए टैब में) |
| productPage.features | Key features | मुख्य फ़ीचर |
| productPage.noScreensTitle | DineGrid on screen. | स्क्रीन पर DineGrid। |
| productPage.noScreens | Screens from DineGrid are being prepared. Open DineGrid to see it as it is today, or ask us for a demo. | DineGrid की स्क्रीन तैयार हो रही हैं। आज यह जैसा है, देखने के लिए DineGrid खोलें, या हमसे डेमो माँगें। |
| productPage.faqTitle | Questions | सवाल |
| productPage.builtFor | Built for | किसके लिए |
| productPage.visit | Visit DineGrid | DineGrid देखें |
| productPage.ask | Ask about DineGrid | DineGrid के बारे में पूछें |
| productPage.windowsApp | Windows app | Windows ऐप |
| productPage.devicesLink | Desktop and mobile | डेस्कटॉप और मोबाइल |
| productPage.devicesTitle | DineGrid on your devices. | आपके डिवाइस पर DineGrid। |
| productPage.devicesNote | The Windows app and the installable screens are not store apps. They open the same DineGrid web application, so they need an internet connection and your existing account. | Windows ऐप और इंस्टॉल होने वाली स्क्रीन ऐप स्टोर के ऐप नहीं हैं। ये वही DineGrid वेब ऐप खोलते हैं, इसलिए इनके लिए इंटरनेट और आपका मौजूदा अकाउंट चाहिए। |
| productPage.covers | What it covers | इसमें क्या-क्या है |
| productPage.screensTitle | On screen. | स्क्रीन पर। |
| productPage.surfacesTitle | Where DineGrid works. | DineGrid कहाँ काम करता है। |
| productPage.workflow | Workflow | काम का क्रम |
| productPage.all | All KVI Tech products | KVI Tech के सभी प्रोडक्ट |
| productPage.desktop.intro | DineGrid gives DineGrid its own Windows application window, with a desktop shortcut and a Start Menu entry. It opens the same DineGrid web application, so it needs an internet connection, and you sign in with your existing DineGrid account. Your data stays in DineGrid. | DineGrid से DineGrid को Windows पर अपनी अलग विंडो, डेस्कटॉप शॉर्टकट और Start Menu में जगह मिलती है। यह वही DineGrid वेब ऐप खोलता है, इसलिए इंटरनेट चाहिए, और आप अपने मौजूदा DineGrid अकाउंट से साइन इन करते हैं। आपका डेटा DineGrid में ही रहता है। |
| productPage.desktop.facts | Version: 0.1.0 · released 9 December 2026 / Platform:  / Download:  / File size: 1.8 MB | वर्शन: 0.1.0 · जारी 9 December 2026 / प्लैटफ़ॉर्म: Windows 10 और Windows 11, 64-बिट / डाउनलोड: ZIP फ़ाइल, जिसमें NSIS इंस्टॉलर (.exe) है / फ़ाइल का साइज़: 1.8 MB |
| productPage.desktop.download | Download for Windows | Windows के लिए डाउनलोड करें |
| productPage.desktop.downloadLabel | Download DineGrid 0.1.0 for Windows (ZIP, 1.8 MB) | Windows के लिए DineGrid 0.1.0 डाउनलोड करें (ZIP, 1.8 MB) |
| productPage.desktop.meta | ZIP · 1.8 MB · Windows 64-bit | ZIP · 1.8 MB · Windows 64-बिट |
| productPage.desktop.installTitle | Install | इंस्टॉल कैसे करें |
| productPage.desktop.steps | Download the ZIP. / Extract the archive. / Run Setup.exe. / Follow the installer instructions. / Launch DineGrid and sign in with your existing DineGrid account. | ZIP डाउनलोड करें। / फ़ाइल को एक्सट्रैक्ट करें। / Setup.exe चलाएँ। / इंस्टॉलर में बताए गए क़दम पूरे करें। / DineGrid खोलें और अपने मौजूदा DineGrid अकाउंट से साइन इन करें। |
| productPage.desktop.warning | The installer is not yet code-signed, so Windows SmartScreen may show a warning before it runs. Make sure the file came from kvinnovations.in, then choose More info and Run anyway. Keep Windows security features switched on. | इंस्टॉलर पर अभी कोड-साइनिंग नहीं है, इसलिए चलाने से पहले Windows SmartScreen चेतावनी दिखा सकता है। पक्का कर लें कि फ़ाइल kvinnovations.in से ही आई है, फिर More info और Run anyway चुनें। Windows की सुरक्षा सुविधाएँ चालू रखें। |
| productPage.desktop.sha | SHA-256 of Setup.exe: | Setup.exe का SHA-256: |
| portfolio.website | DineGrid website | DineGrid की वेबसाइट |
| portfolio.development | In development | बन रहा है |
| portfolio.notPublic | Site not currently public | साइट अभी सार्वजनिक नहीं |
| products.farmgrid.category | Farm operations & management | फ़ार्म का काम और मैनेजमेंट |
| products.farmgrid.summary | Manages and operates farms in one configurable system: units, activities, inventory, labour, finance and production records. | एक ही सिस्टम में फ़ार्म को मैनेज करता और चलाता है: यूनिट, रोज़ का काम, स्टॉक, मज़दूरी, पैसा और पैदावार का रिकॉर्ड। |
| products.farmgrid.promise | Every field, orchard, shed and pond of a farm, run in one system. | फ़ार्म का हर खेत, बाग़, शेड और तालाब, एक ही सिस्टम में। |
| products.farmgrid.audience | Farm owners and farm businesses running crops, orchards, dairy, poultry, aquaculture, mushroom or other operations. | फ़ार्म मालिक और फ़ार्म के कारोबार: फ़सलें, बाग़, डेयरी, मुर्ग़ी पालन, मछली पालन, मशरूम या दूसरे काम। |
| products.farmgrid.intro | FarmGrid models a farm as configurable units — a field, an orchard block, a shed, a pond — so one platform can run very different kinds of farming. Each unit carries its own activities, inputs, labour, costs and production records, and rolls up into farm-level reporting. | FarmGrid फ़ार्म को यूनिट में बाँटता है, जैसे एक खेत, बाग़ का एक हिस्सा, एक शेड, एक तालाब, ताकि एक ही प्लैटफ़ॉर्म बहुत अलग-अलग तरह की खेती चला सके। हर यूनिट का अपना काम, खाद-बीज, मज़दूरी, ख़र्च और पैदावार का रिकॉर्ड होता है, और सब मिलकर पूरे फ़ार्म की रिपोर्ट बनाते हैं। |
| products.farmgrid.features | Configurable unit types and custom fields, for a field, an orchard block, a shed or a pond · Assets, batches and field activities · Inventory, materials and labour · Finance · Production records: milk yield, egg count, weight, feed, mortality and more · Reporting with farm, unit and batch P&L | अपनी ज़रूरत के हिसाब से यूनिट और फ़ील्ड, खेत, बाग़, शेड या तालाब के लिए · उपकरण, बैच और खेत का काम · स्टॉक, सामान और मज़दूरी · पैसे का हिसाब · पैदावार का रिकॉर्ड: दूध, अंडे, वज़न, चारा, मृत्यु दर और बहुत कुछ · फ़ार्म, यूनिट और बैच के हिसाब से नफ़ा-नुक़सान की रिपोर्ट |
| products.farmgrid.connection | FarmGrid is the product closest to KVI’s agricultural focus: software for the kind of farm operations KVI Greens works to develop. | FarmGrid, KVI की खेती से सबसे क़रीब का प्रोडक्ट है: उसी तरह के फ़ार्म के काम का सॉफ़्टवेयर, जिसे KVI Greens आगे बढ़ा रहा है। |
| products.farmgrid.demoMessage | Hi KVI, I'd like a demo of FarmGrid for my farm. | नमस्ते KVI, मुझे अपने फ़ार्म के लिए FarmGrid का डेमो चाहिए। |
| products.dinegrid.category | Restaurant ERP, POS & hospitality | रेस्टोरेंट ERP, POS और हॉस्पिटैलिटी |
| products.dinegrid.summary | Restaurant software for counter billing with GST, table service, the kitchen and online ordering, in English and Hindi. | रेस्टोरेंट का सॉफ़्टवेयर: GST के साथ काउंटर बिलिंग, टेबल सर्विस, किचन और ऑनलाइन ऑर्डर, अंग्रेज़ी और हिंदी में। |
| products.dinegrid.promise | Counter, tables, kitchen and online orders on one order book. | काउंटर, टेबल, किचन और ऑनलाइन ऑर्डर, सब एक ही ऑर्डर बुक में। |
| products.dinegrid.audience | Restaurants, cafés, bakeries and quick-service counters, starting in India. | रेस्टोरेंट, कैफ़े, बेकरी और क्विक-सर्विस काउंटर, शुरुआत भारत से। |
| products.dinegrid.intro | DineGrid keeps a restaurant on one order book. A bill rung up at the counter, a round taken at a table, a guest’s QR order and an order from the restaurant’s own website all reach the same menu, kitchen, billing and reports. | DineGrid पूरे रेस्टोरेंट को एक ही ऑर्डर बुक पर रखता है। काउंटर पर कटा बिल, टेबल पर लिया गया ऑर्डर, ग्राहक का QR ऑर्डर और रेस्टोरेंट की अपनी वेबसाइट से आया ऑर्डर, सब एक ही मेन्यू, किचन, बिलिंग और रिपोर्ट तक पहुँचते हैं। |
| products.dinegrid.surfaces[0].title | Counter | काउंटर |
| products.dinegrid.surfaces[0].body | Fast billing with GST, discounts with approval limits, cash, UPI and card recorded, and cashier shifts. | GST के साथ तेज़ बिलिंग, मंज़ूरी की सीमा वाली छूट, नकद, UPI और कार्ड का रिकॉर्ड, और कैशियर की शिफ़्ट। |
| products.dinegrid.surfaces[1].title | Tables | टेबल |
| products.dinegrid.surfaces[1].body | Floor plans, rounds, table moves and joins, split bills, and a waiter screen for the phone. | फ़्लोर प्लान, राउंड, टेबल बदलना और जोड़ना, बिल बाँटना, और वेटर के फ़ोन के लिए स्क्रीन। |
| products.dinegrid.surfaces[2].title | Kitchen | किचन |
| products.dinegrid.surfaces[2].body | Orders routed to stations, a kitchen display with timers, and printed kitchen tickets. | ऑर्डर सीधे सही स्टेशन तक, टाइमर वाली किचन स्क्रीन, और छपे हुए किचन टिकट। |
| products.dinegrid.surfaces[3].title | Guests | ग्राहक |
| products.dinegrid.surfaces[3].body | An ordering website for each restaurant and table QR codes, with staff accepting every order. | हर रेस्टोरेंट के लिए ऑर्डर की वेबसाइट और टेबल के QR कोड, हर ऑर्डर स्टाफ़ की मंज़ूरी से। |
| products.dinegrid.workflow | Menu · Order · Kitchen · Serve · Bill · Payment · Reports | मेन्यू · ऑर्डर · किचन · परोसना · बिल · भुगतान · रिपोर्ट |
| products.dinegrid.features | Menu with categories, variants and add-ons, and CSV import · Counter billing with GST, credit notes and refunds, printed on 80 mm, 58 mm or A4 · Floors, tables, kitchen stations and kitchen display · Online ordering for pickup and delivery, and table QR ordering · Stock items, receipts, wastage, counts and own-farm produce · Branches, staff roles, manager approvals, an activity log and reports with CSV download | कैटेगरी, वैरिएंट और ऐड-ऑन वाला मेन्यू, और CSV से इम्पोर्ट · GST के साथ काउंटर बिलिंग, क्रेडिट नोट और रिफ़ंड, 80 mm, 58 mm या A4 पर प्रिंट · फ़्लोर, टेबल, किचन स्टेशन और किचन स्क्रीन · पिकअप और डिलीवरी के लिए ऑनलाइन ऑर्डर, और टेबल QR से ऑर्डर · स्टॉक, माल की आवक, बर्बादी, गिनती और अपने फ़ार्म की उपज · ब्रांच, स्टाफ़ के रोल, मैनेजर की मंज़ूरी, गतिविधि का लॉग और CSV डाउनलोड वाली रिपोर्ट |
| products.dinegrid.scope | DineGrid is new and still being completed. It needs an internet connection, has no online payment gateway (online orders are paid on delivery or pickup) and does not file GST returns. The waiter, kitchen display and stock features are early versions. | DineGrid नया है और अभी पूरा हो रहा है। इसके लिए इंटरनेट चाहिए, इसमें ऑनलाइन पेमेंट गेटवे नहीं है (ऑनलाइन ऑर्डर का भुगतान डिलीवरी या पिकअप पर होता है) और यह GST रिटर्न फ़ाइल नहीं करता। वेटर, किचन स्क्रीन और स्टॉक के फ़ीचर अभी शुरुआती वर्शन हैं। |
| products.dinegrid.connection | Farm to table: a restaurant that grows its own food can receive that harvest into DineGrid stock. | खेत से थाली तक: जो रेस्टोरेंट अपना अनाज-सब्ज़ी ख़ुद उगाता है, वह उस फ़सल को DineGrid के स्टॉक में ले सकता है। |
| products.dinegrid.screens[0].alt | DineGrid counter billing screen: dishes with photos and prices, and a current bill holding Dal Tadka and Tandoori Roti with an items total and a charge button. | DineGrid की काउंटर बिलिंग स्क्रीन: फ़ोटो और दाम के साथ व्यंजन, और चालू बिल में दाल तड़का और तंदूरी रोटी, कुल रक़म और चार्ज बटन। |
| products.dinegrid.screens[0].caption | Counter billing: one tap adds a dish, quantities change on the bill, and the total is ready to charge. | काउंटर बिलिंग: एक टैप से व्यंजन जुड़ता है, बिल पर मात्रा बदलती है, और कुल रक़म चार्ज के लिए तैयार। |
| products.dinegrid.screens[1].alt | The ordering website for a demo restaurant, with pickup and home delivery choices and a menu grouped into Starters and Biryani. | एक डेमो रेस्टोरेंट की ऑर्डर वेबसाइट, पिकअप और होम डिलीवरी के विकल्प, और Starters और Biryani में बँटा मेन्यू। |
| products.dinegrid.screens[1].caption | The restaurant’s own ordering website, with pickup or home delivery. | रेस्टोरेंट की अपनी ऑर्डर वेबसाइट, पिकअप या होम डिलीवरी के साथ। |
| products.dinegrid.screens[2].alt | DineGrid bill panel with counter sale, takeaway, dine-in and home delivery tabs, and a shift and cash drawer box with a Close shift button. | DineGrid का बिल पैनल: काउंटर सेल, टेकअवे, डाइन-इन और होम डिलीवरी के टैब, और Close shift बटन वाला शिफ़्ट और कैश ड्रॉअर बॉक्स। |
| products.dinegrid.screens[2].caption | Bill types, hold and resume, and cashier shifts with a cash count. | बिल के प्रकार, रोकना और फिर शुरू करना, और कैश गिनती के साथ कैशियर की शिफ़्ट। |
| products.dinegrid.screensNote | Screens from the demo restaurant with sample data. Dish photos are samples, credited on the screen. | डेमो रेस्टोरेंट की स्क्रीन, नमूना डेटा के साथ। व्यंजनों की फ़ोटो नमूने हैं, उनका श्रेय स्क्रीन पर दिया गया है। |
| products.dinegrid.deviceApps[0].title | Windows counter | Windows काउंटर |
| products.dinegrid.deviceApps[0].kind | Desktop | डेस्कटॉप |
| products.dinegrid.deviceApps[0].body | Install the Windows app below. It opens DineGrid Billing and DineGrid Kitchen full screen and prints without a print window. Without the app, a setup file from Your account adds the same two desktop icons using Chrome or Edge. | नीचे दिया Windows ऐप इंस्टॉल करें। यह DineGrid Billing और DineGrid Kitchen को पूरी स्क्रीन पर खोलता है और बिना प्रिंट विंडो के प्रिंट करता है। ऐप के बिना, Your account से मिलने वाली सेटअप फ़ाइल Chrome या Edge के ज़रिए वही दो डेस्कटॉप आइकन जोड़ देती है। |
| products.dinegrid.deviceApps[0].status | Not yet tried on a Windows counter. | अभी किसी Windows काउंटर पर आज़माया नहीं गया। |
| products.dinegrid.deviceApps[1].title | Kitchen tablet | किचन टैबलेट |
| products.dinegrid.deviceApps[1].kind | Tablet | टैबलेट |
| products.dinegrid.deviceApps[1].body | The kitchen screen installs from the browser menu with its own icon and keeps the screen on while it is open. | किचन स्क्रीन ब्राउज़र के मेन्यू से अपने आइकन के साथ इंस्टॉल होती है और खुली रहने तक स्क्रीन को चालू रखती है। |
| products.dinegrid.deviceApps[1].status | Not yet tried on a real tablet. | अभी किसी असली टैबलेट पर आज़माया नहीं गया। |
| products.dinegrid.deviceApps[2].title | Waiter’s phone | वेटर का फ़ोन |
| products.dinegrid.deviceApps[2].kind | Mobile | मोबाइल |
| products.dinegrid.deviceApps[2].body | The waiter screen installs on a phone’s home screen: tables, orders with notes and ready-to-serve. It needs an internet connection. | वेटर स्क्रीन फ़ोन की होम स्क्रीन पर इंस्टॉल होती है: टेबल, नोट वाले ऑर्डर और परोसने को तैयार। इसके लिए इंटरनेट चाहिए। |
| products.dinegrid.deviceApps[2].status | Not yet tried on a real phone. | अभी किसी असली फ़ोन पर आज़माया नहीं गया। |
| products.dinegrid.desktopApp.releasedHi |  | 9 दिसंबर 2026 |
| products.dinegrid.desktopApp.note | Early version, not yet tried on a Windows counter or with a receipt printer. Bills and kitchen tickets still print through the browser’s printing; direct printer and cash drawer support is built into the app but not yet used by DineGrid. | शुरुआती वर्शन, अभी किसी Windows काउंटर या रसीद प्रिंटर पर आज़माया नहीं गया। बिल और किचन टिकट अभी ब्राउज़र की प्रिंटिंग से ही छपते हैं; सीधे प्रिंटर और कैश ड्रॉअर का सपोर्ट ऐप में बना है, पर DineGrid अभी उसका इस्तेमाल नहीं करता। |
| products.dinegrid.demoMessage | Hi KVI, I'd like a demo of DineGrid for my restaurant. | नमस्ते KVI, मुझे अपने रेस्टोरेंट के लिए DineGrid का डेमो चाहिए। |
| products.billgrid.category | Billing, inventory & accounting | बिलिंग, स्टॉक और अकाउंटिंग |
| products.billgrid.summary | Cloud billing, inventory and accounting for Indian small and medium businesses. | भारत के छोटे और मझोले कारोबारों के लिए क्लाउड बिलिंग, स्टॉक और अकाउंटिंग। |
| products.billgrid.promise | GST invoices, stock and proper books, in one place. | GST बिल, स्टॉक और सही बही-खाता, एक ही जगह। |
| products.billgrid.audience | Small and medium businesses that need GST-ready invoicing, stock control and proper books in one place. | छोटे और मझोले कारोबार, जिन्हें GST वाले बिल, स्टॉक का हिसाब और सही बही-खाता एक जगह चाहिए। |
| products.billgrid.intro | BillGrid covers the daily commercial cycle — customers, suppliers, products, invoices, purchase bills, receipts and payments — on top of a real stock ledger, with double-entry accounting generated automatically from every finalised document. | BillGrid रोज़ के कारोबार का पूरा चक्र संभालता है, ग्राहक, सप्लायर, प्रोडक्ट, बिक्री के बिल, ख़रीद के बिल, रसीद और भुगतान, एक असली स्टॉक लेजर के साथ। हर पक्के दस्तावेज़ से डबल-एंट्री अकाउंटिंग अपने-आप बनती है। |
| products.billgrid.features | GST-ready sales invoices and purchase bills · Customers, suppliers and products with a stock ledger · Receipts, supplier payments and expenses · Sales and purchase returns, credit and debit notes · Double-entry accounting — ledger, trial balance, P&L, balance sheet · Reports with CSV export; invoice PDFs in A4 and 80 mm retail formats | GST वाले बिक्री बिल और ख़रीद बिल · स्टॉक लेजर के साथ ग्राहक, सप्लायर और प्रोडक्ट · रसीद, सप्लायर को भुगतान और ख़र्च · बिक्री और ख़रीद की वापसी, क्रेडिट और डेबिट नोट · डबल-एंट्री अकाउंटिंग: लेजर, ट्रायल बैलेंस, नफ़ा-नुक़सान, बैलेंस शीट · CSV एक्सपोर्ट वाली रिपोर्ट; A4 और 80 mm रिटेल फ़ॉर्मैट में बिल की PDF |
| products.billgrid.scope | GST return filing (GSTR-1/3B), e-invoicing and e-way bills are not part of the current release. | GST रिटर्न फ़ाइल करना (GSTR-1/3B), ई-इनवॉइस और ई-वे बिल अभी के वर्शन में नहीं हैं। |
| products.billgrid.screens[0].alt | BillGrid dashboard for a demo business: overdue invoices, out-of-stock items and a draft invoice to act on, then sales, receivables, payables and a sales trend chart. | एक डेमो कारोबार का BillGrid डैशबोर्ड: बकाया बिल, ख़त्म हुआ स्टॉक और एक ड्राफ़्ट बिल जिस पर काम करना है, फिर बिक्री, लेनदारी, देनदारी और बिक्री का चार्ट। |
| products.billgrid.screens[0].caption | Dashboard: what needs action today, then sales, money owed, money due and stock. | डैशबोर्ड: आज किस पर काम करना है, फिर बिक्री, लेना-देना और स्टॉक। |
| products.billgrid.screens[1].alt | BillGrid new sales invoice with a barcode and product search box, two items with HSN codes, stock and GST, and CGST and SGST totals. | BillGrid का नया बिक्री बिल: बारकोड और प्रोडक्ट खोजने का बॉक्स, HSN कोड, स्टॉक और GST के साथ दो आइटम, और CGST और SGST का जोड़। |
| products.billgrid.screens[1].caption | Sales invoice with barcode or product search, HSN, stock on hand and GST worked out. | बारकोड या प्रोडक्ट खोज, HSN, मौजूद स्टॉक और GST के हिसाब के साथ बिक्री बिल। |
| products.billgrid.screens[2].alt | BillGrid purchase bills list with purchased, paid and outstanding totals and a table of supplier bills marked unpaid or paid. | BillGrid की ख़रीद बिल सूची: ख़रीदा, चुकाया और बाक़ी का जोड़, और सप्लायर बिलों की टेबल, बकाया या चुकाया हुआ। |
| products.billgrid.screens[2].caption | Purchase bills: what was bought, what is paid and what is still outstanding. | ख़रीद बिल: क्या ख़रीदा, क्या चुकाया और क्या अभी बाक़ी है। |
| products.billgrid.screens[3].alt | BillGrid import review: a supplier PDF invoice on the left with private details blurred, and the lines read from it matched to products on the right. | BillGrid का इम्पोर्ट रिव्यू: बाईं ओर सप्लायर का PDF बिल, जिसमें निजी जानकारी धुँधली है, और दाईं ओर उससे पढ़ी गई लाइनें प्रोडक्ट से मिलाई गई। |
| products.billgrid.screens[3].caption | Supplier invoice import: check what BillGrid read against the document, then approve it. | सप्लायर बिल इम्पोर्ट: BillGrid ने जो पढ़ा उसे दस्तावेज़ से मिलाएँ, फिर मंज़ूर करें। |
| products.billgrid.screensNote | Screens from a demo account. Names, phone numbers and GSTIN on the supplier document are blurred. | डेमो अकाउंट की स्क्रीन। सप्लायर दस्तावेज़ पर नाम, फ़ोन नंबर और GSTIN धुँधले किए गए हैं। |
| products.billgrid.desktopApp.releasedHi |  | 10 नवंबर 2026 |
| products.billgrid.demoMessage | Hi KVI, I'd like a demo of BillGrid for my business. | नमस्ते KVI, मुझे अपने कारोबार के लिए BillGrid का डेमो चाहिए। |
| products.campusgrid.category | Education & campus management | शिक्षा और कैंपस मैनेजमेंट |
| products.campusgrid.summary | An operational ERP for schools and colleges: students, staff, attendance, fees and accounts. | स्कूल और कॉलेज के रोज़ के काम का ERP: छात्र, स्टाफ़, हाज़िरी, फ़ीस और हिसाब। |
| products.campusgrid.promise | Students, attendance, fees and accounts for a school or college, in one system. | स्कूल या कॉलेज के छात्र, हाज़िरी, फ़ीस और हिसाब, एक ही सिस्टम में। |
| products.campusgrid.audience | Schools and colleges. An institute registers as either a school or a college. | स्कूल और कॉलेज। संस्थान ख़ुद को स्कूल या कॉलेज के रूप में रजिस्टर करता है। |
| products.campusgrid.intro | CampusGrid runs the operational core of a school or college: students and staff, the academic structure, attendance, fees and a full accounting ledger — with reports and exports for administrators. | CampusGrid स्कूल या कॉलेज का मुख्य काम चलाता है: छात्र और स्टाफ़, पढ़ाई का ढाँचा, हाज़िरी, फ़ीस और पूरा अकाउंटिंग लेजर, साथ में प्रशासन के लिए रिपोर्ट और एक्सपोर्ट। |
| products.campusgrid.features | Students, faculty, staff, users and roles · Departments, programmes, semesters, subjects, sections and timetable · Attendance with audited changes and low-attendance tracking · Fee structures, scholarships, invoicing, receipts and dues · Double-entry accounting with the full statement set · Reports with CSV and PDF export, bulk CSV import, documents and photos | छात्र, शिक्षक, स्टाफ़, यूज़र और रोल · विभाग, कोर्स, सेमेस्टर, विषय, सेक्शन और टाइमटेबल · बदलावों के रिकॉर्ड के साथ हाज़िरी, और कम हाज़िरी पर नज़र · फ़ीस का ढाँचा, छात्रवृत्ति, बिल, रसीद और बकाया · डबल-एंट्री अकाउंटिंग और सारे हिसाब के स्टेटमेंट · CSV और PDF एक्सपोर्ट वाली रिपोर्ट, CSV से एक साथ इम्पोर्ट, दस्तावेज़ और फ़ोटो |
| products.campusgrid.scope | Payroll processing, examinations, hostel, library, transport and online admissions are outside the current release. | तनख़्वाह, परीक्षा, हॉस्टल, लाइब्रेरी, ट्रांसपोर्ट और ऑनलाइन एडमिशन अभी के वर्शन में नहीं हैं। |
| products.campusgrid.demoMessage | Hi KVI, I'd like a demo of CampusGrid for my school or college. | नमस्ते KVI, मुझे अपने स्कूल या कॉलेज के लिए CampusGrid का डेमो चाहिए। |
| products.bhattagrid.category | Brick-kiln operations management | ईंट भट्ठे का काम और मैनेजमेंट |
| products.bhattagrid.summary | An ERP for brick-kiln businesses — from production stages through sale, dispatch and collection. | ईंट भट्ठे के कारोबार का ERP, उत्पादन के चरणों से लेकर बिक्री, डिस्पैच और वसूली तक। |
| products.bhattagrid.promise | A brick-kiln season from Pathai to collection, with labour and khata kept straight. | पथाई से वसूली तक भट्ठे का पूरा सीज़न, मज़दूरी और खाता साफ़-सुथरा। |
| products.bhattagrid.audience | Brick-kiln owners and operators. | ईंट भट्ठे के मालिक और चलाने वाले। |
| products.bhattagrid.intro | BhattaGrid follows a kiln season the way it actually runs — moulding, loading, firing and unloading, then grading, stock, sale, dispatch and collection — with labour, fuel, khata and cash managed around it. | BhattaGrid भट्ठे के सीज़न को उसी तरह चलाता है जैसे वह असल में चलता है: पथाई, भराई, जलाई और निकासी, फिर छँटाई, स्टॉक, बिक्री, डिस्पैच और वसूली, और इसके साथ मज़दूरी, ईंधन, खाता और नक़दी का हिसाब। |
| products.bhattagrid.workflow | Pathai · Bharai · Jalai · Nikasi · Grading · Stock · Sale · Dispatch · Collection | पथाई · भराई · जलाई · निकासी · छँटाई · स्टॉक · बिक्री · डिस्पैच · वसूली |
| products.bhattagrid.features | Season, kiln and location set-up · Production stages from Pathai to Nikasi, then grading and stock · Sales, dispatch and collections · Labour work, advances, settlements and balances · Fuel, khata, cash and assets · Compliance documents and notifications | सीज़न, भट्ठा और जगह की सेटिंग · पथाई से निकासी तक उत्पादन के चरण, फिर छँटाई और स्टॉक · बिक्री, डिस्पैच और वसूली · मज़दूरी का काम, एडवांस, हिसाब-किताब और बाक़ी रक़म · ईंधन, खाता, नक़दी और उपकरण · ज़रूरी काग़ज़ात और सूचनाएँ |
| products.bhattagrid.screens[0].alt | BhattaGrid labour balances for a demo brick kiln: two Pathai teams, each with advance given, work earned, amount settled and what the business still owes them, with a hisab statement link and a Settle button. | एक डेमो ईंट भट्ठे का BhattaGrid मज़दूरी बैलेंस: पथाई की दो टोलियाँ, हर एक का दिया गया एडवांस, कमाया गया काम, चुकाई गई रक़म और कारोबार पर कितना बाक़ी है, हिसाब स्टेटमेंट का लिंक और Settle बटन के साथ। |
| products.bhattagrid.screens[0].caption | Labour balances: advance given, work earned and amount settled for each team, with a hisab statement. | मज़दूरी का बैलेंस: हर टोली का एडवांस, कमाया काम और चुकाई रक़म, हिसाब स्टेटमेंट के साथ। |
| products.bhattagrid.screens[1].alt | BhattaGrid compliance documents: vehicle insurance, soil mining permit, factory licence and pollution board consents, each with its number, expiry date and an Expired, Expiring soon or Active label. | BhattaGrid में ज़रूरी काग़ज़ात: गाड़ी का बीमा, मिट्टी खनन परमिट, फ़ैक्ट्री लाइसेंस और प्रदूषण बोर्ड की सहमति, हर एक का नंबर, ख़त्म होने की तारीख़ और Expired, Expiring soon या Active लेबल। |
| products.bhattagrid.screens[1].caption | Compliance documents: permits, licences and consents, with what has expired and what is about to. | ज़रूरी काग़ज़ात: परमिट, लाइसेंस और सहमति, क्या ख़त्म हो चुका और क्या होने वाला है। |
| products.bhattagrid.screens[2].alt | BhattaGrid kilns list: two zig-zag kilns, one at Bhabua and one at Mohania, both running, with the capacity of each in bricks per batch. | BhattaGrid की भट्ठों की सूची: दो ज़िग-ज़ैग भट्ठे, एक भभुआ में और एक मोहनिया में, दोनों चालू, हर एक की प्रति बैच ईंट की क्षमता के साथ। |
| products.bhattagrid.screens[2].caption | Every kiln, with its type, capacity and whether it is running. | हर भट्ठा, उसके प्रकार, क्षमता और चालू है या नहीं, के साथ। |
| products.bhattagrid.screens[3].alt | BhattaGrid seasons list: season 2026-27 running, and seasons 2025-26 and 2024-25 closed. | BhattaGrid की सीज़न सूची: सीज़न 2026-27 चालू, और सीज़न 2025-26 और 2024-25 बंद। |
| products.bhattagrid.screens[3].caption | Work is kept season by season, and a finished season is closed. | काम सीज़न-दर-सीज़न रखा जाता है, और ख़त्म हुआ सीज़न बंद कर दिया जाता है। |
| products.bhattagrid.screens[4].alt | BhattaGrid get started list: add your location, add your kiln and start a production season are ticked, and add your team is still to do. | BhattaGrid की शुरुआती सूची: जगह जोड़ें, भट्ठा जोड़ें और उत्पादन सीज़न शुरू करें पर निशान लगा है, और टीम जोड़ना अभी बाक़ी है। |
| products.bhattagrid.screens[4].caption | Four steps to get started: location, kiln, season and team. | शुरू करने के चार क़दम: जगह, भट्ठा, सीज़न और टीम। |
| products.bhattagrid.screens[5].alt | BhattaGrid assets list: a diesel generator, two induced draft fans and a JCB backhoe, each with its unit and an Operating label. | BhattaGrid की उपकरण सूची: एक डीज़ल जनरेटर, दो इंड्यूस्ड ड्राफ़्ट पंखे और एक JCB बैकहो, हर एक की यूनिट और Operating लेबल के साथ। |
| products.bhattagrid.screens[5].caption | Machinery and kiln equipment, by unit and condition. | मशीनें और भट्ठे के उपकरण, यूनिट और हालत के हिसाब से। |
| products.bhattagrid.screensNote | Screens from a demo account with sample data. | डेमो अकाउंट की स्क्रीन, नमूना डेटा के साथ। |
| products.bhattagrid.demoMessage | Hi KVI, I'd like a demo of BhattaGrid for my brick kiln. | नमस्ते KVI, मुझे अपने ईंट भट्ठे के लिए BhattaGrid का डेमो चाहिए। |
| products.contractoros.category | Contractor & construction operations | ठेकेदारी और निर्माण का काम |
| products.contractoros.summary | An operations platform for Indian government civil contractors — from tender to completion. | भारत के सरकारी सिविल ठेकेदारों के लिए काम का प्लैटफ़ॉर्म, टेंडर से काम पूरा होने तक। |
| products.contractoros.promise | Government civil contracts, from tender to completion, in one system. | सरकारी सिविल ठेके, टेंडर से काम पूरा होने तक, एक ही सिस्टम में। |
| products.contractoros.audience | Civil contractors working with PWD, Irrigation, NHAI, Rural Works and similar departments. | PWD, सिंचाई, NHAI, ग्रामीण कार्य और ऐसे ही विभागों के साथ काम करने वाले सिविल ठेकेदार। |
| products.contractoros.intro | ContractorOS covers the full lifecycle of government civil contracts in one role-aware system, with a mobile-first experience for site staff. | ContractorOS सरकारी सिविल ठेके का पूरा सफ़र एक ही सिस्टम में संभालता है, जिसमें हर रोल को अपना हिस्सा दिखता है, और साइट स्टाफ़ के लिए यह मोबाइल पर आसानी से चलता है। |
| products.contractoros.workflow | Tender · Bid · Award · Execution · Measurement · RA billing · Deductions & SD · Expenses · Payments · Cash flow · Compliance · Completion | टेंडर · बोली · ठेका मिलना · काम · नाप-जोख · RA बिल · कटौती और SD · ख़र्च · भुगतान · नक़दी का बहाव · नियम-पालन · काम पूरा |
| products.contractoros.features | Tenders, bids and awards · Project execution and measurement · RA billing, deductions and security deposits · Expenses, payments and cash flow · Compliance and documentation · Role-based access for owners, project managers, site staff and accounts | टेंडर, बोली और ठेका · प्रोजेक्ट का काम और नाप-जोख · RA बिलिंग, कटौतियाँ और सिक्योरिटी डिपॉज़िट · ख़र्च, भुगतान और नक़दी का बहाव · नियम-पालन और काग़ज़ात · मालिक, प्रोजेक्ट मैनेजर, साइट स्टाफ़ और अकाउंट्स के लिए रोल के हिसाब से पहुँच |
| products.contractoros.demoMessage | Hi KVI, I'd like a demo of ContractorOS for my contracting business. | नमस्ते KVI, मुझे अपने ठेकेदारी के काम के लिए ContractorOS का डेमो चाहिए। |
| products.athletixgrid.category | Sports organisation management | खेल संगठन मैनेजमेंट |
| products.athletixgrid.summary | A planned ERP for sports organisations in India: membership, fees, coaches, athlete performance and competitions. | भारत के खेल संगठनों के लिए योजना में एक ERP: सदस्यता, फ़ीस, कोच, खिलाड़ियों का प्रदर्शन और प्रतियोगिताएँ। |
| products.buildgrid.category | Interior design & project management | इंटीरियर डिज़ाइन और प्रोजेक्ट मैनेजमेंट |
| products.buildgrid.summary | A multi-tenant ERP for interior design and interior execution companies, from lead through project profitability. | इंटीरियर डिज़ाइन और इंटीरियर का काम करने वाली कंपनियों के लिए ERP, पहली पूछताछ से प्रोजेक्ट के मुनाफ़े तक। |
| products.buildgrid.promise | Interior projects, from the first lead to the final margin. | इंटीरियर प्रोजेक्ट, पहली पूछताछ से आख़िरी मुनाफ़े तक। |
| products.buildgrid.audience | Interior design and interior execution companies. | इंटीरियर डिज़ाइन और इंटीरियर का काम करने वाली कंपनियाँ। |
| products.buildgrid.intro | BuildGrid follows an interior project from the first lead to the final margin. An enquiry becomes a client, then a project with its areas, rooms and tasks. Designs are versioned and approved, a bill of quantities becomes a quotation and a signed contract, and the work is bought, built and billed in the same system, with role-based access for the team and a portal for the client. | BuildGrid इंटीरियर प्रोजेक्ट को पहली पूछताछ से आख़िरी मुनाफ़े तक साथ ले चलता है। पूछताछ ग्राहक बनती है, फिर एरिया, कमरे और काम वाला प्रोजेक्ट। डिज़ाइन के वर्शन बनते और मंज़ूर होते हैं, BOQ से कोटेशन और साइन किया हुआ कॉन्ट्रैक्ट बनता है, और ख़रीद, काम और बिलिंग उसी सिस्टम में होती है। टीम के लिए रोल के हिसाब से पहुँच है और ग्राहक के लिए एक पोर्टल। |
| products.buildgrid.surfaces[0].title | Sales | बिक्री |
| products.buildgrid.surfaces[0].body | Leads move through new, contacted, qualified, site visit, proposal, negotiation and won or lost, then become clients with their projects. | पूछताछ नई, संपर्क हुआ, पक्की, साइट विज़िट, प्रस्ताव, मोलभाव और जीती या हारी से होकर गुज़रती है, फिर अपने प्रोजेक्ट के साथ ग्राहक बनती है। |
| products.buildgrid.surfaces[1].title | Estimation | अनुमान |
| products.buildgrid.surfaces[1].body | A versioned BOQ feeds quotations with discount, tax and payment stages. A quotation can be output as a PDF headed with the company name. | वर्शन वाला BOQ छूट, टैक्स और भुगतान के चरणों वाले कोटेशन बनाता है। कोटेशन कंपनी के नाम वाली PDF के रूप में निकल सकता है। |
| products.buildgrid.surfaces[2].title | Supply | सप्लाई |
| products.buildgrid.surfaces[2].body | Vendors, purchase orders, goods receipts and a material catalogue whose stock is derived from a movement ledger. | वेंडर, परचेज़ ऑर्डर, माल की आवक, और सामान की सूची, जिसका स्टॉक आवाजाही के लेजर से निकलता है। |
| products.buildgrid.surfaces[3].title | Delivery | काम |
| products.buildgrid.surfaces[3].body | Design revisions, change orders, daily progress reports, snag lists, subcontractors, measurements, invoices and per-project profitability. | डिज़ाइन के बदलाव, चेंज ऑर्डर, रोज़ की प्रगति रिपोर्ट, कमियों की सूची, सब-कॉन्ट्रैक्टर, नाप, बिल और हर प्रोजेक्ट का मुनाफ़ा। |
| products.buildgrid.workflow | Lead · Client · Design · BOQ · Quotation · Contract · Change orders · Procurement · Site execution · Billing · Profitability | पूछताछ · ग्राहक · डिज़ाइन · BOQ · कोटेशन · कॉन्ट्रैक्ट · चेंज ऑर्डर · ख़रीद · साइट पर काम · बिलिंग · मुनाफ़ा |
| products.buildgrid.features | Lead-to-client CRM and the project, area, room and task hierarchy · Versioned design revisions with an approval workflow · BOQ and estimation, quotations and contracts with payment milestones, and change orders · Vendors, purchase orders, goods receipts and inventory · Daily progress reports, snag lists, subcontractors and site measurements · Invoices, payments, expenses and per-project profitability, with a client portal and an audit trail | पूछताछ से ग्राहक तक CRM, और प्रोजेक्ट, एरिया, कमरा और काम का ढाँचा · मंज़ूरी के क्रम के साथ डिज़ाइन के वर्शन · BOQ और अनुमान, भुगतान के पड़ाव वाले कोटेशन और कॉन्ट्रैक्ट, और चेंज ऑर्डर · वेंडर, परचेज़ ऑर्डर, माल की आवक और स्टॉक · रोज़ की प्रगति रिपोर्ट, कमियों की सूची, सब-कॉन्ट्रैक्टर और साइट की नाप · बिल, भुगतान, ख़र्च और हर प्रोजेक्ट का मुनाफ़ा, ग्राहक पोर्टल और बदलावों के रिकॉर्ड के साथ |
| products.buildgrid.scope | BuildGrid is at its first release (v0.1.0). It is a web application and needs an internet connection. A consolidated list of known open issues is kept in the product’s own repository. | BuildGrid अपनी पहली रिलीज़ (v0.1.0) पर है। यह वेब ऐप है और इसके लिए इंटरनेट चाहिए। खुली समस्याओं की पूरी सूची प्रोडक्ट की अपनी रिपॉज़िटरी में रखी जाती है। |
| products.buildgrid.connection | Built for firms that sell and deliver interiors: the same record that wins the quotation carries on through purchasing, site work and billing, so the margin on a project is visible while it runs. | इंटीरियर बेचने और बनाने वाली फ़र्मों के लिए: जिस रिकॉर्ड से कोटेशन जीता जाता है, वही ख़रीद, साइट के काम और बिलिंग तक चलता है, इसलिए प्रोजेक्ट चलते-चलते उसका मुनाफ़ा दिखता रहता है। |
| products.buildgrid.screens[0].alt | BuildGrid dashboard for a demo interior firm: pipeline value, collected this month, outstanding and active projects, a needs-attention list of follow-ups, low stock and unpaid invoices, and a lead funnel by stage. | एक डेमो इंटीरियर फ़र्म का BuildGrid डैशबोर्ड: पाइपलाइन की क़ीमत, इस महीने की वसूली, बकाया और चालू प्रोजेक्ट, ध्यान देने वाली सूची में फ़ॉलो-अप, कम स्टॉक और बकाया बिल, और चरण के हिसाब से पूछताछ का फ़नल। |
| products.buildgrid.screens[0].caption | Dashboard: what needs attention today, with the pipeline, collections and lead funnel beside it. | डैशबोर्ड: आज किस पर ध्यान देना है, साथ में पाइपलाइन, वसूली और पूछताछ का फ़नल। |
| products.buildgrid.screens[1].alt | BuildGrid leads list with open leads, negotiation and won counts, stage tabs from New to Lost, and a table of enquiries with budget, stage and assigned person. | BuildGrid की पूछताछ सूची: खुली, मोलभाव और जीती पूछताछ की गिनती, New से Lost तक चरणों के टैब, और बजट, चरण और ज़िम्मेदार व्यक्ति के साथ पूछताछ की टेबल। |
| products.buildgrid.screens[1].caption | Leads, from first call to won, with budget, stage and owner. | पूछताछ, पहली कॉल से जीत तक, बजट, चरण और ज़िम्मेदार के साथ। |
| products.buildgrid.screens[2].alt | BuildGrid clients list with total, active and live-project counts, and a table of clients with type, projects, contract value and status. | BuildGrid की ग्राहक सूची: कुल, सक्रिय और चालू प्रोजेक्ट की गिनती, और प्रकार, प्रोजेक्ट, कॉन्ट्रैक्ट की क़ीमत और स्थिति के साथ ग्राहकों की टेबल। |
| products.buildgrid.screens[2].caption | Clients with their projects and contract value. | ग्राहक, उनके प्रोजेक्ट और कॉन्ट्रैक्ट की क़ीमत के साथ। |
| products.buildgrid.screens[3].alt | BuildGrid projects list with stage tabs from Planning to Completed, and a table of projects with client, stage, manager, timeline and contract value. | BuildGrid की प्रोजेक्ट सूची: Planning से Completed तक चरणों के टैब, और ग्राहक, चरण, मैनेजर, समय-सीमा और कॉन्ट्रैक्ट की क़ीमत के साथ प्रोजेक्ट की टेबल। |
| products.buildgrid.screens[3].caption | Projects by stage, each with its client, manager, timeline and contract value. | चरण के हिसाब से प्रोजेक्ट, हर एक का ग्राहक, मैनेजर, समय-सीमा और कॉन्ट्रैक्ट की क़ीमत। |
| products.buildgrid.screens[4].alt | BuildGrid quotation in draft with two sliding-window items shown as drawings with dimensions, quantities and prices, and subtotal, discount, tax and total. | BuildGrid में ड्राफ़्ट कोटेशन: दो स्लाइडिंग खिड़कियाँ, नाप के साथ ड्रॉइंग, मात्रा और दाम, और सबटोटल, छूट, टैक्स और कुल। |
| products.buildgrid.screens[4].caption | A quotation with the design drawing for each item, then subtotal, discount, tax and total. | हर आइटम की डिज़ाइन ड्रॉइंग वाला कोटेशन, फिर सबटोटल, छूट, टैक्स और कुल। |
| products.buildgrid.screens[5].alt | The quotation as a PDF: a letterhead, a table of two sliding windows with drawings and specifications, total area and windows, and subtotal, GST and grand total. | PDF के रूप में कोटेशन: लेटरहेड, ड्रॉइंग और विवरण के साथ दो स्लाइडिंग खिड़कियों की टेबल, कुल एरिया और खिड़कियाँ, और सबटोटल, GST और कुल रक़म। |
| products.buildgrid.screens[5].caption | The same quotation as a PDF, with specifications and GST. | वही कोटेशन PDF में, विवरण और GST के साथ। |
| products.buildgrid.screensNote | Screens from a demo account with sample data. Test text in the quotation PDF has been removed. | डेमो अकाउंट की स्क्रीन, नमूना डेटा के साथ। कोटेशन PDF से टेस्ट टेक्स्ट हटाया गया है। |
| products.buildgrid.demoMessage | Hi KVI, I'd like a demo of BuildGrid for my interior design firm. | नमस्ते KVI, मुझे अपनी इंटीरियर डिज़ाइन फ़र्म के लिए BuildGrid का डेमो चाहिए। |

## Rice page and pre-order

File: `src/i18n/hi/rice.js`

| Where | English | Hindi |
|---|---|---|
| ricePage.eyebrow | KVI Greens · Pre-launch | KVI Greens · लॉन्च से पहले |
| ricePage.line | The fragrance of Mokari. | मोकरी की ख़ुशबू। |
| ricePage.back | All of KVI Greens | KVI Greens के बारे में सब |
| ricePage.factsTitle | The product | प्रोडक्ट |
| ricePage.facts[0] | Variety: Gobindbhog, a short-grain aromatic rice | क़िस्म: गोविंदभोग, छोटे दाने वाला ख़ुशबूदार चावल |
| ricePage.facts[1] | Grown in: Mokari, Kaimur, India | कहाँ उगता है: मोकरी, कैमूर, भारत |
| ricePage.facts[2] | Planned packs: 500 g and 1 kg | आने वाले पैक: 500 ग्राम और 1 किलो |
| ricePage.facts[3] | Status: Pre-launch, not yet on sale | स्थिति: लॉन्च से पहले, अभी बिक्री शुरू नहीं |
| ricePage.facts[4] | Offered by: KVI Greens, part of KV Innovations | किसकी ओर से: KVI Greens, KV Innovations का हिस्सा |
| ricePage.usesEyebrow | In the kitchen | रसोई में |
| ricePage.usesTitle | A small grain with a big fragrance. | छोटा दाना, बड़ी ख़ुशबू। |
| ricePage.usesNote | Illustrative photographs. The dishes shown were not cooked with Mokari Gobindbhog Rice. | उदाहरण के लिए फ़ोटो। दिखाए गए व्यंजन मोकरी गोविंदभोग चावल से नहीं बने हैं। |
| ricePage.uses[0].title | Kheer | खीर |
| ricePage.uses[0].body | The preparation Gobindbhog is traditionally known for: the short grain cooks soft in milk. | गोविंदभोग जिसके लिए पारंपरिक रूप से जाना जाता है: छोटा दाना दूध में नरम पकता है। |
| ricePage.uses[1].title | Pulao | पुलाव |
| ricePage.uses[1].body | An aromatic base where the rice is meant to be noticed. | ख़ुशबूदार पुलाव, जिसमें चावल ख़ुद अपनी पहचान बनाता है। |
| ricePage.uses[2].title | Festive dishes | त्योहार के पकवान |
| ricePage.uses[2].body | A fitting rice for special festive cooking. | त्योहारों की ख़ास रसोई के लिए सही चावल। |
| ricePage.tradeTitle | Buying for a shop, kitchen or institution? | दुकान, रसोई या संस्थान के लिए ख़रीदना है? |
| ricePage.tradeBody | Distributors, retailers, restaurants and institutional buyers can register interest before launch. | डिस्ट्रीब्यूटर, दुकानदार, रेस्टोरेंट और संस्थान लॉन्च से पहले अपनी रुचि दर्ज करा सकते हैं। |
| ricePage.tradeCta | Talk to KVI Greens | KVI Greens से बात करें |
| ricePage.farms | Kaimur Farms | Kaimur Farms |
| featuredProduct.name | Mokari Gobindbhog Rice | मोकरी गोविंदभोग चावल |
| featuredProduct.status | Pre-launch | लॉन्च से पहले |
| featuredProduct.body | A premium aromatic rice offered by KVI Greens, highlighting the distinctive fragrance and culinary heritage of Gobindbhog rice, traditionally used in preparations such as kheer. | KVI Greens का एक बढ़िया ख़ुशबूदार चावल, जो गोविंदभोग की ख़ास ख़ुशबू और रसोई की पुरानी परंपरा को सामने लाता है। यह चावल पारंपरिक रूप से खीर जैसे पकवानों में इस्तेमाल होता है। |
| featuredProduct.variety | Gobindbhog is a short-grain aromatic rice traditionally prized in eastern India. The product takes its name from Mokari village in Kaimur, long associated with Gobindbhog rice. | गोविंदभोग छोटे दाने वाला ख़ुशबूदार चावल है, जिसे पूर्वी भारत में पारंपरिक रूप से बहुत पसंद किया जाता है। इस प्रोडक्ट का नाम कैमूर के मोकरी गाँव से है, जो लंबे समय से गोविंदभोग चावल के लिए जाना जाता है। |
| featuredProduct.availability | Not yet on sale. Prices and purchase details will be published here at launch. Distributors, retailers and institutional buyers can register interest now. | अभी बिक्री शुरू नहीं हुई है। लॉन्च पर दाम और ख़रीदने की जानकारी यहीं दी जाएगी। डिस्ट्रीब्यूटर, दुकानदार और संस्थान अभी अपनी रुचि दर्ज करा सकते हैं। |
| ricePack.alt | Design of the 1 kg Mokari Gobindbhog Rice pack from KVI Greens: a kraft paper pouch with a window showing the short white grains, beside a bowl and a sack of rice | KVI Greens के 1 किलो मोकरी गोविंदभोग चावल के पैक का डिज़ाइन: खिड़की वाला क्राफ़्ट पेपर पाउच जिसमें छोटे सफ़ेद दाने दिखते हैं, पास में चावल का कटोरा और बोरी |
| ricePack.caption | Pack design, 1 kg. Not yet on sale; the final pack may differ. | पैक का डिज़ाइन, 1 किलो। अभी बिक्री शुरू नहीं हुई; असली पैक अलग हो सकता है। |
| riceHarvest.line | Every grain starts as a harvest. | हर दाना एक फ़सल से शुरू होता है। |
| riceHarvest.note | Rice harvest in Raichur, Karnataka. | रायचूर, कर्नाटक में धान की कटाई। |
| riceCopy.packLegend | Pack size | पैक का साइज़ |
| riceCopy.preorder | Pre-order on WhatsApp | WhatsApp पर प्री-ऑर्डर करें |
| riceCopy.preorderLabel | Pre-order the 1 kg pack on WhatsApp (opens WhatsApp) | 1 kg का पैक WhatsApp पर प्री-ऑर्डर करें (WhatsApp खुलेगा) |
| riceCopy.note | No payment now. We’ll message you when the first harvest is packed. | अभी कोई भुगतान नहीं। पहली फ़सल पैक होते ही हम आपको मैसेज करेंगे। |
| riceCopy.interest | Register interest instead | इसके बजाय रुचि दर्ज करें |
| riceCopy.message | Hi KVI, I'd like to pre-order Mokari Gobindbhog Rice, 1 kg pack. Please message me when the first harvest is packed. | नमस्ते KVI, मुझे मोकरी गोविंदभोग चावल का 1 kg पैक प्री-ऑर्डर करना है। पहली फ़सल पैक होने पर मुझे मैसेज करें। |
| packs[0].label | 500 g | 500 ग्राम |
| packs[1].label | 1 kg | 1 किलो |

## Contact page and form

File: `src/i18n/hi/contact.js`

| Where | English | Hindi |
|---|---|---|
| contactPage.title | Talk to us. | हमसे बात करें। |
| contactPage.lead | Tell us about your land, farm, project or idea, and we will reply by email or phone. | अपनी ज़मीन, फ़ार्म, प्रोजेक्ट या आइडिया के बारे में बताइए, हम ईमेल या फ़ोन से जवाब देंगे। |
| contactPage.email | Email | ईमेल |
| contactPage.phone | Phone and WhatsApp | फ़ोन और WhatsApp |
| contactPage.companyLabel | Company | कंपनी |
| contactForm.formLabel | Enquiry form | पूछताछ फ़ॉर्म |
| contactForm.type | Enquiry type | पूछताछ का विषय |
| contactForm.name | Name | नाम |
| contactForm.email | Email | ईमेल |
| contactForm.phone | Phone (optional) | फ़ोन (ज़रूरी नहीं) |
| contactForm.organisation | Organisation or farm (optional) | संस्था या फ़ार्म (ज़रूरी नहीं) |
| contactForm.message | Message | संदेश |
| contactForm.productMessage | I'd like to know more about DineGrid. | मुझे DineGrid के बारे में और जानना है। |
| contactForm.errors.name | Enter your name. | अपना नाम लिखें। |
| contactForm.errors.email | Enter your email. | अपना ईमेल लिखें। |
| contactForm.errors.emailInvalid | Enter a valid email address. | सही ईमेल पता लिखें। |
| contactForm.errors.message | Add a little more detail (at least 10 characters). | थोड़ा और विस्तार से लिखें (कम से कम 10 अक्षर)। |
| contactForm.submit | Send enquiry | पूछताछ भेजें |
| contactForm.submitting | Sending… | भेजा जा रहा है… |
| contactForm.failed | The enquiry could not be sent. Try again, or email us at kaimurvalleyinnovations@gmail.com. | पूछताछ नहीं भेजी जा सकी। फिर से कोशिश करें, या हमें kaimurvalleyinnovations@gmail.com पर ईमेल करें। |
| contactForm.sentTitle | Your enquiry has been sent. | आपकी पूछताछ भेज दी गई है। |
| contactForm.sentBody | We will reply to DineGrid. | हम DineGrid पर जवाब देंगे। |
| contactForm.draftTitle | One more step: send it from your email app. | एक क़दम और: इसे अपने ईमेल ऐप से भेजें। |
| contactForm.draftBody | Your message is ready as an email to kaimurvalleyinnovations@gmail.com. Open it in your email app and press send. You can also reach us by phone or WhatsApp. | आपका संदेश kaimurvalleyinnovations@gmail.com के लिए ईमेल के रूप में तैयार है। इसे अपने ईमेल ऐप में खोलें और भेजें दबाएँ। आप हमें फ़ोन या WhatsApp पर भी संपर्क कर सकते हैं। |
| contactForm.openEmail | Open in email app | ईमेल ऐप में खोलें |
| contactForm.whatsappInstead | WhatsApp instead | इसके बजाय WhatsApp |
| contactForm.deliveryNote | Sending prepares your enquiry as an email to kaimurvalleyinnovations@gmail.com in your email app. Press send there to deliver it. We reply by email or phone. | भेजने पर आपकी पूछताछ आपके ईमेल ऐप में kaimurvalleyinnovations@gmail.com के लिए ईमेल के रूप में तैयार होती है। उसे भेजने के लिए वहाँ भेजें दबाएँ। हम ईमेल या फ़ोन से जवाब देते हैं। |
| enquiryTypes[0].label | General enquiries | आम पूछताछ |
| enquiryTypes[1].label | Agricultural partnerships | खेती में साझेदारी |
| enquiryTypes[2].label | Farm development | फ़ार्म डेवलपमेंट |
| enquiryTypes[3].label | Technology solutions | टेक्नोलॉजी और सॉफ़्टवेयर |
| enquiryTypes[4].label | Infrastructure projects | इंफ़्रास्ट्रक्चर प्रोजेक्ट |
| enquiryTypes[5].label | Product partnerships | प्रोडक्ट साझेदारी |
| enquiryTypes[6].label | Careers | नौकरी |

## Photo descriptions

File: `src/i18n/hi/media.js`

| Where | English | Hindi |
|---|---|---|
| mediaAlt.rice-harvest | A farmer cutting ripe golden rice with a sickle in a field in Raichur, Karnataka | रायचूर, कर्नाटक के एक खेत में दरांती से पका सुनहरा धान काटता किसान |
| mediaAlt.kheer | A bowl of rice kheer topped with raisins and slivered nuts | किशमिश और कटे मेवों से सजी चावल की खीर का कटोरा |
| mediaAlt.pulao | A mound of pulao on a banana leaf with a mutton curry, curd, chutney and cucumber | केले के पत्ते पर पुलाव, साथ में मटन करी, दही, चटनी और खीरा |
| mediaAlt.festive-kheer | A plate of kheer decorated with rings of pomegranate seeds and pistachio | अनार के दानों और पिस्ते के घेरों से सजी खीर की प्लेट |
| mediaAlt.aerial-farm | Aerial view of patchwork agricultural fields, farm buildings and a road in Punjab, India | पंजाब, भारत में ऊपर से दिखते खेतों के टुकड़े, फ़ार्म की इमारतें और एक सड़क |
| mediaAlt.thali | A steel thali with bowls of dal and curry, rice, papad and a glass of buttermilk on a restaurant table | रेस्टोरेंट की मेज़ पर स्टील की थाली: दाल और सब्ज़ी की कटोरियाँ, चावल, पापड़ और छाछ का गिलास |
