import { CetDeepSection } from '../../types';

/**
 * Chapter 9 Reference Volume 1: 2025–2028 Verified Summits & Sports Hosts,
 * Global Indices Issuing Bodies, Sports Trophies & Additional Important Days.
 */
export const CH9_VOL1_AWARDS_SPORTS_SUMMITS: CetDeepSection[] = [
  {
    id: 'c9-vol1-summits-sports',
    titleEn: 'Global Summits, Climate COPs & Mega Sports Venues (2025–2028)',
    titleHi: 'प्रमुख वैश्विक सम्मेलन, COP एवं महा-खेल आयोजन स्थल (2025–2028)',
    paragraphsEn: [
      'A single verified calendar of multilateral summits and global sporting championships eliminating guesswork across rotating venues.',
    ],
    paragraphsHi: [
      'वर्ष 2025 से 2028 तक के सत्यापित बहुपक्षीय शिखर सम्मेलनों व प्रमुख अंतरराष्ट्रीय खेल आयोजनों की एकीकृत संदर्भ तालिका।',
    ],
    tables: [
      {
        id: 'c9-vol1-tbl-events',
        titleEn: 'Verified Global Summits & Sports Calendar (2025–2028)',
        titleHi: 'सत्यापित वैश्विक सम्मेलन एवं खेल कैलेंडर (2025–2028)',
        pyqBadge: 'Verified 2025–26',
        headersEn: ['Event', 'Year / Dates', 'Host City / Country', 'Key Highlight'],
        headersHi: ['आयोजन', 'वर्ष / तिथि', 'मेजबान शहर / देश', 'मुख्य तथ्य'],
        rows: [
          { en: ['G20 Summit', '2025 / 2026', 'Johannesburg (S. Africa) / Miami (USA)', 'Rotating major-economy summit'], hi: ['G20 शिखर सम्मेलन', '2025 / 2026', 'जोहान्सबर्ग (द. अफ्रीका) / मियामी (USA)', 'प्रमुख अर्थव्यवस्थाओं का मंच'] },
          { en: ['18th BRICS Summit', '12–13 Sep 2026', 'New Delhi (Bharat Mandapam), India', 'Resilience, Innovation, Cooperation & Sustainability'], hi: ['18वाँ BRICS सम्मेलन', '12–13 सितं. 2026', 'नई दिल्ली (भारत मंडपम), भारत', 'नवाचार, सहयोग और स्थिरता थीम'] },
          { en: ['UNFCCC COP30', 'Nov 2025', 'Belém, Brazil', 'Amazon basin climate summit'], hi: ['UNFCCC COP30', 'नवंबर 2025', 'बेलेम, ब्राज़ील', 'अमेज़न बेसिन जलवायु सम्मेलन'] },
          { en: ['UNFCCC COP31', 'Nov 2026', 'Antalya, Türkiye', 'Australia President of Negotiations'], hi: ['UNFCCC COP31', 'नवंबर 2026', 'अंताल्या, तुर्किये', 'वार्ता अध्यक्ष: ऑस्ट्रेलिया'] },
          { en: ['FIFA World Cup', '2026', 'Canada, Mexico & USA', 'Hosted jointly across 16 cities'], hi: ['FIFA विश्व कप', '2026', 'कनाडा, मैक्सिको व अमेरिका', '16 शहरों में संयुक्त आयोजन'] },
          { en: ['Commonwealth Games', '23 Jul – 2 Aug 2026', 'Glasgow, Scotland', 'First fully indoor opening ceremony (OVO Hydro)'], hi: ['राष्ट्रमंडल खेल (CWG)', '23 जु. – 2 अग. 2026', 'ग्लासगो, स्कॉटलैंड', 'प्रथम पूर्णतः इनडोर उद्घाटन समारोह'] },
          { en: ['20th Asian Games', '19 Sep – 4 Oct 2026', 'Aichi & Nagoya, Japan', 'Asia’s premier multi-sport games'], hi: ['20वें एशियाई खेल', '19 सितं. – 4 अक्टू. 2026', 'आइची–नागोया, जापान', 'एशिया का सबसे बड़ा खेल आयोजन'] },
          { en: ['Summer Olympics', '2028', 'Los Angeles, USA', 'Next Summer Olympic Games (LA 2028)'], hi: ['ग्रीष्मकालीन ओलंपिक', '2028', 'लॉस एंजिल्स, अमेरिका', 'आगामी ओलंपिक खेल (LA 2028)'] },
        ],
      },
      {
        id: 'c9-vol1-tbl-indices',
        titleEn: 'Global Indices & Permanent Publishing Organizations',
        titleHi: 'प्रमुख वैश्विक सूचकांक एवं जारीकर्ता संस्थाएँ',
        headersEn: ['Index / Report', 'Publishing Organization', 'Core Indicators'],
        headersHi: ['सूचकांक / रिपोर्ट', 'जारीकर्ता संस्था', 'मुख्य आधार'],
        rows: [
          { en: ['Human Development Index (HDI)', 'UNDP', 'Health, Education, GNI per capita'], hi: ['मानव विकास सूचकांक (HDI)', 'UNDP', 'स्वास्थ्य, शिक्षा व प्रति व्यक्ति आय'] },
          { en: ['Global Hunger Index (GHI)', 'Concern Worldwide & Welthungerhilfe', 'Undernourishment, wasting, stunting, child mortality'], hi: ['वैश्विक भुखमरी सूचकांक', 'कंसर्न वर्ल्डवाइड व वेल्थंगरहिल्फ', 'कुपोषण, बाल मृत्यु, स्टंटिंग व वेस्टिंग'] },
          { en: ['Global Innovation Index (GII)', 'WIPO (Geneva)', 'R&D, patents, tech infrastructure'], hi: ['वैश्विक नवाचार सूचकांक', 'WIPO (जिनेवा)', 'शोध, पेटेंट व तकनीकी क्षमता'] },
          { en: ['Global Gender Gap Report', 'World Economic Forum (WEF)', 'Economic, Education, Health, Politics'], hi: ['ग्लोबल जेंडर गैप रिपोर्ट', 'विश्व आर्थिक मंच (WEF)', 'लैंगिक समानता के 4 स्तंभ'] },
          { en: ['World Happiness Report', 'UN SDSN / Oxford Wellbeing Centre', 'GDP/capita, social support, freedom, generosity'], hi: ['वर्ल्ड हैप्पीनेस रिपोर्ट', 'UN SDSN / ऑक्सफोर्ड सेंटर', 'सामाजिक सहयोग, स्वतंत्रता व कल्याण'] },
        ],
      },
    ],
  },
  {
    id: 'c9-vol1-extra-days-trophies',
    titleEn: 'Additional Important Days & Classic Sports Trophies',
    titleHi: 'अतिरिक्त महत्वपूर्ण दिवस एवं प्रमुख खेल ट्रॉफियाँ',
    paragraphsEn: [
      'A fresh set of frequently asked national/international observances (zero overlap with the base table in ch9Deep) paired with classic national and international sports trophies.',
    ],
    paragraphsHi: [
      'मूल तालिका से भिन्न अन्य प्रमुख दिवसों तथा राष्ट्रीय-अंतरराष्ट्रीय खेल ट्रॉफियों की त्वरित मिलान सारणी।',
    ],
    tables: [
      {
        id: 'c9-vol1-tbl-days2',
        titleEn: 'Additional High-Frequency Days (Zero Overlap)',
        titleHi: 'अतिरिक्त प्रमुख राष्ट्रीय एवं विश्व दिवस',
        headersEn: ['Date', 'Observance', 'Origin / Anchor'],
        headersHi: ['तिथि', 'दिवस', 'मुख्य संदर्भ'],
        rows: [
          { en: ['9 Jan / 10 Jan', 'Pravasi Bharatiya Divas / World Hindi Day', 'Gandhi returned 1915 / 1st World Hindi Conf. 1975'], hi: ['9 जन. / 10 जन.', 'प्रवासी भारतीय दिवस / विश्व हिंदी दिवस', 'गांधीजी आगमन (1915) / प्रथम विश्व हिंदी सम्मेलन'] },
          { en: ['2 Feb / 8 Mar', 'World Wetlands Day / Int. Women’s Day', 'Ramsar Convention (1971)'], hi: ['2 फर. / 8 मार्च', 'विश्व आर्द्रभूमि दिवस / अंतरराष्ट्रीय महिला दिवस', 'रामसर संधि (1971)'] },
          { en: ['7 Apr / 11 Jul', 'World Health Day / World Population Day', 'WHO founding (1948) / 5-billion mark (1987)'], hi: ['7 अप्रैल / 11 जुलाई', 'विश्व स्वास्थ्य दिवस / विश्व जनसंख्या दिवस', 'WHO स्थापना (1948)'] },
          { en: ['23 Aug / 14 Sep', 'National Space Day / Hindi Diwas', 'Chandrayaan-3 (2023) / Constituent Assembly (1949)'], hi: ['23 अग. / 14 सितं.', 'राष्ट्रीय अंतरिक्ष दिवस / हिंदी दिवस', 'चंद्रयान-3 (2023) / राजभाषा स्वीकृति (1949)'] },
          { en: ['24 Oct / 26 Nov / 24 Dec', 'UN Day / Constitution Day / Nat. Consumer Day', 'UN Charter (1945) / Adopted (1949) / CPA (1986)'], hi: ['24 अक्टू. / 26 नव. / 24 दिसं.', 'संयुक्त राष्ट्र / संविधान / राष्ट्रीय उपभोक्ता दिवस', 'UN (1945) / संविधान अंगीकार (1949) / CPA (1986)'] },
        ],
      },
      {
        id: 'c9-vol1-tbl-trophies',
        titleEn: 'Classic Sports Cups & Trophies Directory',
        titleHi: 'प्रसिद्ध खेल कप एवं ट्रॉफियाँ',
        headersEn: ['Sport', 'Major Cups / Trophies'],
        headersHi: ['खेल', 'प्रमुख कप / ट्रॉफी'],
        rows: [
          { en: ['Cricket', 'Ranji, Duleep, Deodhar, Irani, Syed Mushtaq Ali'], hi: ['क्रिकेट', 'रणजी, दलीप, देवधर, ईरानी, सैयद मुश्ताक अली'] },
          { en: ['Football', 'Santosh Trophy, Durand Cup (oldest in Asia), Subroto Cup'], hi: ['फुटबॉल', 'संतोष ट्रॉफी, डूरंड कप (एशिया का सबसे पुराना), सुब्रतो कप'] },
          { en: ['Hockey', 'Aga Khan Cup, Sultan Azlan Shah, Dhyan Chand Trophy'], hi: ['हॉकी', 'आगा खाँ कप, सुल्तान अजलान शाह, ध्यानचंद ट्रॉफी'] },
          { en: ['Badminton / Tennis', 'Badminton: Thomas (M), Uber (W) | Tennis: Davis Cup (M), Billie Jean King (W)'], hi: ['बैडमिंटन / टेनिस', 'बैडमिंटन: थॉमस (पु.), उबेर (म.) | टेनिस: डेविस कप (पु.)'] },
        ],
      },
    ],
  },
];
