import { CetChapter } from './types';
import { mcq } from './helpers';

export const CHAPTER_3: CetChapter = {
  id: 3,
  code: 'CET-G-03',
  slug: 'indian-polity-rajasthan-administration',
  titleEn: 'Indian Polity & Rajasthan Administration',
  titleHi: 'भारतीय राजव्यवस्था एवं राजस्थान की प्रशासनिक व्यवस्था',
  weightageEn: '15–20 Questions (30–40 Marks)',
  weightageHi: '15–20 प्रश्न (30–40 अंक)',
  priority: 'High',
  overviewEn:
    'Constitutional framework, Preamble, Fundamental Rights, DPSP, Parliament, Supreme Court, along with Rajasthan Governor, Chief Minister, Council of Ministers, High Court, RPSC, State Finance Commission, and Panchayati Raj.',
  overviewHi:
    'संविधान निर्माण, प्रस्तावना, मौलिक अधिकार, नीति निदेशक तत्व, संसद, सर्वोच्च न्यायालय तथा राजस्थान के राज्यपाल, मुख्यमंत्री, उच्च न्यायालय, RPSC, राज्य वित्त आयोग एवं पंचायती राज व्यवस्था।',
  expectedMcqCount: 30,
  parts: [
    {
      id: 'ch3-p1',
      partLabelEn: 'Part 1',
      partLabelHi: 'भाग 1',
      titleEn: 'Constitution of India: Fundamental Rights, DPSP & Union',
      titleHi: 'भारतीय संविधान: मौलिक अधिकार, DPSP व संघीय व्यवस्था',
      summaryEn:
        'Quick revision of core constitutional articles, important amendments (42nd, 44th, 73rd, 74th, 86th, 101st, 106th), writs, and parliamentary procedures.',
      summaryHi:
        'प्रमुख अनुच्छेद, संविधान संशोधन (42वां, 44वां, 73वां, 74वां, 86वां, 101वां, 106वां), रिट अधिकार और संसदीय प्रक्रियाओं का त्वरित दोहराव।',
      keyPoints: [
        { en: 'Article 32 (Constitutional Remedies) was called the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar.', hi: 'डॉ. भीमराव अंबेडकर ने अनुच्छेद 32 को संविधान का "हृदय और आत्मा" कहा था।', pyqBadge: 'PYQ: CET / RAS' },
        { en: '42nd Amendment (1976) added Socialist, Secular, Integrity to Preamble and Fundamental Duties (Part IV-A, Art 51A).', hi: '42वें संशोधन (1976) द्वारा समाजवादी, पंथनिरपेक्ष, अखंडता शब्द व मौलिक कर्तव्य (भाग IV-A) जोड़े गए।', pyqBadge: 'PYQ: Patwari' },
        { en: '73rd Amendment (1992) gave constitutional status to Panchayati Raj (Part IX, 11th Schedule, 29 subjects).', hi: '73वें संशोधन (1992) से पंचायती राज को संवैधानिक दर्जा मिला (भाग IX, 11वीं अनुसूची, 29 विषय)।', pyqBadge: 'PYQ: VDO / CET' },
      ],
      tables: [
        {
          id: 'ch3-t1',
          titleEn: 'Must-Remember Constitutional Articles',
          titleHi: 'परीक्षा हेतु अत्यंत महत्वपूर्ण अनुच्छेद',
          headersEn: ['Article', 'Subject', 'Exam Pointer'],
          headersHi: ['अनुच्छेद', 'विषय', 'परीक्षा बिंदु'],
          pyqBadge: 'PYQ: RAS / CET',
          rows: [
            { en: ['Art 17 / Art 21A', 'Untouchability / Right to Education', '6–14 yrs free education (86th Amend.)'], hi: ['अनुच्छेद 17 / 21A', 'अस्पृश्यता अंत / शिक्षा का अधिकार', '6–14 वर्ष निःशुल्क शिक्षा (86वां संशोधन)'] },
            { en: ['Art 40 / Art 44', 'Gram Panchayat / UCC', 'DPSP Gandhian & Liberal principles'], hi: ['अनुच्छेद 40 / 44', 'ग्राम पंचायत / समान नागरिक संहिता', 'नीति निदेशक तत्व'] },
            { en: ['Art 153–161', 'Governor of State', 'Art 161: Pardoning power'], hi: ['अनुच्छेद 153–161', 'राज्यपाल', 'अनुच्छेद 161: क्षमादान शक्ति'] },
            { en: ['Art 213 / Art 123', 'Ordinance Power', 'Governor (213), President (123)'], hi: ['अनुच्छेद 213 / 123', 'अध्यादेश जारी करने की शक्ति', 'राज्यपाल (213), राष्ट्रपति (123)'] },
            { en: ['Art 315–323', 'UPSC & RPSC', 'Public Service Commissions'], hi: ['अनुच्छेद 315–323', 'UPSC एवं RPSC', 'लोक सेवा आयोग'] },
          ],
        },
      ],
    },
    {
      id: 'ch3-p2',
      partLabelEn: 'Part 2',
      partLabelHi: 'भाग 2',
      titleEn: 'Rajasthan Executive, Judiciary, RPSC & Panchayati Raj',
      titleHi: 'राजस्थान कार्यपालिका, न्यायपालिका, RPSC एवं पंचायती राज',
      summaryEn:
        'Rajasthan pioneered 3-tier Panchayati Raj on 2 Oct 1959 at Bagdari (Nagaur) under PM Jawaharlal Nehru. Track Rajasthan High Court (Jodhpur seat, Jaipur bench) and statutory commissions.',
      summaryHi:
        'राजस्थान ने 2 अक्टूबर 1959 को नागौर (बगदरी) से त्रि-स्तरीय पंचायती राज की शुरुआत की। राजस्थान उच्च न्यायालय (जोधपुर मुख्यपीठ, जयपुर खंडपीठ) व प्रमुख आयोग पढ़ें।',
      keyPoints: [
        { en: 'Rajasthan Legislative Assembly has 200 seats (No Legislative Council / unicameral).', hi: 'राजस्थान विधानसभा में 200 सीटें हैं (एकसदनीय विधायिका)।', pyqBadge: 'PYQ: CET 2024' },
        { en: 'Rajasthan Lok Sabha seats: 25; Rajya Sabha seats: 10.', hi: 'राजस्थान से लोकसभा की 25 और राज्यसभा की 10 सीटें हैं।', pyqBadge: 'PYQ: Patwari' },
        { en: 'State Human Rights Commission (RSHRC) and Lokayukta serve as key accountability institutions.', hi: 'राज्य मानवाधिकार आयोग एवं लोकायुक्त राज्य की प्रमुख जवाबदेही संस्थाएं हैं।', pyqBadge: 'PYQ: RAS Pre' },
      ],
      tables: [
        {
          id: 'ch3-t2',
          titleEn: 'Key Rajasthan Constitutional & Statutory Bodies',
          titleHi: 'राजस्थान की प्रमुख संवैधानिक व वैधानिक संस्थाएं',
          headersEn: ['Institution', 'Headquarters', 'Key Fact'],
          headersHi: ['संस्था', 'मुख्यालय', 'प्रमुख तथ्य'],
          rows: [
            { en: ['RPSC', 'Ajmer (Ghughra Ghati)', 'Founded Aug 1949; Art 315'], hi: ['RPSC', 'अजमेर (घूघरा घाटी)', 'स्थापना 1949; अनुच्छेद 315'] },
            { en: ['Rajasthan High Court', 'Jodhpur (Bench: Jaipur)', 'Established 29 Aug 1949'], hi: ['राजस्थान उच्च न्यायालय', 'जोधपुर (खंडपीठ: जयपुर)', 'स्थापना 29 अगस्त 1949'] },
            { en: ['State Election Commission', 'Jaipur', 'Art 243K; Local body polls'], hi: ['राज्य निर्वाचन आयोग', 'जयपुर', 'अनुच्छेद 243K; स्थानीय निकाय चुनाव'] },
            { en: ['State Finance Commission', 'Jaipur', 'Art 243I; Fiscal devolution'], hi: ['राज्य वित्त आयोग', 'जयपुर', 'अनुच्छेद 243I; निधि बंटवारा'] },
          ],
        },
      ],
    },
  ],
  mcqs: [
    mcq('c3-q1', 3, 'ch3-p1', 'Which article was described by Dr. B.R. Ambedkar as the "Heart and Soul of the Constitution"?', 'डॉ. बी.आर. अंबेडकर ने किस अनुच्छेद को संविधान का "हृदय और आत्मा" कहा?', ['Article 14', 'Article 19', 'Article 21', 'Article 32'], ['अनुच्छेद 14', 'अनुच्छेद 19', 'अनुच्छेद 21', 'अनुच्छेद 32'], 3, 'Article 32 guarantees the Right to Constitutional Remedies allowing citizens to move the Supreme Court via writs.', 'अनुच्छेद 32 संवैधानिक उपचारों का अधिकार देता है।', { pyqBadge: 'PYQ: CET / RAS', difficulty: 'Easy' }),
    mcq('c3-q2', 3, 'ch3-p1', 'Fundamental Duties (Part IV-A) were added to the Indian Constitution by which amendment?', 'मौलिक कर्तव्य (भाग IV-A) किस संविधान संशोधन द्वारा जोड़े गए?', ['40th', '42nd', '44th', '52nd'], ['40वां', '42वां', '44वां', '52वां'], 1, 'Added in 1976 via the 42nd Amendment Act on Swaran Singh Committee recommendations.', 'स्वर्ण सिंह समिति की सिफारिश पर 42वें संशोधन (1976) द्वारा जोड़े गए।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c3-q3', 3, 'ch3-p1', 'Which Constitutional Amendment removed the Right to Property from Fundamental Rights?', 'किस संशोधन ने संपत्ति के अधिकार को मौलिक अधिकारों से हटा दिया?', ['42nd', '44th', '61st', '73rd'], ['42वां', '44वां', '61वां', '73वां'], 1, '44th Amendment (1978) made Right to Property a legal right under Article 300A.', '44वें संशोधन (1978) द्वारा इसे अनुच्छेद 300A में कानूनी अधिकार बनाया गया।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Easy' }),
    mcq('c3-q4', 3, 'ch3-p1', 'Which writ asks a public authority "By what authority" do you hold this office?', 'कौन सी रिट किसी पदधारी से पूछती है "आप किस अधिकार से" पद धारण किए हुए हैं?', ['Habeas Corpus', 'Mandamus', 'Quo Warranto', 'Certiorari'], ['बंदी प्रत्यक्षीकरण', 'परमादेश', 'अधिकार पृच्छा', 'उत्प्रेषण'], 2, 'Quo Warranto prevents illegal usurpation of a public office.', 'अधिकार पृच्छा (Quo Warranto) अवैध रूप से पद ग्रहण करने के विरुद्ध जारी होती है।', { pyqBadge: 'PYQ: RAS / CET', difficulty: 'Moderate' }),
    mcq('c3-q5', 3, 'ch3-p1', 'How many subjects are listed in the 11th Schedule (Panchayati Raj)?', '11वीं अनुसूची (पंचायती राज) में कितने विषय शामिल हैं?', ['18', '22', '29', '33'], ['18', '22', '29', '33'], 2, 'The 11th Schedule contains 29 subjects for Panchayats; the 12th Schedule has 18 subjects for Municipalities.', '11वीं अनुसूची में 29 विषय और 12वीं अनुसूची में 18 विषय हैं।', { pyqBadge: 'PYQ: VDO / CET', difficulty: 'Easy' }),
    mcq('c3-q6', 3, 'ch3-p1', 'Under which Article can the President declare a Financial Emergency?', 'राष्ट्रपति किस अनुच्छेद के अंतर्गत वित्तीय आपातकाल घोषित कर सकते हैं?', ['Article 352', 'Article 356', 'Article 360', 'Article 368'], ['अनुच्छेद 352', 'अनुच्छेद 356', 'अनुच्छेद 360', 'अनुच्छेद 368'], 2, 'Art 352 = National, Art 356 = President’s Rule, Art 360 = Financial Emergency (never invoked in India).', 'अनुच्छेद 360 वित्तीय आपातकाल से संबंधित है (भारत में कभी लागू नहीं हुआ)।', { difficulty: 'Easy' }),
    mcq('c3-q7', 3, 'ch3-p1', 'Voting age was reduced from 21 to 18 years by which Constitutional Amendment?', 'मतदान की आयु 21 से घटाकर 18 वर्ष किस संशोधन द्वारा की गई?', ['52nd', '61st', '69th', '74th'], ['52वां', '61वां', '69वां', '74वां'], 1, 'The 61st Amendment Act, 1988 amended Article 326 to lower voting age to 18.', '61वें संविधान संशोधन (1988) द्वारा मतदान आयु 18 वर्ष की गई।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c3-q8', 3, 'ch3-p1', 'Which body decides whether a bill is a Money Bill in the Lok Sabha?', 'लोकसभा में कोई विधेयक धन विधेयक है या नहीं, इसका अंतिम निर्णय कौन करता है?', ['President', 'Finance Minister', 'Speaker of Lok Sabha', 'Prime Minister'], ['राष्ट्रपति', 'वित्त मंत्री', 'लोकसभा अध्यक्ष', 'प्रधानमंत्री'], 2, 'Under Article 110(3), the Speaker’s decision on a Money Bill is final.', 'अनुच्छेद 110(3) के अनुसार लोकसभा अध्यक्ष का निर्णय अंतिम होता है।', { difficulty: 'Easy' }),
    mcq('c3-q9', 3, 'ch3-p1', 'Article 44 of the Indian Constitution deals with:', 'संविधान का अनुच्छेद 44 किससे संबंधित है?', ['Village Panchayats', 'Uniform Civil Code', 'Free Legal Aid', 'Cow Protection'], ['ग्राम पंचायत', 'समान नागरिक संहिता (UCC)', 'निःशुल्क विधिक सहायता', 'गौ संरक्षण'], 1, 'Article 44 directs the State to endeavor to secure a Uniform Civil Code throughout India.', 'अनुच्छेद 44 राज्य को समान नागरिक संहिता लागू करने का प्रयास करने का निर्देश देता है।', { pyqBadge: 'PYQ: CET / RAS', difficulty: 'Easy' }),
    mcq('c3-q10', 3, 'ch3-p1', 'The 10th Schedule (Anti-Defection Law) was added by which amendment?', '10वीं अनुसूची (दलबदल विरोधी कानून) किस संशोधन द्वारा जोड़ी गई?', ['42nd', '52nd', '73rd', '91st'], ['42वां', '52वां', '73वां', '91वां'], 1, 'The 52nd Constitutional Amendment Act, 1985 introduced the Anti-Defection Law.', '52वें संशोधन (1985) द्वारा 10वीं अनुसूची जोड़ी गई।', { pyqBadge: 'PYQ: RAS', difficulty: 'Moderate' }),
    mcq('c3-q11', 3, 'ch3-p1', 'Joint sitting of Parliament (Article 108) is presided over by:', 'संसद की संयुक्त बैठक (अनुच्छेद 108) की अध्यक्षता कौन करता है?', ['President', 'Vice President', 'Speaker of Lok Sabha', 'Chief Justice of India'], ['राष्ट्रपति', 'उपराष्ट्रपति', 'लोकसभा अध्यक्ष', 'भारत के मुख्य न्यायाधीश'], 2, 'The President summons a joint sitting, and the Speaker of Lok Sabha presides over it.', 'बैठक राष्ट्रपति बुलाते हैं व अध्यक्षता लोकसभा अध्यक्ष करते हैं।', { difficulty: 'Easy' }),
    mcq('c3-q12', 3, 'ch3-p1', 'Right to Education (Article 21A) was inserted by which amendment?', 'शिक्षा का अधिकार (अनुच्छेद 21A) किस संशोधन द्वारा जोड़ा गया?', ['84th', '86th', '92nd', '97th'], ['84वां', '86वां', '92वां', '97वां'], 1, '86th Constitutional Amendment (2002) mandated free and compulsory education for children aged 6–14.', '86वें संशोधन (2002) ने 6–14 वर्ष के बच्चों को निःशुल्क शिक्षा का अधिकार दिया।', { pyqBadge: 'PYQ: REET / CET', difficulty: 'Easy' }),
    mcq('c3-q13', 3, 'ch3-p1', 'Who appoints the Attorney General of India under Article 76?', 'अनुच्छेद 76 के अंतर्गत भारत के महान्यायवादी की नियुक्ति कौन करता है?', ['Prime Minister', 'Chief Justice', 'President', 'Lok Sabha Speaker'], ['प्रधानमंत्री', 'मुख्य न्यायाधीश', 'राष्ट्रपति', 'लोकसभा अध्यक्ष'], 2, 'The Attorney General is the highest law officer of India, appointed by the President.', 'महान्यायवादी भारत का सर्वोच्च विधि अधिकारी है जिसकी नियुक्ति राष्ट्रपति करते हैं।', { difficulty: 'Easy' }),
    mcq('c3-q14', 3, 'ch3-p1', 'Which schedule lists the official languages recognized by the Constitution (currently 22)?', 'संविधान द्वारा मान्यता प्राप्त 22 भाषाओं का उल्लेख किस अनुसूची में है?', ['7th Schedule', '8th Schedule', '9th Schedule', '12th Schedule'], ['7वीं अनुसूची', '8वीं अनुसूची', '9वीं अनुसूची', '12वीं अनुसूची'], 1, 'The 8th Schedule currently includes 22 scheduled languages.', '8वीं अनुसूची में वर्तमान में 22 भाषाएं सूचीबद्ध हैं।', { difficulty: 'Easy' }),
    mcq('c3-q15', 3, 'ch3-p1', 'Which article provides for the GST Council in India?', 'भारत में GST परिषद का प्रावधान किस अनुच्छेद में है?', ['Art 269A', 'Art 279A', 'Art 280', 'Art 300A'], ['अनुच्छेद 269A', 'अनुच्छेद 279A', 'अनुच्छेद 280', 'अनुच्छेद 300A'], 1, 'Added by the 101st Amendment Act (2016), Article 279A establishes the GST Council.', '101वें संशोधन द्वारा अनुच्छेद 279A में GST परिषद गठित की गई।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Moderate' }),
    mcq('c3-q16', 3, 'ch3-p2', 'Where and when was India’s first three-tier Panchayati Raj system inaugurated?', 'भारत की पहली त्रि-स्तरीय पंचायती राज व्यवस्था कब व कहाँ शुरू हुई?', ['Jaipur, 1956', 'Nagaur (Bagdari), 2 Oct 1959', 'Ajmer, 1961', 'Udaipur, 1957'], ['जयपुर, 1956', 'नागौर (बगदरी), 2 अक्टूबर 1959', 'अजमेर, 1961', 'उदयपुर, 1957'], 1, 'PM Jawaharlal Nehru inaugurated Panchayati Raj at Bagdari village, Nagaur on 2 October 1959.', '2 अक्टूबर 1959 को बगदरी गांव (नागौर) में पं. नेहरू ने इसका शुभारंभ किया।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Easy' }),
    mcq('c3-q17', 3, 'ch3-p2', 'What is the total number of elected seats in the Rajasthan Legislative Assembly?', 'राजस्थान विधानसभा में कुल निर्वाचित सीटें कितनी हैं?', ['180', '200', '224', '250'], ['180', '200', '224', '250'], 1, 'Rajasthan has a unicameral assembly of 200 members (199 + 1 in rare bye-elections, fixed total 200).', 'राजस्थान विधानसभा की कुल निर्धारित सदस्य संख्या 200 है।', { pyqBadge: 'PYQ: CET 2024', difficulty: 'Easy' }),
    mcq('c3-q18', 3, 'ch3-p2', 'Under which Article can the Governor of Rajasthan promulgate an Ordinance?', 'राजस्थान के राज्यपाल किस अनुच्छेद के अंतर्गत अध्यादेश जारी कर सकते हैं?', ['Article 123', 'Article 161', 'Article 213', 'Article 226'], ['अनुच्छेद 123', 'अनुच्छेद 161', 'अनुच्छेद 213', 'अनुच्छेद 226'], 2, 'Article 213 empowers the Governor to promulgate ordinances when the State Legislature is not in session.', 'अनुच्छेद 213 राज्यपाल को अध्यादेश जारी करने की शक्ति देता है।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Easy' }),
    mcq('c3-q19', 3, 'ch3-p2', 'Where is the principal seat of the Rajasthan High Court located?', 'राजस्थान उच्च न्यायालय की मुख्यपीठ कहाँ स्थित है?', ['Jaipur', 'Jodhpur', 'Udaipur', 'Ajmer'], ['जयपुर', 'जोधपुर', 'उदयपुर', 'अजमेर'], 1, 'The principal seat is at Jodhpur, with a permanent bench at Jaipur (est. 1977).', 'मुख्यपीठ जोधपुर में तथा खंडपीठ जयपुर में स्थित है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c3-q20', 3, 'ch3-p2', 'Who was the first Governor of Rajasthan (after abolition of Rajpramukh post in 1956)?', 'राजस्थान के प्रथम राज्यपाल कौन थे?', ['Sawai Man Singh II', 'Gurumukh Nihal Singh', 'Dr. Sampurnanand', 'Hukam Singh'], ['सवाई मानसिंह द्वितीय', 'गुरुमुख निहाल सिंह', 'डॉ. संपूर्णानंद', 'हुकम सिंह'], 1, 'Gurumukh Nihal Singh took office on 1 November 1956 as the first Governor of Rajasthan.', '1 नवंबर 1956 को गुरुमुख निहाल सिंह राजस्थान के प्रथम राज्यपाल बने।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Easy' }),
    mcq('c3-q21', 3, 'ch3-p2', 'Who was the first woman Chief Minister of Rajasthan?', 'राजस्थान की प्रथम महिला मुख्यमंत्री कौन थीं?', ['Pratibha Patil', 'Vasundhara Raje', 'Kamla Beniwal', 'Yashoda Devi'], ['प्रतिभा पाटिल', 'वसुंधरा राजे', 'कमला बेनीवाल', 'यशोदा देवी'], 1, 'Vasundhara Raje became the first woman Chief Minister of Rajasthan in 2003.', 'वसुंधरा राजे 2003 में राजस्थान की प्रथम महिला मुख्यमंत्री बनीं।', { difficulty: 'Easy' }),
    mcq('c3-q22', 3, 'ch3-p2', 'Who is the administrative head of a state secretariat in Rajasthan?', 'राजस्थान राज्य सचिवालय का सर्वोच्च प्रशासनिक प्रमुख कौन होता है?', ['Governor', 'Chief Secretary', 'Home Minister', 'Advocate General'], ['राज्यपाल', 'मुख्य सचिव', 'गृह मंत्री', 'महाधिवक्ता'], 1, 'The Chief Secretary is the senior-most IAS officer heading the State Secretariat and civil services.', 'मुख्य सचिव राज्य सचिवालय और प्रशासनिक तंत्र के सर्वोच्च अधिकारी होते हैं।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Easy' }),
    mcq('c3-q23', 3, 'ch3-p2', 'The maximum limit of State Council of Ministers (including CM) as per 91st Amendment is:', '91वें संशोधन के अनुसार राज्य मंत्रिपरिषद की अधिकतम सदस्य संख्या कितनी हो सकती है?', ['10% of Assembly', '15% of Assembly (min 12)', '20% of Assembly', '25% of Assembly'], ['विधानसभा का 10%', 'विधानसभा का 15% (न्यूनतम 12)', 'विधानसभा का 20%', 'विधानसभा का 25%'], 1, 'For Rajasthan (200 seats), max ministers = 30 (including the Chief Minister).', 'राजस्थान (200 सीटें) में अधिकतम 30 मंत्री (मुख्यमंत्री सहित) हो सकते हैं।', { pyqBadge: 'PYQ: CET / RAS', difficulty: 'Moderate' }),
    mcq('c3-q24', 3, 'ch3-p2', 'Where is the headquarters of the Rajasthan Public Service Commission (RPSC)?', 'राजस्थान लोक सेवा आयोग (RPSC) का मुख्यालय कहाँ है?', ['Jaipur', 'Jodhpur', 'Ajmer', 'Bikaner'], ['जयपुर', 'जोधपुर', 'अजमेर', 'बीकानेर'], 2, 'RPSC is headquartered at Ghughra Ghati, Ajmer.', 'RPSC का मुख्यालय घूघरा घाटी, अजमेर में स्थित है।', { difficulty: 'Easy' }),
    mcq('c3-q25', 3, 'ch3-p2', 'How many Lok Sabha seats does Rajasthan send to Parliament?', 'राजस्थान से लोकसभा की कुल कितनी सीटें हैं?', ['20', '25', '28', '30'], ['20', '25', '28', '30'], 1, 'Rajasthan elects 25 Lok Sabha MPs and 10 Rajya Sabha MPs.', 'राजस्थान से 25 लोकसभा व 10 राज्यसभा सदस्य चुने जाते हैं।', { difficulty: 'Easy' }),
    mcq('c3-q26', 3, 'ch3-p2', 'Which committee recommended the three-tier Panchayati Raj system in India?', 'भारत में त्रि-स्तरीय पंचायती राज व्यवस्था की सिफारिश किस समिति ने की?', ['Ashok Mehta Committee', 'Balwant Rai Mehta Committee', 'L.M. Singhvi Committee', 'Sarkaria Commission'], ['अशोक मेहता समिति', 'बलवंत राय मेहता समिति', 'एल.एम. सिंघवी समिति', 'सरकारिया आयोग'], 1, 'Balwant Rai Mehta Committee (1957) recommended Gram Panchayat, Panchayat Samiti, and Zila Parishad.', 'बलवंत राय मेहता समिति (1957) ने त्रि-स्तरीय ढांचे की सिफारिश की।', { pyqBadge: 'PYQ: VDO', difficulty: 'Easy' }),
    mcq('c3-q27', 3, 'ch3-p2', 'What is the minimum age required to contest Gram Panchayat elections in Rajasthan?', 'ग्राम पंचायत चुनाव लड़ने हेतु न्यूनतम आयु सीमा क्या है?', ['18 years', '21 years', '25 years', '30 years'], ['18 वर्ष', '21 वर्ष', '25 वर्ष', '30 वर्ष'], 1, 'Minimum age is 21 years for Panchayati Raj/Municipal bodies, 25 for MLA/Lok Sabha, 30 for Rajya Sabha.', 'पंचायत/निकाय चुनाव हेतु न्यूनतम आयु 21 वर्ष है।', { difficulty: 'Easy' }),
    mcq('c3-q28', 3, 'ch3-p2', 'Who acts as the Chief Legal Advisor to the Government of Rajasthan?', 'राजस्थान सरकार का सर्वोच्च कानूनी सलाहकार कौन होता है?', ['Chief Justice', 'Advocate General', 'Lokayukta', 'Solicitor General'], ['मुख्य न्यायाधीश', 'महाधिवक्ता', 'लोकायुक्त', 'सॉलिसिटर जनरल'], 1, 'Under Article 165, the Advocate General is appointed by the Governor.', 'अनुच्छेद 165 के तहत महाधिवक्ता राज्य सरकार का प्रमुख विधिक सलाहकार है।', { pyqBadge: 'PYQ: CET', difficulty: 'Easy' }),
    mcq('c3-q29', 3, 'ch3-p2', 'Which article mandates the establishment of a State Finance Commission every 5 years?', 'प्रति 5 वर्ष में राज्य वित्त आयोग के गठन का प्रावधान किस अनुच्छेद में है?', ['Article 243I', 'Article 243K', 'Article 280', 'Article 315'], ['अनुच्छेद 243I', 'अनुच्छेद 243K', 'अनुच्छेद 280', 'अनुच्छेद 315'], 0, 'Article 243I mandates the State Finance Commission for Panchayats (243Y extends it to Municipalities).', 'अनुच्छेद 243I राज्य वित्त आयोग के गठन का प्रावधान करता है।', { pyqBadge: 'PYQ: RAS / CET', difficulty: 'Moderate' }),
    mcq('c3-q30', 3, 'ch3-p2', 'Who was the first Chief Minister of Rajasthan?', 'राजस्थान के प्रथम मनोनीत मुख्यमंत्री कौन थे?', ['Mohanlal Sukhadia', 'Heera Lal Shastri', 'Jai Narayan Vyas', 'Tika Ram Paliwal'], ['मोहनलाल सुखाड़िया', 'हीरालाल शास्त्री', 'जयनारायण व्यास', 'टीकाराम पालीवाल'], 1, 'Heera Lal Shastri was the first Chief Minister (1949); Tika Ram Paliwal was the first elected CM (1952).', 'हीरालाल शास्त्री प्रथम मनोनीत व टीकाराम पालीवाल प्रथम निर्वाचित मुख्यमंत्री थे।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
  ],
};
