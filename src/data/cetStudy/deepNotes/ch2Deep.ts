import { CetChapterDeepData } from '../types';
import { CH2_BOOK_PROSE_CHAPTERS } from './ch2Volumes/bookProseChapters';
import { CH2_VOL1_INDIA_PHYSICAL_DRAINAGE } from './ch2Volumes/vol1IndiaPhysicalDrainage';
import { CH2_VOL2_RAJ_PLATEAUS_LAKES_DAMS } from './ch2Volumes/vol2RajClimateLakesDams';
import { CH2_VOL3_MINERALS_CROPS_FORESTS_TRIBES } from './ch2Volumes/vol3MineralsCropsForestsTribes';

export const CH2_DEEP: CetChapterDeepData = {
  chapterId: 2,
  lastVerifiedDate: '2026-12-18',
  verifiedSources: [
    'NCERT Geography Class 11 & 12 (India: Physical Environment & Fundamentals of Physical Geography)',
    'Census of India 2011 (Registrar General & Census Commissioner, GoI)',
    'RBSE Class 9–12 Geography & Rajasthan State Forest Department Reports',
    'ICAR / NBSS&LUP Soil Classification & NTCA Tiger Reserves Official Portal',
    'Geological Survey of India (GSI) & Dept. of Mines & Geology, Rajasthan',
    'CAZRI (Jodhpur) & AFRI (Jodhpur) — Arid Ecosystem & Desertification Reference Briefs',
    'India State of Forest Report (ISFR / FSI) & MoEFCC Protected Area / Ramsar Directory',
  ],
  deepSections: [
    ...CH2_BOOK_PROSE_CHAPTERS,
    ...CH2_VOL1_INDIA_PHYSICAL_DRAINAGE,
    ...CH2_VOL2_RAJ_PLATEAUS_LAKES_DAMS,
    ...CH2_VOL3_MINERALS_CROPS_FORESTS_TRIBES,
    {
      id: 'c2-deep-rivers-matrix',
      titleEn: 'Major River Tributaries Matrix (India & Rajasthan)',
      titleHi: 'प्रमुख नदियों की सहायक नदियाँ (भारत व राजस्थान)',
      paragraphsEn: [
        'Rajasthan’s drainage is uniquely divided by the Great Indian Water Divide (Aravalli Axis) into three distinct systems: Arabian Sea drainage (Luni, Mahi, Sabarmati, West Banas), Bay of Bengal drainage (Chambal, Banas, Banganga, Gambhir), and Inland/Endorheic drainage (Ghaggar, Kantli, Kakni, Sabi, Rupangarh, Mentha) — which accounts for roughly 60% of the state’s drainage area.',
        'For India, knowing Left-bank vs Right-bank tributaries of Ganga, Godavari, and Krishna is a staple RSSB/RPSC question pattern.',
      ],
      paragraphsHi: [
        'अरावली पर्वतमाला "महान भारतीय जल विभाजक" का कार्य करती है, जो राजस्थान के अपवाह तंत्र को तीन भागों में बाँटती है: अरब सागर (लूनी, माही, साबरमती, पश्चिमी बनास), बंगाल की खाड़ी (चंबल, बनास, बाणगंगा, गंभीर) और आंतरिक अपवाह तंत्र (घग्घर, काँतली, काकनी, साबी, रूपनगढ़, मेंथा)—जो राज्य के लगभग 60% क्षेत्र में फैला है।',
        'भारत की नदियों में गंगा, गोदावरी और कृष्णा के प्रमुख उद्गम और सहायक नदियों का मिलान CET में बार-बार पूछा जाता है।',
      ],
      tables: [
        {
          id: 'c2-deep-tbl-rivers',
          titleEn: 'Verified Origin & Tributary Matrix',
          titleHi: 'प्रमुख नदियों का उद्गम एवं सहायक नदियाँ',
          pyqBadge: 'High-Yield',
          headersEn: ['River', 'Origin', 'Major Tributaries', 'Special Exam Fact'],
          headersHi: ['नदी', 'उद्गम स्थल', 'प्रमुख सहायक नदियाँ', 'परीक्षा उपयोगी विशेष तथ्य'],
          rows: [
            {
              en: ['Chambal', 'Janapao Hills (MP)', 'Banas, Kali Sindh, Parbati, Mej, Kural, Bamani', 'Creates ravines (badland topography); perennial'],
              hi: ['चंबल', 'जानापाव की पहाड़ियाँ (म.प्र.)', 'बनास, कालीसिंध, पार्वती, मेज, कुराल, बामनी', 'बीहड़/उत्खात स्थलाकृति; राजस्थान की बारहमासी नदी'],
            },
            {
              en: ['Banas', 'Khamnor Hills (Rajsamand)', 'Berach, Kothari, Khari, Mansi, Morel, Dhundh', 'Called "Van Ki Asha"; longest flowing wholly inside Raj.'],
              hi: ['बनास', 'खमनोर की पहाड़ियाँ (राजसमंद)', 'बेड़च, कोठारी, खारी, मानसी, मोरेल, ढूँढ़', '"वन की आशा"; पूर्णतः राजस्थान में बहने वाली सबसे लंबी नदी'],
            },
            {
              en: ['Luni', 'Nag Pahar (Ajmer)', 'Jojari (only right bank), Sukri, Jawai, Bandi, Sagi, Khari', 'Water turns brackish after Balotra'],
              hi: ['लूनी', 'नाग पहाड़ (अजमेर)', 'जोजड़ी (एकमात्र दाएँ किनारे से), सूकड़ी, जवाई, बांडी, सागी, खारी', 'बालोतरा के बाद जल खारा हो जाता है'],
            },
            {
              en: ['Mahi', 'Mehad Lake (Amaru, MP)', 'Som, Jakham, Anas, Chap, Eru, Moren', 'Crosses Tropic of Cancer TWICE in inverted U-shape'],
              hi: ['माही', 'मेहद झील (अमरोरू, म.प्र.)', 'सोम, जाखम, अनास, चाप, इरू, मोरेन', 'कर्क रेखा को दो बार उल्टे U आकार में काटती है'],
            },
            {
              en: ['Ganga', 'Gangotri Glacier (Bhagirathi)', 'L: Ramganga, Gomti, Ghaghara, Gandak, Kosi | R: Yamuna, Son', 'Devprayag: Bhagirathi + Alaknanda'],
              hi: ['गंगा', 'गंगोत्री हिमनद (भागीरथी)', 'बाएँ: रामगंगा, गोमती, घाघरा, गंडक, कोसी | दाएँ: यमुना, सोन', 'देवप्रयाग में भागीरथी + अलकनंदा का संगम'],
            },
            {
              en: ['Godavari', 'Trimbakeshwar (Nashik, MH)', 'Pravara, Purna, Pranhita, Indravati, Sabari, Manjra', 'Called "Dakshin Ganga" / Vridha Ganga'],
              hi: ['गोदावरी', 'त्र्यंबकेश्वर (नासिक, महाराष्ट्र)', 'प्रवरा, पूर्णा, प्राणहिता, इंद्रावती, शबरी, मंजरा', '"दक्षिण गंगा" / वृद्ध गंगा उपनाम'],
            },
            {
              en: ['Krishna', 'Mahabaleshwar (MH)', 'Tungabhadra, Bhima, Koyna, Musi, Ghataprabha, Malaprabha', '2nd largest east-flowing peninsular river'],
              hi: ['कृष्णा', 'महाबलेश्वर (महाराष्ट्र)', 'तुंगभद्रा, भीमा, कोयना, मूसी, घाटप्रभा, मालप्रभा', 'प्रायद्वीपीय भारत की दूसरी बड़ी पूर्व-वाहिनी नदी'],
            },
          ],
        },
      ],
    },
    {
      id: 'c2-deep-census-2011',
      titleEn: 'Rajasthan Census 2011 (Verified Official Highlights)',
      titleHi: 'राजस्थान जनगणना 2011 (आधिकारिक सत्यापित आँकड़े)',
      paragraphsEn: [
        'Until the next decennial census publishes official final figures, Census 2011 remains the authoritative examination baseline for RSSB and RPSC. Every key indicator below is cross-checked with the Registrar General of India (GoI) release.',
        'Notice the clear distinction between Rajasthan’s overall sex ratio (928) and child sex ratio 0–6 years (888), as well as male literacy (79.2%) vs female literacy (52.1%).',
      ],
      paragraphsHi: [
        'आगामी दशकीय जनगणना के अंतिम आँकड़े प्रकाशित होने तक RSSB एवं RPSC परीक्षाओं में जनगणना 2011 के आधिकारिक आँकड़े ही मान्य हैं। नीचे दिए गए सभी संकेतक भारत के महापंजीयक (Census of India 2011) से सत्यापित हैं।',
        'परीक्षा में कुल लिंगानुपात (928) और शिशु लिंगानुपात 0–6 वर्ष (888) तथा पुरुष साक्षरता (79.2%) बनाम महिला साक्षरता (52.1%) का अंतर विशेष रूप से पूछा जाता है।',
      ],
      tables: [
        {
          id: 'c2-deep-tbl-census',
          titleEn: 'Census 2011 Key Metrics — Rajasthan vs India',
          titleHi: 'जनगणना 2011 प्रमुख संकेतक — राजस्थान बनाम भारत',
          pyqBadge: 'Mandatory Fact',
          headersEn: ['Indicator', 'Rajasthan (2011)', 'India (2011)', 'Highest / Lowest (Raj.)'],
          headersHi: ['संकेतक', 'राजस्थान (2011)', 'भारत (2011)', 'सर्वाधिक / न्यूनतम (राजस्थान)'],
          rows: [
            {
              en: ['Total Population', '6,85,48,437 (~6.85 cr)', '121.08 cr', 'Max: Jaipur | Min: Jaisalmer'],
              hi: ['कुल जनसंख्या', '6,85,48,437 (~6.85 करोड़)', '121.08 करोड़', 'सर्वाधिक: जयपुर | न्यूनतम: जैसलमेर'],
            },
            {
              en: ['Decadal Growth Rate (2001–11)', '21.3%', '17.7%', 'Max: Barmer (32.5%) | Min: Ganganagar (10.0%)'],
              hi: ['दशकीय वृद्धि दर (2001–11)', '21.3%', '17.7%', 'सर्वाधिक: बाड़मेर (32.5%) | न्यूनतम: श्रीगंगानगर (10.0%)'],
            },
            {
              en: ['Population Density (per sq. km)', '200', '382', 'Max: Jaipur (595) | Min: Jaisalmer (17)'],
              hi: ['जनसंख्या घनत्व (प्रति वर्ग कि.मी.)', '200', '382', 'सर्वाधिक: जयपुर (595) | न्यूनतम: जैसलमेर (17)'],
            },
            {
              en: ['Sex Ratio (females / 1000 males)', '928', '943', 'Max: Dungarpur (994) | Min: Dholpur (846)'],
              hi: ['लिंगानुपात (प्रति 1000 पुरुष)', '928', '943', 'सर्वाधिक: डूँगरपुर (994) | न्यूनतम: धौलपुर (846)'],
            },
            {
              en: ['Child Sex Ratio (0–6 yrs)', '888', '919', 'Max: Banswara (934) | Min: Jhunjhunu (837)'],
              hi: ['शिशु लिंगानुपात (0–6 वर्ष)', '888', '919', 'सर्वाधिक: बाँसवाड़ा (934) | न्यूनतम: झुंझुनू (837)'],
            },
            {
              en: ['Total Literacy Rate', '66.1%', '73.0%', 'Max: Kota (76.6%) | Min: Jalore (54.9%)'],
              hi: ['कुल साक्षरता दर', '66.1%', '73.0%', 'सर्वाधिक: कोटा (76.6%) | न्यूनतम: जालोर (54.9%)'],
            },
            {
              en: ['Male / Female Literacy', '79.2% / 52.1%', '80.9% / 64.6%', 'Female Max: Kota | Female Min: Jalore'],
              hi: ['पुरुष / महिला साक्षरता', '79.2% / 52.1%', '80.9% / 64.6%', 'महिला सर्वाधिक: कोटा | न्यूनतम: जालोर'],
            },
          ],
        },
      ],
    },
    {
      id: 'c2-deep-soils-forests-monsoon',
      titleEn: 'USDA Soil Classification, Monsoon Mechanism & State Flora',
      titleHi: 'USDA मृदा वर्गीकरण, मानसून क्रियाविधि एवं राज्य वनस्पति',
      paragraphsEn: [
        'Modern RSSB exams frequently test the scientific (USDA) soil orders of Rajasthan rather than only local names. Aridisols dominate the arid western plains, Entisols cover the sandy Thar belt, Inceptisols appear across the semi-arid Aravalli foothills, Alfisols span the fertile eastern alluvial plains, and Vertisols form the black clay soil of the Hadoti plateau.',
        'In climatology, India’s summer monsoon is driven by differential heating of land and ocean, northward shifting of the ITCZ (Inter-Tropical Convergence Zone), Tibetan Plateau heating, and the Mascarene High. In winter, Western Disturbances originating over the Mediterranean bring light rain called "Mawath" (golden drops for Rabi wheat in Rajasthan).',
      ],
      paragraphsHi: [
        'आधुनिक RSSB परीक्षाओं में स्थानीय नामों के बजाय वैज्ञानिक (USDA) मृदा वर्गों से प्रश्न अधिक पूछे जाते हैं। पश्चिमी शुष्क क्षेत्र में एरिडिसोल्स, रेतीले थार क्षेत्र में एंटीसोल्स, अरावली तलहटी में इनसेप्टीसोल्स, पूर्वी जलोढ़ मैदानों में एल्फीसोल्स तथा हाड़ौती पठार में काली मृदा (वर्टीसोल्स) पाई जाती है।',
        'भारत का ग्रीष्मकालीन मानसून स्थल-जल के असमान तापन, ITCZ के उत्तर खिसकने, तिब्बत पठार के तापन और मैस्करिन उच्च वायुदाब से नियंत्रित होता है। शीतकाल में भूमध्यसागर से आने वाले पश्चिमी विक्षोभ से होने वाली हल्की वर्षा "मावठ" कहलाती है, जो रबी की फसल (गेहूँ) के लिए "गोल्डन ड्रॉप्स" मानी जाती है।',
      ],
      tables: [
        {
          id: 'c2-deep-tbl-soils',
          titleEn: '5 USDA Soil Orders in Rajasthan & Key State Symbols',
          titleHi: 'राजस्थान की 5 वैज्ञानिक (USDA) मृदाएँ एवं राज्य प्रतीक',
          headersEn: ['Soil Order / Forest Symbol', 'Region / Scientific Name', 'Key Exam Characteristic'],
          headersHi: ['मृदा वर्ग / प्रतीक', 'क्षेत्र / वैज्ञानिक नाम', 'प्रमुख परीक्षा विशेषता'],
          rows: [
            {
              en: ['Aridisols', 'Western dry belt (Jodhpur, Jaisalmer, Barmer, Bikaner)', 'Low moisture, calcareous layers, desert vegetation'],
              hi: ['एरिडिसोल्स (Aridisols)', 'पश्चिमी शुष्क मरुस्थल', 'नमी की कमी, चूने की परत, मरुस्थलीय वनस्पति'],
            },
            {
              en: ['Entisols', 'Largest belt in Western Rajasthan', 'Pale brown sandy soil; low humus'],
              hi: ['एंटीसोल्स (Entisols)', 'पश्चिमी राजस्थान में सर्वाधिक विस्तृत', 'हल्की भूरी रेतीली मिट्टी; ह्यूमस की कमी'],
            },
            {
              en: ['Inceptisols', 'Semi-arid Aravalli foothills (Udaipur, Sirohi, Bhilwara)', 'Red-brown hill soil'],
              hi: ['इनसेप्टीसोल्स (Inceptisols)', 'अर्द्धशुष्क व अरावली ढाल (उदयपुर, सिरोही, भीलवाड़ा)', 'लाल-भूरी पर्वतीय मृदा'],
            },
            {
              en: ['Alfisols', 'Eastern plains (Jaipur, Alwar, Bharatpur, Tonk)', 'Fertile alluvial soil; high agricultural yield'],
              hi: ['एल्फीसोल्स (Alfisols)', 'पूर्वी मैदान (जयपुर, अलवर, भरतपुर, टोंक)', 'उपजाऊ जलोढ़ मृदा; सर्वाधिक कृषि उत्पादन'],
            },
            {
              en: ['Vertisols', 'Hadoti plateau (Kota, Bundi, Baran, Jhalawar)', 'Black clayey cotton soil; high moisture retention'],
              hi: ['वर्टीसोल्स (Vertisols)', 'हाड़ौती पठार (कोटा, बूँदी, बाराँ, झालावाड़)', 'काली चिकनी (रेगुर) मृदा; नमी धारण क्षमता उच्च'],
            },
            {
              en: ['Khejri (State Tree, 1983)', 'Prosopis cineraria', 'Called "Kalpavriksha of Thar" / "Janti"'],
              hi: ['खेजड़ी (राज्य वृक्ष, 1983)', 'प्रोसोपिस सिनेरेरिया', '"थार का कल्पवृक्ष" / "जाँटी"'],
            },
            {
              en: ['Rohida (State Flower, 1983)', 'Tecomella undulata', 'Called "Teak of Marwar" / Marwar Sagwan'],
              hi: ['रोहिड़ा (राज्य पुष्प, 1983)', 'टेकोमेला अंडुलेटा', '"मारवाड़ का टीक" / मरुस्थल का सागवान'],
            },
          ],
        },
        {
          id: 'c2-deep-tbl-tigers',
          titleEn: '5 Notified Tiger Reserves of Rajasthan (NTCA Verified)',
          titleHi: 'राजस्थान के 5 अधिसूचित बाघ अभयारण्य (NTCA सत्यापित)',
          pyqBadge: 'Updated Verified',
          headersEn: ['Tiger Reserve', 'Order', 'Key Districts / Feature'],
          headersHi: ['बाघ अभयारण्य', 'क्रम', 'प्रमुख क्षेत्र / विशेषता'],
          rows: [
            {
              en: ['Ranthambore', '1st (1973–74)', 'Sawai Madhopur; oldest Project Tiger reserve in Raj.'],
              hi: ['रणथंभौर', 'प्रथम (1973–74)', 'सवाई माधोपुर; राज्य का सबसे पुराना प्रोजेक्ट टाइगर'],
            },
            {
              en: ['Sariska', '2nd (1978–79)', 'Alwar; Aravalli hills & Pandupol temple'],
              hi: ['सरिस्का', 'द्वितीय (1978–79)', 'अलवर; अरावली पहाड़ियाँ व पांडुपोल'],
            },
            {
              en: ['Mukundra Hills', '3rd (2013)', 'Kota–Jhalawar–Chittorgarh–Bundi belt'],
              hi: ['मुकुंदरा हिल्स', 'तृतीय (2013)', 'कोटा–झालावाड़–चित्तौड़गढ़–बूँदी क्षेत्र'],
            },
            {
              en: ['Ramgarh Vishdhari', '4th (2022)', 'Bundi; corridor between Ranthambore & Mukundra'],
              hi: ['रामगढ़ विषधारी', 'चतुर्थ (2022)', 'बूँदी; रणथंभौर और मुकुंदरा के बीच कॉरिडोर'],
            },
            {
              en: ['Dholpur–Karauli', '5th (2023)', 'Dholpur & Karauli (54th Tiger Reserve of India)'],
              hi: ['धौलपुर–करौली', 'पंचम (2023)', 'धौलपुर व करौली (भारत का 54वाँ बाघ अभयारण्य)'],
            },
          ],
        },
      ],
    },
  ],
  examTraps: [
    {
      trapEn: 'Mixing up scientific names of Khejri and Rohida.',
      trapHi: 'खेजड़ी और रोहिड़ा के वैज्ञानिक नाम आपस में बदल देना।',
      factEn: 'Khejri = Prosopis cineraria (State Tree). Rohida = Tecomella undulata (State Flower). Chinkara = Gazella bennettii (State Animal, wildlife). Godawan = Ardeotis nigriceps (State Bird).',
      factHi: 'खेजड़ी = प्रोसोपिस सिनेरेरिया (राज्य वृक्ष), रोहिड़ा = टेकोमेला अंडुलेटा (राज्य पुष्प), चिंकारा = गजेला बेनेटी (राज्य वन्यजीव पशु), गोडावण = आर्डियोटिस नाइग्रिसेप्स (राज्य पक्षी)।',
    },
    {
      trapEn: 'Thinking El Niño strengthens the Indian monsoon.',
      trapHi: 'यह समझना कि अल नीनो भारतीय मानसून को मजबूत करता है।',
      factEn: 'El Niño warms the eastern Pacific and generally WEAKENS Indian monsoon rainfall (drought risk), whereas La Niña strengthens monsoon rainfall.',
      factHi: 'अल नीनो भारतीय मानसून को सामान्यतः कमजोर करता है, जबकि ला नीना मानसून को मजबूत बनाता है।',
    },
    {
      trapEn: 'Confusing district area vs population rankings (Census 2011).',
      trapHi: 'क्षेत्रफल और जनसंख्या वाले सबसे छोटे/बड़े जिलों में भ्रम।',
      factEn: 'In Census 2011, Jaisalmer is the lowest in BOTH total population & density (17), and largest in area. Note: Verify updated Rajasthan district-boundary notifications separately for administrative trivia.',
      factHi: 'जनगणना 2011 में जैसलमेर जनसंख्या व घनत्व (17) दोनों में न्यूनतम और क्षेत्रफल में सबसे बड़ा था। नए जिला पुनर्गठन से जुड़ी अधिसूचनाओं को अलग से जाँचकर पढ़ें।',
    },
    {
      trapEn: 'Counting "Desert National Park" among Rajasthan’s 3 official National Parks.',
      trapHi: '"राष्ट्रीय मरु उद्यान" को नाम के कारण राष्ट्रीय उद्यान मान लेना।',
      factEn: 'Despite the name, Desert National Park (Jaisalmer–Barmer) is legally notified as a WILDLIFE SANCTUARY. Rajasthan’s 3 true National Parks are Ranthambore, Keoladeo Ghana, and Mukundra Hills.',
      factHi: 'नाम में "उद्यान" होने के बावजूद राष्ट्रीय मरु उद्यान कानूनी रूप से एक वन्यजीव अभयारण्य है। राजस्थान के 3 वास्तविक राष्ट्रीय उद्यान हैं: रणथंभौर, केवलादेव घना और मुकुंदरा हिल्स।',
    },
    {
      trapEn: 'Thinking Gandhisagar Dam is located inside Rajasthan.',
      trapHi: 'गाँधी सागर बाँध को राजस्थान में स्थित मान लेना।',
      factEn: 'Of the 4 dams on Chambal, Gandhi Sagar is located in Mandsaur district of MADHYA PRADESH; Rana Pratap Sagar, Jawahar Sagar, and Kota Barrage lie inside Rajasthan.',
      factHi: 'चंबल के 4 बाँधों में से गाँधी सागर बाँध मध्य प्रदेश (मंदसौर) में स्थित है; शेष तीनों (राणा प्रताप सागर, जवाहर सागर, कोटा बैराज) राजस्थान में हैं।',
    },
    {
      trapEn: 'Assuming Didwana Lake salt is used primarily for edible cooking salt.',
      trapHi: 'डीडवाना झील के नमक को खाने के लिए सर्वोत्तम मान लेना।',
      factEn: 'Pachpadra produces the purest edible salt (~98% NaCl). Didwana salt contains high sodium sulphate (Na₂SO₄), making it suited mainly for industrial chemical use.',
      factHi: 'पचपदरा का नमक खाने योग्य सर्वाधिक शुद्ध (~98% NaCl) है, जबकि डीडवाना के नमक में सोडियम सल्फेट अधिक होने से वह मुख्यतः औद्योगिक उपयोग में आता है।',
    },
  ],
};
