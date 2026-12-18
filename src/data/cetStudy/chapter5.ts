import { CetChapter } from './types';
import { mcq } from './helpers';

export const CHAPTER_5: CetChapter = {
  id: 5,
  code: 'CET-G-05',
  slug: 'science-and-technology',
  titleEn: 'Science & Technology',
  titleHi: 'विज्ञान एवं प्रौद्योगिकी',
  weightageEn: '10–15 Questions (20–30 Marks)',
  weightageHi: '10–15 प्रश्न (20–30 अंक)',
  priority: 'Medium',
  overviewEn:
    'Everyday Physics (optics, electricity), Chemistry (metals, acids, polymers), Biology (vitamins, diseases, blood groups, genetics), plus ISRO space missions, DRDO defence tech, biotech, and environmental science.',
  overviewHi:
    'दैनिक भौतिकी (प्रकाश, विद्युत), रसायन (धातुएं, अम्ल-क्षार, बहुलक), जीवविज्ञान (विटामिन, रोग, रक्त समूह, आनुवंशिकी) तथा ISRO अंतरिक्ष मिशन, DRDO रक्षा तकनीक व पर्यावरण।',
  expectedMcqCount: 30,
  parts: [
    {
      id: 'ch5-p1',
      partLabelEn: 'Part 1',
      partLabelHi: 'भाग 1',
      titleEn: 'Everyday Physics, Chemistry & Human Biology',
      titleHi: 'दैनिक भौतिकी, रसायन विज्ञान व मानव जीवविज्ञान',
      summaryEn:
        'Master deficiency diseases (Vitamins A–K), SI units, chemical names of common salts, and blood group compatibility.',
      summaryHi:
        'विटामिन की कमी से होने वाले रोग, प्रमुख SI मात्रक, सामान्य यौगिकों के रासायनिक नाम और रक्त समूह की सारणी दोहराएं।',
      keyPoints: [
        { en: 'Universal Donor = O negative; Universal Recipient = AB positive.', hi: 'सर्वदाता रक्त समूह = O निगेटिव; सर्वग्राही = AB पॉजिटिव।', pyqBadge: 'PYQ: CET / Patwari' },
        { en: 'Total Internal Reflection (TIR) causes mirages, optical fiber transmission, and diamond sparkle.', hi: 'पूर्ण आंतरिक परावर्तन (TIR) से मरीचिका, ऑप्टिकल फाइबर व हीरे की चमक होती है।', pyqBadge: 'PYQ: RAS Pre' },
        { en: 'Baking Soda = NaHCO₃ (Sodium Bicarbonate); Washing Soda = Na₂CO₃·10H₂O.', hi: 'बेकिंग सोडा = NaHCO₃; धोने का सोडा = Na₂CO₃·10H₂O।', pyqBadge: 'PYQ: CET Grad' },
      ],
      tables: [
        {
          id: 'ch5-t1',
          titleEn: 'Vitamins, Chemical Names & Deficiency Diseases',
          titleHi: 'विटामिन, रासायनिक नाम व कमी से होने वाले रोग',
          headersEn: ['Vitamin', 'Chemical Name', 'Deficiency Disease'],
          headersHi: ['विटामिन', 'रासायनिक नाम', 'कमी से रोग'],
          pyqBadge: 'PYQ: CET / Patwari',
          rows: [
            { en: ['Vitamin A', 'Retinol', 'Night Blindness'], hi: ['विटामिन A', 'रेटिनॉल', 'रतौंधी'] },
            { en: ['Vitamin B1', 'Thiamine', 'Beri-Beri'], hi: ['विटामिन B1', 'थायमिन', 'बेरी-बेरी'] },
            { en: ['Vitamin C', 'Ascorbic Acid', 'Scurvy'], hi: ['विटामिन C', 'एस्कॉर्बिक अम्ल', 'स्कर्वी'] },
            { en: ['Vitamin D', 'Calciferol', 'Rickets / Osteomalacia'], hi: ['विटामिन D', 'कैल्सीफेरॉल', 'रिकेट्स / अस्थिमृदुता'] },
            { en: ['Vitamin K', 'Phylloquinone', 'Impaired Blood Clotting'], hi: ['विटामिन K', 'फ़ाइलोक्विनोन', 'रक्त का थक्का न जमना'] },
          ],
        },
      ],
    },
    {
      id: 'ch5-p2',
      partLabelEn: 'Part 2',
      partLabelHi: 'भाग 2',
      titleEn: 'Space (ISRO), Defence (DRDO), Biotechnology & Ecology',
      titleHi: 'अंतरिक्ष (ISRO), रक्षा (DRDO), जैव प्रौद्योगिकी व पर्यावरण',
      summaryEn:
        'High-yield facts on Chandrayaan-3, Aditya-L1, Gaganyaan, NavIC, ballistic missiles, CRISPR, and biodiversity conservation.',
      summaryHi:
        'चंद्रयान-3, आदित्य-L1, गगनयान, नाविक (NavIC), बैलिस्टिक मिसाइलें, CRISPR और जैव विविधता संरक्षण के प्रमुख तथ्य।',
      keyPoints: [
        { en: 'Chandrayaan-3 landed softly near the lunar south pole (Shiv Shakti Point) on 23 August 2023 (National Space Day).', hi: 'चंद्रयान-3 ने 23 अगस्त 2023 को चंद्रमा के दक्षिणी ध्रुव (शिव शक्ति पॉइंट) पर सॉफ्ट लैंडिंग की (राष्ट्रीय अंतरिक्ष दिवस)।', pyqBadge: 'PYQ: CET 2024' },
        { en: 'Aditya-L1 studies the Sun from Lagrange Point L1 (~1.5 million km from Earth).', hi: 'आदित्य-L1 पृथ्वी से ~15 लाख किमी दूर लैग्रांज बिंदु L1 से सूर्य का अध्ययन करता है।', pyqBadge: 'PYQ: RAS Pre' },
      ],
      tables: [
        {
          id: 'ch5-t2',
          titleEn: 'Landmark Indian Space & Defence Programs',
          titleHi: 'प्रमुख भारतीय अंतरिक्ष एवं रक्षा मिशन',
          headersEn: ['Mission / System', 'Agency', 'Key Objective'],
          headersHi: ['मिशन / प्रणाली', 'एजेंसी', 'उद्देश्य'],
          rows: [
            { en: ['Chandrayaan-3 (Vikram/Pragyan)', 'ISRO', 'Lunar south pole soft landing'], hi: ['चंद्रयान-3 (विक्रम/प्रज्ञान)', 'ISRO', 'चंद्र दक्षिणी ध्रुव सॉफ्ट लैंडिंग'] },
            { en: ['Aditya-L1', 'ISRO', 'Solar corona & solar wind study'], hi: ['आदित्य-L1', 'ISRO', 'सूर्य के कोरोना व सौर पवन का अध्ययन'] },
            { en: ['Agni-V / BrahMos', 'DRDO', 'ICBM / Supersonic Cruise Missile'], hi: ['अग्नि-V / ब्रह्मोस', 'DRDO', 'ICBM / सुपरसोनिक क्रूज़ मिसाइल'] },
            { en: ['NavIC', 'ISRO', '7-satellite Regional Navigation'], hi: ['नाविक (NavIC)', 'ISRO', '7 उपग्रह क्षेत्रीय नेविगेशन'] },
          ],
        },
      ],
    },
  ],
  mcqs: [
    mcq('c5-q1', 5, 'ch5-p1', 'Deficiency of which vitamin causes Scurvy?', 'किस विटामिन की कमी से स्कर्वी रोग होता है?', ['Vitamin A', 'Vitamin B1', 'Vitamin C', 'Vitamin D'], ['विटामिन A', 'विटामिन B1', 'विटामिन C', 'विटामिन D'], 2, 'Vitamin C (Ascorbic Acid) deficiency leads to bleeding gums and Scurvy.', 'विटामिन C (एस्कॉर्बिक अम्ल) की कमी से स्कर्वी रोग होता है।', { pyqBadge: 'PYQ: CET / Patwari', difficulty: 'Easy' }),
    mcq('c5-q2', 5, 'ch5-p1', 'What is the chemical formula of Baking Soda?', 'बेकिंग सोडा (खाने का सोडा) का रासायनिक सूत्र क्या है?', ['Na₂CO₃', 'NaHCO₃', 'NaOH', 'CaCO₃'], ['Na₂CO₃', 'NaHCO₃', 'NaOH', 'CaCO₃'], 1, 'Sodium Bicarbonate (NaHCO₃) is Baking Soda; Na₂CO₃ is Washing Soda.', 'सोडियम बाईकार्बोनेट (NaHCO₃) को बेकिंग सोडा कहते हैं।', { pyqBadge: 'PYQ: CET Grad', difficulty: 'Easy' }),
    mcq('c5-q3', 5, 'ch5-p1', 'Optical fibers work on which physical principle?', 'ऑप्टिकल फाइबर किस भौतिक सिद्धांत पर कार्य करता है?', ['Dispersion', 'Diffraction', 'Total Internal Reflection', 'Polarization'], ['वर्ण विक्षेपण', 'विवर्तन', 'पूर्ण आंतरिक परावर्तन', 'ध्रुवण'], 2, 'Light signals stay trapped inside the fiber core via repeated Total Internal Reflection (TIR).', 'ऑप्टिकल फाइबर पूर्ण आंतरिक परावर्तन (TIR) सिद्धांत पर कार्य करता है।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Easy' }),
    mcq('c5-q4', 5, 'ch5-p1', 'Which blood group is considered the Universal Donor?', 'कौन सा रक्त समूह सर्वदाता (Universal Donor) कहलाता है?', ['AB+', 'AB-', 'O+', 'O-'], ['AB+', 'AB-', 'O+', 'O-'], 3, 'O negative lacks A, B, and Rh antigens, making it compatible with all blood groups.', 'O निगेटिव में A, B व Rh एंटीजन नहीं होते इसलिए यह सर्वदाता है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c5-q5', 5, 'ch5-p1', 'Which organ produces Bile juice in the human body?', 'मानव शरीर में पित्त रस (Bile juice) का निर्माण कहाँ होता है?', ['Gallbladder', 'Liver', 'Pancreas', 'Stomach'], ['पित्ताशय', 'यकृत (Liver)', 'अग्नाशय', 'आमाशय'], 1, 'The Liver produces bile juice; the Gallbladder stores and concentrates it.', 'पित्त रस यकृत (Liver) में बनता है और पित्ताशय में संग्रहीत होता है।', { difficulty: 'Easy' }),
    mcq('c5-q6', 5, 'ch5-p1', 'What is the SI unit of electric current?', 'विद्युत धारा का SI मात्रक क्या है?', ['Volt', 'Ohm', 'Ampere', 'Watt'], ['वोल्ट', 'ओम', 'एम्पियर', 'वाट'], 2, 'Ampere (A) measures electric current; Volt = potential, Ohm = resistance, Watt = power.', 'विद्युत धारा का SI मात्रक एम्पियर है।', { difficulty: 'Easy' }),
    mcq('c5-q7', 5, 'ch5-p1', 'Which gas is commonly responsible for the green color of leaves during photosynthesis intake?', 'प्रकाश संश्लेषण के दौरान पौधे किस गैस को अवशोषित करते हैं?', ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Methane'], ['ऑक्सीजन', 'नाइट्रोजन', 'कार्बन डाइऑक्साइड', 'मीथेन'], 2, 'Plants take in CO₂ and H₂O in the presence of sunlight and chlorophyll to produce glucose and O₂.', 'पौधे सूर्य के प्रकाश व क्लोरोफिल की उपस्थिति में CO₂ अवशोषित करते हैं।', { difficulty: 'Easy' }),
    mcq('c5-q8', 5, 'ch5-p1', 'Which metal is liquid at room temperature?', 'कौन सी धातु कमरे के तापमान पर द्रव अवस्था में पाई जाती है?', ['Gallium', 'Mercury', 'Sodium', 'Lead'], ['गैलियम', 'पारा (Mercury)', 'सोडियम', 'सीसा'], 1, 'Mercury (Hg) is a liquid metal at room temperature; Bromine (Br) is a liquid non-metal.', 'पारा (Hg) द्रव धातु है और ब्रोमीन (Br) द्रव अधातु है।', { difficulty: 'Easy' }),
    mcq('c5-q9', 5, 'ch5-p1', 'What is the powerhouse of the eukaryotic cell?', 'यूकैरियोटिक कोशिका का "पावरहाउस" किसे कहा जाता है?', ['Ribosome', 'Lysosome', 'Mitochondria', 'Golgi Body'], ['राइबोसोम', 'लाइसोसोम', 'माइटोकॉन्ड्रिया', 'गॉल्जी बॉडी'], 2, 'Mitochondria generate ATP via cellular respiration.', 'माइटोकॉन्ड्रिया कोशिकीय श्वसन द्वारा ATP ऊर्जा उत्पन्न करते हैं।', { difficulty: 'Easy' }),
    mcq('c5-q10', 5, 'ch5-p1', 'Which lens is used to correct Myopia (nearsightedness)?', 'निकट दृष्टि दोष (Myopia) के निवारण हेतु किस लेंस का उपयोग किया जाता है?', ['Convex lens', 'Concave lens', 'Cylindrical lens', 'Bifocal lens'], ['उत्तल लेंस', 'अवतल लेंस', 'बेलनाकार लेंस', 'द्विफोकसी लेंस'], 1, 'Concave (diverging) lens corrects Myopia; Convex lens corrects Hypermetropia.', 'निकट दृष्टि दोष में अवतल लेंस व दूर दृष्टि दोष में उत्तल लेंस प्रयुक्त होता है।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Easy' }),
    mcq('c5-q11', 5, 'ch5-p1', 'What is the normal pH value of human blood?', 'मानव रक्त का सामान्य pH मान कितना होता है?', ['6.4', '7.0', '7.4', '8.2'], ['6.4', '7.0', '7.4', '8.2'], 2, 'Human blood is slightly alkaline with a tightly regulated pH of 7.35–7.45.', 'मानव रक्त हल्का क्षारीय होता है जिसका pH 7.35 से 7.45 होता है।', { difficulty: 'Easy' }),
    mcq('c5-q12', 5, 'ch5-p1', 'Which hormone regulates blood sugar levels?', 'रक्त शर्करा के स्तर को कौन सा हार्मोन नियंत्रित करता है?', ['Thyroxine', 'Adrenaline', 'Insulin', 'Testosterone'], ['थायरॉक्सिन', 'एड्रेनालाईन', 'इंसुलिन', 'टेस्टोस्टेरोन'], 2, 'Insulin secreted by pancreas beta cells lowers blood glucose; deficiency causes diabetes.', 'अग्नाशय से स्रावित इंसुलिन रक्त शर्करा को नियंत्रित करता है।', { difficulty: 'Easy' }),
    mcq('c5-q13', 5, 'ch5-p1', 'Ozone layer protects Earth from harmful:', 'ओज़ोन परत पृथ्वी को किस हानिकारक विकिरण से बचाती है?', ['Infrared rays', 'Ultraviolet (UV) rays', 'Gamma rays', 'Radio waves'], ['अवरक्त किरणें', 'पराबैंगनी (UV) किरणें', 'गामा किरणें', 'रेडियो तरंगें'], 1, 'Stratospheric ozone absorbs biologically harmful UV-B and UV-C radiation.', 'समताप मंडल में स्थित ओज़ोन परत हानिकारक UV किरणों को अवशोषित करती है।', { difficulty: 'Easy' }),
    mcq('c5-q14', 5, 'ch5-p1', 'Which gas is known as "Laughing Gas"?', '"लाफिंग गैस" (हंसाने वाली गैस) किसे कहते हैं?', ['NO₂', 'N₂O (Nitrous Oxide)', 'SO₂', 'CO'], ['NO₂', 'N₂O (नाइट्रस ऑक्साइड)', 'SO₂', 'CO'], 1, 'Nitrous oxide (N₂O) has mild anesthetic and euphoric effects.', 'नाइट्रस ऑक्साइड (N₂O) को लाफिंग गैस कहा जाता है।', { difficulty: 'Easy' }),
    mcq('c5-q15', 5, 'ch5-p1', 'Which vitamin is essential for blood clotting?', 'रक्त का थक्का जमाने के लिए कौन सा विटामिन आवश्यक है?', ['Vitamin A', 'Vitamin E', 'Vitamin K', 'Vitamin B12'], ['विटामिन A', 'विटामिन E', 'विटामिन K', 'विटामिन B12'], 2, 'Vitamin K activates clotting factors in the liver.', 'विटामिन K रक्त के थक्के निर्माण हेतु अनिवार्य है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c5-q16', 5, 'ch5-p2', 'When is National Space Day celebrated in India to mark Chandrayaan-3’s landing?', 'चंद्रयान-3 की लैंडिंग के उपलक्ष्य में राष्ट्रीय अंतरिक्ष दिवस कब मनाया जाता है?', ['14 July', '23 August', '15 September', '2 October'], ['14 जुलाई', '23 अगस्त', '15 सितंबर', '2 अक्टूबर'], 1, 'Vikram lander touched down near the lunar south pole on 23 August 2023.', 'विक्रम लैंडर 23 अगस्त 2023 को चंद्रमा के दक्षिणी ध्रुव पर उतरा था।', { pyqBadge: 'PYQ: CET 2024', difficulty: 'Easy' }),
    mcq('c5-q17', 5, 'ch5-p2', 'What is the name of the rover deployed by Chandrayaan-3?', 'चंद्रयान-3 द्वारा उतारे गए रोवर का नाम क्या है?', ['Vikram', 'Pragyan', 'Vyom', 'Dhruv'], ['विक्रम', 'प्रज्ञान', 'व्योम', 'ध्रुव'], 1, 'Vikram was the lander and Pragyan was the 6-wheeled robotic rover.', 'विक्रम लैंडर और प्रज्ञान रोवर था।', { difficulty: 'Easy' }),
    mcq('c5-q18', 5, 'ch5-p2', 'Which ISRO mission studies the Sun from Lagrange Point 1?', 'लैग्रांज बिंदु L1 से सूर्य का अध्ययन करने वाला ISRO मिशन कौन सा है?', ['Mangalyaan', 'Aditya-L1', 'XPoSat', 'Gaganyaan'], ['मंगलयान', 'आदित्य-L1', 'XPoSat', 'गगनयान'], 1, 'Aditya-L1 was launched via PSLV-C57 on 2 September 2023.', 'आदित्य-L1 को PSLV-C57 द्वारा सितंबर 2023 में प्रक्षेपित किया गया।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Easy' }),
    mcq('c5-q19', 5, 'ch5-p2', 'CRISPR-Cas9 technology is primarily associated with:', 'CRISPR-Cas9 तकनीक का मुख्य संबंध किससे है?', ['Cloud Computing', 'Gene Editing', 'Nuclear Fusion', 'Radar'], ['क्लाउड कंप्यूटिंग', 'जीन एडिटिंग', 'परमाणु संलयन', 'रडार'], 1, 'CRISPR-Cas9 acts as molecular scissors allowing precise DNA editing.', 'CRISPR-Cas9 DNA में सटीक संशोधन हेतु प्रयुक्त जीन एडिटिंग तकनीक है।', { pyqBadge: 'PYQ: RAS / CET', difficulty: 'Moderate' }),
    mcq('c5-q20', 5, 'ch5-p2', 'BrahMos supersonic cruise missile is a joint venture between India and:', 'ब्रह्मोस सुपरसोनिक क्रूज़ मिसाइल भारत और किस देश का संयुक्त उपक्रम है?', ['France', 'Israel', 'Russia', 'USA'], ['फ्रांस', 'इज़राइल', 'रूस', 'अमेरिका'], 2, 'Named after Brahmaputra and Moskva rivers, BrahMos flies near Mach 2.8–3.', 'ब्रह्मोस भारत (ब्रह्मपुत्र) व रूस (मोस्कवा) का संयुक्त उपक्रम है।', { difficulty: 'Easy' }),
    mcq('c5-q21', 5, 'ch5-p2', 'What is the full form of ISRO’s launch vehicle LVM3?', 'ISRO के LVM3 का पूर्ण रूप क्या है?', ['Light Vehicle Mark 3', 'Launch Vehicle Mark 3', 'Lunar Vessel Mission 3', 'Low Velocity Module 3'], ['लाइट व्हीकल मार्क 3', 'लॉन्च व्हीकल मार्क 3', 'लूनर वेसल मिशन 3', 'लो वेलोसिटी मॉड्यूल 3'], 1, 'Formerly called GSLV Mk III, LVM3 launched Chandrayaan-3.', 'LVM3 (पूर्व में GSLV Mk III) भारत का भारी प्रक्षेपण यान है।', { difficulty: 'Easy' }),
    mcq('c5-q22', 5, 'ch5-p2', 'Which greenhouse gas has the highest concentration among human-emitted gases?', 'मानवजनित ग्रीनहाउस गैसों में सर्वाधिक मात्रा किस गैस की है?', ['Methane', 'Carbon Dioxide (CO₂)', 'CFC', 'Ozone'], ['मीथेन', 'कार्बन डाइऑक्साइड (CO₂)', 'CFC', 'ओज़ोन'], 1, 'CO₂ from fossil fuels and industry accounts for the largest share of anthropogenic warming.', 'जीवाश्म ईंधन से उत्सर्जित CO₂ ग्लोबल वार्मिंग का मुख्य कारण है।', { difficulty: 'Easy' }),
    mcq('c5-q23', 5, 'ch5-p2', 'Where is the headquarters of DRDO located?', 'रक्षा अनुसंधान एवं विकास संगठन (DRDO) का मुख्यालय कहाँ है?', ['Bengaluru', 'Hyderabad', 'New Delhi', 'Pune'], ['बेंगलुरु', 'हैदराबाद', 'नई दिल्ली', 'पुणे'], 2, 'DRDO is headquartered in New Delhi; ISRO is headquartered in Bengaluru.', 'DRDO का मुख्यालय नई दिल्ली और ISRO का बेंगलुरु में है।', { difficulty: 'Easy' }),
    mcq('c5-q24', 5, 'ch5-p2', 'Which treaty aims to phase out ozone-depleting substances like CFCs?', 'ओज़ोन परत को नुकसान पहुँचाने वाले पदार्थों (CFC) को समाप्त करने हेतु कौन सी संधि है?', ['Kyoto Protocol', 'Montreal Protocol', 'Basel Convention', 'Ramsar Convention'], ['क्योटो प्रोटोकॉल', 'मॉन्ट्रियल प्रोटोकॉल', 'बेसल कन्वेंशन', 'रामसर कन्वेंशन'], 1, 'Signed in 1987, the Montreal Protocol is widely considered the most successful environmental treaty.', '1987 का मॉन्ट्रियल प्रोटोकॉल ओज़ोन परत संरक्षण से संबंधित है।', { pyqBadge: 'PYQ: CET / RAS', difficulty: 'Moderate' }),
    mcq('c5-q25', 5, 'ch5-p2', 'What is the full form of DNA?', 'DNA का पूर्ण रूप क्या है?', ['Deoxyribonucleic Acid', 'Dinucleic Acid', 'Dual Nucleic Acid', 'Deoxyribose Nitrogen Acid'], ['डीऑक्सीराइबोन्यूक्लिक एसिड', 'डाइन्यूक्लिक एसिड', 'डुअल न्यूक्लिक एसिड', 'डीऑक्सीराइबोज़ नाइट्रोजन एसिड'], 0, 'DNA stores hereditary genetic information as a double helix discovered by Watson & Crick (with Franklin/Wilkins).', 'DNA में जीवों की आनुवंशिक सूचनाएं संचित रहती हैं।', { difficulty: 'Easy' }),
    mcq('c5-q26', 5, 'ch5-p2', 'Which Indian navigation constellation is also known as IRNSS?', 'भारत की क्षेत्रीय नेविगेशन प्रणाली (IRNSS) का लोकप्रिय नाम क्या है?', ['Bhuvan', 'NavIC', 'Gagan', 'Aryabhata'], ['भुवन', 'नाविक (NavIC)', 'गगन', 'आर्यभट्ट'], 1, 'NavIC (Navigation with Indian Constellation) covers India and up to 1,500 km beyond borders.', 'नाविक (NavIC) भारत व सीमाओं से 1,500 किमी तक सटीक पोजिशनिंग देता है।', { pyqBadge: 'PYQ: RAS', difficulty: 'Moderate' }),
    mcq('c5-q27', 5, 'ch5-p2', 'Which disease is caused by a virus and transmitted by the Aedes aegypti mosquito?', 'एडीज़ इजिप्टी मच्छर से फैलने वाला विषाणु जनित रोग कौन सा है?', ['Malaria', 'Dengue', 'Plague', 'Typhoid'], ['मलेरिया', 'डेंगू', 'प्लेग', 'टाइफाइड'], 1, 'Aedes aegypti spreads Dengue, Chikungunya, and Zika; Anopheles spreads Malaria (protozoan).', 'डेंगू एडीज़ इजिप्टी मच्छर द्वारा फैलता है; मलेरिया एनाफ़िलीज़ द्वारा।', { difficulty: 'Easy' }),
    mcq('c5-q28', 5, 'ch5-p2', 'Which element is used as fuel in most commercial nuclear fission power plants?', 'अधिकांश वाणिज्यिक परमाणु विखंडन रिएक्टरों में ईंधन के रूप में किस तत्व का उपयोग होता है?', ['Carbon-14', 'Uranium-235', 'Lead-206', 'Helium-4'], ['कार्बन-14', 'यूरेनियम-235', 'सीसा-206', 'हीलियम-4'], 1, 'U-235 undergoes controlled nuclear fission releasing thermal energy.', 'यूरेनियम-235 का उपयोग नियंत्रित विखंडन ऊर्जा हेतु किया जाता है।', { difficulty: 'Easy' }),
    mcq('c5-q29', 5, 'ch5-p2', 'Where is the Rajasthan Atomic Power Station (RAPS) located?', 'राजस्थान परमाणु ऊर्जा संयंत्र (RAPS) कहाँ स्थित है?', ['Kota (Rawatbhata)', 'Barmer', 'Jaisalmer', 'Bikaner'], ['रावतभाटा (चित्तौड़गढ़/कोटा)', 'बाड़मेर', 'जैसलमेर', 'बीकानेर'], 0, 'Rawatbhata houses Pressurized Heavy Water Reactors (PHWR) built with early Canadian collaboration.', 'रावतभाटा परमाणु ऊर्जा केंद्र चंबल नदी के निकट स्थित है।', { pyqBadge: 'PYQ: Patwari / CET', difficulty: 'Easy' }),
    mcq('c5-q30', 5, 'ch5-p2', 'What is "Project Tiger" launch year in India?', 'भारत में "प्रोजेक्ट टाइगर" किस वर्ष शुरू किया गया?', ['1968', '1973', '1980', '1992'], ['1968', '1973', '1980', '1992'], 1, 'Project Tiger launched on 1 April 1973 at Jim Corbett National Park.', '1 अप्रैल 1973 को जिम कॉर्बेट राष्ट्रीय उद्यान से प्रोजेक्ट टाइगर प्रारंभ हुआ।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Easy' }),
  ],
};
