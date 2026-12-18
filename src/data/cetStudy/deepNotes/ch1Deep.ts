import { CetChapterDeepData } from '../types';
import { CH1_BOOK_PROSE_CHAPTERS } from './ch1Volumes/bookProseChapters';
import { CH1_VOL1_ANCIENT_MEDIEVAL_INDIA } from './ch1Volumes/vol1AncientMedievalIndia';
import { CH1_VOL2_MODERN_INDIA } from './ch1Volumes/vol2ModernIndia';
import { CH1_VOL3_RAJPUTANA_DYNASTIES_1857 } from './ch1Volumes/vol3RajputanaDynasties1857';
import { CH1_VOL4_PEASANT_INTEGRATION } from './ch1Volumes/vol4PeasantIntegration';
import { CH1_VOL5_ART_CULTURE_HERITAGE } from './ch1Volumes/vol5ArtCultureHeritage';
import { CH1_VOL6_EXTRA_DEEP_MASTERY } from './ch1Volumes/vol6ExtraDeepMastery';

export const CH1_DEEP: CetChapterDeepData = {
  chapterId: 1,
  lastVerifiedDate: '2026-12-18',
  verifiedSources: [
    'NCERT History Class 6–12 (Our Pasts & Themes in Indian History)',
    'RBSE Rajasthan Adhyayan (Classes 9–12, Rajasthan Board of Secondary Education)',
    'Rajasthan Hindi Granth Akademi — Rajasthan ka Itihas, Sanskriti, Parampara evam Virasat',
    'ASI (Archaeological Survey of India) Protected Monuments Inventory (Rajasthan Circle)',
    'UNESCO World Heritage Centre (Hill Forts of Rajasthan & Kalbelia Intangible Heritage)',
    'Geographical Indications (GI) Registry of India — Office of CGPDTM (Rajasthan Crafts)',
    'National Archives of India & Spectrum Reference Chronology (Modern India 1757–1947)',
    'RSSB / RPSC Official CET & RAS Previous Year Question Papers (Fact Cross-Verification)',
  ],
  deepSections: [
    ...CH1_BOOK_PROSE_CHAPTERS,
    ...CH1_VOL1_ANCIENT_MEDIEVAL_INDIA,
    ...CH1_VOL2_MODERN_INDIA,
    ...CH1_VOL3_RAJPUTANA_DYNASTIES_1857,
    ...CH1_VOL4_PEASANT_INTEGRATION,
    ...CH1_VOL5_ART_CULTURE_HERITAGE,
    ...CH1_VOL6_EXTRA_DEEP_MASTERY,
    {
      id: 'c1-deep-prajamandal',
      titleEn: 'Prajamandal Movements of Rajasthan (1931–1946)',
      titleHi: 'राजस्थान के प्रजामंडल आंदोलन (1931–1946)',
      paragraphsEn: [
        'Unlike British India where the Indian National Congress led direct agitation, the princely states of Rajputana operated under indirect British paramountcy. Following the Haripura Session of the INC (1938), local civil-rights organizations called Prajamandals demanded responsible government, abolition of forced labour (begar), and press freedom.',
        'Several Prajamandals were intentionally established outside their home state borders—such as Bikaner (Calcutta), Sirohi (Bombay), Jaisalmer (Jodhpur), and Bharatpur (Rewari)—because princely darbars banned political assemblies inside their territories.',
      ],
      paragraphsHi: [
        'ब्रिटिश भारत से भिन्न, राजपूताना की देशी रियासतों में कांग्रेस का सीधा आंदोलन न होकर स्थानीय नागरिक अधिकार संगठनों अर्थात् "प्रजामंडलों" ने उत्तरदायी शासन, बेगार प्रथा की समाप्ति और प्रेस की स्वतंत्रता के लिए संघर्ष किया। कांग्रेस के हरिपुरा अधिवेशन (1938) के बाद इन आंदोलनों को व्यापक गति मिली।',
        'रियासतों में राजनीतिक सभाओं पर प्रतिबंध के कारण कई प्रजामंडल रियासत से बाहर स्थापित किए गए—जैसे बीकानेर प्रजामंडल कलकत्ता में, सिरोही प्रजामंडल बम्बई में, भरतपुर प्रजामंडल रेवाड़ी में और जैसलमेर प्रजामंडल जोधपुर में।',
      ],
      tables: [
        {
          id: 'c1-deep-tbl-prajamandal',
          titleEn: 'Complete Prajamandal Establishment Matrix (Verified)',
          titleHi: 'प्रमुख प्रजामंडल स्थापना तालिका (सत्यापित)',
          pyqBadge: 'High-Yield RSSB',
          headersEn: ['Prajamandal', 'Year', 'Founder / Key Leader', 'Venue (if outside)'],
          headersHi: ['प्रजामंडल', 'वर्ष', 'संस्थापक / प्रमुख नेता', 'स्थापना स्थान (यदि बाहर)'],
          rows: [
            {
              en: ['Jaipur (1st / Revived)', '1931 / 1936–37', 'Karpoor Chand Patni / Jamnalal Bajaj, Hiralal Shastri', 'Jaipur'],
              hi: ['जयपुर (प्रथम / पुनर्गठन)', '1931 / 1936–37', 'कर्पूरचंद पाटनी / जमनालाल बजाज, हीरालाल शास्त्री', 'जयपुर'],
            },
            {
              en: ['Bundi', '1931', 'Kantilal', 'Bundi'],
              hi: ['बूँदी', '1931', 'कांतीलाल', 'बूँदी'],
            },
            {
              en: ['Marwar (Jodhpur)', '1934', 'Jai Narayan Vyas (Pres: Bhanwarlal Saraf)', 'Jodhpur'],
              hi: ['मारवाड़ (जोधपुर)', '1934', 'जयनारायण व्यास (अध्यक्ष: भँवरलाल सराफ)', 'जोधपुर'],
            },
            {
              en: ['Bikaner', '1936 (4 Oct)', 'Magharam Vaidya', 'Calcutta (outside)'],
              hi: ['बीकानेर', '1936 (4 अक्टू.)', 'मघाराम वैद्य', 'कलकत्ता (रियासत बाहर)'],
            },
            {
              en: ['Mewar (Udaipur)', '1938 (24 Apr)', 'Manikya Lal Verma (Pres: Balwant Singh Mehta)', 'Udaipur'],
              hi: ['मेवाड़ (उदयपुर)', '1938 (24 अप्रैल)', 'माणिक्यलाल वर्मा (अध्यक्ष: बलवंत सिंह मेहता)', 'उदयपुर'],
            },
            {
              en: ['Kota (Hadoti)', '1939', 'Nayanuram Sharma & Abhinna Hari', 'Kota'],
              hi: ['कोटा (हाड़ौती)', '1939', 'नयनूराम शर्मा व अभिन्न हरि', 'कोटा'],
            },
            {
              en: ['Sirohi', '1939 (Jan)', 'Gokulbhai Bhatt (Gandhi of Rajasthan)', 'Bombay (1939) / earlier 1934'],
              hi: ['सिरोही', '1939 (जन.)', 'गोकुलभाई भट्ट (राजस्थान के गांधी)', 'बम्बई (पूर्व प्रयास 1934)'],
            },
            {
              en: ['Alwar', '1938', 'Harinarayan Sharma & Kunj Bihari Modi', 'Alwar'],
              hi: ['अलवर', '1938', 'हरिनारायण शर्मा व कुंजबिहारी मोदी', 'अलवर'],
            },
            {
              en: ['Bharatpur', '1938', 'Kishanlal Joshi (Pres: Gopilal Yadav)', 'Rewari (outside)'],
              hi: ['भरतपुर', '1938', 'किशनलाल जोशी (अध्यक्ष: गोपीलाल यादव)', 'रेवाड़ी (रियासत बाहर)'],
            },
            {
              en: ['Jaisalmer', '1945', 'Meethalal Vyas', 'Jodhpur (outside)'],
              hi: ['जैसलमेर', '1945', 'मीठालाल व्यास', 'जोधपुर (रियासत बाहर)'],
            },
          ],
        },
      ],
    },
    {
      id: 'c1-deep-tribal-wars',
      titleEn: 'Tribal Movements & Decisive Battles of Rajputana',
      titleHi: 'जनजातीय आंदोलन एवं राजपूताना के निर्णायक युद्ध',
      paragraphsEn: [
        'Southern Rajasthan witnessed deeply organized tribal reform and anti-tax movements led by Govind Giri (Bhagat Movement) and Motilal Tejawat (Eki / Bhomat Movement). Govind Giri founded the Samp Sabha in 1883 to promote temperance and unity among Bhils; the peaceful gathering on Mangarh Hill (Banswara) was fired upon by British-led Mewar Bhil Corps forces on 17 November 1913.',
        'Separately, the medieval political map of North India was repeatedly decided on Rajputana battlefields and treaties—from the Battles of Tarain to Khanwa and Dewair.',
      ],
      paragraphsHi: [
        'दक्षिणी राजस्थान में भील और गरासिया समाज ने सामाजिक सुधार एवं अनुचित करों के विरुद्ध संगठित आंदोलन चलाए। गोविंद गिरि ने 1883 में "संप सभा" की स्थापना कर भगत आंदोलन चलाया, जिसका दर्दनाक अध्याय 17 नवंबर 1913 का मानगढ़ धाम (बाँसवाड़ा) गोलीकांड था। इसी प्रकार मोतीलाल तेजावत ने 1921 में मातृकुंडिया (चित्तौड़गढ़) से "एकी आंदोलन" (भोमट भील आंदोलन) प्रारंभ किया।',
        'मध्यकालीन भारत की राजनीति में भी तराइन, रणथंभौर, सारंगपुर, खानवा, हल्दीघाटी और दिवेर के युद्ध निर्णायक सिद्ध हुए।',
      ],
      tables: [
        {
          id: 'c1-deep-tbl-battles',
          titleEn: 'Chronology of Decisive Battles & Sakas',
          titleHi: 'निर्णायक युद्ध एवं साके (कालक्रम तालिका)',
          pyqBadge: 'Frequently Asked',
          headersEn: ['Event / Battle', 'Year', 'Combatants', 'Verified Outcome / Note'],
          headersHi: ['युद्ध / साका', 'वर्ष', 'पक्ष', 'सत्यापित परिणाम / विशेष तथ्य'],
          rows: [
            {
              en: ['First & Second Battle of Tarain', '1191 & 1192', 'Prithviraj Chauhan III vs Muhammad Ghori', '1191: Prithviraj won; 1192: Ghori won'],
              hi: ['तराइन का प्रथम व द्वितीय युद्ध', '1191 व 1192', 'पृथ्वीराज चौहान तृतीय बनाम मुहम्मद गोरी', '1191: पृथ्वीराज विजयी; 1192: गोरी विजयी'],
            },
            {
              en: ['Ranthambore Siege (1st Saka of Raj.)', '1301', 'Hammir Dev Chauhan vs Alauddin Khilji', 'Jauhar led by Rani Ranga Devi (Jal Jauhar)'],
              hi: ['रणथंभौर साका (राज. का प्रथम साका)', '1301', 'हम्मीर देव चौहान बनाम अलाउद्दीन खिलजी', 'रानी रंगादेवी के नेतृत्व में जल जौहर'],
            },
            {
              en: ['Chittorgarh 1st Saka', '1303', 'Rawal Ratan Singh vs Alauddin Khilji', 'Padmini led Jauhar; Gora & Badal fell'],
              hi: ['चित्तौड़गढ़ का प्रथम साका', '1303', 'रावल रतन सिंह बनाम अलाउद्दीन खिलजी', 'पद्मिनी का जौहर; गोरा-बादल वीरगति'],
            },
            {
              en: ['Battle of Sarangpur', '1437', 'Maharana Kumbha vs Mahmud Khilji I (Malwa)', 'Kumbha built Vijay Stambh (1440–1448)'],
              hi: ['सारंगपुर का युद्ध', '1437', 'महाराणा कुम्भा बनाम महमूद खिलजी प्रथम', 'विजय स्मृति में विजय स्तंभ (1440–1448)'],
            },
            {
              en: ['Battle of Khanwa', '17 Mar 1527', 'Rana Sanga vs Babur', 'Babur used Tulghuma tactics & artillery'],
              hi: ['खानवा का युद्ध', '17 मार्च 1527', 'राणा साँगा बनाम बाबर', 'बाबर की तुलगुमा नीति व तोपखाने का प्रयोग'],
            },
            {
              en: ['Chittorgarh 2nd Saka', '1534–35', 'Rani Karnavati / Bagh Singh vs Bahadur Shah', 'Gujarat Sultanate attacked; Rakhi legend'],
              hi: ['चित्तौड़गढ़ का द्वितीय साका', '1534–35', 'रानी कर्णावती / बाघ सिंह बनाम बहादुर शाह', 'गुजरात के सुल्तान का आक्रमण'],
            },
            {
              en: ['Battle of Giri-Sumel (Jaitaran)', 'Jan 1544', 'Sher Shah Suri vs Maldeo (Jaita & Kumpa)', 'Sher Shah: "Would have lost Hindustan for bajra"'],
              hi: ['गिरि-सुमेल (जैतारण) का युद्ध', 'जन. 1544', 'शेरशाह सूरी बनाम मालदेव (जैता-कूम्पा)', 'मुट्ठी भर बाजरे वाला प्रसिद्ध कथन'],
            },
            {
              en: ['Chittorgarh 3rd Saka', '1567–68', 'Jaimal & Patta (Udai Singh II) vs Akbar', 'Jauhar led by Phool Kanwar; Akbar erected statues'],
              hi: ['चित्तौड़गढ़ का तृतीय साका', '1567–68', 'जयमल-फत्ता (उदय सिंह II) बनाम अकबर', 'फूलकँवर के नेतृत्व में जौहर'],
            },
            {
              en: ['Battle of Haldighati', '18 Jun 1576', 'Maharana Pratap vs Raja Man Singh (Akbar)', 'Col. Tod: "Thermopylae of Mewar"'],
              hi: ['हल्दीघाटी का युद्ध', '18 जून 1576', 'महाराणा प्रताप बनाम राजा मानसिंह', 'कर्नल टॉड: "मेवाड़ की थर्मोपोली"'],
            },
            {
              en: ['Battle of Dewair', '1582', 'Maharana Pratap vs Sultan Khan', 'Col. Tod: "Marathon of Mewar"'],
              hi: ['दिवेर का युद्ध', '1582', 'महाराणा प्रताप बनाम सुल्तान खाँ', 'कर्नल टॉड: "मेवाड़ का मैराथन"'],
            },
          ],
        },
      ],
    },
    {
      id: 'c1-deep-architecture-culture',
      titleEn: 'Temples, Stepwells (Baoris), Ornaments & Folk Instruments',
      titleHi: 'प्रमुख मंदिर, बावड़ियाँ, पारंपरिक आभूषण एवं लोक वाद्ययंत्र',
      paragraphsEn: [
        'Rajasthan’s sacred architecture evolved from Gurjara-Pratihara (Maha-Maru) shrines such as Osian and Kiradu to the intricate Solanki-Maru-Gurjara marble carving of Dilwara (Mount Abu) and Ranakpur (Pali). Alongside temples, arid regions perfected subterranean stepwells (baoris) that acted as both water reservoirs and cool community shelters.',
        'Rajasthani folk music classifies instruments strictly into four classical families: Tat (stringed), Sushir (wind), Avanaddha (percussion), and Ghana (metallic idiophones).',
      ],
      paragraphsHi: [
        'राजस्थान की मंदिर स्थापत्य कला गुर्जर-प्रतिहार (महामारू) शैली—जैसे ओसियाँ और किराडू—से विकसित होकर दिलवाड़ा (माउंट आबू) और रणकपुर (पाली) के भव्य संगमरमर शिल्प तक पहुँची। इसके साथ ही जल-संरक्षण के लिए चाँद बावड़ी और रानी जी की बावड़ी जैसी स्थापत्य कृतियाँ विश्व प्रसिद्ध हैं।',
        'लोक संगीत में वाद्ययंत्रों को चार शास्त्रीय वर्गों—तत् (तार वाले), सुषिर (फूँक वाले), अवनद्ध (चमड़े से मढ़े) और घन (धातु निर्मित)—में बाँटा जाता है।',
      ],
      tables: [
        {
          id: 'c1-deep-tbl-arch',
          titleEn: 'Iconic Temples & Stepwells (Verified Architecture)',
          titleHi: 'प्रमुख मंदिर व ऐतिहासिक बावड़ियाँ',
          headersEn: ['Monument', 'Location', 'Dynasty / Builder', 'Distinctive Fact'],
          headersHi: ['स्थापत्य कृति', 'स्थान', 'निर्माता / काल', 'विशिष्ट तथ्य'],
          rows: [
            {
              en: ['Ranakpur Jain Temple', 'Pali', 'Dharna Shah (under Rana Kumbha, 1439)', '1,444 unique marble pillars; Architect: Depak'],
              hi: ['रणकपुर जैन मंदिर', 'पाली', 'धरणा शाह (राणा कुम्भा काल, 1439)', '1,444 भिन्न नक्काशीदार खंभे; शिल्पी: देपाक'],
            },
            {
              en: ['Kiradu Temples (Someshvara)', 'Barmer', 'Paramara / Solanki style (11th c.)', 'Known as "Khajuraho of Rajasthan"'],
              hi: ['किराडू मंदिर (सोमेश्वर)', 'बाड़मेर', 'परमार/सोलंकी शैली (11वीं सदी)', '"राजस्थान का खजुराहो" उपनाम'],
            },
            {
              en: ['Osian Temples (Sachiya Mata, Surya)', 'Jodhpur', 'Gurjara-Pratihara (8th–11th c.)', 'Called "Khajuraho of Marwar"'],
              hi: ['ओसियाँ मंदिर (सच्चिया माता, सूर्य)', 'जोधपुर', 'गुर्जर-प्रतिहार (8वीं–11वीं सदी)', 'महामारू शैली का प्रमुख केंद्र'],
            },
            {
              en: ['Chand Baori', 'Abhaneri, Dausa', 'King Chanda (Nikumbha, 9th c.)', '13 stories, ~3,500 symmetrical steps'],
              hi: ['चाँद बावड़ी', 'आभानेरी (दौसा)', 'राजा चाँद (निकुंभ वंश, 9वीं सदी)', '13 मंजिला, लगभग 3,500 सममित सीढ़ियाँ'],
            },
            {
              en: ['Rani Ji Ki Baori', 'Bundi', 'Rani Nathavati (1699)', '"Queen of Stepwells" in City of Stepwells'],
              hi: ['रानी जी की बावड़ी', 'बूँदी', 'रानी नाथावती (1699)', 'बावड़ियों का शहर बूँदी की सर्वश्रेष्ठ बावड़ी'],
            },
            {
              en: ['Jagdish Temple', 'Udaipur', 'Maharana Jagat Singh I (1651)', 'Panchayatana style; Indo-Aryan shikhara'],
              hi: ['जगदीश मंदिर', 'उदयपुर', 'महाराणा जगत सिंह प्रथम (1651)', 'पंचायतन शैली में निर्मित विष्णु मंदिर'],
            },
          ],
        },
        {
          id: 'c1-deep-tbl-instruments',
          titleEn: 'Traditional Ornaments (Head-to-Toe) & 4 Instrument Classes',
          titleHi: 'पारंपरिक आभूषण (सिर से पैर) एवं 4 वाद्ययंत्र वर्ग',
          pyqBadge: 'RSSB Classic',
          headersEn: ['Category', 'Key Verified Examples'],
          headersHi: ['श्रेणी', 'प्रमुख सत्यापित उदाहरण'],
          rows: [
            {
              en: ['Head / Forehead', 'Borla, Rakhdi, Tika, Sheeshphool, Memand, Damini'],
              hi: ['सिर व ललाट के आभूषण', 'बोरला, रखड़ी, टीका, शीशफूल, मेमंद, दामिनी'],
            },
            {
              en: ['Ear / Nose', 'Jhumka, Karnphool, Toti, Angotiya | Nath, Besari (Bani-Thani), Long, Chunni'],
              hi: ['कान व नाक के आभूषण', 'झुमका, कर्णफूल, टोटी, अंगोट्या | नथ, बेसरी (बणी-ठणी), लौंग, चूनी'],
            },
            {
              en: ['Neck / Arm / Waist', 'Hansli, Aad, Timaniya, Kanthi | Bajuband, Gokhru, Chuda | Kandora, Kardhani, Tagdi'],
              hi: ['गला, बाजू व कमर', 'हँसली, आड़, तिमणिया, कंठी | बाजूबंद, गोखरू, चूड़ा | कंदोरा, करधनी, तगड़ी'],
            },
            {
              en: ['Foot / Toe', 'Pajeb, Payal, Kada, Nupur, Bichhiya, Anwat, Pagpan'],
              hi: ['पैर व अंगुली', 'पाजेब, पायल, कड़ा, नूपुर, बिछिया, अनवट, पगपान'],
            },
            {
              en: ['Tat (Stringed)', 'Ravanahatha, Kamaycha, Sarangi, Jantar, Bhapang, Ektara'],
              hi: ['तत् वाद्य (तार वाले)', 'रावणहत्था, कमायचा, सारंगी, जंतर, भपंग, इकतारा'],
            },
            {
              en: ['Sushir (Wind)', 'Algoza (State Instrument), Shehnai, Morchang, Nad, Mashak, Bankiya'],
              hi: ['सुषिर वाद्य (फूँक वाले)', 'अलगोजा (राज्य वाद्ययंत्र), शहनाई, मोरचंग, नड़, मशक, बांकिया'],
            },
            {
              en: ['Avanaddha & Ghana', 'Percussion: Nagara, Dhol, Chang, Maandal | Metallic: Manjira, Khartal, Jhanjh, Thali'],
              hi: ['अवनद्ध व घन वाद्य', 'अवनद्ध: नगाड़ा, ढोल, चंग, मांदल | घन: मंजीरा, खड़ताल, झाँझ, थाली'],
            },
          ],
        },
      ],
    },
    {
      id: 'c1-deep-saints-bhakti',
      titleEn: 'Bhakti & Sufi Saints Beyond Panch Pirs',
      titleHi: 'राजस्थान के प्रमुख भक्ति एवं सूफी संत',
      paragraphsEn: [
        'Rajasthan’s spiritual landscape blended Saguna Krishna devotion, Nirguna reform sects, and Chishti Sufism. Sant Jasnath preached 36 ethical rules at Katariasar (Bikaner), where followers perform the famous Agni Nritya (fire dance) barefoot on glowing embers shouting "Fateh-Fateh".',
        'Sant Mavji founded the Nishkalank sect centered at Baneshwar Dham (Dungarpur) on the Triveni confluence of Som, Mahi, and Jakham rivers; his prophetic compositions are preserved in texts called Chopdas. In Ajmer, Khwaja Moinuddin Chishti established the Chishti Sufi order in India after arriving in 1192.',
      ],
      paragraphsHi: [
        'राजस्थान की आध्यात्मिक परंपरा में सगुण कृष्ण भक्ति, निर्गुण सुधारवादी संप्रदाय और चिश्ती सूफी मत का अनूठा संगम मिलता है। संत जसनाथ जी ने कतरियासर (बीकानेर) में 36 नियमों वाले जसनाथी संप्रदाय की स्थापना की, जिसके अनुयायी "फतेह-फतेह" के उद्घोष के साथ धधकते अंगारों पर अग्नि नृत्य करते हैं।',
        'संत मावजी ने सोम, माही और जाखम के त्रिवेणी संगम बेणेश्वर धाम (डूंगरपुर) में निष्कलंक संप्रदाय चलाया; उनके ग्रंथ "चोपड़ा" कहलाते हैं। अजमेर शरीफ में ख्वाजा मोइनुद्दीन चिश्ती ने भारत में चिश्ती सूफी सिलसिले की नींव रखी।',
      ],
      facts: [
        {
          en: 'Meera Bai (b. Kudki, ~1498): Married Bhoj Raj (eldest son of Rana Sanga); disciple of Sant Raidas; authored Padavali and Gitagovinda Tika commentary.',
          hi: 'मीरा बाई (जन्म: कुड़की, ~1498): विवाह राणा साँगा के ज्येष्ठ पुत्र भोजराज से; गुरु संत रैदास; प्रसिद्ध रचनाएँ: मीरा पदावली व नरसी जी रो मायरो (रतना खाती के सहयोग से)।',
          pyqBadge: 'RBSE Verified',
        },
        {
          en: 'Sant Ramcharan (Ramsnehi Sect): Principal seat (peeth) at Shahpura; celebrated Phool Dol fair held after Holi; scripture "Arnbhavani".',
          hi: 'संत रामचरण (रामस्नेही संप्रदाय): प्रधान पीठ शाहपुरा; होली के बाद प्रसिद्ध फूलडोल महोत्सव; प्रमुख ग्रंथ "अणभै वाणी"।',
        },
      ],
    },
  ],
  examTraps: [
    {
      trapEn: 'Confusing Prithviraj Raso with Prithviraj Vijay.',
      trapHi: 'पृथ्वीराज रासो और पृथ्वीराज विजय के लेखकों में भ्रम।',
      factEn: 'Prithviraj Raso was written by Chand Bardai (Pingal/Hindi); Prithviraj Vijay was written in Sanskrit by Jayanaka.',
      factHi: 'पृथ्वीराज रासो: चंदबरदाई द्वारा रचित; पृथ्वीराज विजय: जयानक द्वारा संस्कृत में रचित।',
    },
    {
      trapEn: 'Counting Veer Tejaji inside the Panch Pirs of Marwar.',
      trapHi: 'वीर तेजाजी को मारवाड़ के पंच पीरों में गिन लेना।',
      factEn: 'The 5 Panch Pirs are Pabuji, Harbuji, Ramdevji, Mehaji Mangaliya, and Gogaji (remember: Pa-Ha-Ra-Me-Go). Veer Tejaji is a revered Folk Deity but NOT among the Panch Pirs.',
      factHi: 'पंच पीर केवल 5 हैं: पाबूजी, हड़बूजी, रामदेवजी, मेहाजी मांगलिया, गोगाजी। तेजाजी लोकदेवता हैं परंतु पंच पीरों में शामिल नहीं।',
    },
    {
      trapEn: 'Mixing up the 3 Sakas of Chittorgarh with the 2.5 Sakas of Jaisalmer.',
      trapHi: 'चित्तौड़गढ़ के 3 साके और जैसलमेर के ढाई साके में भ्रम।',
      factEn: 'Chittorgarh had 3 full Sakas (1303, 1534–35, 1567–68). Jaisalmer had 2.5 Sakas (the 3rd in 1550 under Rao Lunkaran had Kesariya by men, but NO Jauhar because they survived/won unexpectedly).',
      factHi: 'चित्तौड़गढ़ में 3 पूर्ण साके (1303, 1534–35, 1567–68) हुए, जबकि जैसलमेर में ढाई साके (1550 में राव लूणकरण के समय केसरिया हुआ परंतु जौहर नहीं)।',
    },
    {
      trapEn: 'Confusing Tarain I (1191) winner with Tarain II (1192).',
      trapHi: 'तराइन I (1191) और तराइन II (1192) के विजेता में गलती।',
      factEn: '1191 = Prithviraj Chauhan III defeated Ghori. 1192 = Muhammad Ghori defeated Prithviraj Chauhan III.',
      factHi: '1191 में पृथ्वीराज चौहान तृतीय विजयी हुए थे, जबकि 1192 में मुहम्मद गोरी विजयी हुआ।',
    },
    {
      trapEn: 'Confusing Beawar & Kherwara with rebellious 1857 cantonments.',
      trapHi: 'ब्यावर और खेरवाड़ा को 1857 में विद्रोही छावनियाँ मान लेना।',
      factEn: 'Out of 6 cantonments in Rajputana (Nasirabad, Neemuch, Erinpura, Deoli, Beawar, Kherwara), Beawar (Mer Regiment) and Kherwara (Mewar Bhil Corps) did NOT participate in the revolt.',
      factHi: 'राजस्थान की 6 छावनियों में से ब्यावर (मेर रेजिमेंट) और खेरवाड़ा (मेवाड़ भील कोर) ने 1857 के विद्रोह में भाग नहीं लिया।',
    },
    {
      trapEn: 'Mixing up Bithoda (8 Sep 1857) and Chelawas (18 Sep 1857).',
      trapHi: 'बिथोड़ा और चेलावास के युद्ध की तिथियों व घटनाओं में भ्रम।',
      factEn: 'Bithoda (8 Sep): Kushal Singh defeated Jodhpur army (Anar Singh killed). Chelawas (18 Sep — "Black-White Battle"): Kushal Singh defeated AGG Lawrence & Jodhpur PA Mac Mason (Mac Mason killed).',
      factHi: 'बिथोड़ा (8 सित.): जोधपुर सेना पराजित (अनार सिंह मारा गया)। चेलावास/काले-गोरे का युद्ध (18 सित.): मैक मेसन मारा गया।',
    },
    {
      trapEn: 'Confusing Chhoti Teej (Jaipur) with Kajli/Badi Teej (Bundi).',
      trapHi: 'छोटी तीज (जयपुर) और कजली/बड़ी तीज (बूँदी) की तिथियों में गलती।',
      factEn: 'Chhoti Teej = Shravan Shukla 3 (Jaipur). Kajli/Badi/Satudi Teej = Bhadrapada Krishna 3 (Bundi).',
      factHi: 'छोटी तीज = श्रावण शुक्ल 3 (जयपुर)। कजली/बड़ी/सातूड़ी तीज = भाद्रपद कृष्ण 3 (बूँदी)।',
    },
    {
      trapEn: 'Thinking Jaipur’s Blue Pottery uses river clay like normal pottery.',
      trapHi: 'जयपुर की ब्लू पॉटरी को सामान्य चिकनी मिट्टी से निर्मित मान लेना।',
      factEn: 'Traditional Jaipur Blue Pottery uses NO regular clay—it is made from crushed quartz stone, powdered glass, Multani mitti, borax, and katira gum.',
      factHi: 'जयपुर की ब्लू पॉटरी में चिकनी मिट्टी नहीं होती—इसमें क्वार्ट्ज, काँच का चूर्ण, मुल्तानी मिट्टी व गोंद प्रयुक्त होता है।',
    },
  ],
};
