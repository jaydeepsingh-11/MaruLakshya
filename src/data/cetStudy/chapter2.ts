import { CetChapter } from './types';
import { mcq } from './helpers';

export const CHAPTER_2: CetChapter = {
  id: 2,
  code: 'CET-G-02',
  slug: 'geography-india-rajasthan',
  titleEn: 'Geography of India & Rajasthan',
  titleHi: 'भारत एवं राजस्थान का भूगोल',
  weightageEn: '20–25 Questions (40–50 Marks)',
  weightageHi: '20–25 प्रश्न (40–50 अंक)',
  priority: 'High',
  overviewEn:
    'Complete physical and human geography covering Indian physiography, monsoon, rivers, soils, and Rajasthan’s 4 physical divisions, Aravalli peaks, drainage systems, lakes, wildlife reserves, and mineral belt.',
  overviewHi:
    'भारत का भौतिक भूगोल, मानसून, नदियाँ, मिट्टियाँ तथा राजस्थान के 4 भौतिक प्रदेश, अरावली चोटियाँ, अपवाह तंत्र, झीलें, वन्यजीव अभयारण्य और खनिज संपदा।',
  expectedMcqCount: 30,
  parts: [
    {
      id: 'ch2-p1',
      partLabelEn: 'Part 1',
      partLabelHi: 'भाग 1',
      titleEn: 'Physical Divisions, Aravalli Peaks & Indian Physiography',
      titleHi: 'भौतिक प्रदेश, अरावली चोटियाँ व भारत का भौतिक भूगोल',
      summaryEn:
        'Rajasthan is divided into 4 physical divisions: Western Desert (61.11% area, ~40% pop.), Aravalli Range (9% area, 10% pop.), Eastern Plains (23% area, 39% pop.), and Hadoti Plateau (6.89% area, 11% pop.).',
      summaryHi:
        'राजस्थान को 4 भौतिक प्रदेशों में बांटा गया है: पश्चिमी मरुस्थल (61.11% क्षेत्रफल), अरावली पर्वतीय प्रदेश (9%), पूर्वी मैदान (23%) और हाड़ौती पठार (6.89%)।',
      keyPoints: [
        { en: 'Guru Shikhar (1,722 m, Mount Abu, Sirohi) is the highest peak of the Aravalli Range and between the Himalayas and the Nilgiris.', hi: 'गुरु शिखर (1,722 मीटर, माउंट आबू, सिरोही) अरावली की सबसे ऊँची चोटी है।', pyqBadge: 'PYQ: CET / Patwari' },
        { en: 'Tropic of Cancer (23.5° N) passes through 2 Rajasthan districts (Banswara & Dungarpur) and 8 Indian states.', hi: 'कर्क रेखा राजस्थान के 2 जिलों (बांसवाड़ा व डूंगरपुर) और भारत के 8 राज्यों से गुजरती है।', pyqBadge: 'PYQ: CET 2024' },
        { en: 'K2 (Godwin-Austen) is in Karakoram; Kangchenjunga (8,586 m) is the highest Himalayan peak in India.', hi: 'कंचनजंगा (8,586 मी.) भारत में स्थित हिमालय की सबसे ऊँची चोटी है।', pyqBadge: 'PYQ: RAS Pre' },
      ],
      tables: [
        {
          id: 'ch2-t1',
          titleEn: 'Top Aravalli Peaks (Descending Order)',
          titleHi: 'प्रमुख अरावली चोटियाँ (अवरोही क्रम)',
          headersEn: ['Peak', 'District', 'Height (m)'],
          headersHi: ['चोटी', 'जिला', 'ऊँचाई (मीटर)'],
          pyqBadge: 'PYQ: Patwari / VDO',
          rows: [
            { en: ['Guru Shikhar', 'Sirohi', '1,722'], hi: ['गुरु शिखर', 'सिरोही', '1,722'] },
            { en: ['Ser', 'Sirohi', '1,597'], hi: ['सेर', 'सिरोही', '1,597'] },
            { en: ['Dilwara', 'Sirohi', '1,442'], hi: ['देलवाड़ा', 'सिरोही', '1,442'] },
            { en: ['Jarga', 'Udaipur', '1,431'], hi: ['जरगा', 'उदयपुर', '1,431'] },
            { en: ['Achalgarh', 'Sirohi', '1,380'], hi: ['अचलगढ़', 'सिरोही', '1,380'] },
            { en: ['Kumbhalgarh', 'Rajsamand', '1,224'], hi: ['कुंभलगढ़', 'राजसमंद', '1,224'] },
          ],
        },
      ],
    },
    {
      id: 'ch2-p2',
      partLabelEn: 'Part 2',
      partLabelHi: 'भाग 2',
      titleEn: 'Rivers, Lakes, Tiger Reserves & Minerals of Rajasthan',
      titleHi: 'नदियाँ, झीलें, टाइगर रिजर्व व राजस्थान के खनिज',
      summaryEn:
        'Rajasthan drainage splits into Inland (60%), Bay of Bengal (~23%), and Arabian Sea (~17%). Remember Rajasthan’s monopoly minerals (Wollastonite, Jasper, Lead-Zinc).',
      summaryHi:
        'राजस्थान का अपवाह तंत्र आंतरिक (60%), बंगाल की खाड़ी (~23%) और अरब सागर (~17%) में विभाजित है। राजस्थान के एकाधिकार खनिज (वोलेस्टोनाइट, जैस्पर, सीसा-जस्ता) अवश्य पढ़ें।',
      keyPoints: [
        { en: 'Luni River originates from Nag Pahar (Ajmer); water turns saline after Balotra.', hi: 'लूनी नदी अजमेर के नाग पहाड़ से निकलती है; बालोतरा के बाद इसका जल खारा हो जाता है।', pyqBadge: 'PYQ: CET / VDO' },
        { en: 'Chambal is the only perennial river of Rajasthan and forms famous ravines (Beehad) in Karauli–Dholpur–Sawai Madhopur.', hi: 'चंबल राजस्थान की एकमात्र बारहमासी नदी है जो बीहड़ (उत्खात स्थलाकृति) बनाती है।', pyqBadge: 'PYQ: Patwari' },
        { en: 'Sambhar Lake is India’s largest inland saltwater lake (~8.7% of India’s salt production).', hi: 'सांभर झील भारत की सबसे बड़ी अंतःस्थलीय खारे पानी की झील है (~8.7% नमक उत्पादन)।', pyqBadge: 'PYQ: RAS Pre' },
      ],
      tables: [
        {
          id: 'ch2-t2',
          titleEn: 'Major Minerals & Mining Hubs of Rajasthan',
          titleHi: 'राजस्थान के प्रमुख खनिज व खनन क्षेत्र',
          headersEn: ['Mineral', 'Major Belt / Mine', 'District'],
          headersHi: ['खनिज', 'प्रमुख खनन क्षेत्र', 'जिला'],
          pyqBadge: 'PYQ: Jr. Acct. / CET',
          rows: [
            { en: ['Lead–Zinc–Silver', 'Zawar, Rampura-Agucha', 'Udaipur, Bhilwara'], hi: ['सीसा-जस्ता-चांदी', 'जावर, रामपुरा-आगुचा', 'उदयपुर, भीलवाड़ा'] },
            { en: ['Copper', 'Khetri–Singhana', 'Neem Ka Thana / Jhunjhunu'], hi: ['तांबा', 'खेतड़ी-सिंघाना', 'नीम का थाना / झुंझुनू'] },
            { en: ['Rock Phosphate', 'Jhamarkotra', 'Udaipur'], hi: ['रॉक फॉस्फेट', 'झामरकोटड़ा', 'उदयपुर'] },
            { en: ['Marble', 'Makrana', 'Didwana–Kuchaman / Nagaur'], hi: ['संगमरमर', 'मकराना', 'डीडवाना-कुचामन / नागौर'] },
            { en: ['Tungsten', 'Degana (Rewat Hill)', 'Nagaur'], hi: ['टंगस्टन', 'डेगाना (रेवत पहाड़ी)', 'नागौर'] },
          ],
        },
      ],
    },
  ],
  mcqs: [
    mcq('c2-q1', 2, 'ch2-p1', 'What percentage of Rajasthan’s total geographical area is covered by the Western Desert (Thar)?', 'पश्चिमी मरुस्थल (थार) राजस्थान के कुल भौगोलिक क्षेत्रफल का कितना प्रतिशत है?', ['40.50%', '52.10%', '61.11%', '70.00%'], ['40.50%', '52.10%', '61.11%', '70.00%'], 2, 'Western Desert covers 61.11% of area and supports around 40% of Rajasthan’s population.', 'पश्चिमी मरुस्थल राज्य का 61.11% क्षेत्रफल और लगभग 40% जनसंख्या समेटे हुए है।', { pyqBadge: 'PYQ: CET / Patwari', difficulty: 'Easy' }),
    mcq('c2-q2', 2, 'ch2-p1', 'Which is the second highest peak of the Aravalli Range?', 'अरावली पर्वतमाला की दूसरी सबसे ऊँची चोटी कौन सी है?', ['Dilwara', 'Ser', 'Jarga', 'Achalgarh'], ['देलवाड़ा', 'सेर', 'जरगा', 'अचलगढ़'], 1, 'Ser (1,597 m, Sirohi) stands second after Guru Shikhar (1,722 m).', 'सेर (1,597 मी., सिरोही) गुरु शिखर के बाद दूसरी सबसे ऊँची चोटी है।', { pyqBadge: 'PYQ: VDO', difficulty: 'Easy' }),
    mcq('c2-q3', 2, 'ch2-p1', 'Through which two districts of Rajasthan does the Tropic of Cancer pass?', 'कर्क रेखा राजस्थान के किन दो जिलों से होकर गुजरती है?', ['Jalore & Sirohi', 'Dungarpur & Banswara', 'Pratapgarh & Chittorgarh', 'Udaipur & Dungarpur'], ['जालोर व सिरोही', 'डूंगरपुर व बांसवाड़ा', 'प्रतापगढ़ व चित्तौड़गढ़', 'उदयपुर व डूंगरपुर'], 1, 'The Tropic of Cancer touches the southern tip of Dungarpur and passes through Banswara (~26 km).', 'कर्क रेखा डूंगरपुर की दक्षिणी सीमा को छूती है व बांसवाड़ा के मध्य से गुजरती है।', { pyqBadge: 'PYQ: CET 2024', difficulty: 'Easy' }),
    mcq('c2-q4', 2, 'ch2-p1', 'Which plateau is famous as the "Bhorat Plateau"?', '"भोराट का पठार" किन दो स्थानों के बीच स्थित है?', ['Kumbhalgarh & Gogunda', 'Bhainsrorgarh & Bijolia', 'Mount Abu & Sirohi', 'Chittorgarh & Bundi'], ['कुंभलगढ़ व गोगुंदा', 'भैंसरोडगढ़ व बिजौलिया', 'माउंट आबू व सिरोही', 'चित्तौड़गढ़ व बूंदी'], 0, 'Bhorat Plateau lies between Kumbhalgarh (Rajsamand) and Gogunda (Udaipur).', 'भोराट का पठार कुंभलगढ़ (राजसमंद) और गोगुंदा (उदयपुर) के मध्य स्थित है।', { pyqBadge: 'PYQ: RAS / Patwari', difficulty: 'Moderate' }),
    mcq('c2-q5', 2, 'ch2-p1', 'Which river is known as "Van ki Asha" (Hope of the Forest)?', 'किस नदी को "वन की आशा" के नाम से जाना जाता है?', ['Mahi', 'Banas', 'Chambal', 'Sabarmati'], ['माही', 'बनास', 'चंबल', 'साबरमती'], 1, 'Banas River originates from Khamnor Hills (Rajsamand) and flows wholly within Rajasthan.', 'बनास नदी खमनोर की पहाड़ियों (राजसमंद) से निकलती है और पूर्णतः राजस्थान में बहती है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c2-q6', 2, 'ch2-p1', 'Which Indian river crosses the Tropic of Cancer twice?', 'कौन सी नदी कर्क रेखा को दो बार पार करती है?', ['Narmada', 'Mahi', 'Tapti', 'Sabarmati'], ['नर्मदा', 'माही', 'ताप्ती', 'साबरमती'], 1, 'Mahi River forms an inverted U-shape in southern Rajasthan, cutting the Tropic of Cancer twice.', 'माही नदी दक्षिणी राजस्थान में उल्टे U आकार में बहते हुए कर्क रेखा को दो बार काटती है।', { pyqBadge: 'PYQ: CET / RAS', difficulty: 'Easy' }),
    mcq('c2-q7', 2, 'ch2-p1', 'What is the total length of Rajasthan’s international border (Radcliffe Line) with Pakistan?', 'पाकिस्तान के साथ राजस्थान की अंतर्राष्ट्रीय सीमा (रेडक्लिफ रेखा) की लंबाई कितनी है?', ['970 km', '1,070 km', '1,170 km', '1,270 km'], ['970 किमी', '1,070 किमी', '1,170 किमी', '1,270 किमी'], 1, 'Rajasthan shares a 1,070 km border with Pakistan (longest stretch in Jaisalmer: 464 km).', 'राजस्थान की अंतर्राष्ट्रीय सीमा 1,070 किमी है (सर्वाधिक जैसलमेर: 464 किमी)।', { pyqBadge: 'PYQ: Patwari / CET', difficulty: 'Easy' }),
    mcq('c2-q8', 2, 'ch2-p1', 'Which pass connects Ajmer to Pali/Beawar across the Aravallis?', 'अरावली में स्थित कौन सा दर्रा अजमेर को पाली/ब्यावर से जोड़ता है?', ['Desuri Nal', 'Barr Pass', 'Hathigudha', 'Phulwari Ki Nal'], ['देसूरी नाल', 'बर दर्रा', 'हाथीगुड़ा', 'फुलवारी की नाल'], 1, 'Barr Pass lies near Beawar/Pali on the NH route crossing the central Aravallis.', 'बर दर्रा ब्यावर–पाली मार्ग पर मध्य अरावली का प्रमुख दर्रा है।', { difficulty: 'Moderate' }),
    mcq('c2-q9', 2, 'ch2-p1', 'Which coastal plain in India is famous for backwaters called "Kayals"?', 'भारत का कौन सा तटीय मैदान "कयाल" (लैगून) के लिए प्रसिद्ध है?', ['Konkan Coast', 'Malabar Coast', 'Coromandel Coast', 'Utkal Coast'], ['कोंकण तट', 'मालाबार तट', 'कोरोमंडल तट', 'उत्कल तट'], 1, 'Kerala’s Malabar Coast hosts famous brackish lagoons/backwaters known as Kayals (e.g., Vembanad).', 'केरल का मालाबार तट कयाल (जैसे वेम्बनाड झील) के लिए प्रसिद्ध है।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Moderate' }),
    mcq('c2-q10', 2, 'ch2-p1', 'Loktak Lake with the floating Keibul Lamjao National Park is in which state?', 'लोकटक झील और तैरता हुआ केबुल लामजाओ राष्ट्रीय उद्यान किस राज्य में है?', ['Assam', 'Manipur', 'Meghalaya', 'Mizoram'], ['असम', 'मणिपुर', 'मेघालय', 'मिज़ोरम'], 1, 'Loktak Lake (Manipur) is Northeast India’s largest freshwater lake, known for phumdis and Sangai deer.', 'लोकटक झील (मणिपुर) पूर्वोत्तर की सबसे बड़ी मीठे पानी की झील है।', { difficulty: 'Easy' }),
    mcq('c2-q11', 2, 'ch2-p1', 'In Köppen’s climate classification, what symbol represents western arid Thar desert?', 'कोपेन के जलवायु वर्गीकरण में पश्चिमी शुष्क थार मरुस्थल का संकेत क्या है?', ['BShw', 'BWhw', 'Cwg', 'Aw'], ['BShw', 'BWhw', 'Cwg', 'Aw'], 1, 'BWhw represents hot arid desert (Jaisalmer, Bikaner); Aw represents tropical savanna (Hadoti/Banswara).', 'BWhw उष्ण शुष्क मरुस्थल (जैसलमेर/बीकानेर) का प्रतीक है; Aw उष्णकटिबंधीय आर्द्र जलवायु का।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Moderate' }),
    mcq('c2-q12', 2, 'ch2-p1', 'Which mountain pass connects Leh with Srinagar in Jammu & Kashmir/Ladakh?', 'श्रीनगर को लेह से जोड़ने वाला प्रमुख दर्रा कौन सा है?', ['Nathu La', 'Zoji La', 'Rohtang Pass', 'Shipki La'], ['नाथू ला', 'ज़ोज़िला', 'रोहतांग दर्रा', 'शिपकी ला'], 1, 'Zoji La Pass on NH-1 links Srinagar in Kashmir Valley with Kargil and Leh.', 'ज़ोज़िला दर्रा श्रीनगर को कारगिल और लेह से जोड़ता है।', { difficulty: 'Easy' }),
    mcq('c2-q13', 2, 'ch2-p1', 'Which soil type in India is known as "Regur" and is ideal for cotton?', 'भारत की कौन सी मिट्टी "रेगुर" कहलाती है और कपास हेतु सर्वोत्तम है?', ['Alluvial Soil', 'Black Soil', 'Red Soil', 'Laterite Soil'], ['जलोढ़ मिट्टी', 'काली मिट्टी', 'लाल मिट्टी', 'लैटेराइट मिट्टी'], 1, 'Black (Vertisol/Regur) soil retains moisture well and covers Deccan Trap and Hadoti region.', 'काली मिट्टी (रेगुर/वर्टीसोल) नमी धारण करने में उत्कृष्ट होती है व हाड़ौती क्षेत्र में मिलती है।', { pyqBadge: 'PYQ: CET / Patwari', difficulty: 'Easy' }),
    mcq('c2-q14', 2, 'ch2-p1', 'Where is the Western Ghats’ highest peak Anaimudi located?', 'पश्चिमी घाट की सबसे ऊँची चोटी अनाईमुडी कहाँ स्थित है?', ['Tamil Nadu', 'Kerala', 'Karnataka', 'Maharashtra'], ['तमिलनाडु', 'केरल', 'कर्नाटक', 'महाराष्ट्र'], 1, 'Anaimudi (2,695 m) in Eravikulam, Kerala is the highest peak of South India.', 'अनाईमुडी (2,695 मी.) केरल में दक्षिण भारत की सर्वोच्च चोटी है।', { difficulty: 'Easy' }),
    mcq('c2-q15', 2, 'ch2-p1', 'Which Indian state receives winter rainfall mainly from the retreating/Northeast monsoon?', 'कौन सा राज्य मुख्यतः लौटते/उत्तर-पूर्वी मानसून से शीतकालीन वर्षा प्राप्त करता है?', ['Rajasthan', 'Tamil Nadu', 'Gujarat', 'Punjab'], ['राजस्थान', 'तमिलनाडु', 'गुजरात', 'पंजाब'], 1, 'Tamil Nadu’s Coromandel coast receives maximum rainfall during October–December from the NE monsoon.', 'तमिलनाडु का कोरोमंडल तट अक्टूबर–दिसंबर में उत्तर-पूर्वी मानसून से सर्वाधिक वर्षा प्राप्त करता है।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Easy' }),
    mcq('c2-q16', 2, 'ch2-p2', 'After crossing which place does the Luni River’s water turn saline?', 'किस स्थान के बाद लूनी नदी का जल खारा हो जाता है?', ['Ajmer', 'Pali', 'Balotra', 'Jalore'], ['अजमेर', 'पाली', 'बालोतरा', 'जालोर'], 2, 'Luni carries fresh water up to Balotra (Barmer/Balotra district), turning saline downstream due to desert salts.', 'बालोतरा तक लूनी का जल मीठा रहता है; उसके बाद मरुस्थलीय लवणों से खारा हो जाता है।', { pyqBadge: 'PYQ: CET / Patwari', difficulty: 'Easy' }),
    mcq('c2-q17', 2, 'ch2-p2', 'Which lake is Rajasthan’s deepest and highest-elevation natural lake?', 'राजस्थान की सबसे गहरी और सर्वाधिक ऊँचाई पर स्थित प्राकृतिक झील कौन सी है?', ['Pichola', 'Nakki Lake', 'Pushkar', 'Rajsamand'], ['पिछोला', 'नक्की झील', 'पुष्कर', 'राजसमंद'], 1, 'Nakki Lake in Mount Abu (Sirohi) sits at ~1,200 m elevation and is traditionally said to be dug by nails.', 'माउंट आबू (सिरोही) की नक्की झील सर्वाधिक ऊँचाई पर स्थित मीठे पानी की झील है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c2-q18', 2, 'ch2-p2', 'Jhamarkotra mine (Udaipur) is globally renowned for which mineral?', 'झामरकोटड़ा (उदयपुर) खान किस खनिज के लिए प्रसिद्ध है?', ['Copper', 'Rock Phosphate', 'Iron Ore', 'Gypsum'], ['तांबा', 'रॉक फॉस्फेट', 'लौह अयस्क', 'जिप्सम'], 1, 'Jhamarkotra is India’s largest rock phosphate deposit, used for fertilizer manufacturing.', 'झामरकोटड़ा भारत में रॉक फॉस्फेट का सबसे बड़ा भंडार है।', { pyqBadge: 'PYQ: Jr. Acct. / CET', difficulty: 'Easy' }),
    mcq('c2-q19', 2, 'ch2-p2', 'Which national park in Rajasthan is a UNESCO World Heritage Site famous for Siberian Cranes historically?', 'राजस्थान का कौन सा राष्ट्रीय उद्यान यूनेस्को विश्व धरोहर स्थल व पक्षी अभयारण्य है?', ['Ranthambore', 'Keoladeo Ghana', 'Desert National Park', 'Sariska'], ['रणथंभौर', 'केवलादेव घना', 'राष्ट्रीय मरु उद्यान', 'सरिस्का'], 1, 'Keoladeo Ghana National Park (Bharatpur) was inscribed as a UNESCO site in 1985 and is a Ramsar wetland.', 'केवलादेव घना राष्ट्रीय उद्यान (भरतपुर) 1985 में यूनेस्को विश्व धरोहर घोषित हुआ।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Easy' }),
    mcq('c2-q20', 2, 'ch2-p2', 'Which two Ramsar Wetland Sites are located in Rajasthan?', 'राजस्थान में स्थित दो रामसर आर्द्रभूमि स्थल कौन से हैं?', ['Sambhar & Keoladeo', 'Pushkar & Nakki', 'Pichola & Jaisamand', 'Ana Sagar & Kaylana'], ['सांभर व केवलादेव', 'पुष्कर व नक्की', 'पिछोला व जयसमंद', 'आनासागर व कायलाना'], 0, 'Keoladeo National Park (1981) and Sambhar Lake (1990) are Rajasthan’s two Ramsar sites.', 'केवलादेव (1981) और सांभर झील (1990) राजस्थान के प्रमुख रामसर स्थल हैं।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Easy' }),
    mcq('c2-q21', 2, 'ch2-p2', 'Which district has the famous Khetri–Singhana copper belt?', 'प्रसिद्ध खेतड़ी–सिंघाना तांबा पट्टी किस क्षेत्र में स्थित है?', ['Udaipur', 'Bhilwara', 'Jhunjhunu / Neem Ka Thana', 'Alwar'], ['उदयपुर', 'भीलवाड़ा', 'झुंझुनू / नीम का थाना', 'अलवर'], 2, 'Hindustan Copper Limited operates the historic Khetri–Singhana copper belt in Shekhawati.', 'खेतड़ी–सिंघाना तांबा क्षेत्र हिंदुस्तान कॉपर लिमिटेड के लिए प्रसिद्ध है।', { pyqBadge: 'PYQ: CET', difficulty: 'Easy' }),
    mcq('c2-q22', 2, 'ch2-p2', 'Sita Mata Wildlife Sanctuary (Pratapgarh) is especially famous for which species?', 'सीतामाता वन्यजीव अभयारण्य (प्रतापगढ़) विशेष रूप से किस जीव के लिए प्रसिद्ध है?', ['Great Indian Bustard', 'Flying Squirrel', 'Gharial', 'Wild Ass'], ['गोडावण', 'उड़न गिलहरी', 'घड़ियाल', 'जंगली गधा'], 1, 'Sita Mata sanctuary is known for flying squirrels (Udan Gilahari) and teak forests.', 'सीतामाता अभयारण्य उड़न गिलहरी व सागवान वनों हेतु प्रसिद्ध है।', { pyqBadge: 'PYQ: Patwari / VDO', difficulty: 'Easy' }),
    mcq('c2-q23', 2, 'ch2-p2', 'Which dam on the Banas River supplies drinking water to Jaipur, Ajmer, and Tonk?', 'बनास नदी पर बना कौन सा बांध जयपुर, अजमेर व टोंक को पेयजल आपूर्ति करता है?', ['Jawai Dam', 'Bisalpur Dam', 'Mahi Bajaj Sagar', 'Jakham Dam'], ['जवाई बांध', 'बीसलपुर बांध', 'माही बजाज सागर', 'जाखम बांध'], 1, 'Bisalpur Dam (Tonk) is Rajasthan’s largest drinking-water project on the Banas River.', 'बीसलपुर बांध (टोंक) राजस्थान की सबसे बड़ी पेयजल परियोजना है।', { pyqBadge: 'PYQ: CET Grad', difficulty: 'Easy' }),
    mcq('c2-q24', 2, 'ch2-p2', 'What is the highest dam in Rajasthan?', 'राजस्थान का सबसे ऊँचा बांध कौन सा है?', ['Rana Pratap Sagar', 'Jakham Dam', 'Bisalpur Dam', 'Gandhi Sagar'], ['राणा प्रताप सागर', 'जाखम बांध', 'बीसलपुर बांध', 'गांधी सागर'], 1, 'Jakham Dam (81 m high) in Pratapgarh is the tallest dam in Rajasthan.', 'प्रतापगढ़ स्थित जाखम बांध (81 मी.) राजस्थान का सबसे ऊँचा बांध है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Moderate' }),
    mcq('c2-q25', 2, 'ch2-p2', 'The Great Indian Bustard (Godawan), Rajasthan’s state bird, is mainly conserved in:', 'राज्य पक्षी गोडावण का मुख्य संरक्षण स्थल कौन सा है?', ['Sariska', 'Desert National Park (Jaisalmer)', 'Mount Abu', 'Mukundra Hills'], ['सरिस्का', 'राष्ट्रीय मरु उद्यान (जैसलमेर)', 'माउंट आबू', 'मुकुंदरा हिल्स'], 1, 'Desert National Park (Jaisalmer–Barmer) holds the core natural habitat for the critically endangered Godawan.', 'राष्ट्रीय मरु उद्यान (जैसलमेर-बाड़मेर) गोडावण का मुख्य प्राकृतिक आवास है।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Easy' }),
    mcq('c2-q26', 2, 'ch2-p2', 'Which canal is famously known as the "Lifeline of Western Rajasthan" (Maruganga)?', 'कौन सी नहर "मरुगंगा" (पश्चिमी राजस्थान की जीवन रेखा) कहलाती है?', ['Gang Canal', 'Indira Gandhi Canal (IGNP)', 'Narmada Canal', 'Chambal Canal'], ['गंग नहर', 'इंदिरा गांधी नहर (IGNP)', 'नर्मदा नहर', 'चंबल नहर'], 1, 'IGNP starts from Harike Barrage (Punjab) and transformed arid districts of western Rajasthan.', 'इंदिरा गांधी नहर हरिके बैराज (पंजाब) से निकलकर पश्चिमी राजस्थान को सिंचित करती है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c2-q27', 2, 'ch2-p2', 'In which district is the famous Degana Tungsten mine located?', 'प्रसिद्ध डेगाना टंगस्टन खदान किस जिले में स्थित है?', ['Nagaur', 'Alwar', 'Sikar', 'Sirohi'], ['नागौर', 'अलवर', 'सीकर', 'सिरोही'], 0, 'Rewat Hill at Degana (Nagaur) was historically India’s leading tungsten mine.', 'नागौर की डेगाना (रेवत पहाड़ी) टंगस्टन उत्पादन हेतु प्रसिद्ध है।', { pyqBadge: 'PYQ: RAS / CET', difficulty: 'Easy' }),
    mcq('c2-q28', 2, 'ch2-p2', 'Which river does NOT drain into the Arabian Sea?', 'निम्न में से कौन सी नदी अरब सागर अपवाह तंत्र का हिस्सा नहीं है?', ['Mahi', 'Sabarmati', 'Luni', 'Banas'], ['माही', 'साबरमती', 'लूनी', 'बनास'], 3, 'Banas joins Chambal → Yamuna → Ganga and drains into the Bay of Bengal.', 'बनास नदी चंबल-यमुना-गंगा के माध्यम से बंगाल की खाड़ी में गिरती है।', { pyqBadge: 'PYQ: CET 2024', difficulty: 'Easy' }),
    mcq('c2-q29', 2, 'ch2-p2', 'Which mineral has Rajasthan holding near-100% monopoly production in India?', 'भारत में राजस्थान को किस खनिज में लगभग शत-प्रतिशत एकाधिकार प्राप्त है?', ['Coal', 'Wollastonite & Jasper', 'Iron Ore', 'Bauxite'], ['कोयला', 'वोलेस्टोनाइट व जैस्पर', 'लौह अयस्क', 'बॉक्साइट'], 1, 'Rajasthan holds ~100% monopoly in Wollastonite, Jasper, and Lead–Zinc concentrate in India.', 'वोलेस्टोनाइट, जैस्पर व सीसा-जस्ता उत्पादन में राजस्थान को देश में एकाधिकार प्राप्त है।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Moderate' }),
    mcq('c2-q30', 2, 'ch2-p2', 'Which freshwater lake in Udaipur is Asia’s second-largest artificial lake (also called Dhebar Lake)?', 'उदयपुर की कौन सी झील "ढेबर झील" के नाम से जानी जाने वाली विशाल कृत्रिम झील है?', ['Fateh Sagar', 'Jaisamand Lake', 'Pichola', 'Udaisagar'], ['फ़तेह सागर', 'जयसमंद झील', 'पिछोला', 'उदयसागर'], 1, 'Jaisamand Lake was built by Maharana Jai Singh (1685–91) on Gomti River and contains 7 islands (largest: Baba Ka Bhagra).', 'जयसमंद (ढेबर) झील महाराणा जयसिंह द्वारा गोमती नदी पर बनवाई गई थी।', { pyqBadge: 'PYQ: Patwari / CET', difficulty: 'Easy' }),
  ],
};
