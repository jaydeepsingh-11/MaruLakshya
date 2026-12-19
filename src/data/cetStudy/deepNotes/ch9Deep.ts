import { CetChapterDeepData } from '../types';
import { CH9_BOOK_PROSE_CHAPTERS } from './ch9Volumes/bookProseChapters';
import { CH9_VOL1_AWARDS_SPORTS_SUMMITS } from './ch9Volumes/vol1AwardsSportsSummits';
import { CH9_VOL2_RAJ_CURRENT_STATIC } from './ch9Volumes/vol2RajCurrentStatic';

export const CH9_DEEP: CetChapterDeepData = {
  chapterId: 9,
  lastVerifiedDate: '2026-12-18',
  verifiedSources: [
    'Press Information Bureau (PIB India) — Official Government Fact Releases',
    'DIPR Rajasthan (Sujas Magazine & Official State Portal)',
    'United Nations & Specialized Agencies Official Headquarter Directory',
    'Ministry of Youth Affairs & Sports, Government of India — National Sports Awards',
    'Ministry of External Affairs (mea.gov.in) — 18th BRICS Summit New Delhi (Sept 2026)',
    'UNFCCC Official Portal (COP30 Belém 2025 & COP31 Antalya 2026)',
    'Geographical Indications Registry (ipindia.gov.in) — Rajasthan GI Updates (2005–2026)',
    'Sahitya Akademi & National Tiger Conservation Authority (NTCA) Official Records',
  ],
  deepSections: [
    ...CH9_BOOK_PROSE_CHAPTERS,
    ...CH9_VOL1_AWARDS_SPORTS_SUMMITS,
    ...CH9_VOL2_RAJ_CURRENT_STATIC,
    {
      id: 'c9-deep-global-hq',
      titleEn: 'Permanent International Organizations & Headquarters',
      titleHi: 'प्रमुख अंतरराष्ट्रीय संगठन एवं उनके मुख्यालय (Static GK)',
      paragraphsEn: [
        'While current affairs winners and summits shift each year, institutional headquarters, founding years, and statutory mandates remain permanent high-yield anchors in CET papers. Grouping HQs city-wise (Geneva, Paris, Vienna, Washington D.C., New York, The Hague) prevents recall mix-ups.',
      ],
      paragraphsHi: [
        'समसामयिक विजेता और सम्मेलन प्रतिवर्ष बदलते हैं, परंतु अंतरराष्ट्रीय संगठनों के मुख्यालय और स्थापना वर्ष स्थायी (Static) उच्च-उपयोगी प्रश्न हैं। इन्हें शहर के अनुसार (जिनेवा, पेरिस, वियना, न्यूयॉर्क, वाशिंगटन D.C.) याद करना सर्वाधिक प्रभावी है।',
      ],
      tables: [
        {
          id: 'c9-deep-tbl-hq',
          titleEn: 'City-Wise Verified International HQ Directory',
          titleHi: 'शहर-वार सत्यापित अंतरराष्ट्रीय मुख्यालय तालिका',
          pyqBadge: '100% Static Anchor',
          headersEn: ['City / Country', 'Organizations Headquartered There'],
          headersHi: ['शहर / देश', 'स्थित प्रमुख अंतरराष्ट्रीय संगठन'],
          rows: [
            { en: ['Geneva, Switzerland', 'WHO (1948), WTO (1995), ILO (1919), WMO, WIPO, ITU, Red Cross'], hi: ['जिनेवा (स्विट्जरलैंड)', 'WHO (1948), WTO (1995), ILO (1919), WMO, WIPO, रेड क्रॉस'] },
            { en: ['New York, USA', 'United Nations (UN, 1945), UNICEF, UNDP, UNFPA'], hi: ['न्यूयॉर्क (अमेरिका)', 'संयुक्त राष्ट्र (UN, 1945), UNICEF, UNDP, UNFPA'] },
            { en: ['Washington D.C., USA', 'IMF (1944/45), World Bank Group (IBRD)'], hi: ['वाशिंगटन D.C. (अमेरिका)', 'IMF (अंतरराष्ट्रीय मुद्रा कोष), विश्व बैंक (World Bank)'] },
            { en: ['Paris, France', 'UNESCO (1945), OECD, FATF'], hi: ['पेरिस (फ्रांस)', 'UNESCO (1945), OECD, FATF'] },
            { en: ['Vienna, Austria', 'IAEA (Atomic Energy), UNIDO, OPEC'], hi: ['वियना (ऑस्ट्रिया)', 'IAEA (परमाणु ऊर्जा), UNIDO, OPEC'] },
            { en: ['The Hague / Rome / Shanghai', 'The Hague: ICJ | Rome: FAO, WFP | Shanghai: NDB (BRICS Bank)'], hi: ['द हेग / रोम / शंघाई', 'द हेग: ICJ | रोम: FAO, WFP | शंघाई: NDB (ब्रिक्स बैंक)'] },
            { en: ['Gurugram (India)', 'International Solar Alliance (ISA, launched 2015)'], hi: ['गुरुग्राम (भारत)', 'अंतरराष्ट्रीय सौर गठबंधन (ISA, 2015)'] },
          ],
        },
      ],
    },
    {
      id: 'c9-deep-awards-days-revision',
      titleEn: 'Major Awards, Important Days & 6-Step Dynamic CA Checklist',
      titleHi: 'प्रमुख पुरस्कार, राष्ट्रीय-अंतरराष्ट्रीय दिवस एवं 6-चरणीय करंट अफेयर्स चेकलिस्ट',
      paragraphsEn: [
        'Rajasthan exams pair national civilian/sports honours (Bharat Ratna, Padma Awards, Major Dhyan Chand Khel Ratna, Dronacharya, Jnanpith) with state-level honours (Rajasthan Ratna, Maharana Pratap Award for athletes, Guru Vashishtha Award for coaches).',
        'For the dynamic portion before your exact CET 2026 exam date, NEVER memorize unverified social-media posts—always audit the last 12 months strictly through the 6-pillar PIB + Sujas checklist below.',
      ],
      paragraphsHi: [
        'राजस्थान परीक्षाओं में राष्ट्रीय सम्मानों (भारत रत्न, पद्म पुरस्कार, खेल रत्न, ज्ञानपीठ) के साथ राज्य स्तरीय सम्मान (राजस्थान रत्न, महाराणा प्रताप पुरस्कार — खिलाड़ी हेतु, गुरु वशिष्ठ पुरस्कार — प्रशिक्षक/कोच हेतु) बार-बार पूछे जाते हैं।',
        'अपनी परीक्षा तिथि से पूर्व के 12 महीनों के करंट अफेयर्स की तैयारी केवल PIB और राजस्थान DIPR (सुजस) की आधिकारिक 6-स्तंभीय चेकलिस्ट से करें।',
      ],
      tables: [
        {
          id: 'c9-deep-tbl-days',
          titleEn: 'High-Frequency National & International Days',
          titleHi: 'प्रमुख राष्ट्रीय एवं अंतरराष्ट्रीय दिवस तालिका',
          headersEn: ['Date', 'Day / Observance', 'Theme Anchor'],
          headersHi: ['तिथि', 'दिवस', 'संबंधित विशेष तथ्य'],
          rows: [
            { en: ['12 Jan / 25 Jan', 'National Youth Day / National Voters’ Day', 'Swami Vivekananda birth / ECI founding (1950)'], hi: ['12 जन. / 25 जन.', 'राष्ट्रीय युवा दिवस / राष्ट्रीय मतदाता दिवस', 'स्वामी विवेकानंद / निर्वाचन आयोग स्थापना (1950)'] },
            { en: ['28 Feb / 22 Mar', 'National Science Day / World Water Day', 'Raman Effect (1928) / Freshwater conservation'], hi: ['28 फर. / 22 मार्च', 'राष्ट्रीय विज्ञान दिवस / विश्व जल दिवस', 'रमन प्रभाव (1928) / जल संरक्षण'] },
            { en: ['30 Mar / 1 Nov', 'Rajasthan Day / Rajasthan Foundation Day', 'Integration Stage IV (1949) / Final unification (1956)'], hi: ['30 मार्च / 1 नव.', 'राजस्थान दिवस / राजस्थान स्थापना दिवस', 'चतुर्थ चरण (1949) / पूर्ण एकीकरण (1956)'] },
            { en: ['22 Apr / 5 Jun', 'Earth Day / World Environment Day', 'UNEP led since 1973 (Stockholm 1972)'], hi: ['22 अप्रैल / 5 जून', 'पृथ्वी दिवस / विश्व पर्यावरण दिवस', 'UNEP द्वारा 1973 से प्रारंभ'] },
            { en: ['21 Jun / 29 Aug', 'International Yoga Day / National Sports Day', 'Major Dhyan Chand birth anniversary'], hi: ['21 जून / 29 अग.', 'अंतरराष्ट्रीय योग दिवस / राष्ट्रीय खेल दिवस', 'मेजर ध्यानचंद जयंती'] },
            { en: ['16 Sep / 10 Dec', 'World Ozone Day / Human Rights Day', 'Montreal Protocol (1987) / UDHR (1948)'], hi: ['16 सित. / 10 दिस.', 'विश्व ओजोन दिवस / मानवाधिकार दिवस', 'मॉन्ट्रियल प्रोटोकॉल (1987) / UDHR (1948)'] },
          ],
        },
        {
          id: 'c9-deep-tbl-exercises',
          titleEn: 'Permanent Bilateral Military Exercises of India',
          titleHi: 'भारत के प्रमुख द्विपक्षीय सैन्य अभ्यास',
          headersEn: ['Exercise', 'Partner Country', 'Service Branch'],
          headersHi: ['अभ्यास', 'सहयोगी देश', 'सेना अंग'],
          rows: [
            { en: ['Yudh Abhyas / Vajra Prahar', 'USA', 'Army'], hi: ['युद्ध अभ्यास / वज्र प्रहार', 'अमेरिका (USA)', 'थल सेना'] },
            { en: ['Garuda / Shakti / Varuna', 'France', 'Air / Army / Navy'], hi: ['गरुड़ / शक्ति / वरुण', 'फ्रांस', 'वायु / थल / नौसेना'] },
            { en: ['Dharma Guardian / JIMEX', 'Japan', 'Army / Navy'], hi: ['धर्म गार्जियन / JIMEX', 'जापान', 'थल / नौसेना'] },
            { en: ['Surya Kiran / Mitra Shakti', 'Nepal / Sri Lanka', 'Army'], hi: ['सूर्य किरण / मित्र शक्ति', 'नेपाल / श्रीलंका', 'थल सेना'] },
            { en: ['INDRA / Desert Cyclone', 'Russia / UAE', 'Tri-service / Army (Rajasthan desert)'], hi: ['इंद्र / डेजर्ट साइक्लोन', 'रूस / UAE', 'संयुक्त / थल सेना (राजस्थान मरुस्थल)'] },
          ],
        },
      ],
      facts: [
        {
          en: '6-Step RSSB Current Affairs Revision Checklist: (1) Rajasthan Economic Review & State Budget highlights, (2) Union Budget & flagship schemes, (3) Constitutional/Statutory appointments (CJI, CEC, Governor, RPSC), (4) Major sports winners (Olympics/Asian/National/Para), (5) Awards (Padma, Sahitya Akademi, Jnanpith, Rajasthan Ratna), (6) Environment summits, Ramsar sites & GI tags.',
          hi: '6-चरणीय RSSB करंट अफेयर्स चेकलिस्ट: (1) राजस्थान आर्थिक समीक्षा व राज्य बजट, (2) केंद्रीय बजट व प्रमुख योजनाएँ, (3) संवैधानिक नियुक्तियाँ (CJI, मुख्य चुनाव आयुक्त, राज्यपाल, RPSC), (4) प्रमुख खेल विजेता, (5) पुरस्कार (पद्म, साहित्य अकादमी, ज्ञानपीठ, राजस्थान रत्न), (6) पर्यावरण सम्मेलन, रामसर स्थल व GI टैग।',
          pyqBadge: 'Actionable Strategy',
        },
      ],
    },
  ],
  examTraps: [
    {
      trapEn: 'Confusing Maharana Pratap Award with Guru Vashishtha Award in Rajasthan.',
      trapHi: 'राजस्थान के महाराणा प्रताप पुरस्कार और गुरु वशिष्ठ पुरस्कार में भ्रम।',
      factEn: 'Maharana Pratap Award is given to outstanding PLAYERS/ATHLETES. Guru Vashishtha Award is given to outstanding COACHES (just like Arjuna vs Dronacharya at the national level).',
      factHi: 'महाराणा प्रताप पुरस्कार श्रेष्ठ खिलाड़ियों को दिया जाता है, जबकि गुरु वशिष्ठ पुरस्कार श्रेष्ठ प्रशिक्षकों (कोच) को दिया जाता है।',
    },
    {
      trapEn: 'Confusing Rajasthan Day (30 March) with Rajasthan Foundation Day (1 November).',
      trapHi: 'राजस्थान दिवस (30 मार्च) और राजस्थान स्थापना दिवस (1 नवंबर) को एक समझ लेना।',
      factEn: '30 March 1949 = Greater Rajasthan formed (Jaipur, Jodhpur, Jaisalmer, Bikaner joined). 1 November 1956 = Final 7th stage of reorganization (current state shape).',
      factHi: '30 मार्च 1949 को वृहद राजस्थान (जयपुर, जोधपुर, जैसलमेर, बीकानेर) बना था; 1 नवंबर 1956 को राजस्थान का वर्तमान स्वरूप अस्तित्व में आया।',
    },
    {
      trapEn: 'Assuming all six Nobel Prizes are presented in Stockholm, Sweden.',
      trapHi: 'सभी छह नोबेल पुरस्कार स्टॉकहोम (स्वीडन) में ही दिए जाने का भ्रम।',
      factEn: 'Five Nobel Prizes (Physics, Chemistry, Medicine, Literature, Economics) are awarded in Stockholm, Sweden. Only the Nobel Peace Prize is presented in Oslo, Norway.',
      factHi: 'पाँच नोबेल पुरस्कार स्टॉकहोम (स्वीडन) में दिए जाते हैं, जबकि केवल नोबेल शांति पुरस्कार ओस्लो (नॉर्वे) में प्रदान किया जाता है।',
    },
    {
      trapEn: 'Saying Sahitya Akademi Awards cover only the 22 Eighth Schedule languages.',
      trapHi: 'साहित्य अकादमी पुरस्कार को केवल 8वीं अनुसूची की 22 भाषाओं तक सीमित मान लेना।',
      factEn: 'Sahitya Akademi recognises 24 languages: all 22 languages in the 8th Schedule PLUS English and Rajasthani.',
      factHi: 'साहित्य अकादमी पुरस्कार कुल 24 भाषाओं में दिए जाते हैं — 8वीं अनुसूची की 22 भाषाओं के अतिरिक्त अंग्रेज़ी और राजस्थानी भी शामिल हैं।',
    },
    {
      trapEn: 'Confusing Bharat Ratna annual cap (3) with the 2024 awards.',
      trapHi: 'भारत रत्न की सामान्य वार्षिक सीमा (3) को लेकर 2024 के विजेताओं में भ्रम।',
      factEn: 'Normally restricted to a maximum of 3 per year, 2024 saw an exceptional 5 recipients: Karpoori Thakur, L.K. Advani, P.V. Narasimha Rao, Chaudhary Charan Singh, and M.S. Swaminathan.',
      factHi: 'सामान्यतः प्रतिवर्ष अधिकतम 3 भारत रत्न दिए जाते हैं, किंतु वर्ष 2024 में विशेष रूप से 5 विभूतियों (कर्पूरी ठाकुर, एल.के. आडवाणी, पी.वी. नरसिम्हा राव, चौधरी चरण सिंह व एम.एस. स्वामीनाथन) को सम्मानित किया गया।',
    },
    {
      trapEn: 'Mixing up COP30 (2025) and COP31 (2026) climate summit hosts.',
      trapHi: 'COP30 (2025) और COP31 (2026) के मेजबान देशों को आपस में बदल देना।',
      factEn: 'COP30 (Nov 2025) = Belém, Brazil. COP31 (Nov 2026) = Antalya, Türkiye (with Australia as President of Negotiations).',
      factHi: 'COP30 (नवंबर 2025) = बेलेम, ब्राज़ील। COP31 (नवंबर 2026) = अंताल्या, तुर्किये (वार्ता अध्यक्ष: ऑस्ट्रेलिया)।',
    },
  ],
};
