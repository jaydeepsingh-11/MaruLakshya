import { CetChapterDeepData } from '../types';
import { CH5_BOOK_PROSE_CHAPTERS } from './ch5Volumes/bookProseChapters';
import { CH5_VOL1_PHYSICS_CHEM_BIO } from './ch5Volumes/vol1PhysicsChemBio';
import { CH5_VOL2_SPACE_DEFENCE_RAJ_SCI } from './ch5Volumes/vol2SpaceDefenceRajSci';

export const CH5_DEEP: CetChapterDeepData = {
  chapterId: 5,
  lastVerifiedDate: '2026-12-18',
  verifiedSources: [
    'NCERT Science Class 9–10 & NCERT Biology/Chemistry/Physics Class 11–12',
    'ISRO Official Missions Archive (isro.gov.in — incl. SpaDeX PSLV-C60 Docking, Jan 2025)',
    'Ministry of Environment, Forest and Climate Change (MoEFCC) — Ramsar Wetlands Portal (2025 updates)',
    'DRDO & WHO Public Health Fact Sheets',
    'CSIR–CEERI Pilani & ICFRE–AFRI Jodhpur Official Records',
    'PIB India Official Science, Atomic Energy & Defence Releases',
  ],
  deepSections: [
    ...CH5_BOOK_PROSE_CHAPTERS,
    ...CH5_VOL1_PHYSICS_CHEM_BIO,
    ...CH5_VOL2_SPACE_DEFENCE_RAJ_SCI,
    {
      id: 'c5-deep-physics-chem',
      titleEn: 'SI Units, Mirrors/Lenses, Alloys, Polymers & Common Acids',
      titleHi: 'SI मात्रक, दर्पण/लेंस नियम, मिश्रधातु, बहुलक एवं प्राकृतिक अम्ल',
      paragraphsEn: [
        'Applied Physics questions in CET focus heavily on optical defects (myopia vs hypermetropia), SI units of physical quantities, and everyday laws (Ohm’s, Pascal’s, Archimedes’). In Chemistry, alloys, synthetic polymers, natural acids, and the pH scale (0–14) appear in nearly every paper.',
      ],
      paragraphsHi: [
        'CET के व्यावहारिक भौतिकी प्रश्नों में दृष्टि दोष (निकट/दूर दृष्टि), SI मात्रक और दैनिक नियम (ओम, पास्कल, आर्किमिडीज) प्रमुख रहते हैं। रसायन विज्ञान में मिश्रधातु, बहुलक, प्राकृतिक अम्ल और pH स्केल से लगभग हर पेपर में प्रश्न आते हैं।',
      ],
      tables: [
        {
          id: 'c5-deep-tbl-chem',
          titleEn: 'Verified Alloys, Natural Acids & Polymers',
          titleHi: 'सत्यापित मिश्रधातु, प्राकृतिक अम्ल एवं बहुलक तालिका',
          pyqBadge: 'High-Yield NCERT',
          headersEn: ['Material / Acid', 'Composition / Source', 'Primary Use / Fact'],
          headersHi: ['पदार्थ / अम्ल', 'संघटन / स्रोत', 'प्रमुख उपयोग / तथ्य'],
          rows: [
            { en: ['Brass (पीतल)', 'Copper (Cu) + Zinc (Zn)', 'Utensils, decorative hardware, musical instruments'], hi: ['पीतल (Brass)', 'ताँबा (Cu) + जस्ता (Zn)', 'बर्तन, सजावटी सामान, वाद्ययंत्र'] },
            { en: ['Bronze (काँसा)', 'Copper (Cu) + Tin (Sn)', 'Statues, medals, historic Harappan tools'], hi: ['काँसा (Bronze)', 'ताँबा (Cu) + टिन (Sn)', 'मूर्तियाँ, पदक, हड़प्पाकालीन औजार'] },
            { en: ['Solder (टांका)', 'Lead (Pb) + Tin (Sn)', 'Low melting point; electrical circuit joining'], hi: ['टांका (Solder)', 'सीसा (Pb) + टिन (Sn)', 'कम गलनांक; विद्युत परिपथ जोड़ने में'] },
            { en: ['Stainless Steel', 'Iron (Fe) + Cr + Ni + C', 'Corrosion-resistant; Chromium forms oxide layer'], hi: ['स्टेनलेस स्टील', 'लोहा (Fe) + क्रोमियम + निकेल + कार्बन', 'जंग-रोधी धातु'] },
            { en: ['Acetic / Citric / Tartaric', 'Vinegar / Lemon & Orange / Tamarind', 'pH < 7; sour taste; turns blue litmus red'], hi: ['एसिटिक / सिट्रिक / टार्टरिक अम्ल', 'सिरका / नींबू-संतरा / इमली', 'pH < 7; नीले लिटमस को लाल करता है'] },
            { en: ['Lactic / Formic (Methanoic)', 'Curd / Ant & Nettle sting', 'Muscle fatigue releases lactic acid'], hi: ['लैक्टिक / फॉर्मिक अम्ल', 'दही / चींटी का डंक', 'थकान के दौरान मांसपेशियों में लैक्टिक अम्ल'] },
            { en: ['Teflon (PTFE) / PVC', 'Tetrafluoroethene / Vinyl Chloride', 'Non-stick cookware / pipes & cable insulation'], hi: ['टेफ्लॉन / PVC', 'टेट्राफ्लुओरोएथीन / विनाइल क्लोराइड', 'नॉन-स्टिक बर्तन / पाइप व विद्युत तार आवरण'] },
          ],
        },
        {
          id: 'c5-deep-tbl-physics',
          titleEn: 'Essential SI Units & Everyday Optical Devices',
          titleHi: 'प्रमुख SI मात्रक एवं प्रकाशीय युक्तियाँ',
          headersEn: ['Quantity / Device', 'SI Unit / Optical Type', 'Key Application'],
          headersHi: ['राशि / युक्ति', 'SI मात्रक / दर्पण-लेंस प्रकार', 'प्रमुख उपयोग'],
          rows: [
            { en: ['Force / Work & Energy / Power', 'Newton (N) / Joule (J) / Watt (W)', '1 kWh = 3.6 × 10⁶ Joules'], hi: ['बल / कार्य व ऊर्जा / शक्ति', 'न्यूटन (N) / जूल (J) / वाट (W)', '1 kWh = 3.6 × 10⁶ जूल'] },
            { en: ['Pressure / Frequency / Resistance', 'Pascal (Pa) / Hertz (Hz) / Ohm (Ω)', 'Audible range for humans: 20 Hz – 20,000 Hz'], hi: ['दाब / आवृत्ति / प्रतिरोध', 'पास्कल (Pa) / हर्ट्ज (Hz) / ओम (Ω)', 'मानव श्रव्य सीमा: 20 Hz – 20,000 Hz'] },
            { en: ['Concave Mirror', 'Converging Mirror', 'Shaving mirrors, headlights, solar furnaces, ENT'], hi: ['अवतल दर्पण (Concave)', 'अभिसारी दर्पण', 'शेविंग दर्पण, हेडलाइट, सौर भट्टी, दंत चिकित्सक'] },
            { en: ['Convex Mirror', 'Diverging Mirror', 'Vehicle rear-view mirrors (wide upright virtual view)'], hi: ['उत्तल दर्पण (Convex)', 'अपसारी दर्पण', 'वाहनों के साइड/रियर-व्यू मिरर (बड़ा क्षेत्रफल)'] },
          ],
        },
      ],
    },
    {
      id: 'c5-deep-diseases-space-env',
      titleEn: 'Human Diseases Matrix, ISRO Launchers & Ecology Conventions',
      titleHi: 'मानव रोग तालिका, ISRO प्रक्षेपण यान एवं पर्यावरण संधियाँ',
      paragraphsEn: [
        'Distinguishing bacterial, viral, protozoan, and fungal diseases—along with their insect vectors—saves easy marks. On the technology front, India’s launch fleet scales from PSLV (Polar Satellite Launch Vehicle, known as ISRO’s "workhorse") to LVM3 (formerly GSLV Mk-III, used for Chandrayaan-3).',
      ],
      paragraphsHi: [
        'जीवाणु, विषाणु, प्रोटोजोआ और कवक जनित रोगों तथा उनके वाहकों को अलग-अलग याद रखना परीक्षा में आसान अंक दिलाता है। अंतरिक्ष में ISRO का PSLV "वर्कहॉर्स" कहलाता है जबकि चंद्रयान-3 में LVM3 (पूर्व नाम GSLV Mk-III) का उपयोग किया गया।',
      ],
      tables: [
        {
          id: 'c5-deep-tbl-diseases',
          titleEn: 'Verified Human Diseases by Pathogen',
          titleHi: 'रोगाणु के अनुसार प्रमुख मानव रोग',
          pyqBadge: 'WHO / NCERT',
          headersEn: ['Pathogen Type', 'Key Diseases', 'Vector / Test / Fact'],
          headersHi: ['रोगाणु प्रकार', 'प्रमुख रोग', 'वाहक / परीक्षण / विशेष तथ्य'],
          rows: [
            { en: ['Bacteria', 'TB (Tuberculosis), Typhoid, Cholera, Tetanus, Diphtheria, Leprosy', 'BCG vaccine (TB); Widal test (Typhoid)'], hi: ['जीवाणु (Bacteria)', 'क्षय रोग (TB), टाइफाइड, हैजा, टिटनेस, डिफ्थीरिया, कुष्ठ', 'BCG टीका (TB); विडाल परीक्षण (टाइफाइड)'] },
            { en: ['Virus', 'AIDS, Dengue, Polio, Hepatitis, Rabies, Measles, Chikungunya', 'ELISA test (AIDS); Aedes aegypti spreads Dengue'], hi: ['विषाणु (Virus)', 'एड्स, डेंगू, पोलियो, हेपेटाइटिस, रेबीज, खसरा, चिकनगुनिया', 'ELISA परीक्षण (एड्स); एडीज मच्छर (डेंगू)'] },
            { en: ['Protozoa', 'Malaria, Kala-azar, Sleeping Sickness, Amoebic Dysentery', 'Female Anopheles (Malaria); Sandfly (Kala-azar)'], hi: ['प्रोटोजोआ', 'मलेरिया, कालाजार, निद्रा रोग, अमीबी पेचिश', 'मादा एनोफिलीज (मलेरिया); बालू मक्खी (कालाजार)'] },
            { en: ['Fungi', 'Ringworm (Dad), Athlete’s Foot, Baldness (Tinea capitis)', 'Humidity accelerates fungal skin infections (note: Scabies is caused by a mite)'], hi: ['कवक (Fungi)', 'दाद (Ringworm), एथलीट फुट, गंजापन', 'नमी से त्वचा के फंगल रोग बढ़ते हैं (खाज-खुजली/स्केबीज़ माइट से)'] },
          ],
        },
        {
          id: 'c5-deep-tbl-env',
          titleEn: 'Global Environment Conventions (Quick Facts)',
          titleHi: 'प्रमुख वैश्विक पर्यावरण संधियाँ',
          headersEn: ['Convention / Protocol', 'Year', 'Core Focus'],
          headersHi: ['संधि / प्रोटोकॉल', 'वर्ष', 'मुख्य उद्देश्य'],
          rows: [
            { en: ['Ramsar Convention', '1971 (Iran)', 'Conservation of Wetlands (2 Feb = World Wetlands Day)'], hi: ['रामसर संधि', '1971 (ईरान)', 'आर्द्रभूमियों (Wetlands) का संरक्षण (2 फरवरी)'] },
            { en: ['Montreal Protocol', '1987', 'Phasing out Ozone-Depleting Substances (CFCs)'], hi: ['मॉन्ट्रियल प्रोटोकॉल', '1987', 'ओजोन परत क्षरणकारी पदार्थों (CFC) पर रोक'] },
            { en: ['Earth Summit (Rio) / CBD', '1992', 'Biodiversity, Climate Change (UNFCCC) & Agenda 21'], hi: ['पृथ्वी सम्मेलन (रियो)', '1992', 'जैव विविधता, UNFCCC व एजेंडा 21'] },
            { en: ['Kyoto Protocol / Paris Agreement', '1997 / 2015', 'Greenhouse gas cuts; Paris goal: keep warming well below 2°C'], hi: ['क्योटो / पेरिस समझौता', '1997 / 2015', 'ग्रीनहाउस गैस कटौती; तापमान वृद्धि < 2°C लक्ष्य'] },
          ],
        },
      ],
    },
  ],
  examTraps: [
    {
      trapEn: 'Mixing up the corrective lens for Myopia and Hypermetropia.',
      trapHi: 'निकट दृष्टि दोष (Myopia) और दूर दृष्टि दोष (Hypermetropia) के लेंस में भ्रम।',
      factEn: 'Myopia (near clear, far blurred) → Concave lens. Hypermetropia (far clear, near blurred) → Convex lens. Presbyopia → Bifocal lens.',
      factHi: 'निकट दृष्टि (Myopia) → अवतल (Concave) लेंस। दूर दृष्टि (Hypermetropia) → उत्तल (Convex) लेंस। जरा-दृष्टि → द्विफोकसी लेंस।',
    },
    {
      trapEn: 'Thinking Arteries always carry oxygenated blood and Veins always carry deoxygenated blood.',
      trapHi: 'यह मानना कि सभी धमनियाँ शुद्ध व सभी शिराएँ अशुद्ध रक्त ले जाती हैं।',
      factEn: 'Exception: Pulmonary Artery carries DEOXYGENATED blood from heart to lungs, and Pulmonary Vein carries OXYGENATED blood from lungs to heart.',
      factHi: 'अपवाद: फुफ्फुस धमनी (Pulmonary Artery) अशुद्ध रक्त ले जाती है और फुफ्फुस शिरा (Pulmonary Vein) शुद्ध रक्त फेफड़ों से हृदय तक लाती है।',
    },
    {
      trapEn: 'Thinking Sound waves can travel through space/vacuum like light waves.',
      trapHi: 'ध्वनि तरंगों को भी प्रकाश की तरह निर्वात में चलने योग्य मान लेना।',
      factEn: 'Sound is a longitudinal MECHANICAL wave requiring a medium (cannot travel in vacuum). Light is a transverse ELECTROMAGNETIC wave that travels fastest in vacuum (3 × 10⁸ m/s).',
      factHi: 'ध्वनि अनुदैर्ध्य यांत्रिक तरंग है जिसे माध्यम चाहिए (निर्वात में नहीं चलती)। प्रकाश अनुप्रस्थ विद्युत-चुंबकीय तरंग है जो निर्वात में सर्वाधिक तेज़ चलती है।',
    },
    {
      trapEn: 'Confusing Plaster of Paris (POP) formula with Gypsum.',
      trapHi: 'प्लास्टर ऑफ पेरिस (POP) और जिप्सम के रासायनिक सूत्र मिला देना।',
      factEn: 'Gypsum = CaSO₄·2H₂O (2 water molecules). Heating gypsum at ~373 K gives Plaster of Paris = CaSO₄·½H₂O (half water molecule).',
      factHi: 'जिप्सम = CaSO₄·2H₂O (2 जल अणु)। जिप्सम को 373 K पर गर्म करने पर प्लास्टर ऑफ पेरिस (CaSO₄·½H₂O) बनता है।',
    },
    {
      trapEn: 'Confusing Graphite with typical non-metal insulators.',
      trapHi: 'ग्रेफाइट को भी सामान्य अधातुओं की तरह विद्युत का कुचालक मान लेना।',
      factEn: 'Diamond is an electrical insulator (sp³). Graphite is a carbon allotrope that CONDUCTS electricity due to delocalized electrons in its layered sp² structure.',
      factHi: 'हीरा विद्युत का कुचालक है (sp³), जबकि ग्रेफाइट मुक्त इलेक्ट्रॉनों (sp² संरचना) के कारण विद्युत का सुचालक है।',
    },
    {
      trapEn: 'Listing Rajasthan as having only 2 Ramsar wetland sites.',
      trapHi: 'राजस्थान में केवल 2 ही रामसर साइटें (केवलादेव व सांभर) मान लेना।',
      factEn: 'Following 2025 designations, Rajasthan hosts 5 prominent Ramsar sites: Keoladeo (1981), Sambhar (1990), Khichan (Phalodi, 2025), Menar (Udaipur, 2025), and Siliserh Lake (Alwar, 2025).',
      factHi: '2025 के नए शामिल स्थलों के बाद राजस्थान में 5 प्रमुख रामसर साइटें हैं: केवलादेव (1981), सांभर (1990), खिचन (2025), मेनार (2025) और सिलीसेढ़ झील (2025)।',
    },
  ],
};
