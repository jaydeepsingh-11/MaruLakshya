import { CetDeepSection } from '../../types';

export const CH1_VOL5_ART_CULTURE_HERITAGE: CetDeepSection[] = [
  {
    id: 'c1-v5-forts-deities',
    titleEn: 'Vol 1.13: Fort Classifications, Nicknames & Complete Folk Deities of Rajasthan',
    titleHi: 'खंड 1.13: दुर्गों की श्रेणियाँ, उपनाम एवं राजस्थान के संपूर्ण लोकदेवता',
    paragraphsEn: [
      'Shukraniti classifies Indian forts into 9 structural categories: Giri (hill), Jal/Audak (water — e.g., Gagron, Bhainsrorgarh), Dhanvan (desert — e.g., Jaisalmer), Van (forest), Eran (thorny/rocky — e.g., Ranthambore), Parikh (deep moat — e.g., Lohagarh), Paridh (massive wall — e.g., Kumbhalgarh’s 36 km wall), Sainya, and Sahaya.',
      'Beyond remembering the 5 Panch Pirs, RSSB exams test the exact birthplaces, mounts (vehicles), fairs, and special roles of Rajasthan’s major folk deities including Tejaji, Devnarayanji (Gurjar deity, longest Phad), Kallaji (four-armed deity of 1567–68 Chittor siege), and Mallinathji (Tilwara Cattle Fair, Barmer).',
    ],
    paragraphsHi: [
      'शुक्रनीति में दुर्गों को 9 श्रेणियों में बाँटा गया है: गिरि, जल/औदक (गागरोन, भैंसरोड़गढ़), धान्वन (जैसलमेर), वन, एरण (रणथंभौर), पारिख (खाई से घिरा — लोहागढ़), पारिध (विशाल परकोटा — कुंभलगढ़ की 36 कि.मी. दीवार), सैन्य व सहाय।',
      'पंचपीरों के अतिरिक्त तेजाजी, देवनारायण जी (सबसे लंबी फड़), कल्लाजी राठौड़ (चार हाथों वाले देवता) और मल्लीनाथ जी (तिलवाड़ा पशु मेला) से परीक्षा में सीधे प्रश्न पूछे जाते हैं।',
    ],
    tables: [
      {
        id: 'c1-v5-tbl-forts',
        titleEn: 'Iconic Rajasthan Forts — Categories, Builders & Famous Quotes',
        titleHi: 'प्रमुख दुर्ग — श्रेणी, निर्माता एवं प्रसिद्ध उपनाम/कथन',
        headersEn: ['Fort', 'Type / Builder', 'Signature Fact / Quote'],
        headersHi: ['दुर्ग', 'श्रेणी / निर्माता', 'प्रमुख तथ्य / उपनाम'],
        rows: [
          { en: ['Chittorgarh', 'Giri | Chitrangad Maurya', '"Sirmour of Forts"; largest residential hill fort in India'], hi: ['चित्तौड़गढ़', 'गिरि | चित्रांगद मौर्य', '"गढ़ तो चित्तौड़गढ़, बाकी सब गढ़ैया"'] },
          { en: ['Kumbhalgarh', 'Giri/Paridh | Rana Kumbha (Mandan)', '36 km Great Wall; Katargarh ("Eye of Mewar"); Pratap born here'], hi: ['कुंभलगढ़', 'गिरि/पारिध | राणा कुम्भा', '36 कि.मी. लंबी दीवार; कटारगढ़ ("मेवाड़ की आँख")'] },
          { en: ['Mehrangarh (Jodhpur)', 'Giri | Rao Jodha (1459)', '"Surya Garh / Mayurdhwaj"; Rudyard Kipling: "Work of fairies & angels"'], hi: ['मेहरानगढ़ (जोधपुर)', 'गिरि | राव जोधा (1459)', '"मयूरध्वज/सूर्यगढ़"; किपलिंग: "परियों व देवताओं की कृति"'] },
          { en: ['Sonar Qila (Jaisalmer)', 'Dhanvan | Rawal Jaisal (1155)', '99 bastions; yellow sandstone; NO mortar used; Satyajit Ray film'], hi: ['सोनार किला (जैसलमेर)', 'धान्वन | रावल जैसल (1155)', '99 बुर्ज; पीले बलुआ पत्थर (चूना रहित); दूसरा बड़ा लिविंग फोर्ट'] },
          { en: ['Gagron (Jhalawar)', 'Jal/Audak | Doda Parmar', 'Confluence of Ahu & Kali Sindh; built directly on rock without foundation'], hi: ['गागरोन (झालावाड़)', 'जल/औदक | डोड परमार', 'आहू व कालीसिंध संगम; बिना नींव चट्टान पर स्थित'] },
          { en: ['Lohagarh (Bharatpur)', 'Parikh | Surajmal (1733)', 'Invincible mud-rampart fort; Ashtadhatu gate brought from Delhi'], hi: ['लोहागढ़ (भरतपुर)', 'पारिख | महाराजा सूरजमल (1733)', 'अजेय दुर्ग; लॉर्ड लेक भी 5 बार असफल रहा'] },
        ],
      },
      {
        id: 'c1-v5-tbl-deities',
        titleEn: 'Complete Folk Deities Reference Table (Verified)',
        titleHi: 'राजस्थान के प्रमुख लोकदेवता तालिका (सत्यापित)',
        pyqBadge: 'RSSB Classic',
        headersEn: ['Folk Deity', 'Birthplace / Chief Seat', 'Mount / Instrument / Special Identity'],
        headersHi: ['लोकदेवता', 'जन्म / प्रमुख पीठ', 'वाहन / वाद्य / विशेष पहचान'],
        rows: [
          { en: ['Gogaji (Panch Pir)', 'Dadrewa (Churu) / Gogamedi', 'Blue mare; Snake deity; "Jahar Peer" (Mahmud Ghaznavi)'], hi: ['गोगाजी (पंचपीर)', 'ददरेवा (चूरू) / गोगामेड़ी', 'नीली घोड़ी; सर्प रक्षक; "जाहरपीर"'] },
          { en: ['Pabuji (Panch Pir)', 'Kolumand (Jodhpur/Phalodi)', 'Kesar Kalmi mare; Camel protector; Ravanahatha Phad'], hi: ['पाबूजी (पंचपीर)', 'कोलू मंड (फलोदी/जोधपुर)', 'केसर कालमी घोड़ी; ऊँट रक्षक; रावणहत्था से फड़'] },
          { en: ['Ramdevji (Panch Pir)', 'Undu-Kashmir (Barmer) / Ramdevra', 'Leela horse; "Pir of Pirs"; Kamadia sect & Terah Taali'], hi: ['रामदेवजी (पंचपीर)', 'उण्डू-काश्मीर / रामदेवरा', 'लीला घोड़ा; "पीरों के पीर"; कामड़िया पंथ व तेरहताली'] },
          { en: ['Harbuji & Mehaji (Panch Pir)', 'Bhundel (Nagaur) / Bapini (Jodhpur)', 'Harbuji = bullock cart worship (Bengati) | Mehaji = Kirad Kabra horse'], hi: ['हड़बूजी व मेहाजी (पंचपीर)', 'भूंडेल / बापिणी', 'हड़बूजी (बेंगटी — गाड़ी पूजा) | मेहाजी (किरड़ काबरा घोड़ा)'] },
          { en: ['Veer Tejaji', 'Kharnal (Nagaur) / Parbatsar', 'Leelan mare; "Dholiya Veer"; protector of cows & snakes (NOT Panch Pir)'], hi: ['वीर तेजाजी', 'खरनाल (नागौर) / परबतसर', 'लीलण घोड़ी; "धौलिया वीर"; काला-बाला के देवता (पंचपीर नहीं)'] },
          { en: ['Devnarayanji', 'Asind (Bhilwara)', 'Leelagar horse; Longest & oldest Phad (Jantar instrument); brick worship'], hi: ['देवनारायणजी', 'आसींद (भीलवाड़ा)', 'लीलागर; सबसे लंबी फड़ (जंतर वाद्य); ईंटों की पूजा'] },
          { en: ['Kallaji Rathore', 'Merta / Samliya (Dungarpur)', '4-handed deity (1567–68 Chittor siege — carried Jaimal)'], hi: ['कल्लाजी राठौड़', 'मेड़ता / सामलिया', 'चार हाथों वाले देवता (1567–68 चित्तौड़ साका)'] },
        ],
      },
    ],
  },
  {
    id: 'c1-v5-paintings-handicrafts-gi',
    titleEn: 'Vol 1.14: Extended Painting Sub-Schools, Handicrafts & GI Tags of Rajasthan',
    titleHi: 'खंड 1.14: चित्रकला की उपशैलियाँ, हस्तकला एवं राजस्थान के प्रमुख GI टैग',
    paragraphsEn: [
      'Rajasthan’s miniature paintings fall into four regional schools: Mewar (Udaipur, Chavand, Nathdwara [Pichwai], Devgarh), Marwar (Jodhpur, Bikaner [Usta & Matheran art], Kishangarh, Jaisalmer), Hadoti (Bundi, Kota [famous for royal hunting scenes]), and Dhundhar (Jaipur [life-size Adamqad portraits by Sahib Ram], Alwar, Uniara).',
      'Geographical Indication (GI) tagged handicrafts protect centuries-old artisanal traditions—from Pratapgarh’s molten-gold-on-glass Thewa art (Soni family) to Jaipur’s quartz-based Blue Pottery (revived internationally by Kripal Singh Shekhawat).',
    ],
    paragraphsHi: [
      'राजस्थान की चित्रकला चार मुख्य स्कूलों में विभाजित है: मेवाड़ (उदयपुर, चावंड, नाथद्वारा [पिछवाई], देवगढ़), मारवाड़ (जोधपुर, बीकानेर [उस्ता व मथेरन कला], किशनगढ़, जैसलमेर), हाड़ौती (बूँदी, कोटा [शिकार दृश्य]) और ढूँढ़ाड़ (जयपुर [आदमकद पोर्ट्रेट — साहिबराम], अलवर, उनियारा)।',
      'GI टैग से संरक्षित प्रमुख हस्तकलाएँ राज्य की पहचान हैं—जैसे प्रतापगढ़ की थेवा कला (काँच पर सोने का सूक्ष्म काम, सोनी परिवार) और जयपुर की ब्लू पॉटरी (कृपाल सिंह शेखावत)।',
    ],
    tables: [
      {
        id: 'c1-v5-tbl-gi',
        titleEn: 'Famous Handicrafts & GI Tags of Rajasthan (Verified)',
        titleHi: 'राजस्थान की प्रमुख हस्तकलाएँ एवं GI टैग',
        pyqBadge: 'Verified GI Registry',
        headersEn: ['Craft / GI Item', 'Hub / District', 'Distinctive Material / Master Artist'],
        headersHi: ['हस्तकला / GI टैग', 'प्रमुख केंद्र', 'सामग्री / प्रसिद्ध कलाकार'],
        rows: [
          { en: ['Blue Pottery', 'Jaipur', 'Quartz, glass, Multani mitti (NO clay); Kripal Singh Shekhawat'], hi: ['ब्लू पॉटरी', 'जयपुर', 'क्वार्ट्ज, काँच, मुल्तानी मिट्टी (चिकनी मिट्टी नहीं); कृपाल सिंह शेखावत'] },
          { en: ['Thewa Art', 'Pratapgarh', 'Gold filigree fused onto coloured glass; Soni family'], hi: ['थेवा कला', 'प्रतापगढ़', 'रंगीन काँच पर सोने की नक्काशी; सोनी परिवार'] },
          { en: ['Usta Art (Camel-hide)', 'Bikaner', 'Gold embossing on camel leather; Hisamuddin Usta'], hi: ['उस्ता कला', 'बीकानेर', 'ऊँट की खाल पर स्वर्ण नक्काशी; हिसामुद्दीन उस्ता'] },
          { en: ['Sanganeri & Bagru Print', 'Jaipur', 'Natural vegetable block printing; Bagru uses red/black'], hi: ['सांगानेरी व बगरू प्रिंट', 'जयपुर', 'प्राकृतिक रंगों से ठप्पा छपाई (बगरू: लाल-काला)'] },
          { en: ['Kota Doria', 'Kaithoon (Kota)', 'Cotton + silk square "khats" handloom fabric'], hi: ['कोटा डोरिया', 'कैथून (कोटा)', 'सूती व रेशमी धागों के वर्गाकार "खत" बुनाई'] },
          { en: ['Molela Terracotta / Pokhran', 'Rajsamand / Jaisalmer', 'Hand-molded deity plaques (Molela) & desert clayware'], hi: ['मोलेला टेराकोटा / पोकरण पॉटरी', 'राजसमंद / जैसलमेर', 'मिट्टी की देव मूर्तियाँ (मोलेला)'] },
          { en: ['Meenakari & Kundan', 'Jaipur', 'Brought from Lahore by Raja Man Singh I; Sardar Kudrat Singh'], hi: ['मीनाकारी व कुंदन', 'जयपुर', 'मानसिंह I लाहौर से लाए; सरदार कुदरत सिंह'] },
          { en: ['Sojat Mehndi / Makrana Marble', 'Pali / Didwana-Kuchaman', 'High-lawson henna (Sojat) | Taj Mahal marble (Makrana)'], hi: ['सोजत मेहंदी / मकराना संगमरमर', 'पाली / डीडवाना-कुचामन', 'GI टैग मेहंदी | ताजमहल में प्रयुक्त संगमरमर'] },
        ],
      },
    ],
  },
  {
    id: 'c1-v5-dialects-literature-fairs',
    titleEn: 'Vol 1.15: Dialects, Classic Literature & Lunar Month-Wise Fairs Calendar',
    titleHi: 'खंड 1.15: राजस्थानी बोलियाँ, कालजयी साहित्य एवं मासानुसार मेले व त्योहार',
    paragraphsEn: [
      'Linguist George Abraham Grierson classified Rajasthani dialects systematically in his Linguistic Survey of India (1907–1908). Marwari (western Rajasthan) represents the richest literary tradition written in "Dingal" (oral heroic style), while eastern Dhundhari pairs with "Pingal" (Braj-influenced poetic style).',
      'Rajasthan’s festival calendar follows the Vikram Samvat lunar months from Chaitra to Phalguna—knowing the exact tithi (Shukla/Krishna Paksha) of Gangaur, Teej, Akha Teej, and Gogamedi/Pushkar fairs is essential for high accuracy.',
    ],
    paragraphsHi: [
      'जॉर्ज अब्राहम ग्रियर्सन ने "लिंग्विस्टिक सर्वे ऑफ इंडिया" (1907–08) में राजस्थानी बोलियों का वैज्ञानिक वर्गीकरण किया। पश्चिमी राजस्थान की मारवाड़ी का साहित्यिक रूप "डिंगल" तथा पूर्वी ढूँढ़ाड़ी/ब्रज प्रभावित रूप "पिंगल" कहलाता है।',
      'राजस्थान के त्योहार विक्रम संवत् के चंद्र मासों (चैत्र से फाल्गुन) के अनुसार चलते हैं—गणगौर, तीज, आखातीज और पुष्कर/बेणेश्वर मेलों की सही तिथि परीक्षा में बार-बार पूछी जाती है।',
    ],
    tables: [
      {
        id: 'c1-v5-tbl-lit',
        titleEn: 'Landmark Rajasthani Literary Classics & Authors',
        titleHi: 'राजस्थानी साहित्य की कालजयी रचनाएँ एवं लेखक',
        headersEn: ['Work (Text)', 'Author', 'Language / Notable Content'],
        headersHi: ['ग्रंथ / रचना', 'लेखक', 'भाषा / विषयवस्तु'],
        rows: [
          { en: ['Vansha Bhaskar / Veer Satsai', 'Suryamal Mishran (Bundi)', 'State poet of Bundi; 1857 nationalist spirit'], hi: ['वंश भास्कर / वीर सतसई', 'सूर्यमल्ल मिश्रण (बूँदी)', 'बूँदी के राजकवि; राष्ट्रीय चेतना'] },
          { en: ['Beli Krisan Rukmani Ri', 'Prithviraj Rathore (Bikaner)', 'Dingal; Dursa Adha called it "5th Veda & 19th Purana"'], hi: ['वेलि क्रिसन रुकमणी री', 'पृथ्वीराज राठौड़ (बीकानेर)', 'डिंगल; दुरसा आढ़ा ने "5वाँ वेद व 19वाँ पुराण" कहा'] },
          { en: ['Kanhad Dev Prabandha', 'Padmanabha (1455)', 'Jalore siege (1311) & Alauddin Khilji'], hi: ['कान्हड़ दे प्रबंध', 'पद्मनाभ (1455)', 'जालोर का युद्ध (1311) व वीरमदेव'] },
          { en: ['Muhnot Nainsi Ri Khyat / Marwar Ra Pargana Ri Vigat', 'Muhnot Nainsi', 'Called "Abul Fazl of Rajputana" by Munshi Devi Prasad'], hi: ['नैणसी री ख्यात / परगना री विगत', 'मुहणोत नैणसी', '"राजपूताने का अबुल फजल" (मुंशी देवी प्रसाद द्वारा)'] },
          { en: ['Baatan Ri Phulwari (14 vols)', 'Vijaydan Detha ("Bijji")', 'Folklore masterpiece; Sahitya Akademi & Padma Shri'], hi: ['बाताँ री फुलवारी (14 खंड)', 'विजयदान देथा ("बिज्जी")', 'लोककथा संकलन; पद्मश्री व साहित्य अकादमी'] },
          { en: ['Pithal aur Pathal / Dharti Dhoran Ri', 'Kanhaiyalal Sethia', 'Churu (Sujangarh); iconic Rajasthani cultural anthem'], hi: ['पाथल और पीथल / धरती धोरां री', 'कन्हैयालाल सेठिया', 'सुजानगढ़ (चूरू); राजस्थानी गौरव गीत'] },
        ],
      },
      {
        id: 'c1-v5-tbl-fairs',
        titleEn: 'Lunar Month-Wise Major Fairs & Festivals (Vikram Samvat)',
        titleHi: 'मासानुसार प्रमुख मेले व त्योहार (विक्रम संवत्)',
        pyqBadge: 'Must-Memorize',
        headersEn: ['Lunar Month', 'Tithi (Paksha)', 'Major Festival / Fair'],
        headersHi: ['चंद्र मास', 'तिथि (पक्ष)', 'प्रमुख त्योहार / मेला'],
        rows: [
          { en: ['Chaitra', 'Shukla 3 | Krishna 8', 'Gangaur (Jaipur/Udaipur) | Sheetla Mata Fair (Chaksu)'], hi: ['चैत्र', 'शुक्ल 3 | कृष्ण 8', 'गणगौर (जयपुर/उदयपुर) | शीतला माता मेला (चाकसू)'] },
          { en: ['Vaishakh', 'Shukla 3', 'Akshaya Tritiya / Akha Teej (Bikaner foundation day)'], hi: ['वैशाख', 'शुक्ल 3', 'आखातीज / अक्षय तृतीया (बीकानेर स्थापना दिवस)'] },
          { en: ['Shravan', 'Shukla 3', 'Chhoti Teej (Jaipur — Lahariya procession)'], hi: ['श्रावण', 'शुक्ल 3', 'छोटी तीज (जयपुर — त्योहारों का आरंभ)'] },
          { en: ['Bhadrapada', 'Krishna 3 | Shukla 10 | Krishna 9', 'Kajli Teej (Bundi) | Tejaji / Khejardali Fair | Gogaji Fair'], hi: ['भाद्रपद', 'कृष्ण 3 | शुक्ल 10 | कृष्ण 9', 'कजली तीज (बूँदी) | तेजादशमी व खेजड़ली मेला | गोगा नवमी'] },
          { en: ['Kartik', 'Purnima', 'Pushkar Fair (Ajmer) | Kolayat Fair (Bikaner) | Chandrabhaga (Jhalrapatan)'], hi: ['कार्तिक', 'पूर्णिमा', 'पुष्कर मेला (अजमेर) | कोलायत (बीकानेर) | चंद्रभागा (झालावाड़)'] },
          { en: ['Magh', 'Purnima', 'Baneshwar Dham Fair (Dungarpur — "Kumbh of Tribals")'], hi: ['माघ', 'पूर्णिमा', 'बेणेश्वर मेला (डूंगरपुर — "आदिवासियों का कुंभ")'] },
          { en: ['Phalguna', 'Krishna 13 | Purnima', 'Mahashivratri | Holi (Lathmar Holi Mahaveer Ji, Kodamar Bhinai)'], hi: ['फाल्गुन', 'कृष्ण 13 | पूर्णिमा', 'महाशिवरात्रि | होली (लठमार महावीरजी, कोड़ामार भिनाय)'] },
        ],
      },
    ],
  },
];
