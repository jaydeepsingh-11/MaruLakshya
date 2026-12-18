import { CetDeepSection } from '../../types';

/**
 * Literary textbook-style prose chapters for Chapter 7 (CET-G-07: General Hindi & General English).
 * Flowing, clear textbook prose with minimal crisp bullets — zero repetition of base tables.
 */
export const CH7_BOOK_PROSE_CHAPTERS: CetDeepSection[] = [
  {
    id: 'c7-book-hindi-sandhi-system',
    titleEn: 'Book Reading 1: Structural Logic of Hindi Sandhi (Swar, Vyanjan & Visarga)',
    titleHi: 'पुस्तक पाठ 1: हिंदी संधि प्रणाली की तार्किक संरचना (स्वर, व्यंजन एवं विसर्ग)',
    paragraphsEn: [
      'In Hindi grammar, Sandhi is not random memorization of word splits—it is a disciplined phonetic merger between the final sound of the first word and the initial sound of the second. Swar Sandhi (vowel + vowel) breaks cleanly into five patterns: Dirgha lengthens identical vowels into आ, ई, ऊ (विद्या + आलय = विद्यालय); Guna turns अ/आ + इ/ई into ए, + उ/ऊ into ओ, and + ऋ into अर् (देव + इंद्र = देवेंद्र, सूर्य + उदय = सूर्योदय); Vriddhi intensifies अ/आ + ए/ऐ into ऐ and + ओ/औ into औ (एक + एक = एकैक, महा + औषधि = महौषधि); Yan converts इ/ई→य्, उ/ऊ→व्, ऋ→र् before a dissimilar vowel (अति + अंत = अत्यंत, सु + आगत = स्वागत, पितृ + आज्ञा = पित्राज्ञा); and Ayadi converts ए→अय्, ऐ→आय्, ओ→अव्, औ→आव् (ने + अन = नयन, पौ + अक = पावक).',
      'Vyanjan Sandhi governs consonant junctions: the classic 1st-to-3rd consonant rule changes क्, च्, ट्, त्, प् into ग्, ज्, ड्, द्, ब् before voiced sounds (वाक् + ईश = वागीश, दिक् + गज = दिग्गज), while त् assimilates to match following च्/ज्/ल् (सत् + चरित्र = सच्चरित्र, तत् + लीन = तल्लीन). Finally, Visarga Sandhi follows three reliable transformations: converting visarga (ः) into ओ (मनः + रथ = मनोरथ, यशः + धरा = यशोधरा), into र् before voiced sounds following vowels other than अ/आ (निः + धन = निर्धन, दुः + उपयोग = दुरुपयोग), and into श्/ष्/स् before च्-छ् / ट्-ठ् / त्-थ् (निः + चल = निश्चल, निः + संदेह = निःसंदेह या निस्संदेह).',
    ],
    paragraphsHi: [
      'हिंदी व्याकरण में संधि रटने का विषय नहीं बल्कि प्रथम शब्द की अंतिम ध्वनि और द्वितीय शब्द की प्रथम ध्वनि के मेल का वैज्ञानिक नियम है। स्वर संधि के पाँचों भेद बिल्कुल स्पष्ट सूत्रों से पहचाने जा सकते हैं: दीर्घ संधि सजातीय स्वरों को दीर्घ आ, ई, ऊ बनाती है (विद्या + आलय = विद्यालय, कवींद्र = कवि + इंद्र); गुण संधि अ/आ के साथ इ/ई होने पर ए, उ/ऊ होने पर ओ तथा ऋ होने पर अर् करती है (देव + इंद्र = देवेंद्र, सूर्य + उदय = सूर्योदय, महर्षि = महा + ऋषि); वृद्धि संधि अ/आ के बाद ए/ऐ होने पर ऐ और ओ/औ होने पर औ करती है (एक + एक = एकैक, महा + औषधि = महौषधि); यण् संधि में इ/ई→य्, उ/ऊ→व् और ऋ→र् हो जाता है (सु + आगत = स्वागत, पितृ + आज्ञा = पित्राज्ञा); तथा अयादि संधि में ए→अय्, ऐ→आय्, ओ→अव्, औ→आव् बनते हैं (ने + अन = नयन, पौ + अक = पावक)।',
      'व्यंजन संधि में दो नियम सर्वाधिक उपयोगी हैं—वर्ग के प्रथम वर्ण (क्, च्, ट्, त्, प्) के बाद सघोष ध्वनि आने पर वह अपने ही वर्ग के तीसरे वर्ण (ग्, ज्, ड्, द्, ब्) में बदल जाता है (वाक् + ईश = वागीश, दिक् + गज = दिग्गज); तथा त् का आगे आने वाले च्/ज्/ल् के अनुसार समीकरण हो जाता है (सत् + चरित्र = सच्चरित्र, तत् + लीन = तल्लीन)। वहीं विसर्ग संधि में विसर्ग तीन मुख्य रूप लेता है: ओ-रूप (मनः + रथ = मनोरथ, यशः + धरा = यशोधरा), र-रूप (निः + धन = निर्धन, दुः + उपयोग = दुरुपयोग), और श्/ष्/स्-रूप (निः + चल = निश्चल, धनुः + टंकार = धनुष्टंकार)।',
    ],
    facts: [
      {
        hi: 'गुण बनाम वृद्धि ट्रिक: एक मात्रा (ए, ओ) = गुण • दो मात्राएँ (ऐ, औ) = वृद्धि।',
        en: 'Guna vs Vriddhi cue: Single matra (ए, ओ) = Guna · Double matra (ऐ, औ) = Vriddhi.',
      },
      {
        hi: 'यण् पहचान: य, व, र से ठीक पहले यदि आधा अक्षर आए (स्वागत, अत्यंत, प्रत्येक)।',
        en: 'Yan cue: Half consonant directly before य, व, or र (स्वागत, अत्यंत, प्रत्येक).',
      },
      {
        hi: 'अयादि पहचान: तीन अक्षर वाले सरल शब्द जिनमें अय, आय, अव, आव ध्वनि हो (नयन, पावक)।',
        en: 'Ayadi cue: Smooth stems showing अय, आय, अव, आव sounds (नयन, पावक).',
      },
    ],
  },
  {
    id: 'c7-book-hindi-samas-karak-pratyay',
    titleEn: 'Book Reading 2: Samas Boundaries, Karak Cases & Prefix–Suffix ("Ik" Vowel Rule)',
    titleHi: 'पुस्तक पाठ 2: समास के सूक्ष्म अंतर, आठ कारक विभक्तियाँ एवं उपसर्ग-प्रत्यय नियम',
    paragraphsEn: [
      'When two Samas definitions appear to fit the same word, exam answer keys strictly follow the Vigraha (expansion). A word like पीतांबर means "yellow cloth" under Karmadharaya, yet becomes Bahuvrihi when expanded as "पीले हैं अंबर जिसके (श्रीकृष्ण/विष्णु)" pointing to a third deity! Similarly, दशानन ("ten heads") looks superficially like Dvigu because of the numeral दस, yet RSSB treats it as Bahuvrihi (Ravana), just as चतुर्भुज (Vishnu) and त्रिनेत्र (Shiva). If both Karmadharaya/Dvigu and Bahuvrihi appear in options for an iconic deity/person word, ALWAYS choose Bahuvrihi. For Avyayibhava, remember repetition words too (हाथों-हाथ, रातों-रात, धीरे-धीरे) carry indeclinable adverbial sense.',
      'Beneath Tatpurush Samas sit the eight Hindi Karaks (cases), especially the classic distinction between Karan (instrument: "से / के द्वारा", e.g., कलम से लिखना) and Apadan (separation, fear, or comparison: "से" अलग होने के भाव में, e.g., पेड़ से पत्ता गिरा, मोहन सोहन से लंबा है). In word-formation, distinguish Krit Pratyaya (attached strictly to verb roots/धातु, forming कृदंत words like लिखना, पढ़ाई) from Taddhit Pratyaya (attached to nouns, pronouns, or adjectives, forming तद्धित words like मानवता, बुढ़ापा). Watch the famous "इक" suffix rule: adding -इक lengthens/alters the FIRST vowel of the root word—अ→आ (समाज + इक = सामाजिक), इ/ई/ए→ऐ (इतिहास + इक = ऐतिहासिक, विज्ञान + इक = वैज्ञानिक), and उ/ऊ/ओ→औ (उद्योग + इक = औद्योगिक, भूगोल + इक = भौगोलिक)!',
    ],
    paragraphsHi: [
      'समास पहचान में जब दो विकल्प समान दिखें तो सदैव "विग्रह" के आधार पर निर्णय लें। जैसे "पीतांबर" का विग्रह "पीला है जो अंबर (वस्त्र)" होने पर कर्मधारय, किंतु "पीले हैं अंबर जिसके अर्थात् श्रीकृष्ण/विष्णु" होने पर बहुव्रीहि होता है। इसी प्रकार संख्यावाचक प्रथम पद होने के बावजूद "दशानन" (रावण), "त्रिनेत्र" (शिव) और "चतुर्भुज" (विष्णु) जैसे रूढ़ अर्थ वाले शब्दों में यदि विकल्प में बहुव्रीहि मौजूद हो तो सदैव बहुव्रीहि को ही प्राथमिकता दें। अव्ययीभाव समास में यथा, प्रति, आ, बे, भर उपसर्गों के साथ-साथ पुनरुक्त शब्द (हाथों-हाथ, रातों-रात, दिनों-दिन) भी सम्मिलित रहते हैं।',
      'तत्पुरुष समास का आधार कारक विभक्तियाँ हैं। परीक्षा में सर्वाधिक पूछा जाने वाला अंतर करण और अपादान के "से" में है—करण से = माध्यम/साधन ("कलम से लिखा"), जबकि अपादान से = अलगाव, तुलना या भय का भाव ("पेड़ से पत्ता गिरा", "शेर से डरता है")। प्रत्यय के दो भेद हैं: कृत् प्रत्यय (केवल क्रिया/धातु में जुड़ते हैं — जैसे पढ़ + आई = पढ़ाई) और तद्धित प्रत्यय (संज्ञा, सर्वनाम व विशेषण में जुड़ते हैं — जैसे मानव + ता = मानवता)। सर्वाधिक परीक्षा-प्रिय नियम "-इक" प्रत्यय की आदि-स्वर वृद्धि है: अ→आ (समाज + इक = सामाजिक, धर्म + इक = धार्मिक), इ/ई/ए→ऐ (इतिहास + इक = ऐतिहासिक, विज्ञान + इक = वैज्ञानिक), और उ/ऊ/ओ→औ (उद्योग + इक = औद्योगिक, भूगोल + इक = भौगोलिक)।',
    ],
    facts: [
      {
        hi: 'बहुव्रीहि प्राथमिकता: दशानन, पीतांबर, त्रिनेत्र में रूढ़ तीसरा अर्थ मिलने पर बहुव्रीहि चुनें।',
        en: 'Bahuvrihi priority: Choose Bahuvrihi over Dvigu/Karmadharaya when a specific third meaning applies.',
      },
      {
        hi: 'करण से = साधन/माध्यम • अपादान से = अलग होना, तुलना या भय का भाव।',
        en: 'Karan से = instrument/means · Apadan से = separation, fear, or comparison.',
      },
      {
        hi: '"-इक" प्रत्यय नियम: समाज→सामाजिक • इतिहास→ऐतिहासिक • भूगोल→भौगोलिक।',
        en: '"-इक" vowel shift: समाज→सामाजिक · इतिहास→ऐतिहासिक · भूगोल→भौगोलिक.',
      },
    ],
  },
  {
    id: 'c7-book-hindi-shuddhi-tatsam',
    titleEn: 'Book Reading 3: Tatsam–Tadbhav Patterns, Sentence Purity & Hindi Verbs',
    titleHi: 'पुस्तक पाठ 3: तत्सम-तद्भव पहचान नियम, वाक्य-शुद्धि दोष एवं सकर्मक-अकर्मक क्रिया',
    paragraphsEn: [
      'Sanskrit loanwords (Tatsam) transform predictably into colloquial Hindi (Tadbhav) through clean phonetic rules: words carrying क्ष usually shift to ख or छ (क्षेत्र→खेत, क्षीर→खीर, पक्षी→पंछी); त्र simplifies to त (रात्रि→रात, पुत्र→पूत); व frequently shifts to ब (वधू→बहू, वर्षा→बरखा, वानर→बंदर); श/ष soften to स (श्यामल→साँवला, श्वसुर→ससुर); and words featuring चंद्रबिंदु (ँ) are reliably Tadbhav (चाँद, दाँत, आँख), whereas reph/subscript r-forms (कर्पूर, सूर्य, आम्र) typically denote Tatsam.',
      'In sentence-correction (वाक्य-शुद्धि), examiners test three recurring errors: Punarukti Dosh (redundancy—avoid "केवल मात्र", "सज्जन पुरुष", "कृपया...की कृपा करें", "वापस लौट आए"), Vachan Dosh (the word अनेक is already plural—so "अनेकों लोग" is ALWAYS wrong; correct is "अनेक लोग"), and Incorrect Postpositions or Gender Agreement. Finally, distinguish transitive (सकर्मक) from intransitive (अकर्मक) verbs via the "क्या / किसको" test: ask "what/whom?" before the verb—if a meaningful object answers (राम आम खाता है → क्या खाता है? आम = सकर्मक), it is transitive; if not (बच्चा रोता है, पक्षी उड़ते हैं, बच्चा सोता है = अकर्मक), it is intransitive.',
    ],
    paragraphsHi: [
      'तत्सम (संस्कृत के ज्यों के त्यों प्रयुक्त शब्द) और तद्भव (परिवर्तित रूप) की पहचान के लिए कुछ ध्वनि नियम अत्यंत कारगर हैं: क्ष प्रायः ख या छ बन जाता है (क्षेत्र→खेत, क्षीर→खीर); त्र प्रायः त होता है (रात्रि→रात, सूत्र→सूत); व प्रायः ब बन जाता है (वानर→बंदर, वधू→बहू, वर्षा→बरखा); श/ष प्रायः स बन जाते हैं (श्वसुर→ससुर); और चंद्रबिंदु (ँ) युक्त शब्द (चाँद, आँख, दाँत) सामान्यतः तद्भव होते हैं, जबकि रेफ/र-युक्त तत्सम रूप (कर्पूर, आम्र, सूर्य) तत्सम कहलाते हैं।',
      'वाक्य-शुद्धि में सर्वाधिक अंक पुनरुक्ति दोष (दो समानार्थी शब्दों का एक साथ अनावश्यक प्रयोग) से पूछे जाते हैं—जैसे "कृपया...की कृपा करें", "केवल मात्र", "सज्जन पुरुष", "सप्रमाण सहित" और "वापस लौट आया" सभी अशुद्ध हैं। वचन दोष में याद रखें कि "अनेक" स्वयं बहुवचन है, अतः "अनेकों" सदैव अशुद्ध है (शुद्ध: "अनेक लोग आए")। इसी प्रकार सकर्मक व अकर्मक क्रिया की पहचान के लिए क्रिया से पहले "क्या" या "किसको" लगाकर प्रश्न करें: उत्तर मिलने पर सकर्मक ("राम पुस्तक पढ़ता है") और उत्तर न मिलने पर अकर्मक क्रिया ("बच्चा सोता है", "पक्षी उड़ते हैं") होती है।',
    ],
    facts: [
      {
        hi: 'तत्सम→तद्भव नियम: क्ष→ख/छ • व→ब • त्र→त • चंद्रबिंदु (ँ) सामान्यतः तद्भव।',
        en: 'Tatsam→Tadbhav cues: क्ष→ख/छ · व→ब · त्र→त · Chandrabindu (ँ) marks Tadbhav.',
      },
      {
        hi: 'अशुद्ध "अनेकों" कभी न लिखें — शुद्ध बहुवचन रूप सदैव "अनेक" होता है।',
        en: 'Always reject "अनेकों" — the grammatically pure plural form in Hindi is "अनेक".',
      },
      {
        hi: 'सकर्मक/अकर्मक टेस्ट: "क्या/किसको" का उत्तर मिले = सकर्मक; न मिले = अकर्मक।',
        en: 'Transitivity test: Meaningful answer to "क्या/किसको" = सकर्मक; none = अकर्मक.',
      },
    ],
  },
  {
    id: 'c7-book-eng-tense-voice-cond',
    titleEn: 'Book Reading 4: English Tenses, Passive Voice Rules & All Four Conditionals',
    titleHi: 'पुस्तक पाठ 4: अंग्रेज़ी Tense संरचना, Active–Passive नियम एवं चारों Conditionals',
    paragraphsEn: [
      'Accuracy in English Grammar hinges on tracking time-markers and sequence clauses. Universal truths and habits stay in Simple Present; completed actions linked to a past time-word (yesterday, ago, in 2019, last week) strictly take Simple Past (V2)—NEVER Present Perfect ("I have seen him yesterday" is wrong; say "I saw him yesterday"). When two actions occurred in the past, the earlier action takes Past Perfect (had + V3) and the later one takes Simple Past (V2): "The train had left before we reached the station." In Passive Voice, the core invariant is ALWAYS "be-form + V3": remember that four tenses—Present Perfect Continuous, Past Perfect Continuous, Future Continuous, and Future Perfect Continuous—do NOT take standard passive conversions. Modals convert cleanly as "Modal + be + V3", and imperative commands convert via "Let + Object + be + V3".',
      'Examiners love testing the four English Conditional structures ("If-clauses"). Zero Conditional handles scientific facts (If + Simple Present, Simple Present: "If you heat ice, it melts"). First Conditional describes realistic future outcomes (If + Simple Present, will/shall + V1: "If it rains, I will stay home"). Second Conditional expresses imaginary present situations—notice the subjunctive "were" even for singular subjects (If + Simple Past / were, would + V1: "If I were a bird, I would fly"). Third Conditional expresses impossible past regrets (If + had + V3, would have + V3: "If he had studied, he would have passed"). Never place "will" or "would" inside the "If" clause itself!',
    ],
    paragraphsHi: [
      'अंग्रेज़ी Tense प्रश्नों में समय-सूचक शब्द (time-markers) सबसे बड़े निर्णायक होते हैं। निश्चित भूतकाल सूचक शब्दों (yesterday, ago, last week, in 2020) के साथ सदैव Simple Past (V2) आता है, Present Perfect नहीं ("I saw him yesterday" शुद्ध है)। यदि भूतकाल में दो कार्य आगे-पीछे हुए हों, तो पहले पूर्ण हुआ कार्य Past Perfect (had + V3) और बाद वाला कार्य Simple Past (V2) में बनता है ("The train had left before I reached")। Passive Voice की एक ही आत्मा है—be-रूप + V3। ध्यान रहे: चार Tenses (तीनों Perfect Continuous तथा Future Continuous) का सामान्य Passive Voice नहीं बनता; Modals का Passive "Modal + be + V3" और आज्ञावाचक वाक्यों का "Let + Object + be + V3" होता है।',
      'परीक्षाओं में चारों Conditionals (If-वाक्य) बार-बार पूछे जाते हैं: Zero Conditional (वैज्ञानिक सत्य: If + V1, V1), First Conditional (संभावित भविष्य: If + V1, will + V1), Second Conditional (काल्पनिक वर्तमान — एकवचन के साथ भी were!: If + V2 / were, would + V1), और Third Conditional (असंभव भूतकालीन पछतावा: If + had + V3, would have + V3)। सबसे महत्वपूर्ण सावधानी: कभी भी "If" वाले उपवाक्य के भीतर "will" या "would" का प्रयोग न करें!',
    ],
    facts: [
      {
        hi: 'yesterday / ago / last week = सदैव Simple Past (V2), Present Perfect कभी नहीं।',
        en: 'yesterday / ago / last week → strictly Simple Past (V2), never Present Perfect.',
      },
      {
        hi: '4 Tenses का सामान्य Passive नहीं बनता: Future Cont. व तीनों Perfect Continuous।',
        en: '4 tenses have no standard Passive: Future Cont. & all 3 Perfect Continuous tenses.',
      },
      {
        hi: 'Conditional नियम: "If" खंड में will/would नहीं आता • काल्पनिक वाक्य में If I were…।',
        en: 'Conditional rule: Never put will/would inside the If-clause · Subjunctive "If I were…".',
      },
    ],
  },
  {
    id: 'c7-book-eng-agreement-prep-tags',
    titleEn: 'Book Reading 5: Agreement Nuances, Preposition Geometry & Question Tags',
    titleHi: 'पुस्तक पाठ 5: Subject–Verb सहमति नियम, Preposition ज्यामिति एवं Question Tags',
    paragraphsEn: [
      'Beyond "either...or", subtle Subject–Verb agreement rules catch careless readers. When two subjects are linked by "as well as", "along with", "together with", "in addition to", or "with", the verb strictly agrees with the FIRST subject ("The captain, along with his players, IS practicing"). Notice the sharp contrast between "A number of" (meaning "many" → takes a PLURAL verb) and "The number of" (referring to a single numerical count → takes a SINGULAR verb: "The number of applicants IS rising"). Similarly, "Each", "Every", "Everyone", "Nobody", and "Many a" (followed by a singular noun!) always demand a singular verb.',
      'Visualizing Prepositions as geometry prevents errors: AT pinpoints an exact time/location (at 7 am, at the gate); ON sits on days, dates, and flat surfaces (on Monday, on 15 August, on the table); IN encloses months, years, centuries, and rooms (in July, in 2026, in the room). Use BETWEEN strictly for two entities (or reciprocal group relations) and AMONG for three or more; distinguish BESIDE ("next to") from BESIDES ("in addition to"); and pair correlative conjunctions accurately ("No sooner...than", "Hardly/Scarcely...when", "Lest...should"). Finally, master Question Tags in one breath: a positive statement takes a negative tag ("She sings well, doesn’t she?"), a negative statement takes a positive tag ("He didn’t come, did he?"), and "I am" uniquely takes "aren’t I?".',
    ],
    paragraphsHi: [
      'Subject–Verb Agreement के कुछ सूक्ष्म नियम परीक्षा में सीधे अंक दिलाते हैं। जब दो कर्ता "as well as", "along with", "together with" या "with" से जुड़े हों, तो क्रिया सदैव प्रथम कर्ता के अनुसार आती है ("The teacher, along with the students, IS present")। "A number of" (अनेक → बहुवचन क्रिया) और "The number of" (एक निश्चित संख्या → एकवचन क्रिया) के बीच का अंतर अत्यंत महत्वपूर्ण है। इसी तरह "Each", "Every", "Everyone", "Nobody" तथा "Many a + singular noun" के साथ सदैव एकवचन क्रिया लगती है।',
      'Prepositions को सरल नियम से समझें: AT निश्चित बिंदु/समय हेतु (at 7 am, at the station); ON दिन, तिथि व सतह हेतु (on Sunday, on 15 August, on the table); और IN माह, वर्ष व बंद स्थान हेतु (in May, in 2026, in the room)। दो के लिए BETWEEN व दो से अधिक के लिए AMONG; "बगल में" के लिए BESIDE और "के अतिरिक्त" के लिए BESIDES प्रयुक्त होता है। युग्म संयोजक सदैव सटीक जोड़े में लगाएँ: "No sooner...than", "Hardly/Scarcely...when" और "Lest...should" (Lest के बाद not नहीं आता!)। Question Tags में सकारात्मक वाक्य का नकारात्मक टैग ("She plays, doesn’t she?"), नकारात्मक का सकारात्मक टैग और "I am" का विशेष टैग "aren’t I?" होता है।',
    ],
    facts: [
      {
        hi: 'as well as / along with → प्रथम कर्ता के अनुसार क्रिया • The number of → एकवचन क्रिया।',
        en: 'as well as / along with → verb matches 1st subject · The number of → singular verb.',
      },
      {
        hi: 'युग्म संयोजक: No sooner…than • Hardly/Scarcely…when • Lest…should (no "not").',
        en: 'Correlative pairs: No sooner…than · Hardly/Scarcely…when · Lest…should (no "not").',
      },
      {
        hi: 'Question Tag अपवाद: "I am right, aren’t I?" (amn’t I नहीं)।',
        en: 'Question Tag exception: "I am right, aren’t I?" (positive → negative tag).',
      },
    ],
  },
];
