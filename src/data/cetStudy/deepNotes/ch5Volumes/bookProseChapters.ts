import { CetDeepSection } from '../../types';

/**
 * Literary textbook-style prose chapters for Chapter 5 (CET-G-05: Science & Technology).
 * Long, flowing narrative paragraphs with minimal crisp key bullets — zero repetition of base tables.
 */
export const CH5_BOOK_PROSE_CHAPTERS: CetDeepSection[] = [
  {
    id: 'c5-book-mechanics-heat-sound',
    titleEn: 'Book Reading 1: Mechanics, Heat Transfer, Sound Waves & Atmospheric Optics',
    titleHi: 'पुस्तक पाठ 1: यांत्रिकी, ऊष्मा संचरण, ध्वनि तरंगें एवं वायुमंडलीय प्रकाशिकी',
    paragraphsEn: [
      'Classical mechanics rests on Isaac Newton’s three laws of motion, which quietly govern everything from seatbelts to spaceflight. The First Law (Inertia) explains why passengers lurch forward when a speeding bus brakes abruptly; the Second Law (F = ma) links force directly to momentum change—why a cricketer pulls hands backward while catching a fast ball to increase impact time; and the Third Law (equal and opposite reaction) propels rockets in airless space by ejecting hot exhaust gases downward. In fluids, three foundational principles rule engineering: Pascal’s Law (equal pressure transmission in enclosed liquids, powering hydraulic brakes), Archimedes’ Principle (upward buoyant force equaling displaced fluid weight, governing ships and lactometers), and Bernoulli’s Principle (higher fluid speed creates lower pressure, generating aerodynamic lift over aircraft wings).',
      'Energy moves as heat through three distinct modes: Conduction (direct particle vibration in solids, mainly metals), Convection (bulk fluid circulation driving land breezes, sea breezes, and room heaters), and Radiation (electromagnetic infrared waves requiring NO medium—how solar warmth reaches Earth across vacuum; vacuum thermos flasks suppress all three simultaneously). Unlike light, Sound is a longitudinal mechanical wave requiring a material medium; it cannot travel through a vacuum. Sound moves fastest in solids (steel), slower in liquids, and slowest in gases—rising slightly with temperature and humidity. Humans hear 20 Hz to 20,000 Hz; Infrasound (<20 Hz) travels during earthquakes and elephant calls, while Ultrasound (>20,000 Hz) powers SONAR navigation, kidney-stone lithotripsy, and prenatal scanning. Above Earth’s surface, Rayleigh scattering bends shorter blue wavelengths across the sky, creating blue daytime skies and crimson sunrises/sunsets when sunlight traverses a longer atmospheric path.',
    ],
    paragraphsHi: [
      'चिरसम्मत यांत्रिकी आइजैक न्यूटन के गति के तीन नियमों पर टिकी है, जो दैनिक जीवन से लेकर अंतरिक्ष उड़ान तक को नियंत्रित करते हैं। प्रथम नियम (जड़त्व) बताता है कि चलती बस के अचानक रुकने पर यात्री आगे क्यों झुकते हैं; द्वितीय नियम (F = ma) संवेग परिवर्तन की दर को बल से जोड़ता है—इसी कारण क्रिकेट खिलाड़ी तेज़ गेंद पकड़ते समय हाथ पीछे खींचता है ताकि चोट कम लगे; और तृतीय नियम (क्रिया-प्रतिक्रिया) निर्वात में भी गैसों को नीचे धकेलकर रॉकेट को ऊपर उड़ाता है। तरल यांत्रिकी के तीन मुख्य स्तंभ हैं: पास्कल का नियम (बंद द्रव में दाब का समान संचरण — हाइड्रोलिक ब्रेक), आर्किमिडीज़ का सिद्धांत (उत्प्लावन बल — जहाज़ों का तैरना व लैक्टोमीटर), और बर्नौली का सिद्धांत (तेज़ प्रवाह से कम दाब — विमान के पंखों को ऊपर उठने वाला बल)।',
      'ऊष्मा का संचरण तीन विधियों से होता है: चालन (ठोसों व धातुओं में कणों के कंपन से), संवहन (द्रव व गैस के अणुओं की गति से — समुद्री/स्थलीय समीर) और विकिरण (बिना किसी माध्यम के विद्युत-चुंबकीय तरंगों द्वारा — सूर्य की ऊष्मा का पृथ्वी तक पहुँचना)। प्रकाश के विपरीत, ध्वनि एक अनुदैर्ध्य यांत्रिक तरंग है जिसे चलने के लिए माध्यम चाहिए; यह निर्वात में गमन नहीं कर सकती। ध्वनि की चाल ठोस (स्टील) में सर्वाधिक, द्रव में मध्यम और गैस में सबसे कम होती है (स्पष्ट प्रतिध्वनि के लिए न्यूनतम दूरी ~17.2 मीटर)। 20 Hz से कम अपश्रव्य (Infrasound) तरंगें भूकंप में उत्पन्न होती हैं, जबकि 20,000 Hz से अधिक पराश्रव्य (Ultrasound) तरंगों का उपयोग सोनार (SONAR), ईकोकार्डियोग्राफी व पथरी तोड़ने में होता है। वहीं, रेले प्रकीर्णन (Rayleigh Scattering) कम तरंगदैर्ध्य वाले नीले प्रकाश को अधिक फैलाकर आकाश को नीला और सूर्योदय-सूर्यास्त को लालिमायुक्त बनाता है।',
    ],
    facts: [
      {
        hi: 'ध्वनि की चाल का क्रम: ठोस (सर्वाधिक) > द्रव > गैस (निर्वात में शून्य)।',
        en: 'Speed of sound order: Solids (fastest) > Liquids > Gases (zero in vacuum).',
      },
      {
        hi: 'स्पष्ट प्रतिध्वनि (Echo) हेतु न्यूनतम परावर्तक दूरी: ~17.2 मीटर (सामान्य ताप पर)।',
        en: 'Minimum reflecting distance for a distinct echo: ~17.2 m (at room temperature).',
      },
      {
        hi: 'आकाश का नीला रंग व सूर्यास्त की लालिमा: प्रकाश के प्रकीर्णन (Scattering) का परिणाम।',
        en: 'Blue sky and red sunset: Caused by Rayleigh scattering of sunlight.',
      },
    ],
  },
  {
    id: 'c5-book-atomic-carbon-chemistry',
    titleEn: 'Book Reading 2: Atomic Structure, Isotopes, Carbon Allotropes & Chemical Changes',
    titleHi: 'पुस्तक पाठ 2: परमाणु संरचना, समस्थानिक, कार्बन के अपरूप एवं रासायनिक अभिक्रियाएँ',
    paragraphsEn: [
      'Every element is built from atoms whose dense central nucleus contains positively charged Protons (identified by Goldstein/Rutherford) and neutral Neutrons (discovered by James Chadwick in 1932), orbited by negatively charged Electrons (discovered by J.J. Thomson). Atoms of the same element sharing the same atomic number (protons) but different mass numbers (neutrons) are called Isotopes—many carrying life-saving applications: Carbon-14 dates ancient organic fossils, Cobalt-60 treats cancerous tumors via radiotherapy, Iodine-131 diagnoses and treats thyroid disorders, and Uranium-235 fuels nuclear reactors. By contrast, atoms of different elements having identical mass numbers (like Argon-40 and Calcium-40) are Isobars.',
      'In chemical reactions, Oxidation involves losing electrons or gaining oxygen, whereas Reduction involves gaining electrons or losing oxygen; together they form Redox reactions seen every day in iron rusting (accelerated by moisture and salt). To stop corrosion, engineers rely on Galvanization—coating iron or steel with a protective sacrificial layer of Zinc. Carbon’s unique tetravalency and catenation allow it to form strikingly different crystalline allotropes: Diamond (sp³ tetrahedral network—hardest natural substance, brilliant thermal conductor, electrical insulator), Graphite (sp² hexagonal layers sliding easily—soft, used as dry lubricant, and a rare non-metal electrical conductor due to free delocalized electrons), and spherical Fullerene (C₆₀, "buckyball").',
    ],
    paragraphsHi: [
      'प्रत्येक तत्व परमाणुओं से बना है, जिसके सघन नाभिक में धनावेशित प्रोटॉन (गोल्डस्टीन/रदरफोर्ड) और उदासीन न्यूट्रॉन (जेम्स चैडविक, 1932) स्थित होते हैं, जबकि ऋणावेशित इलेक्ट्रॉन (जे.जे. थॉमसन) चारों ओर कक्षाओं में परिक्रमा करते हैं। समान परमाणु क्रमांक (प्रोटॉन) परंतु भिन्न द्रव्यमान संख्या वाले तत्व समस्थानिक (Isotopes) कहलाते हैं—इनमें कार्बन-14 (जीवाश्म आयु निर्धारण), कोबाल्ट-60 (कैंसर रेडियोथेरेपी), आयोडीन-131 (थायरॉइड उपचार) और यूरेनियम-235 (परमाणु ईंधन) अत्यंत उपयोगी हैं। इसके विपरीत, समान द्रव्यमान संख्या वाले भिन्न तत्व समभारिक (Isobars—जैसे आर्गन-40 व कैल्सियम-40) कहलाते हैं।',
      'रासायनिक अभिक्रियाओं में इलेक्ट्रॉन का त्याग या ऑक्सीजन का जुड़ना ऑक्सीकरण (उपचयन) तथा इलेक्ट्रॉन ग्रहण या हाइड्रोजन का जुड़ना अपचयन कहलाता है; दोनों साथ हों तो उसे रेडॉक्स अभिक्रिया कहते हैं। नमी व वायु से लोहे में जंग लगना ऑक्सीकरण का उदाहरण है, जिसकी रोकथाम के लिए लोहे पर जस्ते (Zinc) की परत चढ़ाई जाती है—इसे यशदलेपन (Galvanization) कहते हैं। कार्बन के अद्वितीय श्रृंखलन गुण के कारण इसके भिन्न अपरूप मिलते हैं: हीरा (sp³ संरचना—सबसे कठोर प्राकृतिक पदार्थ, विद्युत का कुचालक), ग्रेफाइट (sp² परतीय संरचना—नरम, स्नेहक के रूप में प्रयुक्त व मुक्त इलेक्ट्रॉनों के कारण विद्युत का सुचालक) और फुटबॉल आकार वाला फुलरीन (C₆₀)।',
    ],
    facts: [
      {
        hi: 'समस्थानिक उपयोग: C-14 (जीवाश्म आयु) • Co-60 (कैंसर) • I-131 (थायरॉइड)।',
        en: 'Key isotopes: C-14 (fossil dating) · Co-60 (cancer) · I-131 (thyroid).',
      },
      {
        hi: 'यशदलेपन (Galvanization): लोहे को जंग से बचाने हेतु जस्ते (Zinc) की परत चढ़ाना।',
        en: 'Galvanization: Coating iron/steel with Zinc to prevent rusting.',
      },
      {
        hi: 'ग्रेफाइट: एकमात्र प्रमुख अधातु अपरूप जो विद्युत का सुचालक है (sp² संकरण)।',
        en: 'Graphite: Soft carbon allotrope that conducts electricity (sp² layered lattice).',
      },
    ],
  },
  {
    id: 'c5-book-human-body-systems',
    titleEn: 'Book Reading 3: Human Body Systems — Digestion, Nervous Control & Excretion',
    titleHi: 'पुस्तक पाठ 3: मानव शरीर तंत्र — पाचन, तंत्रिका नियंत्रण, उत्सर्जन एवं रक्त घटक',
    paragraphsEn: [
      'Human digestion converts complex macromolecules into absorbable nutrients along the alimentary canal. In the mouth, salivary Amylase (Ptyalin) begins breaking starch into maltose. In the stomach, Hydrochloric Acid (HCl) activates Pepsinogen into Pepsin to digest proteins while destroying ingested microbes. The small intestine—longest portion (~6 m)—serves as the chief site of both complete digestion (aided by liver bile that emulsifies fats and pancreatic Trypsin, Lipase, and Amylase) and nutrient absorption via millions of finger-like Villi. Meanwhile, human blood combines liquid Plasma (~55%) with three cellular elements: biconcave Red Blood Cells / Erythrocytes (no nucleus in mature mammals, containing iron-rich Haemoglobin, ~120-day lifespan), White Blood Cells / Leukocytes (immune defense), and Platelets / Thrombocytes (clot initiation alongside fibrinogen).',
      'Rapid coordination runs through the Central Nervous System: the Brain’s Cerebrum governs memory, reasoning, and voluntary speech; the Cerebellum maintains posture, balance, and fine muscular coordination; and the brain stem’s Medulla Oblongata regulates automatic survival tasks—heartbeat, breathing, swallowing, and blood pressure. Instant withdrawal from a hot flame bypasses the brain briefly via a Spinal Cord Reflex Arc. Filtering waste from blood falls to roughly one million microscopic Nephrons inside each kidney: Bowman’s capsule performs high-pressure ultrafiltration while renal tubules selectively reabsorb vital water, glucose, and ions—producing urine colored slightly yellow by urochrome pigment.',
    ],
    paragraphsHi: [
      'मानव पाचन तंत्र जटिल भोजन को अवशोषण योग्य सरल अणुओं में बदलता है। मुख में लार ग्रंथियों का एमाइलेज़ (टायलिन) एंजाइम स्टार्च का आंशिक पाचन शुरू करता है। आमाशय में हाइड्रोक्लोरिक अम्ल (HCl) रोगाणु नष्ट करता है तथा पेप्सिन एंजाइम प्रोटीन को तोड़ता है। लगभग 6 मीटर लंबी छोटी आँत पूर्ण पाचन व अवशोषण का मुख्य स्थल है—यहाँ यकृत का पित्त रस वसा का पायसीकरण करता है तथा अग्नाशय के ट्रिप्सिन, लाइपेज़ व एमाइलेज़ अंतिम पाचन करते हैं, जिसे आँत के सूक्ष्म रसांकुर (Villi) सोख लेते हैं। मानव रक्त में लगभग 55% प्लाज्मा और तीन कणिकाएँ होती हैं: लाल रक्त कणिकाएँ (RBC — स्तनधारियों में केंद्रक रहित, जीवनकाल ~120 दिन, हीमोग्लोबिन युक्त), श्वेत रक्त कणिकाएँ (WBC — रोग प्रतिरोधक क्षमता) और प्लेटलेट्स (थ्रोम्बोसाइट्स — रक्त थक्का निर्माण)।',
      'शरीर के त्वरित नियंत्रण का केंद्र मस्तिष्क और मेरुरज्जु हैं: प्रमस्तिष्क (Cerebrum) स्मृति, तर्क व चेतना नियंत्रित करता है; अनुमस्तिष्क (Cerebellum) शरीर का संतुलन व मांसपेशियों का समन्वय संभालता है; और मेडुला ऑब्लॉन्गेटा (Medulla Oblongata) अनैच्छिक क्रियाओं—हृदय गति, श्वसन व रक्तचाप—को नियंत्रित करता है। गर्म वस्तु से हाथ तुरंत खिंचने की प्रतिवर्ती क्रिया (Reflex Action) मेरुरज्जु द्वारा संचालित होती है। रक्त शुद्धीकरण का कार्य प्रत्येक वृक्क (किडनी) में स्थित लगभग 10 लाख नेफ्रॉन करते हैं—बोमन संपुट में परानिस्यंदन (Ultrafiltration) के बाद नलिकाओं में आवश्यक जल व ग्लूकोज पुनः अवशोषित हो जाते हैं और यूरोक्रोम वर्णक के कारण मूत्र का हल्का पीला रंग बनता है।',
    ],
    facts: [
      {
        hi: 'मस्तिष्क भाग: प्रमस्तिष्क (स्मृति/बुद्धि) • अनुमस्तिष्क (संतुलन) • मेडुला (हृदय/श्वसन)।',
        en: 'Brain roles: Cerebrum (memory/thinking) · Cerebellum (balance) · Medulla (heartbeat/breathing).',
      },
      {
        hi: 'रक्त कणिकाएँ: RBC (~120 दिन, केंद्रक रहित) • WBC (रोग रक्षा) • प्लेटलेट्स (थक्का)।',
        en: 'Blood cells: RBC (~120 days, enucleated) · WBC (immunity) · Platelets (clotting).',
      },
      {
        hi: 'वृक्क की संरचनात्मक व कार्यात्मक इकाई: नेफ्रॉन (Nephron) — बोमन संपुट द्वारा छनाई।',
        en: 'Functional unit of kidney: Nephron — ultrafiltration inside Bowman’s capsule.',
      },
    ],
  },
  {
    id: 'c5-book-genetics-biotech-vaccines',
    titleEn: 'Book Reading 4: Heredity, Genetics, Vaccines & Modern Biotechnology',
    titleHi: 'पुस्तक पाठ 4: आनुवंशिकी (मेंडल के नियम), टीकाकरण एवं आधुनिक जैव प्रौद्योगिकी',
    paragraphsEn: [
      'Austrian monk Gregor Johann Mendel laid the foundation of genetics using garden pea plants (Pisum sativum), formulating the laws of Dominance, Segregation (monohybrid phenotypic ratio 3:1; genotypic 1:2:1), and Independent Assortment (dihybrid phenotypic ratio 9:3:3:1). Molecularly, genetic instructions reside in double-stranded DNA carrying four bases—Adenine, Thymine, Guanine, and Cytosine (A=T, G≡C)—whereas single-stranded RNA substitutes Uracil for Thymine. The Central Dogma tracks information flow from DNA to mRNA (Transcription) and finally to Protein synthesis on ribosomes (Translation). Karl Landsteiner discovered human ABO blood groups in 1900 (and the Rh factor in 1940 with Wiener using Rhesus monkeys), proving that A and B alleles display codominance.',
      'In preventive medicine, vaccines safely prime adaptive immunity before real infection strikes. Pioneered historically by Edward Jenner (smallpox vaccine, 1796—world’s first vaccine) and Louis Pasteur (rabies and anthrax vaccines), modern immunization spans live-attenuated, inactivated, viral-vector, and mRNA platforms. Beyond medicine, biotechnology transforms agriculture and diagnostics: Bt Cotton carries a gene from the soil bacterium Bacillus thuringiensis producing insect-killing proteins against bollworms; Golden Rice is genetically biofortified with beta-carotene (a Vitamin A precursor) to counter childhood blindness; and Polymerase Chain Reaction (PCR) rapidly amplifies trace viral DNA/RNA—making RT-PCR far more sensitive for early viral detection than standard antibody tests.',
    ],
    paragraphsHi: [
      'ऑस्ट्रियाई वैज्ञानिक ग्रेगर जॉन मेंडल ने मटर के पौधे (Pisum sativum) पर प्रयोग कर आनुवंशिकी के मूल नियम दिए—प्रभाविता का नियम, पृथक्करण का नियम (एकसंकर लक्षण प्ररूप 3:1, जीन प्ररूप 1:2:1) और स्वतंत्र अपव्यूहन का नियम (द्विसंकर लक्षण प्ररूप 9:3:3:1)। आण्विक स्तर पर आनुवंशिक सूचना द्वि-कुंडलित DNA में चार क्षारों—एडेनिन (A), थाइमिन (T), गुआनिन (G) और साइटोसिन (C)—में संचित होती है, जबकि एकल-रज्जुक RNA में थाइमिन के स्थान पर यूरेसिल (U) पाया जाता है। DNA से mRNA बनना अनुलेखन (Transcription) तथा mRNA से राइबोसोम पर प्रोटीन निर्माण अनुवाद (Translation) कहलाता है। कार्ल लैंडस्टीनर ने 1900 में ABO रक्त समूह तथा 1940 में (वीनर के साथ) रीसस बंदर में Rh कारक की खोज की।',
      'रोगों से पूर्व सुरक्षा हेतु टीकाकरण (Vaccination) शरीर की प्रतिरक्षा प्रणाली को प्रशिक्षित करता है—विश्व का पहला टीका एडवर्ड जेनर (चेचक, 1796) ने विकसित किया, जबकि लुई पाश्चर ने रेबीज़ व एंथ्रेक्स के टीके दिए। आधुनिक जैव प्रौद्योगिकी ने कृषि व निदान में क्रांति ला दी है: बीटी कॉटन (Bt Cotton) में मृदा जीवाणु बैसिलस थुरिंजिएंसिस का जीन डाला जाता है जो बॉलवर्म कीट से रक्षा करता है; गोल्डन राइस (सुनहरा चावल) बीटा-कैरोटीन (विटामिन A के पूर्ववर्ती) से समृद्ध आनुवंशिक रूप से रूपांतरित फसल है; और पॉलीमरेज़ चेन रिएक्शन (PCR / RT-PCR) सूक्ष्म आनुवंशिक अंशों को लाखों गुना बढ़ाकर रोग की प्रारंभिक व सटीक पहचान करता है।',
    ],
    facts: [
      {
        hi: 'मेंडल अनुपात: एकसंकर = 3:1 (लक्षण) / 1:2:1 (जीन) • द्विसंकर = 9:3:3:1।',
        en: 'Mendelian ratios: Monohybrid = 3:1 (phenotypic) / 1:2:1 (genotypic) · Dihybrid = 9:3:3:1.',
      },
      {
        hi: 'DNA क्षार: A, T, G, C • RNA क्षार: A, U, G, C (थाइमिन के स्थान पर यूरेसिल)।',
        en: 'DNA bases: A, T, G, C · RNA bases: A, U, G, C (Uracil replaces Thymine).',
      },
      {
        hi: 'विश्व का प्रथम टीका: चेचक (एडवर्ड जेनर, 1796) • गोल्डन राइस: विटामिन A (बीटा-कैरोटीन)।',
        en: 'First vaccine: Smallpox (Edward Jenner, 1796) · Golden Rice: Vitamin A (beta-carotene).',
      },
    ],
  },
  {
    id: 'c5-book-isro-igmdp-rajasthan-sci',
    titleEn: 'Book Reading 5: ISRO’s Evolution, Missile Defence (IGMDP) & Rajasthan’s Science Footprint',
    titleHi: 'पुस्तक पाठ 5: ISRO की विकास यात्रा, मिसाइल कार्यक्रम (IGMDP) एवं राजस्थान में विज्ञान-पर्यावरण',
    paragraphsEn: [
      'Rooted in Dr. Vikram Sarabhai’s vision of applying space technology to national development, INCOSPAR (1962) evolved into the Indian Space Research Organisation (ISRO) on 15 August 1969, launching India’s first satellite Aryabhata (19 April 1975, via Soviet Kosmos-3M). India rapidly built sovereign rockets from SLV-3 (1980, Rohini) to the reliable PSLV, cryogenic GSLV Mk-II, heavy LVM3, and nimble Small Satellite Launch Vehicle (SSLV). Landmark science milestones followed: Chandrayaan-1 (2008) confirmed water molecules on the Moon; Mars Orbiter Mission / Mangalyaan (launched 5 Nov 2013, orbit 24 Sep 2014) reached Mars on its maiden attempt; XPoSat (1 Jan 2024) began dedicated X-ray polarimetry; and SpaDeX (launched 30 Dec 2024 via PSLV-C60) achieved India’s first autonomous orbital docking on 16 January 2025—making India only the fourth nation globally (after the USA, Russia, and China) to master orbital docking essential for Gaganyaan and the planned Bharatiya Antariksh Station.',
      'In strategic defence, Dr. A.P.J. Abdul Kalam steered DRDO’s Integrated Guided Missile Development Programme (IGMDP, launched 1983), easily recalled by the acronym PATNA: Prithvi (short-range surface-to-surface ballistic), Agni (intermediate/intercontinental ballistic series), Trishul (short-range surface-to-air), Nag (fire-and-forget anti-tank guided missile), and Akash (medium-range surface-to-air). Within Rajasthan, Pokhran (Jaisalmer) etched India into atomic history via Smiling Buddha (18 May 1974) and Operation Shakti (11–13 May 1998). Pilani hosts CSIR’s premier Central Electronics Engineering Research Institute (CEERI, est. 1953), while Jodhpur houses CAZRI and the Arid Forest Research Institute (AFRI). Ecologically, Rajasthan’s network of Wetlands of International Importance (Ramsar Sites) expanded dramatically in 2025: joining historic Keoladeo Ghana National Park (1981—on the Montreux Record) and Sambhar Lake (1990) are Khichan Wetland in Phalodi (wintering hub of Demoiselle Cranes / Kurja), Menar Wetland Complex in Udaipur ("Bird Village"), and Siliserh Lake in Alwar.',
    ],
    paragraphsHi: [
      'डॉ. विक्रम साराभाई के दूरदर्शी नेतृत्व में INCOSPAR (1962) का पुनर्गठन कर 15 अगस्त 1969 को भारतीय अंतरिक्ष अनुसंधान संगठन (ISRO) की स्थापना हुई। 19 अप्रैल 1975 को सोवियत संघ की मदद से भारत का पहला उपग्रह "आर्यभट्ट" प्रक्षेपित हुआ। SLV-3 (रोहिणी, 1980) से लेकर वर्कहॉर्स PSLV, क्रायोजेनिक GSLV Mk-II, भारी LVM3 और लघु उपग्रहों के लिए SSLV तक भारत ने पूर्ण आत्मनिर्भरता पाई। चंद्रयान-1 (2008) ने चंद्रमा पर जल के अणुओं की पुष्टि की; मंगलयान / MOM (प्रक्षेपण: 5 नव. 2013, कक्षा प्रवेश: 24 सितं. 2014) प्रथम प्रयास में मंगल पर पहुँचने वाला एशिया का पहला अभियान बना; XPoSat (1 जन. 2024) ने एक्स-रे खगोलिकी शुरू की; और PSLV-C60 से प्रक्षेपित SpaDeX मिशन (30 दिसं. 2024) ने 16 जनवरी 2025 को दो उपग्रहों की स्वचालित अंतरिक्ष डॉकिंग कर भारत को अमेरिका, रूस और चीन के बाद विश्व का चौथा देश बना दिया।',
      'रक्षा विज्ञान में डॉ. ए.पी.जे. अब्दुल कलाम के निर्देशन में DRDO ने 1983 में समन्वित निर्देशित मिसाइल विकास कार्यक्रम (IGMDP) आरंभ किया, जिसे "PATNA" सूत्र से याद रखा जाता है: पृथ्वी (सतह से सतह), अग्नि (बैलिस्टिक श्रृंखला), त्रिशूल (सतह से हवा), नाग (दागो और भूल जाओ टैंक-रोधी) तथा आकाश (मध्यम दूरी सतह से हवा)। राजस्थान की वैज्ञानिक पहचान में जैसलमेर के पोकरण में हुए परमाणु परीक्षण—स्माइलिंग बुद्धा (18 मई 1974) और ऑपरेशन शक्ति (11–13 मई 1998)—ऐतिहासिक हैं। पिलानी में CSIR की केंद्रीय इलेक्ट्रॉनिकी अभियांत्रिकी अनुसंधान संस्थान (CEERI, 1953) और जोधपुर में AFRI स्थित हैं। पर्यावरण संरक्षण में वर्ष 2025 में राजस्थान की रामसर आर्द्रभूमि सूची का उल्लेखनीय विस्तार हुआ: केवलादेव राष्ट्रीय उद्यान (1981, मॉन्ट्रियल रिकॉर्ड में शामिल) व सांभर झील (1990) के साथ अब खिचन (फलोदी—कुरजां पक्षी), मेनार ("बर्ड विलेज", उदयपुर) और सिलीसेढ़ झील (अलवर) भी अंतरराष्ट्रीय महत्व की रामसर साइटें घोषित की जा चुकी हैं।',
    ],
    facts: [
      {
        hi: 'ISRO SpaDeX डॉकिंग (16 जनवरी 2025): स्वचालित डॉकिंग करने वाला विश्व का चौथा देश भारत।',
        en: 'ISRO SpaDeX docking (16 Jan 2025): India became 4th nation globally to master autonomous docking.',
      },
      {
        hi: 'IGMDP "PATNA" (1983): पृथ्वी, अग्नि, त्रिशूल, नाग, आकाश (डॉ. ए.पी.जे. अब्दुल कलाम)।',
        en: 'IGMDP "PATNA" (1983): Prithvi, Agni, Trishul, Nag, Akash (led by Dr. A.P.J. Abdul Kalam).',
      },
      {
        hi: 'राजस्थान की 5 प्रमुख रामसर साइटें: केवलादेव (1981), सांभर (1990), खिचन (2025), मेनार (2025), सिलीसेढ़ (2025)।',
        en: '5 key Rajasthan Ramsar sites: Keoladeo (1981), Sambhar (1990), Khichan, Menar & Siliserh (2025).',
      },
    ],
  },
];
