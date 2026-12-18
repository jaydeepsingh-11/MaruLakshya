import { CetChapter } from './types';
import { mcq } from './helpers';

export const CHAPTER_6: CetChapter = {
  id: 6,
  code: 'CET-G-06',
  slug: 'logical-reasoning-mathematics',
  titleEn: 'Logical Reasoning & Mathematics',
  titleHi: 'तर्कशक्ति एवं गणित',
  weightageEn: '20–25 Questions (40–50 Marks)',
  weightageHi: '20–25 प्रश्न (40–50 अंक)',
  priority: 'High',
  overviewEn:
    'Number series, coding-decoding, blood relations, syllogism, direction sense, seating arrangement, plus arithmetic: Percentage, Profit & Loss, SI/CI, Ratio, Time & Work, Speed-Time-Distance, Average, and Mensuration.',
  overviewHi:
    'संख्या श्रृंखला, कोडिंग-डिकोडिंग, रक्त संबंध, न्याय निगमन, दिशा ज्ञान, बैठक व्यवस्था तथा अंकगणित: प्रतिशत, लाभ-हानि, साधारण व चक्रवृद्धि ब्याज, अनुपात, समय-कार्य, चाल-समय-दूरी, औसत और क्षेत्रमिति।',
  expectedMcqCount: 30,
  parts: [
    {
      id: 'ch6-p1',
      partLabelEn: 'Part 1',
      partLabelHi: 'भाग 1',
      titleEn: 'Logical Reasoning: Series, Relations, Clocks & Syllogisms',
      titleHi: 'तर्कशक्ति: श्रृंखला, रक्त संबंध, घड़ी व न्याय निगमन',
      summaryEn:
        'Use fast algebraic shortcuts for clock angles, leap-year calendar offsets, alphabetical positions (EJOTY = 5, 10, 15, 20, 25), and Venn diagrams.',
      summaryHi:
        'घड़ी कोण सूत्र, कैलेंडर विषम दिन, अंग्रेज़ी वर्णमाला क्रम (EJOTY: 5, 10, 15, 20, 25) और वेन आरेख से सेकंडों में उत्तर निकालें।',
      keyPoints: [
        { en: 'Clock angle formula: θ = |30H − 5.5M|. If θ > 180°, subtract from 360°.', hi: 'घड़ी कोण सूत्र: θ = |30H − 5.5M|। यदि θ > 180° हो तो 360° में से घटाएं।', pyqBadge: 'PYQ: CET / Patwari' },
        { en: 'Reverse letter position sum always equals 27 (e.g., A=1, Z=26 ⇒ 1+26=27).', hi: 'विपरीत अक्षर युग्म के स्थान मानों का योग सदैव 27 होता है (A=1, Z=26 ⇒ 27)।', pyqBadge: 'PYQ: VDO' },
      ],
      tables: [
        {
          id: 'ch6-t1',
          titleEn: 'High-Speed Reasoning Formula Reference',
          titleHi: 'त्वरित तर्कशक्ति सूत्र सारणी',
          headersEn: ['Topic', 'Shortcut Formula', 'Tip'],
          headersHi: ['अध्याय', 'त्वरित सूत्र', 'टिप'],
          rows: [
            { en: ['Clock Angle', '|30H − 5.5M|', 'Use reflex if > 180°'], hi: ['घड़ी कोण', '|30H − 5.5M|', 'न्यून कोण लें'] },
            { en: ['EJOTY Guide', 'E=5, J=10, O=15, T=20, Y=25', 'Rapid coding-decoding'], hi: ['EJOTY नियम', 'E=5, J=10, O=15, T=20, Y=25', 'कोडिंग-डिकोडिंग'] },
            { en: ['Ranking Total', 'Left + Right − 1', 'Single person in a row'], hi: ['रैंकिंग कुल', 'बायां + दायां − 1', 'एक व्यक्ति की पंक्ति'] },
          ],
        },
      ],
    },
    {
      id: 'ch6-p2',
      partLabelEn: 'Part 2',
      partLabelHi: 'भाग 2',
      titleEn: 'Quantitative Aptitude: Arithmetic & Mensuration Formulas',
      titleHi: 'अंकगणित एवं क्षेत्रमिति सूत्र सारणी',
      summaryEn:
        'Convert key percentages to fractions for speed, remember 2-year CI−SI difference = P(r/100)², and average speed for equal distance = 2xy/(x+y).',
      summaryHi:
        'प्रतिशत को भिन्न में याद रखें, 2 वर्ष का CI−SI अंतर = P(r/100)² और समान दूरी हेतु औसत चाल = 2xy/(x+y)।',
      keyPoints: [
        { en: 'Successive percentage change of +a% and +b% equals a + b + (ab/100)%.', hi: 'क्रमिक प्रतिशत परिवर्तन: a + b + (ab/100)%।', pyqBadge: 'PYQ: CET / Jr. Acct.' },
        { en: 'Difference between CI and SI for 2 years = P × (R / 100)².', hi: '2 वर्ष के चक्रवृद्धि व साधारण ब्याज का अंतर = P × (R / 100)²।', pyqBadge: 'PYQ: Patwari' },
      ],
      tables: [
        {
          id: 'ch6-t2',
          titleEn: 'Core Arithmetic & Mensuration Formulas',
          titleHi: 'महत्वपूर्ण अंकगणित व क्षेत्रमिति सूत्र',
          headersEn: ['Concept', 'Formula', 'Application'],
          headersHi: ['संकल्पना', 'सूत्र', 'उपयोग'],
          rows: [
            { en: ['Average Speed (equal dist.)', '2xy / (x + y)', 'Round-trip speed'], hi: ['औसत चाल (समान दूरी)', '2xy / (x + y)', 'आने-जाने की चाल'] },
            { en: ['CI − SI (2 years)', 'P(R/100)²', 'Quick compound problems'], hi: ['CI − SI (2 वर्ष)', 'P(R/100)²', 'ब्याज अंतर प्रश्न'] },
            { en: ['Area of Circle / Cyl. Vol.', 'πr² / πr²h', 'Use π = 22/7'], hi: ['वृत्त क्षेत्रफल / बेलन आयतन', 'πr² / πr²h', 'π = 22/7 रखें'] },
          ],
        },
      ],
    },
  ],
  mcqs: [
    mcq('c6-q1', 6, 'ch6-p1', 'Find the next number in the series: 2, 6, 12, 20, 30, ?', 'श्रृंखला में अगली संख्या ज्ञात कीजिए: 2, 6, 12, 20, 30, ?', ['38', '40', '42', '44'], ['38', '40', '42', '44'], 2, 'Differences are +4, +6, +8, +10, so next is +12 ⇒ 30 + 12 = 42 (n² + n).', 'अंतर +4, +6, +8, +10, अतः अगला अंतर +12 होगा ⇒ 30 + 12 = 42।', { pyqBadge: 'PYQ: CET / Patwari', difficulty: 'Easy' }),
    mcq('c6-q2', 6, 'ch6-p1', 'What is the angle between the hour and minute hands of a clock at 3:30?', '3:30 बजे घड़ी की घंटे व मिनट की सुइयों के बीच का कोण क्या होगा?', ['60°', '75°', '90°', '105°'], ['60°', '75°', '90°', '105°'], 1, 'θ = |30(3) − 5.5(30)| = |90 − 165| = 75°.', 'θ = |30(3) − 5.5(30)| = |90 − 165| = 75°।', { pyqBadge: 'PYQ: VDO / CET', difficulty: 'Easy' }),
    mcq('c6-q3', 6, 'ch6-p1', 'If CAT is coded as 24 (3+1+20), how is DOG coded?', 'यदि CAT का कोड 24 है, तो DOG का कोड क्या होगा?', ['24', '26', '28', '30'], ['24', '26', '28', '30'], 1, 'D=4, O=15, G=7 ⇒ 4 + 15 + 7 = 26.', 'D=4, O=15, G=7 ⇒ 4 + 15 + 7 = 26।', { difficulty: 'Easy' }),
    mcq('c6-q4', 6, 'ch6-p1', 'Ravi ranks 12th from the top and 18th from the bottom in a class. How many students are in the class?', 'रवि कक्षा में ऊपर से 12वें व नीचे से 18वें स्थान पर है। कुल छात्र कितने हैं?', ['28', '29', '30', '31'], ['28', '29', '30', '31'], 1, 'Total = 12 + 18 − 1 = 29.', 'कुल छात्र = 12 + 18 − 1 = 29।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c6-q5', 6, 'ch6-p1', 'A walks 4 km North, then turns right and walks 3 km. How far is A from the starting point?', 'A उत्तर में 4 किमी चलकर दाएं मुड़कर 3 किमी चलता है। प्रारंभिक बिंदु से दूरी क्या है?', ['5 km', '6 km', '7 km', '8 km'], ['5 किमी', '6 किमी', '7 किमी', '8 किमी'], 0, 'Pythagoras theorem: √(4² + 3²) = √25 = 5 km.', 'पाइथागोरस प्रमेय: √(4² + 3²) = 5 किमी।', { difficulty: 'Easy' }),
    mcq('c6-q6', 6, 'ch6-p1', 'Which of the following is NOT a leap year?', 'निम्न में से कौन सा वर्ष लीप वर्ष नहीं है?', ['1996', '2000', '1900', '2024'], ['1996', '2000', '1900', '2024'], 2, 'Century years must be divisible by 400 to be a leap year; 1900 is not divisible by 400.', 'शताब्दी वर्ष 400 से विभाजित होने पर ही लीप वर्ष होता है; 1900 नहीं है।', { pyqBadge: 'PYQ: CET', difficulty: 'Moderate' }),
    mcq('c6-q7', 6, 'ch6-p1', 'Pointing to a photo, Ram says, "He is the son of the only daughter of my father." How is the boy related to Ram?', 'एक चित्र की ओर इशारा कर राम ने कहा, "वह मेरे पिता की इकलौती बेटी का बेटा है।" लड़का राम का क्या लगता है?', ['Brother', 'Nephew', 'Son', 'Cousin'], ['भाई', 'भांजा', 'पुत्र', 'चचेरा भाई'], 1, 'Only daughter of Ram’s father is Ram’s sister; her son is Ram’s nephew (bhanja).', 'राम के पिता की इकलौती बेटी राम की बहन हुई; उसका बेटा राम का भांजा हुआ।', { difficulty: 'Easy' }),
    mcq('c6-q8', 6, 'ch6-p1', 'Find the odd one out: Jaipur, Jodhpur, Udaipur, Indore', 'विषम विकल्प चुनिए: जयपुर, जोधपुर, उदयपुर, इंदौर', ['Jaipur', 'Jodhpur', 'Udaipur', 'Indore'], ['जयपुर', 'जोधपुर', 'उदयपुर', 'इंदौर'], 3, 'Jaipur, Jodhpur, and Udaipur are in Rajasthan; Indore is in Madhya Pradesh.', 'अन्य तीन राजस्थान के शहर हैं; इंदौर मध्य प्रदेश में है।', { difficulty: 'Easy' }),
    mcq('c6-q9', 6, 'ch6-p1', 'Complete the analogy: Book : Library :: Painting : ?', 'सादृश्य पूरा करें: पुस्तक : पुस्तकालय :: चित्र : ?', ['Brush', 'Museum / Art Gallery', 'Canvas', 'Color'], ['ब्रश', 'संग्रहालय / कला दीर्घा', 'कैनवास', 'रंग'], 1, 'Books are housed in a Library; Paintings are displayed in a Museum / Art Gallery.', 'पुस्तकें पुस्तकालय में रहती हैं; चित्र कला दीर्घा/संग्रहालय में।', { difficulty: 'Easy' }),
    mcq('c6-q10', 6, 'ch6-p1', 'Find missing term: A, C, F, J, O, ?', 'लुप्त अक्षर ज्ञात करें: A, C, F, J, O, ?', ['T', 'U', 'V', 'S'], ['T', 'U', 'V', 'S'], 1, 'Positions: 1, 3, 6, 10, 15 (+2, +3, +4, +5, +6) ⇒ 21 = U.', 'स्थान अंतर +2, +3, +4, +5, +6 ⇒ 15 + 6 = 21 (U)।', { difficulty: 'Easy' }),
    mcq('c6-q11', 6, 'ch6-p1', 'If + means ×, and × means −, evaluate: 6 + 4 × 10', 'यदि + का अर्थ × तथा × का अर्थ − हो, तो 6 + 4 × 10 का मान ज्ञात करें:', ['10', '14', '20', '24'], ['10', '14', '20', '24'], 1, '6 × 4 − 10 = 24 − 10 = 14.', '6 × 4 − 10 = 24 − 10 = 14।', { difficulty: 'Easy' }),
    mcq('c6-q12', 6, 'ch6-p1', 'Statements: All roses are flowers. Some flowers are red. Conclusion: All roses are red?', 'कथन: सभी गुलाब फूल हैं। कुछ फूल लाल हैं। क्या "सभी गुलाब लाल हैं" निश्चित सत्य है?', ['Definitely True', 'Definitely False', 'Cannot be determined', 'Always True'], ['निश्चित सत्य', 'निश्चित असत्य', 'निश्चित नहीं कहा जा सकता', 'सदैव सत्य'], 2, 'No direct linkage forces every rose to be red; it cannot be concluded definitely.', 'कथनों से सभी गुलाबों के लाल होने की पुष्टि नहीं होती।', { difficulty: 'Moderate' }),
    mcq('c6-q13', 6, 'ch6-p1', 'How many times do the hands of a clock coincide in 12 hours?', '12 घंटे में घड़ी की दोनों सुइयां कितनी बार एक साथ मिलती हैं?', ['10', '11', '12', '24'], ['10', '11', '12', '24'], 1, 'They coincide 11 times in 12 hours (only once between 11 and 1) and 22 times in 24 hours.', '12 घंटे में 11 बार और 24 घंटे में 22 बार मिलती हैं।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Moderate' }),
    mcq('c6-q14', 6, 'ch6-p1', 'If today is Monday, what day of the week will it be after 15 days?', 'यदि आज सोमवार है, तो 15 दिन बाद कौन सा दिन होगा?', ['Monday', 'Tuesday', 'Wednesday', 'Sunday'], ['सोमवार', 'मंगलवार', 'बुधवार', 'रविवार'], 1, '15 mod 7 = 1 odd day ⇒ Monday + 1 = Tuesday.', '15 ÷ 7 का शेषफल 1 है ⇒ सोमवार + 1 = मंगलवार।', { difficulty: 'Easy' }),
    mcq('c6-q15', 6, 'ch6-p1', 'Find the next number: 3, 9, 27, 81, ?', 'अगली संख्या बताइए: 3, 9, 27, 81, ?', ['162', '216', '243', '324'], ['162', '216', '243', '324'], 2, 'Geometric progression with ratio ×3 ⇒ 81 × 3 = 243.', '×3 की गुणोत्तर श्रृंखला ⇒ 81 × 3 = 243।', { difficulty: 'Easy' }),
    mcq('c6-q16', 6, 'ch6-p2', 'What is 25% of 480?', '480 का 25% कितना होगा?', ['100', '110', '120', '140'], ['100', '110', '120', '140'], 2, '25% = 1/4 ⇒ 480 / 4 = 120.', '25% = 1/4 ⇒ 480 ÷ 4 = 120।', { difficulty: 'Easy' }),
    mcq('c6-q17', 6, 'ch6-p2', 'An article bought for ₹400 is sold for ₹500. What is the profit percentage?', '₹400 में खरीदी वस्तु ₹500 में बेचने पर लाभ प्रतिशत कितना है?', ['20%', '22%', '25%', '30%'], ['20%', '22%', '25%', '30%'], 2, 'Profit = ₹100 ⇒ (100 / 400) × 100 = 25%.', 'लाभ = ₹100 ⇒ (100/400) × 100 = 25%।', { difficulty: 'Easy' }),
    mcq('c6-q18', 6, 'ch6-p2', 'Find Simple Interest on ₹5,000 at 8% per annum for 3 years.', '₹5,000 पर 8% वार्षिक दर से 3 वर्ष का साधारण ब्याज ज्ञात करें:', ['₹1,000', '₹1,200', '₹1,400', '₹1,500'], ['₹1,000', '₹1,200', '₹1,400', '₹1,500'], 1, 'SI = (P × R × T)/100 = (5000 × 8 × 3)/100 = ₹1,200.', 'साधारण ब्याज = (5000 × 8 × 3)/100 = ₹1,200।', { difficulty: 'Easy' }),
    mcq('c6-q19', 6, 'ch6-p2', 'Difference between CI and SI on ₹10,000 at 10% p.a. for 2 years is:', '₹10,000 पर 10% वार्षिक दर से 2 वर्ष का CI व SI का अंतर है:', ['₹50', '₹100', '₹150', '₹200'], ['₹50', '₹100', '₹150', '₹200'], 1, 'CI − SI = P(R/100)² = 10000 × (10/100)² = ₹100.', 'अंतर = P(R/100)² = 10000 × (1/100) = ₹100।', { pyqBadge: 'PYQ: Patwari / CET', difficulty: 'Moderate' }),
    mcq('c6-q20', 6, 'ch6-p2', 'If A:B = 2:3 and B:C = 4:5, find A:B:C.', 'यदि A:B = 2:3 तथा B:C = 4:5 है, तो A:B:C क्या होगा?', ['8:12:15', '2:3:5', '4:6:5', '6:12:15'], ['8:12:15', '2:3:5', '4:6:5', '6:12:15'], 0, 'Multiply first by 4 (8:12) and second by 3 (12:15) ⇒ 8:12:15.', 'B को समान (12) करने पर A:B:C = 8:12:15।', { pyqBadge: 'PYQ: CET', difficulty: 'Easy' }),
    mcq('c6-q21', 6, 'ch6-p2', 'A can do a work in 10 days and B in 15 days. Working together, how many days will they take?', 'A किसी कार्य को 10 दिन में तथा B उसे 15 दिन में करता है। दोनों मिलकर कितने दिन में करेंगे?', ['5 days', '6 days', '8 days', '12 days'], ['5 दिन', '6 दिन', '8 दिन', '12 दिन'], 1, '(10 × 15) / (10 + 15) = 150 / 25 = 6 days.', '(10 × 15)/(10 + 15) = 6 दिन।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c6-q22', 6, 'ch6-p2', 'Convert 72 km/h into m/s.', '72 किमी/घंटा को मीटर/सेकंड में बदलें:', ['15 m/s', '18 m/s', '20 m/s', '25 m/s'], ['15 मी/से', '18 मी/से', '20 मी/से', '25 मी/से'], 2, '72 × (5/18) = 4 × 5 = 20 m/s.', '72 × 5/18 = 20 मीटर/सेकंड।', { difficulty: 'Easy' }),
    mcq('c6-q23', 6, 'ch6-p2', 'A car goes from A to B at 40 km/h and returns at 60 km/h. What is its average speed?', 'एक कार A से B तक 40 किमी/घंटा से जाती है व 60 किमी/घंटा से लौटती है। औसत चाल ज्ञात करें:', ['45 km/h', '48 km/h', '50 km/h', '52 km/h'], ['45 किमी/घं', '48 किमी/घं', '50 किमी/घं', '52 किमी/घं'], 1, 'Avg speed = 2xy/(x+y) = (2×40×60)/100 = 48 km/h.', 'औसत चाल = (2 × 40 × 60)/100 = 48 किमी/घंटा।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Easy' }),
    mcq('c6-q24', 6, 'ch6-p2', 'Find the average of the first 10 natural numbers.', 'प्रथम 10 प्राकृत संख्याओं का औसत ज्ञात करें:', ['5', '5.5', '6', '6.5'], ['5', '5.5', '6', '6.5'], 1, 'Average = (n + 1)/2 = 11/2 = 5.5.', 'औसत = (n + 1)/2 = 11/2 = 5.5।', { difficulty: 'Easy' }),
    mcq('c6-q25', 6, 'ch6-p2', 'Find the area of a circle of radius 7 cm (π = 22/7).', '7 सेमी त्रिज्या वाले वृत्त का क्षेत्रफल क्या होगा?', ['144 cm²', '154 cm²', '164 cm²', '176 cm²'], ['144 सेमी²', '154 सेमी²', '164 सेमी²', '176 सेमी²'], 1, 'Area = (22/7) × 7 × 7 = 154 cm².', 'क्षेत्रफल = (22/7) × 7 × 7 = 154 सेमी²।', { difficulty: 'Easy' }),
    mcq('c6-q26', 6, 'ch6-p2', 'Two successive discounts of 20% and 10% equal a single discount of:', '20% और 10% की दो क्रमिक छूटें किस एकल छूट के बराबर हैं?', ['30%', '28%', '25%', '22%'], ['30%', '28%', '25%', '22%'], 1, 'Single discount = 20 + 10 − (20×10)/100 = 28%.', 'एकल छूट = 20 + 10 − 2 = 28%।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Easy' }),
    mcq('c6-q27', 6, 'ch6-p2', 'The HCF of 24 and 36 is:', '24 और 36 का महत्तम समापवर्तक (HCF) है:', ['6', '8', '12', '18'], ['6', '8', '12', '18'], 2, '24 = 2³×3, 36 = 2²×3² ⇒ HCF = 2²×3 = 12.', '24 व 36 का HCF = 12 है।', { difficulty: 'Easy' }),
    mcq('c6-q28', 6, 'ch6-p2', 'If the diagonal of a square is 10√2 cm, find its perimeter.', 'यदि किसी वर्ग का विकर्ण 10√2 सेमी है, तो उसका परिमाप क्या होगा?', ['20 cm', '30 cm', '40 cm', '50 cm'], ['20 सेमी', '30 सेमी', '40 सेमी', '50 सेमी'], 2, 'Side = 10 cm ⇒ Perimeter = 4 × 10 = 40 cm.', 'भुजा = 10 सेमी ⇒ परिमाप = 40 सेमी।', { difficulty: 'Easy' }),
    mcq('c6-q29', 6, 'ch6-p2', 'If a number increased by 20% becomes 144, what is the original number?', 'किसी संख्या को 20% बढ़ाने पर 144 प्राप्त होता है; मूल संख्या है:', ['110', '120', '125', '130'], ['110', '120', '125', '130'], 1, '1.20x = 144 ⇒ x = 144 / 1.2 = 120.', '120% = 144 ⇒ 100% = 120।', { difficulty: 'Easy' }),
    mcq('c6-q30', 6, 'ch6-p2', 'Solve: (15)² − (10)²', 'हल कीजिए: (15)² − (10)²', ['25', '100', '125', '225'], ['25', '100', '125', '225'], 2, 'a² − b² = (a+b)(a−b) = 25 × 5 = 125.', '225 − 100 = 125।', { difficulty: 'Easy' }),
  ],
};
