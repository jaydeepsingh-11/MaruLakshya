import { CetDeepSection } from '../../types';

/**
 * Chapter 5 Reference Volume 2: ISRO Missions & Launchers Chronology, DRDO IGMDP Defence Matrix,
 * and Rajasthan Ramsar Wetlands / Science Institutions.
 */
export const CH5_VOL2_SPACE_DEFENCE_RAJ_SCI: CetDeepSection[] = [
  {
    id: 'c5-vol2-isro-drdo',
    titleEn: 'ISRO Landmark Chronology & DRDO Defence Systems Matrix',
    titleHi: 'ISRO की ऐतिहासिक मिशन समयरेखा एवं DRDO रक्षा प्रणाली तालिका',
    paragraphsEn: [
      'Tracking India’s rockets from SLV-3 to SSLV alongside major scientific missions (up through SpaDeX’s January 2025 autonomous docking) ensures complete readiness for both static and recent science-and-tech exam questions.',
    ],
    paragraphsHi: [
      'SLV-3 से लेकर SSLV तक भारतीय प्रक्षेपण यानों तथा प्रमुख अंतरिक्ष अभियानों (जनवरी 2025 की SpaDeX स्वचालित डॉकिंग सहित) का क्रमबद्ध विवरण स्थैतिक व समसामयिक दोनों प्रश्नों को मजबूत बनाता है।',
    ],
    tables: [
      {
        id: 'c5-vol2-tbl-isro',
        titleEn: 'ISRO Launchers & Milestone Missions (Verified)',
        titleHi: 'ISRO प्रक्षेपण यान एवं ऐतिहासिक मिशन',
        pyqBadge: 'ISRO Official',
        headersEn: ['Mission / Rocket', 'Date / Year', 'Key Landmark'],
        headersHi: ['मिशन / यान', 'तिथि / वर्ष', 'मुख्य उपलब्धि'],
        rows: [
          { en: ['Aryabhata', '19 Apr 1975', 'India’s first satellite (launched via Soviet Kosmos-3M)'], hi: ['आर्यभट्ट', '19 अप्रैल 1975', 'भारत का प्रथम उपग्रह (सोवियत संघ की मदद से)'] },
          { en: ['SLV-3 (Rohini RS-1)', '18 Jul 1980', 'First indigenous launch; project led by Dr. A.P.J. Abdul Kalam'], hi: ['SLV-3 (रोहिणी RS-1)', '18 जुलाई 1980', 'भारत का पहला स्वदेशी प्रक्षेपण यान'] },
          { en: ['Chandrayaan-1', '22 Oct 2008', 'PSLV-C11; confirmed water molecules on Moon'], hi: ['चंद्रयान-1', '22 अक्टू. 2008', 'PSLV-C11; चंद्रमा पर जल के अणुओं की पुष्टि'] },
          { en: ['MOM (Mangalyaan)', '5 Nov 2013 (Orbit 24 Sep 2014)', 'First Asian nation to reach Mars orbit on maiden attempt'], hi: ['मंगलयान (MOM)', '5 नव. 2013 (कक्षा 24 सितं. 2014)', 'प्रथम प्रयास में मंगल कक्षा में पहुँचने वाला पहला एशियाई देश'] },
          { en: ['AstroSat', '28 Sep 2015', 'India’s first dedicated multi-wavelength space observatory'], hi: ['एस्ट्रोसैट', '28 सितं. 2015', 'भारत की प्रथम समर्पित अंतरिक्ष वेधशाला'] },
          { en: ['XPoSat', '1 Jan 2024', 'PSLV-C58; X-ray polarimetry mission studying black holes'], hi: ['XPoSat', '1 जन. 2024', 'PSLV-C58; ब्लैक होल व एक्स-रे ध्रुवण अध्ययन'] },
          { en: ['SpaDeX (SDX01 & SDX02)', 'Launch 30 Dec 2024 | Docked 16 Jan 2025', 'PSLV-C60; India 4th nation globally to achieve autonomous docking'], hi: ['SpaDeX (SDX01/02)', 'प्रक्षेपण 30 दिसं. 2024 | डॉकिंग 16 जन. 2025', 'PSLV-C60; स्वचालित डॉकिंग करने वाला विश्व का चौथा देश'] },
        ],
      },
      {
        id: 'c5-vol2-tbl-drdo',
        titleEn: 'DRDO IGMDP ("PATNA") & Key Defence Platforms',
        titleHi: 'DRDO की "PATNA" मिसाइलें एवं प्रमुख रक्षा प्रणालियाँ',
        headersEn: ['System', 'Category', 'Role / Range Feature'],
        headersHi: ['प्रणाली', 'श्रेणी', 'विशेषता / भूमिका'],
        rows: [
          { en: ['Prithvi', 'Surface-to-Surface (SRBM)', 'India’s first indigenous ballistic missile'], hi: ['पृथ्वी', 'सतह से सतह (SRBM)', 'भारत की प्रथम स्वदेशी बैलिस्टिक मिसाइल'] },
          { en: ['Agni Series (I–V)', 'Surface-to-Surface Ballistic', 'Nuclear-capable strategic deterrence (Agni-V: ICBM)'], hi: ['अग्नि श्रृंखला (I–V)', 'सतह से सतह बैलिस्टिक', 'अग्नि-V: अंतरमहाद्वीपीय (>5,000 किमी)'] },
          { en: ['Trishul', 'Surface-to-Air (Short Range)', 'Low-level quick-reaction air defence missile'], hi: ['त्रिशूल', 'सतह से हवा (लघु दूरी)', 'त्वरित प्रतिक्रिया वायु रक्षा मिसाइल'] },
          { en: ['Nag / Helina', 'Anti-Tank Guided Missile', '"Fire-and-forget" infrared homing system'], hi: ['नाग / हेलीना', 'टैंक-रोधी निर्देशित मिसाइल', '"दागो और भूल जाओ" प्रणाली'] },
          { en: ['Akash', 'Surface-to-Air (Medium Range)', 'Multiple-target mobile air defence system'], hi: ['आकाश', 'सतह से हवा (मध्यम दूरी)', 'बहु-लक्ष्य मोबाइल वायु रक्षा प्रणाली'] },
          { en: ['INS Vikrant / LCA Tejas', 'Indigenous Carrier / Fighter', 'India’s first indigenous aircraft carrier & light combat jet'], hi: ['INS विक्रांत / तेजस', 'विमानवाहक / लड़ाकू विमान', 'भारत का पहला स्वदेशी विमानवाहक पोत व हल्का लड़ाकू विमान'] },
        ],
      },
    ],
  },
  {
    id: 'c5-vol2-raj-sci-ramsar',
    titleEn: 'Rajasthan Science Labs, Pokhran Heritage & 2025 Ramsar Wetlands',
    titleHi: 'राजस्थान के विज्ञान संस्थान, पोकरण परीक्षण एवं 2025 तक की रामसर आर्द्रभूमियाँ',
    paragraphsEn: [
      'Rajasthan occupies a prominent place in India’s scientific, atomic, and ecological map. Updating the Ramsar wetlands table to include Khichan (Phalodi), Menar (Udaipur), and Siliserh Lake (Alwar) designated in 2025 keeps your environment preparation fully current.',
    ],
    paragraphsHi: [
      'राजस्थान भारत के वैज्ञानिक, परमाणु एवं पारिस्थितिक मानचित्र पर महत्वपूर्ण स्थान रखता है। वर्ष 2025 में घोषित खिचन (फलोदी), मेनार (उदयपुर) और सिलीसेढ़ झील (अलवर) को शामिल करते हुए यह तालिका आपकी पर्यावरण तैयारी को अद्यतन रखती है।',
    ],
    tables: [
      {
        id: 'c5-vol2-tbl-ramsar',
        titleEn: 'Rajasthan Ramsar Wetlands (Updated through late 2025)',
        titleHi: 'राजस्थान के रामसर आर्द्रभूमि स्थल (2025 तक अद्यतन)',
        pyqBadge: 'High-Yield 2025–26',
        headersEn: ['Wetland Site', 'District / Belt', 'Year', 'Ecological Highlight'],
        headersHi: ['आर्द्रभूमि स्थल', 'जिला / क्षेत्र', 'वर्ष', 'पारिस्थितिक विशेषता'],
        rows: [
          { en: ['Keoladeo National Park', 'Bharatpur', '1981', 'India’s first-wave Ramsar site; Montreux Record; UNESCO'], hi: ['केवलादेव राष्ट्रीय उद्यान', 'भरतपुर', '1981', 'प्रथम चरण की रामसर साइट; मॉन्ट्रियल रिकॉर्ड; यूनेस्को'] },
          { en: ['Sambhar Lake', 'Jaipur–Nagaur–Ajmer', '1990', 'India’s largest inland salt lake; flamingo wintering'], hi: ['सांभर झील', 'जयपुर–नागौर–अजमेर', '1990', 'भारत की सबसे बड़ी अंतर्देशीय खारी झील; फ्लेमिंगो आवास'] },
          { en: ['Khichan Wetland', 'Phalodi', '2025', 'Global wintering site of Demoiselle Cranes (Kurja)'], hi: ['खिचन आर्द्रभूमि', 'फलोदी', '2025', 'कुरजां (डेमोइज़ेल क्रेन) पक्षियों का प्रसिद्ध शीतकालीन स्थल'] },
          { en: ['Menar Wetland Complex', 'Udaipur', '2025', '"Bird Village" celebrated for community-led protection'], hi: ['मेनार आर्द्रभूमि परिसर', 'उदयपुर', '2025', '"बर्ड विलेज" — सामुदायिक पक्षी संरक्षण मॉडल'] },
          { en: ['Siliserh Lake', 'Alwar', '2025', 'Sariska Tiger Reserve buffer wetland; waterfowl habitat'], hi: ['सिलीसेढ़ झील', 'अलवर', '2025', 'सरिस्का बफर क्षेत्र में स्थित ऐतिहासिक झील'] },
        ],
      },
      {
        id: 'c5-vol2-tbl-raj-labs',
        titleEn: 'Key Science & Atomic Landmarks in Rajasthan',
        titleHi: 'राजस्थान के प्रमुख वैज्ञानिक व परमाणु केंद्र',
        headersEn: ['Institution / Milestone', 'Location', 'Verified Fact'],
        headersHi: ['संस्थान / घटना', 'स्थान', 'सत्यापित तथ्य'],
        rows: [
          { en: ['Pokhran-I ("Smiling Buddha")', 'Pokhran (Jaisalmer)', '18 May 1974 — India’s first peaceful nuclear test'], hi: ['पोकरण-I (स्माइलिंग बुद्धा)', 'पोकरण (जैसलमेर)', '18 मई 1974 — भारत का प्रथम परमाणु परीक्षण'] },
          { en: ['Pokhran-II ("Operation Shakti")', 'Pokhran (Jaisalmer)', '11–13 May 1998 (National Technology Day: 11 May)'], hi: ['पोकरण-II (ऑपरेशन शक्ति)', 'पोकरण (जैसलमेर)', '11–13 मई 1998 (राष्ट्रीय प्रौद्योगिकी दिवस: 11 मई)'] },
          { en: ['CSIR–CEERI', 'Pilani (Jhunjhunu)', 'Est. 1953 — Electronics & semiconductor research'], hi: ['CSIR–CEERI', 'पिलानी (झुंझुनूं)', '1953 — इलेक्ट्रॉनिकी व सेमीकंडक्टर अनुसंधान'] },
          { en: ['AFRI (ICFRE)', 'Jodhpur', 'Est. 1988 — Arid Forest Research Institute'], hi: ['आफरी (AFRI)', 'जोधपुर', '1988 — शुष्क वन अनुसंधान संस्थान'] },
        ],
      },
    ],
  },
];
