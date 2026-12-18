import { CetChapter } from './types';
import { mcq } from './helpers';

export const CHAPTER_9: CetChapter = {
  id: 9,
  code: 'CET-G-09',
  slug: 'current-affairs-framework',
  titleEn: 'Current Affairs Framework (Static + Dynamic)',
  titleHi: 'समसामयिकी संरचना (स्थैतिक + गतिशील)',
  weightageEn: '10–15 Questions (20–30 Marks)',
  weightageHi: '10–15 प्रश्न (20–30 अंक)',
  priority: 'High',
  overviewEn:
    'Focused Rajasthan & National current affairs blueprint combining high-yield static anchors (summits, schemes, awards, sports venues) with dynamic 2025–2026 updates for RSSB CET Graduate Level.',
  overviewHi:
    'राजस्थान व राष्ट्रीय समसामयिकी की स्मार्ट तैयारी हेतु प्रमुख योजनाएं, सैन्य अभ्यास, पुरस्कार, खेल आयोजन, सूचकांक और 2025–2026 के महत्वपूर्ण घटनाक्रम।',
  expectedMcqCount: 15,
  parts: [
    {
      id: 'ch9-p1',
      partLabelEn: 'Static + Dynamic',
      partLabelHi: 'स्थैतिक + गतिशील',
      titleEn: 'Rajasthan Flagship Initiatives, National Schemes & Global Events',
      titleHi: 'राजस्थान प्रमुख पहल, राष्ट्रीय योजनाएं व प्रमुख आयोजन',
      summaryEn:
        'Connect static institutional facts (headquarters, nodal ministries, founding years) with recurring 2025–2026 current affairs themes tested by RSSB.',
      summaryHi:
        'स्थैतिक संस्थागत तथ्यों (मुख्यालय, मंत्रालय, स्थापना वर्ष) को 2025–2026 के समसामयिक मुद्दों से जोड़कर याद रखें।',
      keyPoints: [
        {
          en: 'Rising Rajasthan Global Investment Summit (Jaipur, Dec 2024) anchored MoUs across Renewable Energy, Mining, Tourism, and ESDM.',
          hi: 'राइजिंग राजस्थान ग्लोबल इन्वेस्टमेंट समिट (जयपुर, दिसंबर 2024) में नवीकरणीय ऊर्जा, खनन व पर्यटन में बड़े MoU हुए।',
          pyqBadge: 'PYQ: RSSB Trend',
        },
        {
          en: 'ERCP (Ram Jal Setu Link Project) covers 17–21 eastern Rajasthan districts to improve drinking water & irrigation via Chambal basin links.',
          hi: 'ERCP (राम जल सेतु लिंक परियोजना) पूर्वी राजस्थान के जिलों को पेयजल व सिंचाई उपलब्ध कराने हेतु महत्वपूर्ण अंतर-बेसिन परियोजना है।',
          pyqBadge: 'PYQ: CET / RAS',
        },
        {
          en: 'Rajasthan targets leading solar capacity (Bhadla Solar Park, Jodhpur ~2,245 MW) and hosts major desert military exercises (Dharma Guardian, Cyclone, Yudh Abhyas).',
          hi: 'राजस्थान सौर ऊर्जा में देश में अग्रणी है (भड़ला सोलर पार्क ~2,245 MW) तथा धर्म गार्जियन, साइक्लोन जैसे प्रमुख सैन्य अभ्यास यहाँ होते हैं।',
        },
        {
          en: 'Track constitutional bodies, NITI Aayog reports, Padma Awards (Rajasthan recipients), Khelo India University Games, and Union/State Budget 2025–26 key allocations.',
          hi: 'नीति आयोग सूचकांक, पद्म पुरस्कार (राजस्थान के विजेता), खेलो इंडिया गेम्स और केंद्र/राज्य बजट 2025–26 के मुख्य आवंटन अवश्य दोहराएं।',
        },
      ],
      tables: [
        {
          id: 'ch9-t1',
          titleEn: 'High-Yield Current Affairs Pillars for CET 2026',
          titleHi: 'CET 2026 हेतु समसामयिकी के प्रमुख स्तंभ',
          headersEn: ['Pillar', 'Static Anchor', 'Dynamic Focus (2025–26)'],
          headersHi: ['स्तंभ', 'स्थैतिक आधार', 'गतिशील फोकस (2025–26)'],
          pyqBadge: 'PYQ: CET Grad',
          rows: [
            { en: ['Water & Infra', 'Indira Gandhi Canal / Chambal', 'Ram Jal Setu Link (ERCP), Expressways'], hi: ['जल एवं अवसंरचना', 'इंदिरा गांधी नहर / चंबल', 'राम जल सेतु लिंक (ERCP), एक्सप्रेसवे'] },
            { en: ['Clean Energy', 'Bhadla & Nokh Solar Parks', 'Green Hydrogen & Pumped Hydro Policy'], hi: ['स्वच्छ ऊर्जा', 'भड़ला व नोख सोलर पार्क', 'ग्रीन हाइड्रोजन व सोलर नीति'] },
            { en: ['Awards & Persons', 'Padma / Sahitya Akademi', 'Rajasthan winners & new Governors/CJI'], hi: ['पुरस्कार व व्यक्तित्व', 'पद्म / साहित्य अकादमी', 'राजस्थान के विजेता व प्रमुख नियुक्तियां'] },
            { en: ['Sports & Defence', 'Mahajan Field Firing Range', 'Asian/Olympic qualifiers & joint exercises'], hi: ['खेल व रक्षा', 'महाजन फील्ड फायरिंग रेंज', 'संयुक्त सैन्य अभ्यास व राष्ट्रीय खेल'] },
          ],
        },
      ],
    },
  ],
  mcqs: [
    mcq('c9-q1', 9, 'ch9-p1', 'Where was the Rising Rajasthan Global Investment Summit held in December 2024?', 'राइजिंग राजस्थान ग्लोबल इन्वेस्टमेंट समिट दिसंबर 2024 कहाँ आयोजित हुआ?', ['Jodhpur', 'Udaipur', 'Jaipur', 'Kota'], ['जोधपुर', 'उदयपुर', 'जयपुर', 'कोटा'], 2, 'The Rising Rajasthan Global Investment Summit was hosted at JECC, Jaipur from 9–11 December 2024.', 'यह समिट 9–11 दिसंबर 2024 को JECC, जयपुर में आयोजित हुआ।', { pyqBadge: 'PYQ: RSSB Trend', difficulty: 'Easy' }),
    mcq('c9-q2', 9, 'ch9-p1', 'Which world-class solar park in Rajasthan is located in Phalodi/Jodhpur region with ~2,245 MW capacity?', 'लगभग 2,245 MW क्षमता वाला भड़ला सोलर पार्क राजस्थान के किस क्षेत्र में स्थित है?', ['Jaisalmer', 'Phalodi / Jodhpur', 'Barmer', 'Bikaner'], ['जैसलमेर', 'फलोदी / जोधपुर', 'बाड़मेर', 'बीकानेर'], 1, 'Bhadla Solar Park is one of the largest solar parks globally, situated in the Phalodi (erstwhile Jodhpur) desert region.', 'भड़ला सोलर पार्क विश्व के सबसे बड़े सोलर पार्कों में से एक है, जो फलोदी (पूर्व जोधपुर) में स्थित है।', { pyqBadge: 'PYQ: CET / RAS', difficulty: 'Easy' }),
    mcq('c9-q3', 9, 'ch9-p1', 'Modified PKC-ERCP link project (Ram Jal Setu Link Project) connects Rajasthan with which neighboring state?', 'संशोधित PKC-ERCP (राम जल सेतु लिंक परियोजना) राजस्थान को किस पड़ोसी राज्य से जोड़ती है?', ['Gujarat', 'Haryana', 'Madhya Pradesh', 'Punjab'], ['गुजरात', 'हरियाणा', 'मध्य प्रदेश', 'पंजाब'], 2, 'The Parbati-Kalisindh-Chambal–ERCP link is an interstate water-sharing initiative between Rajasthan and Madhya Pradesh.', 'पार्वती-कालीसिंध-चंबल–ERCP लिंक राजस्थान और मध्य प्रदेश के मध्य अंतर-राज्यीय जल परियोजना है।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Easy' }),
    mcq('c9-q4', 9, 'ch9-p1', 'Mahajan Field Firing Range, frequently in news for joint military exercises, is in which district?', 'संयुक्त सैन्य अभ्यासों के लिए चर्चित महाजन फील्ड फायरिंग रेंज किस जिले में स्थित है?', ['Jaisalmer', 'Bikaner', 'Sri Ganganagar', 'Barmer'], ['जैसलमेर', 'बीकानेर', 'श्रीगंगानगर', 'बाड़मेर'], 1, 'Mahajan Field Firing Range is located in Bikaner district and hosts exercises such as Dharma Guardian and Yudh Abhyas.', 'महाजन फील्ड फायरिंग रेंज बीकानेर जिले में स्थित है।', { pyqBadge: 'PYQ: CET', difficulty: 'Easy' }),
    mcq('c9-q5', 9, 'ch9-p1', 'What is the maximum annual health insurance coverage limit announced under Ayushman Arogya Yojana in Rajasthan?', 'राजस्थान में मुख्यमंत्री आयुष्मान आरोग्य योजना के अंतर्गत अधिकतम वार्षिक स्वास्थ्य बीमा सीमा क्या है?', ['₹5 Lakh', '₹10 Lakh', '₹25 Lakh', '₹50 Lakh'], ['₹5 लाख', '₹10 लाख', '₹25 लाख', '₹50 लाख'], 2, 'The Mukhyamantri Ayushman Arogya Yojana provides cashless health coverage up to ₹25 lakh per family per year.', 'मुख्यमंत्री आयुष्मान आरोग्य योजना के तहत प्रति परिवार ₹25 लाख तक का कैशलेस बीमा उपलब्ध है।', { pyqBadge: 'PYQ: RSSB Trend', difficulty: 'Easy' }),
    mcq('c9-q6', 9, 'ch9-p1', 'Which body publishes the SDG India Index evaluating states including Rajasthan?', 'राजस्थान सहित सभी राज्यों का SDG India Index कौन सी संस्था जारी करती है?', ['RBI', 'NITI Aayog', 'Finance Commission', 'ISRO'], ['RBI', 'नीति आयोग', 'वित्त आयोग', 'ISRO'], 1, 'NITI Aayog releases the SDG India Index tracking progress on UN Sustainable Development Goals across states and UTs.', 'नीति आयोग राज्यों व केंद्र शासित प्रदेशों की प्रगति मापने हेतु SDG India Index जारी करता है।', { pyqBadge: 'PYQ: RAS / CET', difficulty: 'Easy' }),
    mcq('c9-q7', 9, 'ch9-p1', 'Lakhpati Didi initiative is primarily linked with which grassroots group?', 'लखपति दीदी पहल मुख्य रूप से किस समूह से जुड़ी हुई है?', ['Startups in IITs', 'Women Self-Help Groups (SHGs)', 'Retired Soldiers', 'Exporters'], ['IIT स्टार्टअप्स', 'महिला स्वयं सहायता समूह (SHG)', 'सेवानिवृत्त सैनिक', 'निर्यातक'], 1, 'Lakhpati Didi promotes annual household incomes above ₹1 lakh for women in Self-Help Groups under DAY-NRLM.', 'लखपति दीदी योजना महिला स्वयं सहायता समूहों की महिलाओं की वार्षिक आय ₹1 लाख से अधिक करने हेतु है।', { difficulty: 'Easy' }),
    mcq('c9-q8', 9, 'ch9-p1', 'Where is Rajasthan’s first dedicated FinTech Digital University (Rajiv Gandhi FinTech) located?', 'राजस्थान का फिनटेक डिजिटल विश्वविद्यालय कहाँ स्थापित किया जा रहा है?', ['Jaipur', 'Jodhpur', 'Udaipur', 'Ajmer'], ['जयपुर', 'जोधपुर', 'उदयपुर', 'अजमेर'], 1, 'The FinTech Digital University is located in Jodhpur, complementing the state’s growing digital tech ecosystem.', 'फिनटेक डिजिटल विश्वविद्यालय जोधपुर में स्थित है।', { difficulty: 'Moderate' }),
    mcq('c9-q9', 9, 'ch9-p1', 'Joint Military Exercise "Dharma Guardian" is conducted between India and which country?', 'संयुक्त सैन्य अभ्यास "धर्म गार्जियन" भारत और किस देश के बीच होता है?', ['USA', 'France', 'Japan', 'Australia'], ['अमेरिका', 'फ्रांस', 'जापान', 'ऑस्ट्रेलिया'], 2, 'Dharma Guardian is the annual India–Japan joint military exercise, frequently hosted in Rajasthan.', 'धर्म गार्जियन भारत और जापान की सेनाओं के बीच वार्षिक संयुक्त अभ्यास है।', { pyqBadge: 'PYQ: CET / SI', difficulty: 'Easy' }),
    mcq('c9-q10', 9, 'ch9-p1', 'Which city hosts the prestigious Jaipur Literature Festival (JLF)?', 'प्रतिष्ठित जयपुर लिटरेचर फेस्टिवल (JLF) किस शहर में आयोजित होता है?', ['Udaipur', 'Jaipur', 'Bikaner', 'Pushkar'], ['उदयपुर', 'जयपुर', 'बीकानेर', 'पुष्कर'], 1, 'Jaipur Literature Festival is held annually in Jaipur and is one of the world’s largest free literary gatherings.', 'जयपुर लिटरेचर फेस्टिवल प्रतिवर्ष जयपुर में आयोजित विश्व के प्रमुख साहित्य महोत्सवों में से एक है।', { difficulty: 'Easy' }),
    mcq('c9-q11', 9, 'ch9-p1', 'Which Tiger Reserve in Rajasthan was notified in 2022–23 in the Karauli–Dholpur region?', 'करौली–धौलपुर क्षेत्र में अधिसूचित राजस्थान का 5वां टाइगर रिजर्व कौन सा है?', ['Ramgarh Vishdhari', 'Dholpur-Karauli', 'Kumbhalgarh', 'Sita Mata'], ['रामगढ़ विषधारी', 'धौलपुर-करौली', 'कुंभलगढ़', 'सीतामाता'], 1, 'Dholpur–Karauli Tiger Reserve became Rajasthan’s 5th tiger reserve, after Ranthambore, Sariska, Mukundra Hills, and Ramgarh Vishdhari.', 'धौलपुर-करौली टाइगर रिजर्व राजस्थान का 5वां टाइगर रिजर्व है।', { pyqBadge: 'PYQ: CET / VDO', difficulty: 'Moderate' }),
    mcq('c9-q12', 9, 'ch9-p1', 'Which Indian constitutional amendment granted reservation for women in Lok Sabha and State Assemblies (Nari Shakti Vandan Adhiniyam)?', 'नारी शक्ति वंदन अधिनियम (महिला आरक्षण) किस संविधान संशोधन द्वारा पारित किया गया?', ['104th', '105th', '106th', '108th'], ['104वां', '105वां', '106वां', '108वां'], 2, 'The 106th Constitutional Amendment Act, 2023 provides 33% reservation for women in Lok Sabha and State Legislative Assemblies.', '106वें संविधान संशोधन अधिनियम, 2023 द्वारा लोकसभा व राज्य विधानसभाओं में महिलाओं को 33% आरक्षण का प्रावधान किया गया।', { pyqBadge: 'PYQ: RAS / CET', difficulty: 'Moderate' }),
    mcq('c9-q13', 9, 'ch9-p1', 'Which portal is used by Rajasthan aspirants for One-Time Registration (OTR) and RSSB/RPSC exam applications?', 'राजस्थान के अभ्यर्थी OTR और RSSB/RPSC परीक्षा आवेदन हेतु किस पोर्टल का उपयोग करते हैं?', ['Digilocker', 'SSO Rajasthan', 'UMANG', 'e-Mitra Plus Only'], ['डिजिलॉकर', 'SSO राजस्थान', 'UMANG', 'केवल ई-मित्र प्लस'], 1, 'Rajasthan’s Single Sign-On (SSO) portal hosts the Recruitment Portal for OTR and admit cards.', 'राजस्थान SSO पोर्टल के माध्यम से OTR, परीक्षा आवेदन व प्रवेश पत्र जारी किए जाते हैं।', { difficulty: 'Easy' }),
    mcq('c9-q14', 9, 'ch9-p1', 'Avani Lekhara, gold medalist at the Paralympics from Rajasthan, competes in which sport?', 'राजस्थान की पैरालंपिक स्वर्ण पदक विजेता अवनि लेखरा किस खेल से संबंधित हैं?', ['Archery', 'Para Shooting', 'Javelin Throw', 'Badminton'], ['तीरंदाजी', 'पैरा शूटिंग', 'भाला फेंक', 'बैडमिंटन'], 1, 'Avani Lekhara (Jaipur) won historic Paralympic gold medals in Women’s 10m Air Rifle Standing SH1.', 'जयपुर की अवनि लेखरा ने पैरालंपिक में पैरा शूटिंग (10 मी. एयर राइफल) में ऐतिहासिक स्वर्ण पदक जीते हैं।', { pyqBadge: 'PYQ: CET / Patwari', difficulty: 'Easy' }),
    mcq('c9-q15', 9, 'ch9-p1', 'Which national initiative aims to make solar rooftop systems affordable for 1 crore households?', '1 करोड़ घरों पर रूफटॉप सोलर लगाने हेतु कौन सी राष्ट्रीय योजना शुरू की गई?', ['PM-KUSUM', 'PM Surya Ghar: Muft Bijli Yojana', 'UJALA', 'SAUBHAGYA'], ['PM-कुसुम', 'PM सूर्य घर: मुफ्त बिजली योजना', 'उजाला', 'सौभाग्य'], 1, 'PM Surya Ghar: Muft Bijli Yojana targets rooftop solar installation with subsidies and up to 300 units free electricity per month.', 'PM सूर्य घर: मुफ्त बिजली योजना के अंतर्गत रूफटॉप सोलर पर सब्सिडी व 300 यूनिट तक मुफ्त बिजली का लक्ष्य है।', { pyqBadge: 'PYQ: RSSB Trend', difficulty: 'Easy' }),
  ],
};
