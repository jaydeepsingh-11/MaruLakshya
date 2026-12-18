import { CetChapterDeepData } from '../types';
import { CH3_BOOK_PROSE_CHAPTERS } from './ch3Volumes/bookProseChapters';
import { CH3_VOL1_UNION_PARLIAMENT } from './ch3Volumes/vol1UnionParliament';
import { CH3_VOL2_AMENDMENTS_JUDICIARY } from './ch3Volumes/vol2AmendmentsJudiciary';
import { CH3_VOL3_RAJASTHAN_POLITY_LOCAL_GOV } from './ch3Volumes/vol3RajasthanPolityLocalGov';

export const CH3_DEEP: CetChapterDeepData = {
  chapterId: 3,
  lastVerifiedDate: '2026-12-18',
  verifiedSources: [
    'Constitution of India — Legislative Department, Ministry of Law & Justice (Official Bare Act)',
    'Indian Polity by M. Laxmikanth (Standard Competitive Reference)',
    'Rajasthan Legislative Assembly Official Portal (rajassembly.nic.in)',
    'RBSE Political Science / Civics (Classes 11–12)',
    'Supreme Court of India & Rajasthan High Court Official Records (Landmark Judgments)',
    'Ministry of Panchayati Raj, GoI & Rajasthan Panchayati Raj Act, 1994',
  ],
  deepSections: [
    ...CH3_BOOK_PROSE_CHAPTERS,
    ...CH3_VOL1_UNION_PARLIAMENT,
    ...CH3_VOL2_AMENDMENTS_JUDICIARY,
    ...CH3_VOL3_RAJASTHAN_POLITY_LOCAL_GOV,
    {
      id: 'c3-deep-schedules',
      titleEn: 'All 12 Schedules of the Indian Constitution',
      titleHi: 'भारतीय संविधान की सभी 12 अनुसूचियाँ',
      paragraphsEn: [
        'The original Constitution of 1950 contained 8 Schedules; 4 more Schedules (9th, 10th, 11th, and 12th) were added by Constitutional Amendments. RSSB regularly asks direct match-the-following questions linking Schedules to their amendment numbers and subjects.',
      ],
      paragraphsHi: [
        '1950 के मूल संविधान में 8 अनुसूचियाँ थीं; बाद में संविधान संशोधनों द्वारा 4 नई अनुसूचियाँ (9वीं, 10वीं, 11वीं व 12वीं) जोड़ी गईं। RSSB परीक्षाओं में अनुसूची और उसके संशोधन का मिलान अत्यंत लोकप्रिय है।',
      ],
      tables: [
        {
          id: 'c3-deep-tbl-schedules',
          titleEn: 'Quick Revision Matrix — 12 Constitutional Schedules',
          titleHi: '12 संवैधानिक अनुसूचियों की त्वरित तालिका',
          pyqBadge: '100% Exam Favorite',
          headersEn: ['Schedule', 'Subject', 'Added / Amended Note'],
          headersHi: ['अनुसूची', 'विषय', 'संशोधन / विशेष तथ्य'],
          rows: [
            { en: ['1st', 'States & Union Territories (names & borders)', 'Original (1950)'], hi: ['प्रथम', 'राज्यों व केंद्रशासित प्रदेशों के नाम व सीमाएँ', 'मूल संविधान (1950)'] },
            { en: ['2nd', 'Salaries, allowances & privileges of high dignitaries', 'President, Governors, Judges, CAG, Speakers'], hi: ['द्वितीय', 'संवैधानिक पदाधिकारियों के वेतन व भत्ते', 'राष्ट्रपति, राज्यपाल, न्यायाधीश, CAG आदि'] },
            { en: ['3rd', 'Forms of Oaths or Affirmations', 'Excludes President, Vice-President & Governor'], hi: ['तृतीय', 'शपथ या प्रतिज्ञान के प्रारूप', 'राष्ट्रपति, उपराष्ट्रपति व राज्यपाल की शपथ इसमें नहीं'] },
            { en: ['4th', 'Allocation of seats in Rajya Sabha', 'Rajasthan has 10 Rajya Sabha seats'], hi: ['चतुर्थ', 'राज्यसभा में सीटों का आवंटन', 'राजस्थान में राज्यसभा की 10 सीटें'] },
            { en: ['5th', 'Scheduled Areas & Scheduled Tribes administration', 'Applies to 10 states including Rajasthan'], hi: ['पंचम', 'अनुसूचित क्षेत्रों व जनजातियों का प्रशासन', 'राजस्थान सहित 10 राज्यों पर लागू'] },
            { en: ['6th', 'Tribal Areas of AMTM states', 'Assam, Meghalaya, Tripura, Mizoram'], hi: ['षष्ठ', 'जनजातीय क्षेत्रों का विशेष प्रशासन', 'असम, मेघालय, त्रिपुरा, मिजोरम (AMTM)'] },
            { en: ['7th', 'Division of Powers (3 Lists)', 'Union, State, Concurrent Lists'], hi: ['सप्तम', 'शक्तियों का विभाजन (3 सूचियाँ)', 'संघ सूची, राज्य सूची, समवर्ती सूची'] },
            { en: ['8th', '22 Recognized Languages', 'Originally 14; added Sindhi (21st), KMN (71st), BDMS (92nd)'], hi: ['अष्टम', '22 मान्यता प्राप्त भाषाएँ', 'मूलतः 14; 21वाँ, 71वाँ, 92वाँ संशोधन'] },
            { en: ['9th', 'Land reforms & protected laws', 'Added by 1st Amendment, 1951'], hi: ['नवम', 'भूमि सुधार व न्यायिक सुरक्षा कानून', 'प्रथम संविधान संशोधन (1951)'] },
            { en: ['10th', 'Anti-Defection Law', 'Added by 52nd Amendment, 1985'], hi: ['दशम', 'दल-बदल विरोधी कानून', '52वाँ संविधान संशोधन (1985)'] },
            { en: ['11th', 'Panchayati Raj (29 subjects)', 'Added by 73rd Amendment, 1992'], hi: ['ग्यारहवीं', 'पंचायती राज (29 विषय)', '73वाँ संविधान संशोधन (1992)'] },
            { en: ['12th', 'Municipalities / ULBs (18 subjects)', 'Added by 74th Amendment, 1992'], hi: ['बारहवीं', 'नगरपालिकाएँ (18 विषय)', '74वाँ संविधान संशोधन (1992)'] },
          ],
        },
      ],
    },
    {
      id: 'c3-deep-writs-cases',
      titleEn: '5 Constitutional Writs & Landmark Supreme Court Judgments',
      titleHi: '5 संवैधानिक रिटें एवं ऐतिहासिक सर्वोच्च न्यायालय निर्णय',
      paragraphsEn: [
        'Dr. B.R. Ambedkar called Article 32 the "Heart and Soul of the Constitution". Both the Supreme Court (Article 32) and High Courts (Article 226) can issue five prerogative writs to protect Fundamental Rights. Crucially, the High Court’s writ jurisdiction under Article 226 is broader because it covers legal rights as well, not just Fundamental Rights.',
        'Landmark cases reshaped constitutional interpretation—from creating the "Basic Structure Doctrine" in 1973 to recognizing the Right to Privacy as a Fundamental Right in 2017.',
      ],
      paragraphsHi: [
        'डॉ. भीमराव अंबेडकर ने अनुच्छेद 32 को "संविधान की आत्मा और हृदय" कहा। सर्वोच्च न्यायालय (अनुच्छेद 32) और उच्च न्यायालय (अनुच्छेद 226) पाँच प्रकार की रिट जारी कर सकते हैं। विशेष बात यह है कि उच्च न्यायालय (अनुच्छेद 226) का रिट क्षेत्राधिकार अधिक व्यापक है क्योंकि वह कानूनी अधिकारों के लिए भी रिट जारी कर सकता है।',
        'सर्वोच्च न्यायालय के ऐतिहासिक निर्णयों ने मूल ढाँचा सिद्धांत (1973) से लेकर निजता के मौलिक अधिकार (2017) तक भारतीय संविधान को नई दिशा दी।',
      ],
      tables: [
        {
          id: 'c3-deep-tbl-writs',
          titleEn: 'The 5 Writs (Meaning & Purpose)',
          titleHi: 'पाँचों संवैधानिक रिटें (अर्थ एवं उद्देश्य)',
          headersEn: ['Writ', 'Literal Meaning', 'When Issued'],
          headersHi: ['रिट', 'शाब्दिक अर्थ', 'कब जारी होती है'],
          rows: [
            { en: ['Habeas Corpus', '"To have the body of"', 'Against illegal detention (public or private person)'], hi: ['बंदी प्रत्यक्षीकरण', '"सशरीर प्रस्तुत करना"', 'अवैध हिरासत या निरुद्ध व्यक्ति की मुक्ति हेतु'] },
            { en: ['Mandamus', '"We command"', 'To public official to perform legal duty'], hi: ['परमादेश', '"हम आदेश देते हैं"', 'सार्वजनिक पदाधिकारी को कर्तव्य पालन का आदेश'] },
            { en: ['Prohibition', '"To forbid"', 'Higher court stops lower court exceeding jurisdiction'], hi: ['प्रतिषेध', '"रोकना / मना करना"', 'अधीनस्थ न्यायालय को अधिकार क्षेत्र से बाहर जाने से रोकना'] },
            { en: ['Certiorari', '"To be certified"', 'Quashes order already passed by lower court/tribunal'], hi: ['उत्प्रेषण', '"प्रमाणित होना / सूचित करना"', 'अधीनस्थ न्यायालय के निर्णय को रद्द/मँगवाने हेतु'] },
            { en: ['Quo Warranto', '"By what authority"', 'Questions legality of holding a public office'], hi: ['अधिकार पृच्छा', '"किस अधिकार से"', 'किसी सार्वजनिक पद पर अवैध कब्जे की जाँच हेतु'] },
          ],
        },
        {
          id: 'c3-deep-tbl-cases',
          titleEn: 'Landmark Supreme Court Judgments',
          titleHi: 'सर्वोच्च न्यायालय के प्रमुख ऐतिहासिक निर्णय',
          headersEn: ['Case Name & Year', 'Core Constitutional Principle'],
          headersHi: ['वाद का नाम व वर्ष', 'प्रमुख संवैधानिक सिद्धांत'],
          rows: [
            { en: ['Kesavananda Bharati (1973)', 'Basic Structure Doctrine; Parliament cannot alter core identity of Constitution'], hi: ['केशवानंद भारती वाद (1973)', 'मूल ढाँचा सिद्धांत (Basic Structure); संसद मूल स्वरूप नहीं बदल सकती'] },
            { en: ['Maneka Gandhi (1978)', 'Expanded Article 21: "Due process" & fairness; Golden Triangle (Art 14, 19, 21)'], hi: ['मेनका गांधी वाद (1978)', 'अनुच्छेद 21 का विस्तार; विधि की सम्यक् प्रक्रिया व स्वर्णिम त्रिभुज (14, 19, 21)'] },
            { en: ['Minerva Mills (1980)', 'Harmony & balance between Fundamental Rights (Part III) and DPSP (Part IV)'], hi: ['मिनर्वा मिल्स वाद (1980)', 'मौलिक अधिकार व नीति निदेशक तत्वों के मध्य संतुलन संविधान का मूल ढाँचा'] },
            { en: ['S.R. Bommai (1994)', 'Article 356 (President’s Rule) subject to judicial review; secularism is basic structure'], hi: ['एस.आर. बोम्मई वाद (1994)', 'अनुच्छेद 356 न्यायिक समीक्षा के अधीन; पंथनिरपेक्षता मूल ढाँचा'] },
            { en: ['K.S. Puttaswamy (2017)', 'Right to Privacy declared intrinsic Fundamental Right under Article 21'], hi: ['के.एस. पुट्टस्वामी वाद (2017)', 'निजता का अधिकार अनुच्छेद 21 के तहत मौलिक अधिकार घोषित'] },
          ],
        },
      ],
    },
    {
      id: 'c3-deep-committees-raj-comm',
      titleEn: 'Parliamentary Committees & Rajasthan Statutory Commissions',
      titleHi: 'संसदीय समितियाँ एवं राजस्थान के प्रमुख आयोग',
      paragraphsEn: [
        'Three standing financial committees audit the Union Executive in Parliament: the Estimates Committee (30 members, ALL from Lok Sabha — largest standing committee), the Public Accounts Committee / PAC (22 members: 15 LS + 7 RS, chaired by an opposition leader by convention since 1967), and the Committee on Public Undertakings (22 members: 15 LS + 7 RS).',
        'At the state level, Rajasthan enforces accountability through statutory bodies such as the Lokayukta (established 1973), Rajasthan State Human Rights Commission (RSHRC, constituted 18 Jan 1999, functional March 2000), and State Information Commission (constituted April 2006 under RTI Act 2005).',
      ],
      paragraphsHi: [
        'संसद में कार्यपालिका पर वित्तीय नियंत्रण तीन प्रमुख स्थायी समितियों द्वारा रखा जाता है: प्राक्कलन समिति (30 सदस्य — केवल लोकसभा से), लोक लेखा समिति / PAC (22 सदस्य: 15 लोकसभा + 7 राज्यसभा; अध्यक्ष परंपरागत रूप से विपक्ष से), और सार्वजनिक उपक्रम समिति (22 सदस्य: 15 LS + 7 RS)।',
        'राजस्थान स्तर पर लोकायुक्त (1973), राज्य मानवाधिकार आयोग (गठन: 18 जन. 1999; कार्य प्रारंभ: मार्च 2000), तथा राज्य सूचना आयोग (अप्रैल 2006) पारदर्शिता और जवाबदेही सुनिश्चित करते हैं।',
      ],
      tables: [
        {
          id: 'c3-deep-tbl-raj-comm',
          titleEn: 'Rajasthan Statutory Commissions (Verified Setup Dates)',
          titleHi: 'राजस्थान के प्रमुख वैधानिक आयोग',
          headersEn: ['Commission', 'Est. / Effective', 'Key Tenure / Legal Basis'],
          headersHi: ['आयोग', 'स्थापना / प्रभावी', 'कार्यकाल / वैधानिक आधार'],
          rows: [
            { en: ['Lokayukta (Rajasthan)', '1973 (Act of 1973)', 'First Lokayukta: I.D. Dua; 5 yrs or 65 yrs (as amended)'], hi: ['राजस्थान लोकायुक्त', '1973 (अधिनियम 1973)', 'प्रथम लोकायुक्त: आई.डी. दुआ'] },
            { en: ['State Human Rights Comm. (RSHRC)', 'Jan 1999 (Active Mar 2000)', 'Protection of Human Rights Act 1993; 3 yrs or 70 yrs'], hi: ['राज्य मानवाधिकार आयोग', 'जन. 1999 (सक्रिय मार्च 2000)', 'मानवाधिकार संरक्षण अधिनियम 1993; 3 वर्ष / 70 वर्ष'] },
            { en: ['State Information Commission (SIC)', '18 Apr 2006', 'Under RTI Act 2005; First CIC: M.D. Korani'], hi: ['राज्य सूचना आयोग', '18 अप्रैल 2006', 'सूचना का अधिकार 2005; प्रथम मुख्य सूचना आयुक्त: एम.डी. कोरानी'] },
            { en: ['State Women Commission', '15 May 1999', 'Statutory body; 1 Chairperson + 3 members (3 yrs)'], hi: ['राज्य महिला आयोग', '15 मई 1999', 'अध्यक्ष + 3 सदस्य (3 वर्ष कार्यकाल)'] },
          ],
        },
      ],
    },
  ],
  examTraps: [
    {
      trapEn: 'Mixing up Ordinance power Article of President vs Governor.',
      trapHi: 'राष्ट्रपति और राज्यपाल के अध्यादेश अनुच्छेद में भ्रम।',
      factEn: 'President Ordinance = Article 123. Governor Ordinance = Article 213. (Simple digit swap: 1-2-3 → 2-1-3.)',
      factHi: 'राष्ट्रपति का अध्यादेश = अनुच्छेद 123। राज्यपाल का अध्यादेश = अनुच्छेद 213।',
    },
    {
      trapEn: 'Confusing Money Bill (Art 110) with Annual Financial Statement / Budget (Art 112).',
      trapHi: 'धन विधेयक और बजट के अनुच्छेदों को मिला देना।',
      factEn: 'Art 110 = Money Bill (certified solely by Lok Sabha Speaker). Art 112 = Union Budget. Art 117 = Finance Bills.',
      factHi: 'अनुच्छेद 110 = धन विधेयक (प्रमाणन: लोकसभा अध्यक्ष), अनुच्छेद 112 = वार्षिक वित्तीय विवरण (बजट), अनुच्छेद 117 = वित्त विधेयक।',
    },
    {
      trapEn: 'Thinking Constitutional Bodies and Statutory Bodies mean the same thing.',
      trapHi: 'संवैधानिक और वैधानिक (सांविधिक) निकायों को एक समझना।',
      factEn: 'Constitutional = directly in Constitution (ECI, UPSC, RPSC, CAG, Finance Commission). Statutory = created by an Act of Parliament/Assembly (NHRC, RSHRC, Lokayukta, CIC, SEBI).',
      factHi: 'संवैधानिक = संविधान में उल्लिखित (ECI, UPSC, RPSC, CAG, वित्त आयोग)। वैधानिक = कानून द्वारा निर्मित (NHRC, RSHRC, लोकायुक्त, SEBI)।',
    },
    {
      trapEn: 'Assuming a Joint Sitting (Art 108) can pass a Money Bill or Constitutional Amendment Bill.',
      trapHi: 'धन विधेयक या संविधान संशोधन विधेयक पर संयुक्त बैठक बुलाना संभव मान लेना।',
      factEn: 'Joint Sitting (Art 108) applies ONLY to Ordinary Bills and certain Financial Bills — NEVER to Money Bills (Art 110) or Constitutional Amendment Bills (Art 368).',
      factHi: 'अनुच्छेद 108 की संयुक्त बैठक केवल साधारण विधेयकों पर ही बुलाई जा सकती है — धन विधेयक (110) और संविधान संशोधन विधेयक (368) पर कभी नहीं।',
    },
    {
      trapEn: 'Confusing retirement age of High Court judges / RPSC members with Supreme Court / UPSC.',
      trapHi: 'हाईकोर्ट न्यायाधीश व RPSC सदस्य की सेवानिवृत्ति आयु सुप्रीम कोर्ट / UPSC जैसी मान लेना।',
      factEn: 'Supreme Court & UPSC = 65 yrs retirement. High Court & RPSC = 62 yrs retirement (RPSC tenure: 6 yrs or 62 yrs, whichever is earlier).',
      factHi: 'सुप्रीम कोर्ट व UPSC = 65 वर्ष। हाईकोर्ट व RPSC = 62 वर्ष (RPSC कार्यकाल: 6 वर्ष या 62 वर्ष, जो पहले हो)।',
    },
    {
      trapEn: 'Confusing Rajasthan’s 1st Nominated CM with its 1st Elected CM.',
      trapHi: 'राजस्थान के प्रथम मनोनीत और प्रथम निर्वाचित मुख्यमंत्री में भ्रम।',
      factEn: '1st Nominated CM = Hiralal Shastri (1949). 1st Elected CM = Tika Ram Paliwal (1952, after first general elections).',
      factHi: 'प्रथम मनोनीत मुख्यमंत्री = हीरालाल शास्त्री (1949)। प्रथम निर्वाचित मुख्यमंत्री = टीकाराम पालीवाल (1952)।',
    },
  ],
};
