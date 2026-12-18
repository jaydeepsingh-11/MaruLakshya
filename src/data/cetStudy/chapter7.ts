import { CetChapter } from './types';
import { mcq } from './helpers';

export const CHAPTER_7: CetChapter = {
  id: 7,
  code: 'CET-G-07',
  slug: 'general-hindi-english',
  titleEn: 'General Hindi & General English (12th Level)',
  titleHi: 'सामान्य हिंदी एवं सामान्य अंग्रेज़ी',
  weightageEn: '20–22 Questions (40–44 Marks)',
  weightageHi: '20–22 प्रश्न (40–44 अंक)',
  priority: 'Medium-High',
  overviewEn:
    'Core grammar rules across Hindi (संधि, समास, उपसर्ग-प्रत्यय, पर्यायवाची, विलोम, मुहावरे, शुद्ध वर्तनी) and English (Articles, Prepositions, Tenses, Active/Passive, Direct/Indirect, Synonyms/Antonyms, Idioms).',
  overviewHi:
    'सामान्य हिंदी (संधि, समास, उपसर्ग-प्रत्यय, पर्यायवाची, विलोम, मुहावरे, शब्द शुद्धि) एवं सामान्य अंग्रेज़ी (Articles, Prepositions, Tenses, Voice, Narration, Synonyms/Antonyms, Idioms)।',
  expectedMcqCount: 30,
  parts: [
    {
      id: 'ch7-p1',
      partLabelEn: 'Part 1',
      partLabelHi: 'भाग 1',
      titleEn: 'General Hindi: Sandhi, Samas, Shabd-Shuddhi & Muhavare',
      titleHi: 'सामान्य हिंदी: संधि, समास, शब्द-शुद्धि व मुहावरे',
      summaryEn:
        'High-yield Rajasthan RSSB Hindi patterns including स्वर/व्यंजन/विसर्ग संधि, 6 प्रमुख समास, युग्म शब्द और पारिभाषिक शब्दावली।',
      summaryHi:
        'स्वर/व्यंजन/विसर्ग संधि, 6 प्रमुख समास, शुद्ध वर्तनी, विलोम-पर्यायवाची और कार्यालयी शब्दावली के त्वरित नियम।',
      keyPoints: [
        { en: 'कवयित्री, उज्ज्वल, शृंगार, आशीर्वाद और पूजनीय are the most repeated Hindi spelling PYQs.', hi: 'कवयित्री, उज्ज्वल, शृंगार, आशीर्वाद और पूजनीय सर्वाधिक पूछे गए शब्द-शुद्धि प्रश्न हैं।', pyqBadge: 'PYQ: Patwari / CET' },
        { en: 'अव्ययीभाव (यथाशक्ति), तत्पुरुष (राजपुत्र), कर्मधारय (नीलकमल), द्विगु (पंचवटी), द्वंद्व (माता-पिता), बहुव्रीहि (पीतांबर)।', hi: 'समास पहचान ट्रिक: पहला पद संख्या = द्विगु; विशेष अर्थ = बहुव्रीहि; योजक/और = द्वंद्व।', pyqBadge: 'PYQ: CET / VDO' },
      ],
      tables: [
        {
          id: 'ch7-t1',
          titleEn: 'Top Repeated Sandhi Examples',
          titleHi: 'सर्वाधिक पूछे गए संधि उदाहरण',
          headersEn: ['Word', 'Split (विच्छेद)', 'Type'],
          headersHi: ['शब्द', 'संधि विच्छेद', 'प्रकार'],
          pyqBadge: 'PYQ: RSSB Hindi',
          rows: [
            { en: ['हिमालय', 'हिम + आलय', 'दीर्घ स्वर संधि'], hi: ['हिमालय', 'हिम + आलय', 'दीर्घ स्वर संधि'] },
            { en: ['पवन', 'पो + अन', 'अयादि स्वर संधि'], hi: ['पवन', 'पो + अन', 'अयादि स्वर संधि'] },
            { en: ['जगदीश', 'जगत् + ईश', 'व्यंजन संधि'], hi: ['जगदीश', 'जगत् + ईश', 'व्यंजन संधि'] },
            { en: ['नमस्ते', 'नमः + ते', 'विसर्ग संधि'], hi: ['नमस्ते', 'नमः + ते', 'विसर्ग संधि'] },
          ],
        },
      ],
    },
    {
      id: 'ch7-p2',
      partLabelEn: 'Part 2',
      partLabelHi: 'भाग 2',
      titleEn: 'General English: Grammar, Voice, Narration & Vocabulary',
      titleHi: 'सामान्य अंग्रेज़ी: व्याकरण, Voice, Narration व शब्दावली',
      summaryEn:
        'Focus on vowel-sound article rules ("an honest man", "a university"), fixed prepositions, Subject-Verb agreement, and One-word substitutions.',
      summaryHi:
        'उच्चारण आधारित Articles ("an honest man", "a university"), Prepositions, Subject-Verb Agreement, Voice और Narration के मुख्य नियम।',
      keyPoints: [
        { en: 'Use "an" before vowel SOUNDS (an hour, an MLA) and "a" before consonant SOUNDS (a European, a university).', hi: 'स्वर ध्वनि से पहले "an" (an hour, an MLA) व व्यंजन ध्वनि से पहले "a" (a university) का प्रयोग करें।', pyqBadge: 'PYQ: CET / Jr. Acct.' },
        { en: '"Prefer" takes "to" (not "than"); "Junior/Senior/Superior" take "to".', hi: 'Prefer, Junior, Senior, Superior के साथ सदैव "to" लगता है, "than" नहीं।', pyqBadge: 'PYQ: Patwari' },
      ],
      tables: [
        {
          id: 'ch7-t2',
          titleEn: 'High-Frequency Confusing Prepositions',
          titleHi: 'प्रमुख निश्चित Prepositions',
          headersEn: ['Expression', 'Correct Preposition', 'Example'],
          headersHi: ['वाक्यांश', 'सही Preposition', 'उदाहरण'],
          rows: [
            { en: ['Senior / Junior / Prefer', 'to', 'Tea is preferred to coffee.'], hi: ['Senior / Junior / Prefer', 'to', 'He is senior to me.'] },
            { en: ['Abide / Comply', 'by / with', 'Abide by the rules.'], hi: ['Abide / Comply', 'by / with', 'Comply with orders.'] },
            { en: ['Fond / Capable', 'of', 'Fond of reading.'], hi: ['Fond / Capable', 'of', 'Capable of winning.'] },
          ],
        },
      ],
    },
  ],
  mcqs: [
    mcq('c7-q1', 7, 'ch7-p1', 'सही संधि विच्छेद चुनें: "पवन"', 'सही संधि विच्छेद चुनें: "पवन"', ['प + वन', 'पो + अन', 'पौ + अन', 'पा + वन'], ['प + वन', 'पो + अन', 'पौ + अन', 'पा + वन'], 1, '"पवन" = पो + अन (अयादि संधि); "पावन" = पौ + अन।', '"पवन" में अयादि संधि है: पो + अन।', { pyqBadge: 'PYQ: CET / Patwari', difficulty: 'Easy' }),
    mcq('c7-q2', 7, 'ch7-p1', '"यथाशक्ति" में कौन सा समास है?', '"यथाशक्ति" में कौन सा समास है?', ['तत्पुरुष', 'अव्ययीभाव', 'द्विगु', 'द्वंद्व'], ['तत्पुरुष', 'अव्ययीभाव', 'द्विगु', 'द्वंद्व'], 1, 'पहला पद "यथा" अव्यय है, अतः अव्ययीभाव समास।', 'यथा + शक्ति (शक्ति के अनुसार) — अव्ययीभाव समास।', { pyqBadge: 'PYQ: VDO', difficulty: 'Easy' }),
    mcq('c7-q3', 7, 'ch7-p1', 'शुद्ध वर्तनी वाला शब्द चुनें:', 'शुद्ध वर्तनी वाला शब्द चुनें:', ['कवियत्री', 'कवयित्री', 'कवियित्री', 'कवयीत्री'], ['कवियत्री', 'कवयित्री', 'कवियित्री', 'कवयीत्री'], 1, 'शुद्ध स्त्रीलिंग रूप "कवयित्री" है।', 'सही शुद्ध शब्द "कवयित्री" होता है।', { pyqBadge: 'PYQ: Patwari / CET', difficulty: 'Easy' }),
    mcq('c7-q4', 7, 'ch7-p1', '"अति" उपसर्ग से बना शब्द कौन सा है?', '"अति" उपसर्ग से बना शब्द कौन सा है?', ['अत्याचार', 'अपमान', 'अभिमान', 'अवगुण'], ['अत्याचार', 'अपमान', 'अभिमान', 'अवगुण'], 0, 'अति + आचार = अत्याचार (यण् संधि)।', 'अति + आचार = अत्याचार।', { difficulty: 'Easy' }),
    mcq('c7-q5', 7, 'ch7-p1', '"आग बबूला होना" मुहावरे का सही अर्थ क्या है?', '"आग बबूला होना" मुहावरे का सही अर्थ क्या है?', ['डर जाना', 'अत्यधिक क्रोधित होना', 'खुश होना', 'भाग जाना'], ['डर जाना', 'अत्यधिक क्रोधित होना', 'खुश होना', 'भाग जाना'], 1, 'अति क्रोध में आना "आग बबूला होना" कहलाता है।', 'इसका अर्थ अत्यधिक क्रोधित होना है।', { difficulty: 'Easy' }),
    mcq('c7-q6', 7, 'ch7-p1', '"तिमिर" शब्द का सही विलोम है:', '"तिमिर" शब्द का सही विलोम है:', ['रात्रि', 'आलोक', 'अंधकार', 'छाया'], ['रात्रि', 'आलोक', 'अंधकार', 'छाया'], 1, 'तिमिर = अंधकार; इसका विलोम आलोक (प्रकाश) है।', 'तिमिर (अंधकार) का विलोम आलोक (प्रकाश) है।', { pyqBadge: 'PYQ: CET', difficulty: 'Easy' }),
    mcq('c7-q7', 7, 'ch7-p1', '"पंचवटी" में कौन सा समास है?', '"पंचवटी" में कौन सा समास है?', ['द्विगु', 'द्वंद्व', 'कर्मधारय', 'अव्ययीभाव'], ['द्विगु', 'द्वंद्व', 'कर्मधारय', 'अव्ययीभाव'], 0, 'पहला पद संख्यावाचक (पंच = पांच) होने से द्विगु समास।', 'पांच वटों का समाहार — द्विगु समास।', { difficulty: 'Easy' }),
    mcq('c7-q8', 7, 'ch7-p1', '"जलज" शब्द का पर्यायवाची निम्न में से कौन सा है?', '"जलज" शब्द का पर्यायवाची निम्न में से कौन सा है?', ['बादल', 'कमल', 'समुद्र', 'नदी'], ['बादल', 'कमल', 'समुद्र', 'नदी'], 1, 'जलज = कमल; जलद = बादल; जलधि = समुद्र।', 'जल में जन्म लेने वाला = कमल।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c7-q9', 7, 'ch7-p1', '"जिसकी कोई उपमा न हो" के लिए एक शब्द है:', '"जिसकी कोई उपमा न हो" के लिए एक शब्द है:', ['अनुपम', 'अतुलनीय', 'अद्वितीय', 'असाधारण'], ['अनुपम', 'अतुलनीय', 'अद्वितीय', 'असाधारण'], 0, 'उपमा रहित = अनुपम।', 'जिसकी उपमा न दी जा सके = अनुपम।', { difficulty: 'Easy' }),
    mcq('c7-q10', 7, 'ch7-p1', '"उज्ज्वल" का सही संधि विच्छेद है:', '"उज्ज्वल" का सही संधि विच्छेद है:', ['उत् + ज्वल', 'उद + ज्वल', 'उज + ज्वल', 'उत् + जल'], ['उत् + ज्वल', 'उद + ज्वल', 'उज + ज्वल', 'उत् + जल'], 0, 'व्यंजन संधि: उत् + ज्वल = उज्ज्वल (दोनों ज् आधे)।', 'उत् + ज्वल = उज्ज्वल।', { pyqBadge: 'PYQ: CET / RAS', difficulty: 'Moderate' }),
    mcq('c7-q11', 7, 'ch7-p1', '"Notification" का सही हिंदी पारिभाषिक शब्द है:', '"Notification" का सही हिंदी पारिभाषिक शब्द है:', ['परिपत्र', 'अधिसूचना', 'ज्ञापन', 'निविदा'], ['परिपत्र', 'अधिसूचना', 'ज्ञापन', 'निविदा'], 1, 'Circular = परिपत्र, Memo = ज्ञापन, Tender = निविदा, Notification = अधिसूचना।', 'सरकारी शब्दावली में Notification = अधिसूचना।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Easy' }),
    mcq('c7-q12', 7, 'ch7-p1', '"नीलकमल" में कौन सा समास है?', '"नीलकमल" में कौन सा समास है?', ['तत्पुरुष', 'कर्मधारय', 'द्विगु', 'बहुव्रीहि'], ['तत्पुरुष', 'कर्मधारय', 'द्विगु', 'बहुव्रीहि'], 1, 'विशेषण (नीला) + विशेष्य (कमल) ⇒ कर्मधारय समास।', 'नीला है जो कमल — कर्मधारय समास।', { difficulty: 'Easy' }),
    mcq('c7-q13', 7, 'ch7-p1', '"कनिष्ठ" शब्द का विलोम क्या है?', '"कनिष्ठ" शब्द का विलोम क्या है?', ['लघु', 'ज्येष्ठ', 'निम्न', 'सूक्ष्म'], ['लघु', 'ज्येष्ठ', 'निम्न', 'सूक्ष्म'], 1, 'कनिष्ठ (छोटा) का विलोम ज्येष्ठ (बड़ा) है।', 'कनिष्ठ का सही विलोम ज्येष्ठ है।', { difficulty: 'Easy' }),
    mcq('c7-q14', 7, 'ch7-p1', '"ईद का चाँद होना" का अर्थ है:', '"ईद का चाँद होना" का अर्थ है:', ['बहुत सुंदर होना', 'बहुत दिनों बाद दिखना', 'नाराज होना', 'सफल होना'], ['बहुत सुंदर होना', 'बहुत दिनों बाद दिखना', 'नाराज होना', 'सफल होना'], 1, 'दुर्लभ दर्शन या बहुत समय बाद दिखाई देना।', 'इसका अर्थ बहुत दिनों बाद दिखाई देना है।', { difficulty: 'Easy' }),
    mcq('c7-q15', 7, 'ch7-p1', '"नमस्ते" किस संधि का उदाहरण है?', '"नमस्ते" किस संधि का उदाहरण है?', ['स्वर संधि', 'व्यंजन संधि', 'विसर्ग संधि', 'गुण संधि'], ['स्वर संधि', 'व्यंजन संधि', 'विसर्ग संधि', 'गुण संधि'], 2, 'नमः + ते = नमस्ते (विसर्ग का स् में परिवर्तन)।', 'नमः + ते = नमस्ते (विसर्ग संधि)।', { difficulty: 'Easy' }),
    mcq('c7-q16', 7, 'ch7-p2', 'Choose the correct article: "He is ___ honest officer."', 'सही Article चुनें: "He is ___ honest officer."', ['a', 'an', 'the', 'no article'], ['a', 'an', 'the', 'no article'], 1, '"Honest" begins with a vowel sound (/ɒ/), so "an" is correct.', '"Honest" में h मूक रहता है, स्वर ध्वनि से पूर्व "an" आता है।', { pyqBadge: 'PYQ: CET / Jr. Acct.', difficulty: 'Easy' }),
    mcq('c7-q17', 7, 'ch7-p2', 'Fill in the blank: "She prefers tea ___ coffee."', 'रिक्त स्थान भरें: "She prefers tea ___ coffee."', ['than', 'over', 'to', 'from'], ['than', 'over', 'to', 'from'], 2, '"Prefer" is grammatically followed by the preposition "to".', '"Prefer" के साथ सदैव "to" प्रयुक्त होता है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c7-q18', 7, 'ch7-p2', 'Choose the correct passive voice: "He wrote a letter."', 'सही Passive Voice चुनें: "He wrote a letter."', ['A letter is written by him.', 'A letter was written by him.', 'A letter had been written by him.', 'A letter wrote by him.'], ['A letter is written by him.', 'A letter was written by him.', 'A letter had been written by him.', 'A letter wrote by him.'], 1, 'Simple Past active (wrote) converts to was/were + V3 (was written).', 'Simple Past वाक्य का Passive "was written" होता है।', { difficulty: 'Easy' }),
    mcq('c7-q19', 7, 'ch7-p2', 'Synonym of "ABUNDANT":', '"ABUNDANT" का समानार्थी शब्द है:', ['Scarce', 'Plentiful', 'Tiny', 'Rare'], ['Scarce', 'Plentiful', 'Tiny', 'Rare'], 1, 'Abundant means existing in large quantities (Plentiful).', 'Abundant का अर्थ प्रचुर/अधिक (Plentiful) होता है।', { difficulty: 'Easy' }),
    mcq('c7-q20', 7, 'ch7-p2', 'Antonym of "ANCIENT":', '"ANCIENT" का विलोम शब्द है:', ['Old', 'Modern', 'Historic', 'Past'], ['Old', 'Modern', 'Historic', 'Past'], 1, 'Ancient (very old) contrasts directly with Modern.', 'Ancient (प्राचीन) का विलोम Modern (आधुनिक) है।', { difficulty: 'Easy' }),
    mcq('c7-q21', 7, 'ch7-p2', 'Choose the correct article: "___ university is opening near our town."', 'सही Article चुनें: "___ university is opening near our town."', ['A', 'An', 'The', 'No article'], ['A', 'An', 'The', 'No article'], 0, '"University" begins with a consonant /j/ ("yoo") sound ⇒ "A".', '"University" की ध्वनि व्यंजन ("यू") है अतः "A" आएगा।', { pyqBadge: 'PYQ: CET', difficulty: 'Easy' }),
    mcq('c7-q22', 7, 'ch7-p2', 'One-word substitution: "A person who knows many languages"', 'एक शब्द: "A person who knows many languages"', ['Bilingual', 'Polyglot', 'Linguist', 'Orator'], ['Bilingual', 'Polyglot', 'Linguist', 'Orator'], 1, 'A Polyglot speaks/writes several languages fluently.', 'अनेक भाषाएं जानने वाला व्यक्ति Polyglot कहलाता है।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Moderate' }),
    mcq('c7-q23', 7, 'ch7-p2', 'Idiom meaning: "Once in a blue moon"', 'मुहावरे का अर्थ: "Once in a blue moon"', ['Every night', 'Very rarely', 'Very quickly', 'Always'], ['Every night', 'Very rarely', 'Very quickly', 'Always'], 1, '"Once in a blue moon" means an event occurring very infrequently.', 'इसका अर्थ "बहुत दुर्लभ रूप से / कभी-कभार" है।', { difficulty: 'Easy' }),
    mcq('c7-q24', 7, 'ch7-p2', 'Fill in the blank: "Neither Ram nor his friends ___ present."', 'सही क्रिया भरें: "Neither Ram nor his friends ___ present."', ['is', 'was', 'were', 'has'], ['is', 'was', 'were', 'has'], 2, 'With "neither...nor", the verb agrees with the nearest subject ("friends" → plural "were").', 'Neither...nor में क्रिया निकटतम कर्ता ("friends") के अनुसार बहुवचन होती है।', { pyqBadge: 'PYQ: Patwari / CET', difficulty: 'Moderate' }),
    mcq('c7-q25', 7, 'ch7-p2', 'Indirect speech: He said, "I am busy today."', 'Indirect speech चुनें: He said, "I am busy today."', ['He said that he is busy today.', 'He said that he was busy that day.', 'He says that he was busy today.', 'He said he busy that day.'], ['He said that he is busy today.', 'He said that he was busy that day.', 'He says that he was busy today.', 'He said he busy that day.'], 1, 'Reporting verb in past shifts "am" → "was" and "today" → "that day".', 'Past reporting verb होने पर "am"→"was" और "today"→"that day" होता है।', { difficulty: 'Easy' }),
    mcq('c7-q26', 7, 'ch7-p2', 'Choose the correctly spelt word:', 'सही वर्तनी वाला अंग्रेज़ी शब्द चुनें:', ['Accomodation', 'Accommodation', 'Acommodation', 'Accommodasion'], ['Accomodation', 'Accommodation', 'Acommodation', 'Accommodasion'], 1, '"Accommodation" contains double "c" and double "m".', 'Accommodation में दो c और दो m होते हैं।', { pyqBadge: 'PYQ: CET', difficulty: 'Easy' }),
    mcq('c7-q27', 7, 'ch7-p2', 'Fill in the preposition: "We must abide ___ the traffic rules."', 'सही Preposition: "We must abide ___ the traffic rules."', ['with', 'to', 'by', 'on'], ['with', 'to', 'by', 'on'], 2, 'The fixed phrasal verb is "abide by".', '"Abide" के साथ सदैव "by" लगता है।', { difficulty: 'Easy' }),
    mcq('c7-q28', 7, 'ch7-p2', 'Choose the antonym of "OPTIMISTIC":', '"OPTIMISTIC" का विलोम शब्द है:', ['Hopeful', 'Cheerful', 'Pessimistic', 'Bright'], ['Hopeful', 'Cheerful', 'Pessimistic', 'Bright'], 2, 'Optimistic (hopeful) ↔ Pessimistic (expecting the worst).', 'आशावादी (Optimistic) का विलोम निराशावादी (Pessimistic) है।', { difficulty: 'Easy' }),
    mcq('c7-q29', 7, 'ch7-p2', 'Fill in the blank: "She has been living in Jaipur ___ 2020."', 'सही शब्द: "She has been living in Jaipur ___ 2020."', ['for', 'since', 'from', 'by'], ['for', 'since', 'from', 'by'], 1, 'Use "since" for a point in time (2020) and "for" for duration (five years).', 'निश्चित बिंदु (2020) हेतु "since" और अवधि हेतु "for" प्रयुक्त होता है।', { difficulty: 'Easy' }),
    mcq('c7-q30', 7, 'ch7-p2', 'Official term: "Circular" means in Hindi:', 'आधिकारिक शब्दावली में "Circular" का हिंदी अर्थ है:', ['अधिसूचना', 'परिपत्र', 'अनुस्मारक', 'संकल्प'], ['अधिसूचना', 'परिपत्र', 'अनुस्मारक', 'संकल्प'], 1, 'Circular = परिपत्र; Reminder = अनुस्मारक; Resolution = संकल्प।', 'Circular का सही हिंदी अर्थ परिपत्र है।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Easy' }),
  ],
};
