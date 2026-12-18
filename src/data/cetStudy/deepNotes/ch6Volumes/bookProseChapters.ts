import { CetDeepSection } from '../../types';

/**
 * Literary textbook-style prose chapters for Chapter 6 (CET-G-06: Logical Reasoning & Mathematics).
 * Clear, conceptual, step-by-step prose with zero repetition of existing tables.
 */
export const CH6_BOOK_PROSE_CHAPTERS: CetDeepSection[] = [
  {
    id: 'c6-book-syllogism-seating-blood',
    titleEn: 'Book Reading 1: Mastering Syllogism, Seating Arrangements & Blood Relation Trees',
    titleHi: 'पुस्तक पाठ 1: न्याय निगमन (Syllogism), बैठक व्यवस्था एवं रक्त संबंध आरेख की कला',
    paragraphsEn: [
      'Verbal reasoning tests disciplined deduction rather than real-world assumptions. In Syllogism, every statement must be treated as absolutely true even if it reads absurdly ("All dogs are tables"). Draw the minimal-overlap Venn diagram first and check whether a conclusion holds in ALL valid diagrams—only then is it "definitely true." A frequent CET trap involves the "Either–Or" complementary pair: two conclusions qualify for Either–Or strictly when (1) both contain the same subject and predicate, (2) both are individually uncertain ("cannot say"), and (3) one is affirmative while the other is negative. Valid complementary pairs are "Some A are B" + "No A are B", and "Some A are B" + "Some A are not B"; crucially, "All A are B" + "No A are B" is NEVER an Either–Or pair because both can simultaneously be false.',
      'For Seating Arrangement puzzles, fix directional convention before placing names: when people sit around a circle facing the CENTRE, Left moves Clockwise and Right moves Anticlockwise; when facing OUTWARD, Left moves Anticlockwise and Right moves Clockwise. Always anchor sentences using definite phrases ("immediate left," "third to the right") and park ambiguous clauses containing "who" (which refers to the immediately preceding person) versus "and/but" (which always refers to the first/subject person of the sentence). Similarly, untangle Blood Relations instantly by sketching a three-symbol family tree: mark genders with (+) for male and (−) for female, draw a single horizontal dash for siblings, a double horizontal bar (=) for married couples, and a vertical line pointing downward from parents to children.',
    ],
    paragraphsHi: [
      'न्याय निगमन (Syllogism) में वास्तविक दुनिया की समझ के बजाय केवल दिए गए कथनों को ही पूर्ण सत्य मानना होता है। सबसे पहले न्यूनतम ओवरलैप वाला वेन आरेख बनाएँ; कोई निष्कर्ष तभी निश्चित सत्य होगा जब वह हर संभावित आरेख में सही बैठे। परीक्षा में सबसे अधिक फँसाने वाला नियम "या तो–या" (Either–Or) पूरक युग्म है। इसके लिए तीन शर्तें पूरी होनी चाहिए: (1) दोनों निष्कर्षों में समान कर्ता व विधेय हों, (2) दोनों व्यक्तिगत रूप से अनिश्चित हों, और (3) एक सकारात्मक व दूसरा नकारात्मक हो। केवल "कुछ + कोई नहीं" तथा "कुछ + कुछ नहीं" ही वैध Either–Or युग्म हैं—"सभी + कोई नहीं" कभी भी पूरक युग्म नहीं होता क्योंकि दोनों एक साथ असत्य हो सकते हैं।',
      'बैठक व्यवस्था (Seating Arrangement) के प्रश्नों में दिशा नियम पहले तय करें: यदि सभी केंद्र की ओर मुख करके वृत्त में बैठे हों, तो बायाँ = दक्षिणावर्त (Clockwise) और दायाँ = वामावर्त (Anticlockwise) होता है; बाहर की ओर मुख होने पर यह ठीक उल्टा हो जाता है। वाक्य में "जो / जिसे" (who) का प्रयोग सदैव ठीक पहले आए व्यक्ति के लिए होता है, जबकि "और / किंतु" (and/but) का प्रयोग वाक्य के प्रथम व्यक्ति के लिए होता है। इसी प्रकार रक्त संबंधों में (+) पुरुष, (−) महिला, एकल क्षैतिज रेखा (भाई-बहन), द्वि-रेखा (=) पति-पत्नी और ऊर्ध्वाधर रेखा (पीढ़ी अंतर) का पारिवारिक वृक्ष बनाने से जटिल से जटिल प्रश्न बिना भ्रम के हल हो जाता है।',
    ],
    facts: [
      {
        hi: 'वैध Either–Or युग्म: "कुछ + कोई नहीं" और "कुछ + कुछ नहीं" (सभी + कोई नहीं नहीं)।',
        en: 'Valid Either–Or pairs: "Some + No" and "Some + Some Not" (NEVER "All + No").',
      },
      {
        hi: 'वृत्ताकार व्यवस्था (केंद्र मुख): बायाँ = दक्षिणावर्त (Clockwise) • दायाँ = वामावर्त।',
        en: 'Circular seating (facing centre): Left = Clockwise · Right = Anticlockwise.',
      },
      {
        hi: 'भाषा कुंजी: "जो/जिसे" = निकटतम पूर्व व्यक्ति • "और/लेकिन" = वाक्य का प्रथम व्यक्ति।',
        en: 'Clause rule: "who/whom" = nearest preceding person · "and/but" = first subject.',
      },
    ],
  },
  {
    id: 'c6-book-clocks-figures-dice',
    titleEn: 'Book Reading 2: Clock Reflections, Figure Counting & Open Dice Rules',
    titleHi: 'पुस्तक पाठ 2: घड़ी के प्रतिबिंब, आकृति गणना एवं खुले पासे के अचूक नियम',
    paragraphsEn: [
      'Beyond the basic angle formula, clock problems frequently ask for mirror and water reflections. To find the Mirror Image of any 12-hour clock reading, subtract the given time from 11:60 (or from 23:60 if the hour lies between 11 and 1 o’clock or uses a 24-hour dial)—for example, the mirror image of 4:20 is 11:60 − 4:20 = 7:40. For the Water Image (vertical flip), standard competitive-exam convention subtracts from 18:30 (borrowing 1 hour to write 17:90 whenever minutes exceed 30), noting that real analog clock geometry makes hands slightly asymmetric around the horizontal line.',
      'Counting geometric figures systematically eliminates careless omissions. When a triangle is partitioned into n base segments by lines drawn from the top vertex, the total number of triangles equals the triangular sum n(n + 1)/2; if k horizontal base lines cut across those rays, multiply the sum by k. In an m × n grid, the total number of squares equals m·n + (m−1)(n−1) + … stopping once either factor reaches 1, whereas the total number of rectangles (including squares) equals [m(m+1)/2] × [n(n+1)/2]. Finally, on an Open Dice (unfolded cube net), every alternate square along a straight line of three or four faces folds opposite each other—so once two pairs are locked, the remaining two faces must automatically be opposite.',
    ],
    paragraphsHi: [
      'कोण निकालने के अतिरिक्त घड़ी में दर्पण एवं जल प्रतिबिंब के प्रश्न नियमित पूछे जाते हैं। किसी भी समय का दर्पण प्रतिबिंब (Mirror Image) ज्ञात करने के लिए उसे 11:60 में से घटा दें (यदि समय 11 से 1 बजे के मध्य हो तो 23:60 से घटाएँ)—जैसे 4:20 का दर्पण प्रतिबिंब = 11:60 − 4:20 = 7:40। वहीं जल प्रतिबिंब (Water Image) के लिए प्रचलित परीक्षा शॉर्टकट 18:30 में से घटाना है (यदि मिनट 30 से अधिक हों तो 17:90 से घटाएँ)।',
      'आकृति गणना (Figure Counting) में एक-एक गिनने से त्रुटि होती है। यदि किसी त्रिभुज के शीर्ष से आधार पर रेखाएँ खींचकर आधार को n भागों में बाँटा जाए, तो कुल त्रिभुज = n(n + 1)/2 होते हैं; और यदि k क्षैतिज आधार रेखाएँ हों तो इस योग को k से गुणा कर दें। m × n ग्रिड में कुल वर्गों की संख्या = m·n + (m−1)(n−1) + … (1 तक), जबकि कुल आयतों (वर्ग सहित) की संख्या = [m(m+1)/2] × [n(n+1)/2] होती है। खुले पासे (Open Dice) में एक सीधी रेखा पर स्थित प्रत्येक एकांतर (एक छोड़कर एक) फलक सदैव एक-दूसरे के विपरीत होते हैं।',
    ],
    facts: [
      {
        hi: 'दर्पण प्रतिबिंब: 11:60 − समय (या 23:60 − समय) • जल प्रतिबिंब: 18:30 / 17:90 − समय।',
        en: 'Mirror image: 11:60 − time (or 23:60 − time) · Water image: 18:30 / 17:90 − time.',
      },
      {
        hi: 'शीर्ष विभाजित त्रिभुज (n भाग, k क्षैतिज स्तर): कुल त्रिभुज = k × [n(n + 1)/2]।',
        en: 'Vertex-split triangle (n parts, k levels): Total = k × [n(n + 1)/2].',
      },
      {
        hi: 'खुला पासा नियम: एक सीधी पंक्ति में एकांतर (एक छोड़कर एक) फलक विपरीत होते हैं।',
        en: 'Open dice rule: Alternate squares along any straight row are always opposite.',
      },
    ],
  },
  {
    id: 'c6-book-number-system-divisibility',
    titleEn: 'Book Reading 3: Number System, Divisibility Laws, Primes & Unit-Digit Cyclicity',
    titleHi: 'पुस्तक पाठ 3: संख्या पद्धति, विभाज्यता नियम, अभाज्य संख्याएँ एवं इकाई अंक चक्रीयता',
    paragraphsEn: [
      'A rock-solid grasp of the Number System saves minutes across simplification, algebra, and quantitative MCQs. Remember three classic prime-number facts: 2 is the smallest and ONLY even prime number; 1 is neither prime nor composite; and there are exactly 25 prime numbers between 1 and 100 (15 between 1–50, and 10 between 51–100). For two natural numbers a and b, the golden product law holds strictly: LCM(a, b) × HCF(a, b) = a × b (note carefully that this identity does NOT generalize directly to three numbers). For fractions, HCF = HCF(numerators)/LCM(denominators) and LCM = LCM(numerators)/HCF(denominators).',
      'Testing divisibility without long division keeps mental arithmetic razor sharp: a number is divisible by 3 or 9 if the sum of its digits is divisible by 3 or 9; by 4 if its last two digits form a multiple of 4; by 8 if its last three digits form a multiple of 8; and by 11 if the difference between the sum of digits at odd places and even places is 0 or a multiple of 11. Likewise, finding the last (unit) digit of large powers like 7³⁹ relies on cyclicity: digits 0, 1, 5, and 6 always end in themselves; 4 and 9 alternate with a cycle of 2 (odd power → 4/9, even power → 6/1); and 2, 3, 7, and 8 repeat every 4 powers (divide the exponent by 4; if remainder is 0, raise to power 4).',
    ],
    paragraphsHi: [
      'संख्या पद्धति की मजबूत पकड़ सरलीकरण और अंकगणित में अमूल्य समय बचाती है। अभाज्य संख्याओं के तीन शाश्वत तथ्य याद रखें: 2 सबसे छोटी व एकमात्र सम अभाज्य संख्या है; 1 न तो अभाज्य है न भाज्य; और 1 से 100 तक कुल 25 अभाज्य संख्याएँ होती हैं (1–50 तक 15 व 51–100 तक 10)। किन्हीं दो संख्याओं के लिए LCM × HCF = पहली संख्या × दूसरी संख्या सदैव सत्य है (तीन संख्याओं पर यह सीधा लागू नहीं होता)। भिन्नों में HCF = अंशों का HCF / हरों का LCM तथा LCM = अंशों का LCM / हरों का HCF होता है।',
      'बिना भाग दिए विभाज्यता जाँचने के मुख्य नियम: 3 या 9 (अंकों का योग 3 या 9 से विभाज्य), 4 (अंतिम 2 अंक), 8 (अंतिम 3 अंक), और 11 (विषम व सम स्थान के अंकों के योग का अंतर 0 या 11 का गुणज हो)। बड़ी घातों (जैसे 7³⁹) का इकाई अंक चक्रीयता से सेकंडों में मिलता है: 0, 1, 5, 6 का इकाई अंक कभी नहीं बदलता; 4 व 9 की चक्रीयता 2 है (विषम घात पर 4/9, सम पर 6/1); तथा 2, 3, 7, 8 की चक्रीयता 4 है (घात को 4 से भाग दें; शेष 0 हो तो घात 4 रखें)।',
    ],
    facts: [
      {
        hi: '1 से 100 तक अभाज्य संख्याएँ: कुल 25 (1–50: 15 • 51–100: 10); 1 न भाज्य है न अभाज्य।',
        en: 'Primes in 1–100: Total 25 (1–50: 15 · 51–100: 10); 1 is neither prime nor composite.',
      },
      {
        hi: '11 से विभाज्यता: विषम व सम स्थान के अंकों के योग का अंतर 0 या 11 का गुणज हो।',
        en: 'Divisibility by 11: Alternating digit-sum difference is 0 or a multiple of 11.',
      },
      {
        hi: 'इकाई अंक चक्रीयता: 0,1,5,6 (1) • 4,9 (2) • 2,3,7,8 (4)।',
        en: 'Unit-digit cycle lengths: 0,1,5,6 → 1 · 4,9 → 2 · 2,3,7,8 → 4.',
      },
    ],
  },
  {
    id: 'c6-book-commercial-math-work-mix',
    titleEn: 'Book Reading 4: Profit–Loss, Compound Interest, Work–Time & Mixture Alligation',
    titleHi: 'पुस्तक पाठ 4: लाभ-हानि, चक्रवृद्धि ब्याज, समय-कार्य एवं मिश्रण (एलीगेशन) नियम',
    paragraphsEn: [
      'Commercial arithmetic becomes effortless when you connect Cost Price (CP), Selling Price (SP), and Marked Price (MP) in one single balance equation: MP × (100 − Discount%) = CP × (100 + Profit%). That direct ratio CP : MP = (100 − D%) : (100 + P%) bypasses unnecessary intermediate steps. Another classic CET favourite is the dishonest shopkeeper using false weights—selling at claimed CP while weighing less: the true profit percentage equals [Error / (True Weight − Error)] × 100 (for instance, giving 800 g instead of 1,000 g yields 200/800 × 100 = 25% profit, NOT 20%!). In Compound Interest, alongside the 2-year gap, remember the exact 3-year CI − SI difference formula: P × (R/100)² × (300 + R)/100, and when interest compounds half-yearly, halve the rate and double the time.',
      'In Time & Work, replace clumsy fractional addition ("1/10 + 1/15") with the LCM Efficiency Method: take the LCM of individual days as Total Work, compute each worker’s daily units, and divide. Multi-variable group problems solve instantly via the MDH Chain Rule: (M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂, where M = men/workers, D = days, H = hours/day, and W = work completed. The same LCM logic handles Pipes & Cisterns (assigning positive efficiency to inlets and negative efficiency to leaks/outlets). Finally, whenever two ingredients of different costs/concentrations are blended into a mean value M, the Rule of Alligation delivers the exact mixing ratio in one cross-subtraction: (Dearer − Mean) : (Mean − Cheaper).',
    ],
    paragraphsHi: [
      'व्यावसायिक अंकगणित तब अत्यंत सरल हो जाता है जब आप क्रय मूल्य (CP), विक्रय मूल्य (SP) और अंकित मूल्य (MP) को एक ही संबंध से जोड़ दें: CP : MP = (100 − छूट%) : (100 + लाभ%)। बेईमान दुकानदार के प्रश्न (क्रय मूल्य पर बेचने का दावा कर कम तौलना) में वास्तविक लाभ % = [त्रुटि / (सही बाट − त्रुटि)] × 100 होता है—जैसे 1,000 ग्राम की जगह 800 ग्राम देने पर लाभ 20% नहीं बल्कि 200/800 × 100 = 25% होगा! चक्रवृद्धि ब्याज में 2 वर्ष के अतिरिक्त 3 वर्ष का (CI − SI) अंतर सूत्र = P(R/100)² × (300 + R)/100 होता है; अर्धवार्षिक संयोजन में दर आधी व समय दोगुना हो जाता है।',
      'समय व कार्य के प्रश्नों में भिन्नों (1/10 + 1/15) से बचने के लिए LCM कार्यक्षमता विधि अपनाएँ: दिनों का LCM = कुल कार्य मानें। समूह आधारित प्रश्नों के लिए MDH श्रृंखला नियम = (M₁ × D₁ × H₁)/W₁ = (M₂ × D₂ × H₂)/W₂ अचूक है। नल व टंकी के प्रश्नों में भी भरने वाले नल को (+) और खाली करने वाले नल/रिसाव को (−) कार्यक्षमता दें। जब दो भिन्न मूल्य या सांद्रता वाली वस्तुओं को मिलाकर औसत मूल्य M बनाया जाए, तो मिश्रण (Alligation) नियम से अभीष्ट अनुपात = (महँगी − औसत) : (औसत − सस्ती) तुरंत निकल आता है।',
    ],
    facts: [
      {
        hi: 'CP और MP का सीधा अनुपात: CP : MP = (100 − छूट%) : (100 + लाभ%)।',
        en: 'Direct CP–MP ratio: CP : MP = (100 − Discount%) : (100 + Profit%).',
      },
      {
        hi: '3 वर्ष का CI − SI अंतर: P × (R/100)² × (300 + R)/100।',
        en: '3-year CI − SI difference: P × (R/100)² × (300 + R)/100.',
      },
      {
        hi: 'एलीगेशन मिश्रण अनुपात: (महँगा मूल्य − औसत) : (औसत − सस्ता मूल्य)।',
        en: 'Alligation mixing ratio: (Dearer − Mean) : (Mean − Cheaper).',
      },
    ],
  },
  {
    id: 'c6-book-trains-boats-ap-prob',
    titleEn: 'Book Reading 5: Trains, Boats & Streams, Progressions & Probability Foundations',
    titleHi: 'पुस्तक पाठ 5: रेलगाड़ी, नाव-धारा, समांतर/गुणोत्तर श्रेणी एवं प्रायिकता के मूल सिद्धांत',
    paragraphsEn: [
      'Speed–Time–Distance expands naturally into Relative Speed, Trains, and Boats. Whenever two moving objects travel in the SAME direction, their relative speed is the difference |v₁ − v₂|; in OPPOSITE directions, it is the sum v₁ + v₂. When a train crosses a point object (pole, standing person), the distance covered equals solely the train’s own length; when crossing an extended object (platform, bridge, tunnel, or another train), total distance equals the SUM of both lengths. Remember the unit converter: km/h × (5/18) = m/s, and m/s × (18/5) = km/h. In Boats & Streams, let still-water speed be B and stream speed be S: Downstream speed D = B + S and Upstream speed U = B − S, which instantly invert to B = (D + U)/2 and S = (D − U)/2.',
      'Higher-tier CET Graduate papers increasingly include Progressions and basic Probability/Combinatorics. In an Arithmetic Progression (AP) with first term a and common difference d, the nth term is aₙ = a + (n − 1)d and sum of n terms is Sₙ = (n/2)[2a + (n − 1)d] (or n/2 × [first + last]). In Permutations (order matters, e.g., seating/codes), nPr = n! / (n − r)!; in Combinations (selection only, order ignored, e.g., committees/handshakes), nCr = n! / [r!(n − r)!]. Classical Probability equals Favourable Outcomes ÷ Total Outcomes (always strictly between 0 and 1): for two standard dice (36 outcomes), a sum of 7 is the single most likely total (6/36 = 1/6).',
    ],
    paragraphsHi: [
      'चाल-समय-दूरी से ही रेलगाड़ी और नाव-धारा के नियम निकलते हैं। जब दो गतिमान वस्तुएँ एक ही दिशा में चलें तो सापेक्ष चाल = |v₁ − v₂| और विपरीत दिशा में चलें तो सापेक्ष चाल = v₁ + v₂ होती है। जब कोई ट्रेन खंभे या खड़े व्यक्ति को पार करती है तो तय दूरी केवल ट्रेन की लंबाई होती है; परंतु प्लेटफॉर्म, पुल या दूसरी ट्रेन को पार करते समय दोनों लंबाइयों का योग लिया जाता है। नाव-धारा में यदि शांत जल में नाव की चाल B और धारा की चाल S हो, तो अनुप्रवाह (धारा के साथ) D = B + S तथा ऊर्ध्वप्रवाह (धारा के विपरीत) U = B − S होता है; इससे सीधे B = (D + U)/2 व S = (D − U)/2 निकलता है।',
      'स्नातक स्तर की CET परीक्षाओं में श्रेणी और प्रायिकता से भी प्रश्न आते हैं। समांतर श्रेणी (AP) में प्रथम पद a व सार्वअंतर d होने पर nवाँ पद aₙ = a + (n − 1)d और योग Sₙ = (n/2)[2a + (n − 1)d] होता है। जहाँ क्रम महत्वपूर्ण हो वहाँ क्रमचय nPr = n!/(n − r)! तथा जहाँ केवल चयन हो वहाँ संचय nCr = n!/[r!(n − r)!] लगता है। प्रायिकता सदैव 0 से 1 के बीच रहती है (अनुकूल परिणाम / कुल परिणाम): दो पासे उछालने पर (कुल 36 परिणाम) योग 7 आने की प्रायिकता सर्वाधिक (6/36 = 1/6) होती है।',
    ],
    facts: [
      {
        hi: 'इकाई परिवर्तन: किमी/घं × (5/18) = मी/से • मी/से × (18/5) = किमी/घं।',
        en: 'Unit conversion: km/h × (5/18) = m/s · m/s × (18/5) = km/h.',
      },
      {
        hi: 'नाव-धारा नियम: नाव B = (अनुप्रवाह + ऊर्ध्वप्रवाह)/2 • धारा S = (अनुप्रवाह − ऊर्ध्वप्रवाह)/2।',
        en: 'Boats & streams: B = (D + U)/2 · S = (D − U)/2.',
      },
      {
        hi: 'दो पासे (36 परिणाम): योग 7 की प्रायिकता सर्वाधिक = 6/36 = 1/6।',
        en: 'Two dice (36 outcomes): Sum of 7 is most likely (6/36 = 1/6).',
      },
    ],
  },
];
