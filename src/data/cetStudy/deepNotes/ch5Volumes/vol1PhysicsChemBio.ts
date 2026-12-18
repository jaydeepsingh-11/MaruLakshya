import { CetDeepSection } from '../../types';

/**
 * Chapter 5 Reference Volume 1: Industrial Chemical Salts, Remaining Vitamins (B-Complex & E),
 * Endocrine Glands & Hormones, and Scientific Measuring Instruments.
 */
export const CH5_VOL1_PHYSICS_CHEM_BIO: CetDeepSection[] = [
  {
    id: 'c5-vol1-salts-instruments',
    titleEn: 'Industrial Chemical Compounds & Scientific Measuring Instruments',
    titleHi: 'प्रमुख औद्योगिक रासायनिक यौगिक एवं वैज्ञानिक मापक यंत्र',
    paragraphsEn: [
      'Everyday chemical formulas (excluding Baking and Washing Soda covered earlier) and classic laboratory measuring instruments remain among the quickest high-scoring match-the-following questions in CET, Patwari, and VDO exams.',
    ],
    paragraphsHi: [
      'दैनिक जीवन में प्रयुक्त रासायनिक यौगिकों के सूत्र तथा प्रमुख वैज्ञानिक मापक यंत्र RSSB परीक्षाओं में सीधे मिलान प्रश्न के रूप में सर्वाधिक पूछे जाते हैं।',
    ],
    tables: [
      {
        id: 'c5-vol1-tbl-salts',
        titleEn: 'Common Chemical Names & Verified Formulas',
        titleHi: 'सामान्य रासायनिक नाम एवं सत्यापित सूत्र',
        pyqBadge: 'PYQ: CET / Patwari',
        headersEn: ['Common Name', 'Chemical Name', 'Formula'],
        headersHi: ['प्रचलित नाम', 'रासायनिक नाम', 'सूत्र'],
        rows: [
          { en: ['Plaster of Paris (POP)', 'Calcium Sulphate Hemihydrate', 'CaSO₄·½H₂O'], hi: ['प्लास्टर ऑफ पेरिस', 'कैल्सियम सल्फेट हेमीहाइड्रेट', 'CaSO₄·½H₂O'] },
          { en: ['Gypsum', 'Calcium Sulphate Dihydrate', 'CaSO₄·2H₂O'], hi: ['जिप्सम', 'कैल्सियम सल्फेट डाइहाइड्रेट', 'CaSO₄·2H₂O'] },
          { en: ['Bleaching Powder', 'Calcium Oxychloride', 'CaOCl₂'], hi: ['विरंजक चूर्ण (ब्लीचिंग पाउडर)', 'कैल्सियम ऑक्सीक्लोराइड', 'CaOCl₂'] },
          { en: ['Quicklime / Slaked Lime', 'Calcium Oxide / Hydroxide', 'CaO / Ca(OH)₂'], hi: ['बिना बुझा / बुझा हुआ चूना', 'कैल्सियम ऑक्साइड / हाइड्रॉक्साइड', 'CaO / Ca(OH)₂'] },
          { en: ['Caustic Soda', 'Sodium Hydroxide', 'NaOH'], hi: ['कॉस्टिक सोडा', 'सोडियम हाइड्रॉक्साइड', 'NaOH'] },
          { en: ['Blue Vitriol (Neela Thotha)', 'Copper Sulphate Pentahydrate', 'CuSO₄·5H₂O'], hi: ['नीला थोथा', 'कॉपर सल्फेट पेंटाहाइड्रेट', 'CuSO₄·5H₂O'] },
          { en: ['Heavy Water / Dry Ice', 'Deuterium Oxide / Solid CO₂', 'D₂O / CO₂(s)'], hi: ['भारी जल / शुष्क बर्फ', 'ड्यूटेरियम ऑक्साइड / ठोस CO₂', 'D₂O / CO₂(s)'] },
        ],
      },
      {
        id: 'c5-vol1-tbl-instruments',
        titleEn: 'Essential Scientific Instruments & What They Measure',
        titleHi: 'प्रमुख वैज्ञानिक यंत्र एवं उनके उपयोग',
        headersEn: ['Instrument', 'Measured Quantity / Use'],
        headersHi: ['यंत्र', 'मापी जाने वाली राशि / उपयोग'],
        rows: [
          { en: ['Barometer', 'Atmospheric pressure (sudden drop signals storm)'], hi: ['बैरोमीटर', 'वायुमंडलीय दाब (तेज़ गिरावट = आँधी-तूफान का संकेत)'] },
          { en: ['Hygrometer', 'Relative humidity of the air'], hi: ['हाइग्रोमीटर', 'वायुमंडल की सापेक्ष आर्द्रता'] },
          { en: ['Lactometer / Hydrometer', 'Purity (density) of milk / Specific gravity of liquids'], hi: ['लैक्टोमीटर / हाइड्रोमीटर', 'दूध की शुद्धता / द्रवों का आपेक्षिक घनत्व'] },
          { en: ['Ammeter / Voltmeter', 'Electric current (series) / Potential difference (parallel)'], hi: ['एमीटर / वोल्टमीटर', 'विद्युत धारा (श्रेणी क्रम) / विभवांतर (समांतर क्रम)'] },
          { en: ['Seismograph / Richter Scale', 'Records earthquake waves / Measures magnitude'], hi: ['सिस्मोग्राफ / रिक्टर पैमाना', 'भूकंपीय तरंगों का अभिलेखन / तीव्रता का मापन'] },
          { en: ['Sphygmomanometer', 'Arterial blood pressure (normal ~120/80 mmHg)'], hi: ['स्फिग्मोमैनोमीटर', 'धमनी रक्तचाप (सामान्य ~120/80 mmHg)'] },
          { en: ['Anemometer', 'Wind speed and direction'], hi: ['एनीमोमीटर', 'वायु की गति (वेग)'] },
        ],
      },
    ],
  },
  {
    id: 'c5-vol1-vitamins-endocrine',
    titleEn: 'Vitamin B-Complex, Vitamin E & Human Endocrine Glands',
    titleHi: 'विटामिन B-कॉम्प्लेक्स, विटामिन E एवं मानव अंतःस्रावी ग्रंथियाँ',
    paragraphsEn: [
      'Complementing Vitamins A, B1, C, D, and K listed in the base summary, this table covers Vitamin E and the remaining B-complex vitamins alongside major endocrine glands—paying special attention to hormone deficiency disorders and water- vs fat-soluble vitamin classification.',
    ],
    paragraphsHi: [
      'मूल अध्याय में दिए गए विटामिन A, B1, C, D और K के अतिरिक्त यहाँ शेष B-कॉम्प्लेक्स विटामिन, विटामिन E और प्रमुख अंतःस्रावी ग्रंथियों के हार्मोन व कमी से होने वाले रोगों का संकलन है।',
    ],
    tables: [
      {
        id: 'c5-vol1-tbl-vitamins-extra',
        titleEn: 'Remaining Vitamins (B-Complex & E) — Zero Overlap',
        titleHi: 'शेष विटामिन (B-कॉम्प्लेक्स एवं E) — रासायनिक नाम व रोग',
        headersEn: ['Vitamin', 'Chemical Name', 'Deficiency / Key Fact'],
        headersHi: ['विटामिन', 'रासायनिक नाम', 'कमी से प्रभाव / विशेष तथ्य'],
        rows: [
          { en: ['Vitamin B2', 'Riboflavin', 'Cracked lips / cheilosis, sore tongue'], hi: ['विटामिन B2', 'राइबोफ्लेविन', 'होंठ व मुँह के किनारे फटना (किलोसिस)'] },
          { en: ['Vitamin B3', 'Niacin', 'Pellagra (dermatitis, diarrhoea, dementia)'], hi: ['विटामिन B3', 'नियासिन', 'पेलाग्रा (त्वचा रोग / 3D सिंड्रोम)'] },
          { en: ['Vitamin B7', 'Biotin', 'Hair fall & skin rashes'], hi: ['विटामिन B7', 'बायोटिन', 'बाल झड़ना व त्वचा विकार'] },
          { en: ['Vitamin B9', 'Folic Acid', 'Megaloblastic anaemia; vital in pregnancy'], hi: ['विटामिन B9', 'फोलिक एसिड', 'मेगालोब्लास्टिक एनीमिया'] },
          { en: ['Vitamin B12', 'Cyanocobalamin', 'Contains Cobalt; Pernicious anaemia'], hi: ['विटामिन B12', 'साइनोकोबालामीन', 'कोबाल्ट धातु युक्त; घातक रक्ताल्पता'] },
          { en: ['Vitamin E', 'Tocopherol', 'Reproductive weakness & muscle degeneration (Antioxidant)'], hi: ['विटामिन E', 'टोकोफेरॉल', 'जनन क्षमता में कमी (एंटीऑक्सीडेंट)'] },
          { en: ['Solubility Rule', 'Water: B & C | Fat: A, D, E, K', 'Remember mnemonic: K-E-D-A = Fat soluble'], hi: ['घुलनशीलता नियम', 'जल: B व C | वसा: A, D, E, K', 'वसा में घुलनशील सूत्र: K-E-D-A'] },
        ],
      },
      {
        id: 'c5-vol1-tbl-endocrine',
        titleEn: 'Major Human Endocrine Glands & Hormones',
        titleHi: 'मानव शरीर की प्रमुख अंतःस्रावी ग्रंथियाँ व हार्मोन',
        pyqBadge: 'Verified NCERT',
        headersEn: ['Gland', 'Key Hormone(s)', 'Primary Function / Disorder'],
        headersHi: ['ग्रंथि', 'प्रमुख हार्मोन', 'मुख्य कार्य / विकार'],
        rows: [
          { en: ['Pituitary ("Master Gland")', 'Growth Hormone (GH), TSH, Oxytocin', 'Controls other glands; GH lack = Dwarfism'], hi: ['पीयूष (मास्टर ग्रंथि)', 'वृद्धि हार्मोन (GH), TSH, ऑक्सीटोसिन', 'अन्य ग्रंथियों का नियंत्रण; कमी से बौनापन'] },
          { en: ['Thyroid', 'Thyroxine (needs Iodine)', 'Regulates metabolism; Iodine lack = Goitre'], hi: ['थायरॉइड (अवटु)', 'थायरॉक्सिन (आयोडीन आवश्यक)', 'उपापचय नियंत्रण; कमी से घेंघा (Goitre)'] },
          { en: ['Adrenal', 'Adrenaline (Epinephrine)', '"Fight or flight" emergency hormone'], hi: ['अधिवृक्क (एड्रिनल)', 'एड्रेनालाईन', '"लड़ो या उड़ो" आपातकालीन हार्मोन'] },
          { en: ['Pancreas (Mixed Gland)', 'Insulin & Glucagon', 'Insulin lowers sugar; Glucagon raises sugar'], hi: ['अग्नाशय (मिश्रित ग्रंथि)', 'इंसुलिन व ग्लूकागॉन', 'इंसुलिन शर्करा घटाता है; ग्लूकागॉन बढ़ाता है'] },
          { en: ['Pineal', 'Melatonin', 'Regulates circadian rhythm (sleep–wake cycle)'], hi: ['पीनियल ग्रंथि', 'मेलाटोनिन', 'जैविक घड़ी (निद्रा-जागरण चक्र) नियंत्रण'] },
        ],
      },
    ],
  },
];
