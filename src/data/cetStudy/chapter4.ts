import { CetChapter } from './types';
import { mcq } from './helpers';

export const CHAPTER_4: CetChapter = {
  id: 4,
  code: 'CET-G-04',
  slug: 'economy-india-rajasthan',
  titleEn: 'Economy of India & Rajasthan',
  titleHi: 'भारत एवं राजस्थान की अर्थव्यवस्था',
  weightageEn: '10–15 Questions (20–30 Marks)',
  weightageHi: '10–15 प्रश्न (20–30 अंक)',
  priority: 'Medium',
  overviewEn:
    'Fiscal policy, RBI monetary tools, GST, Five-Year Plans, NITI Aayog, Inflation, Banking, plus Rajasthan Economic Review highlights, RIICO, agro-economy, solar power, and flagship welfare schemes.',
  overviewHi:
    'राजकोषीय नीति, RBI की मौद्रिक नीति, GST, पंचवर्षीय योजनाएं, नीति आयोग, मुद्रास्फीति तथा राजस्थान आर्थिक समीक्षा, RIICO, कृषि, सौर ऊर्जा व प्रमुख योजनाएं।',
  expectedMcqCount: 30,
  parts: [
    {
      id: 'ch4-p1',
      partLabelEn: 'Part 1',
      partLabelHi: 'भाग 1',
      titleEn: 'Indian Economy: RBI, Banking, Fiscal Policy & Tax Reforms',
      titleHi: 'भारतीय अर्थव्यवस्था: RBI, बैंकिंग, राजकोषीय नीति व कर सुधार',
      summaryEn:
        'Understand Repo/Reverse Repo/CRR/SLR monetary tools, GDP vs GNP, GST structure, FRBM Act, and Five-Year Plan objectives.',
      summaryHi:
        'रेपो दर, CRR, SLR, GDP बनाम GNP, GST संरचना, FRBM अधिनियम और पंचवर्षीय योजनाओं के मुख्य लक्ष्यों को समझें।',
      keyPoints: [
        { en: 'GST (101st Amendment) came into effect on 1 July 2017 as a destination-based indirect tax.', hi: 'GST (101वां संशोधन) 1 जुलाई 2017 से गंतव्य-आधारित अप्रत्यक्ष कर के रूप में लागू हुआ।', pyqBadge: 'PYQ: Jr. Acct. / CET' },
        { en: 'RBI was established on 1 April 1935 (Hilton Young Commission) and nationalized on 1 Jan 1949.', hi: 'RBI की स्थापना 1 अप्रैल 1935 को हुई व राष्ट्रीयकरण 1 जनवरी 1949 को।', pyqBadge: 'PYQ: Patwari' },
        { en: 'NITI Aayog replaced the Planning Commission on 1 January 2015 as India’s policy think tank.', hi: 'नीति आयोग ने 1 जनवरी 2015 को योजना आयोग का स्थान लिया।', pyqBadge: 'PYQ: CET / RAS' },
      ],
      tables: [
        {
          id: 'ch4-t1',
          titleEn: 'Key Monetary Policy Instruments of RBI',
          titleHi: 'RBI की प्रमुख मौद्रिक नीति के उपकरण',
          headersEn: ['Tool', 'Meaning', 'Effect of Hike'],
          headersHi: ['उपकरण', 'अर्थ', 'बढ़ने पर प्रभाव'],
          pyqBadge: 'PYQ: RAS / Jr. Acct.',
          rows: [
            { en: ['Repo Rate', 'Banks borrow short-term from RBI', 'Curbs inflation / lowers liquidity'], hi: ['रेपो दर', 'बैंक RBI से अल्पकालिक ऋण लेते हैं', 'मुद्रास्फीति व तरलता घटती है'] },
            { en: ['CRR', 'Cash % kept with RBI (no interest)', 'Reduces bank lending capacity'], hi: ['CRR', 'RBI के पास अनिवार्य नकद हिस्सा', 'ऋण देने की क्षमता घटती है'] },
            { en: ['SLR', 'Liquid assets kept by banks themselves', 'Controls credit growth'], hi: ['SLR', 'बैंक के पास अनिवार्य तरल संपत्ति', 'साख नियंत्रण'] },
          ],
        },
      ],
    },
    {
      id: 'ch4-p2',
      partLabelEn: 'Part 2',
      partLabelHi: 'भाग 2',
      titleEn: 'Rajasthan Economic Review, Industries & Welfare Schemes',
      titleHi: 'राजस्थान आर्थिक समीक्षा, उद्योग एवं प्रमुख योजनाएं',
      summaryEn:
        'Services lead Rajasthan’s GSVA (~44–45%), followed by Industry (~28%) and Agriculture (~27%). RIICO, RFC, and RAJSICO anchor industrial development.',
      summaryHi:
        'राजस्थान के GSVA में सेवा क्षेत्र सर्वाधिक योगदान देता है, उसके बाद उद्योग और कृषि। RIICO, RFC व राजसीको प्रमुख औद्योगिक संस्थान हैं।',
      keyPoints: [
        { en: 'RIICO (est. 1980 after bifurcation) develops large/medium industrial areas and Special Economic Zones.', hi: 'RIICO (1980 में पुनर्गठित) बड़े व मध्यम औद्योगिक क्षेत्रों व SEZ का विकास करता है।', pyqBadge: 'PYQ: CET / RAS' },
        { en: 'Rajasthan is India’s #1 producer of Bajra, Mustard, Guar, and Solar Power capacity.', hi: 'राजस्थान बाजरा, सरसों, ग्वार और सौर ऊर्जा क्षमता में देश में प्रथम स्थान पर है।', pyqBadge: 'PYQ: Patwari' },
        { en: 'Pachpadra (Barmer) Refinery–cum–Petrochemical Complex is a JV between HPCL (74%) and Rajasthan Govt (26%).', hi: 'पचपदरा (बाड़मेर) रिफाइनरी HPCL (74%) और राजस्थान सरकार (26%) का संयुक्त उपक्रम है।', pyqBadge: 'PYQ: CET Grad' },
      ],
      tables: [
        {
          id: 'ch4-t2',
          titleEn: 'Major Industrial Agencies of Rajasthan',
          titleHi: 'राजस्थान की प्रमुख औद्योगिक संस्थाएं',
          headersEn: ['Agency', 'Est. Year', 'Primary Role'],
          headersHi: ['संस्था', 'स्थापना वर्ष', 'मुख्य कार्य'],
          rows: [
            { en: ['RFC', '1955', 'Term loans to MSMEs'], hi: ['RFC (राजस्थान वित्त निगम)', '1955', 'MSME को दीर्घकालिक ऋण'] },
            { en: ['RAJSICO', '1961', 'Handicrafts & small industry support'], hi: ['राजसीको (RAJSICO)', '1961', 'हस्तशिल्प व लघु उद्योग सहायता'] },
            { en: ['RIICO', '1980', 'Industrial parks & large/medium units'], hi: ['RIICO', '1980', 'औद्योगिक पार्क व बड़े उद्योग'] },
          ],
        },
      ],
    },
  ],
  mcqs: [
    mcq('c4-q1', 4, 'ch4-p1', 'When was Goods and Services Tax (GST) implemented in India?', 'भारत में वस्तु एवं सेवा कर (GST) कब लागू हुआ?', ['1 April 2017', '1 July 2017', '1 January 2018', '1 April 2016'], ['1 अप्रैल 2017', '1 जुलाई 2017', '1 जनवरी 2018', '1 अप्रैल 2016'], 1, 'GST came into effect nationwide on 1 July 2017 under the 101st Constitutional Amendment.', 'GST 1 जुलाई 2017 से 101वें संविधान संशोधन द्वारा लागू हुआ।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Easy' }),
    mcq('c4-q2', 4, 'ch4-p1', 'Which body replaced the Planning Commission on 1 January 2015?', '1 जनवरी 2015 को योजना आयोग के स्थान पर किस संस्था का गठन हुआ?', ['Finance Commission', 'NITI Aayog', 'SEBI', 'NABARD'], ['वित्त आयोग', 'नीति आयोग', 'SEBI', 'नाबार्ड'], 1, 'NITI Aayog (National Institution for Transforming India) is chaired by the Prime Minister.', 'नीति आयोग की अध्यक्षता प्रधानमंत्री करते हैं।', { pyqBadge: 'PYQ: CET / RAS', difficulty: 'Easy' }),
    mcq('c4-q3', 4, 'ch4-p1', 'When was the Reserve Bank of India (RBI) established?', 'भारतीय रिज़र्व बैंक (RBI) की स्थापना कब हुई?', ['1934', '1 April 1935', '1 Jan 1949', '1955'], ['1934', '1 अप्रैल 1935', '1 जनवरी 1949', '1955'], 1, 'RBI began operations on 1 April 1935 under the RBI Act, 1934.', 'RBI ने RBI अधिनियम 1934 के अंतर्गत 1 अप्रैल 1935 से कार्य प्रारंभ किया।', { difficulty: 'Easy' }),
    mcq('c4-q4', 4, 'ch4-p1', 'If RBI raises the Repo Rate, what typically happens to market liquidity?', 'यदि RBI रेपो दर बढ़ाता है, तो बाजार की तरलता पर क्या प्रभाव पड़ता है?', ['Increases sharply', 'Decreases', 'Remains unaffected', 'Zero effect'], ['तेज़ी से बढ़ती है', 'घटती है', 'अप्रभावित रहती है', 'कोई प्रभाव नहीं'], 1, 'Higher Repo Rate makes borrowing costlier for banks, tightening liquidity and curbing inflation.', 'रेपो दर बढ़ने से ऋण महंगे हो जाते हैं और तरलता घटती है।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Moderate' }),
    mcq('c4-q5', 4, 'ch4-p1', 'Which apex bank focuses specifically on rural and agricultural refinancing?', 'कृषि एवं ग्रामीण पुनर्वित्त के लिए सर्वोच्च बैंक कौन सा है?', ['SIDBI', 'EXIM Bank', 'NABARD', 'NHB'], ['SIDBI', 'EXIM बैंक', 'नाबार्ड (NABARD)', 'NHB'], 2, 'NABARD was established on 12 July 1982 on Shivraman Committee recommendations.', 'नाबार्ड की स्थापना 12 जुलाई 1982 को शिवरामन समिति की सिफारिश पर हुई।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Easy' }),
    mcq('c4-q6', 4, 'ch4-p1', 'What does "Fiscal Deficit" represent in a government budget?', 'सरकारी बजट में "राजकोषीय घाटा" क्या दर्शाता है?', ['Exports minus Imports', 'Total Expenditure minus Total Receipts (excl. borrowings)', 'Tax minus Subsidy', 'Interest only'], ['निर्यात घटा आयात', 'कुल व्यय घटा कुल प्राप्तियां (उधार छोड़कर)', 'कर घटा सब्सिडी', 'केवल ब्याज'], 1, 'Fiscal deficit indicates the total borrowing requirement of the government for a fiscal year.', 'राजकोषीय घाटा सरकार की कुल उधार आवश्यकता को दर्शाता है।', { difficulty: 'Moderate' }),
    mcq('c4-q7', 4, 'ch4-p1', 'Which index is primarily used by RBI for inflation targeting in India?', 'भारत में मुद्रास्फीति लक्ष्यीकरण हेतु RBI मुख्यतः किस सूचकांक का उपयोग करता है?', ['WPI', 'CPI (Combined)', 'IIP', 'GDP Deflator'], ['WPI', 'CPI (संयुक्त)', 'IIP', 'GDP अपस्फीतिकारक'], 1, 'RBI targets 4% (±2%) CPI (Combined) retail inflation.', 'RBI उपभोक्ता मूल्य सूचकांक (CPI संयुक्त) को 4% (±2%) के दायरे में लक्षित करता है।', { pyqBadge: 'PYQ: RAS', difficulty: 'Moderate' }),
    mcq('c4-q8', 4, 'ch4-p1', 'The "White Revolution" (Operation Flood) is associated with:', '"श्वेत क्रांति" (ऑपरेशन फ्लड) का संबंध किससे है?', ['Wheat', 'Milk Production', 'Oilseeds', 'Fisheries'], ['गेहूं', 'दुग्ध उत्पादन', 'तिलहन', 'मत्स्य पालन'], 1, 'Led by Dr. Verghese Kurien, Operation Flood made India the world’s largest milk producer.', 'डॉ. वर्गीज कुरियन के नेतृत्व में दुग्ध उत्पादन में क्रांति आई।', { difficulty: 'Easy' }),
    mcq('c4-q9', 4, 'ch4-p1', 'Mahalanobis model formed the basis of which Five-Year Plan?', 'महालनोबिस मॉडल किस पंचवर्षीय योजना का आधार था?', ['First', 'Second', 'Third', 'Fifth'], ['प्रथम', 'द्वितीय', 'तृतीय', 'पंचम'], 1, 'The 2nd Five-Year Plan (1956–61) emphasized rapid industrialization and heavy industries.', 'द्वितीय पंचवर्षीय योजना (1956–61) भारी उद्योगों के विकास पर केंद्रित थी।', { pyqBadge: 'PYQ: CET / RAS', difficulty: 'Easy' }),
    mcq('c4-q10', 4, 'ch4-p1', 'Who regulates the securities and stock market in India?', 'भारत में प्रतिभूति व शेयर बाजार का नियामक कौन है?', ['IRDAI', 'SEBI', 'PFRDA', 'TRAI'], ['IRDAI', 'SEBI', 'PFRDA', 'TRAI'], 1, 'Securities and Exchange Board of India (SEBI) gained statutory powers in 1992.', 'SEBI को 1992 में वैधानिक दर्जा मिला।', { difficulty: 'Easy' }),
    mcq('c4-q11', 4, 'ch4-p1', 'Disguised unemployment is most commonly seen in which sector of India?', 'भारत में प्रच्छन्न बेरोजगारी सर्वाधिक किस क्षेत्र में पाई जाती है?', ['IT Services', 'Agriculture', 'Aviation', 'Banking'], ['IT सेवाएं', 'कृषि', 'विमानन', 'बैंकिंग'], 1, 'Marginal productivity of extra workers in agriculture often approaches zero.', 'कृषि में आवश्यकता से अधिक श्रमिक लगे होते हैं जिनकी सीमांत उत्पादकता शून्य होती है।', { difficulty: 'Easy' }),
    mcq('c4-q12', 4, 'ch4-p1', 'Which slogan was given during the Fifth Five-Year Plan?', 'पांचवीं पंचवर्षीय योजना में कौन सा प्रमुख नारा दिया गया?', ['Jai Kisan', 'Garibi Hatao', 'Make in India', 'Digital India'], ['जय किसान', 'गरीबी हटाओ', 'मेक इन इंडिया', 'डिजिटल इंडिया'], 1, 'The 5th FYP (1974–78) targeted poverty alleviation ("Garibi Hatao").', 'पांचवीं पंचवर्षीय योजना (1974–78) गरीबी उन्मूलन पर केंद्रित थी।', { difficulty: 'Easy' }),
    mcq('c4-q13', 4, 'ch4-p1', 'What does CRR stand for in banking?', 'बैंकिंग में CRR का पूर्ण रूप क्या है?', ['Credit Reserve Ratio', 'Cash Reserve Ratio', 'Capital Risk Ratio', 'Central Rate Ratio'], ['क्रेडिट रिज़र्व रेशियो', 'कैश रिज़र्व रेशियो', 'कैपिटल रिस्क रेशियो', 'सेंट्रल रेट रेशियो'], 1, 'Cash Reserve Ratio is the fraction of deposits commercial banks must hold with RBI.', 'नकद आरक्षित अनुपात (CRR) बैंकों द्वारा RBI के पास रखा जाने वाला अनिवार्य नकद हिस्सा है।', { difficulty: 'Easy' }),
    mcq('c4-q14', 4, 'ch4-p1', 'Which 1991 reform acronym stands for opening the Indian economy?', '1991 के आर्थिक सुधारों को किस संक्षिप्त नाम से जाना जाता है?', ['GST', 'LPG', 'SEZ', 'PPP'], ['GST', 'LPG', 'SEZ', 'PPP'], 1, 'LPG = Liberalisation, Privatisation, and Globalisation (Manmohan Singh–P.V. Narasimha Rao).', 'LPG = उदारीकरण, निजीकरण एवं वैश्वीकरण।', { difficulty: 'Easy' }),
    mcq('c4-q15', 4, 'ch4-p1', 'Who chairs the GST Council of India?', 'GST परिषद की अध्यक्षता कौन करता है?', ['Prime Minister', 'Union Finance Minister', 'RBI Governor', 'Commerce Minister'], ['प्रधानमंत्री', 'केंद्रीय वित्त मंत्री', 'RBI गवर्नर', 'वाणिज्य मंत्री'], 1, 'The Union Finance Minister is the ex-officio Chairperson of the GST Council.', 'केंद्रीय वित्त मंत्री GST परिषद के पदेन अध्यक्ष होते हैं।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Easy' }),
    mcq('c4-q16', 4, 'ch4-p2', 'Which sector contributes the largest share to Rajasthan’s Gross State Value Added (GSVA)?', 'राजस्थान के सकल राज्य मूल्यवर्धन (GSVA) में किस क्षेत्र का योगदान सर्वाधिक है?', ['Agriculture', 'Services', 'Mining only', 'Fisheries'], ['कृषि', 'सेवा क्षेत्र', 'केवल खनन', 'मत्स्य'], 1, 'Services consistently contribute the highest share (~44–45%) to Rajasthan’s GSVA.', 'सेवा क्षेत्र का योगदान राजस्थान के GSVA में सर्वाधिक रहता है।', { pyqBadge: 'PYQ: RAS / CET', difficulty: 'Easy' }),
    mcq('c4-q17', 4, 'ch4-p2', 'When was Rajasthan Financial Corporation (RFC) established?', 'राजस्थान वित्त निगम (RFC) की स्थापना कब हुई?', ['1949', '1955', '1961', '1980'], ['1949', '1955', '1961', '1980'], 1, 'RFC was founded in 1955 to extend term loans to small and medium enterprises in Rajasthan.', 'RFC की स्थापना 1955 में MSME इकाइयों को ऋण प्रदान करने हेतु हुई।', { pyqBadge: 'PYQ: CET / Jr. Acct.', difficulty: 'Moderate' }),
    mcq('c4-q18', 4, 'ch4-p2', 'What is the equity share ratio of HPCL and Rajasthan Govt in the Pachpadra Refinery?', 'पचपदरा रिफाइनरी में HPCL और राजस्थान सरकार की हिस्सेदारी कितनी है?', ['50:50', '60:40', '74:26', '80:20'], ['50:50', '60:40', '74:26', '80:20'], 2, 'HPCL holds 74% equity and the Government of Rajasthan holds 26% equity.', 'HPCL की 74% तथा राजस्थान सरकार की 26% हिस्सेदारी है।', { pyqBadge: 'PYQ: CET Grad', difficulty: 'Moderate' }),
    mcq('c4-q19', 4, 'ch4-p2', 'Which crop ranks Rajasthan #1 in production across India?', 'निम्न में से किस फसल के उत्पादन में राजस्थान देश में प्रथम है?', ['Rice', 'Bajra (Pearl Millet) & Mustard', 'Tea', 'Sugarcane'], ['चावल', 'बाजरा व सरसों', 'चाय', 'गन्ना'], 1, 'Rajasthan consistently leads India in Bajra, Mustard, Guar, and Total Oilseeds.', 'राजस्थान बाजरा, सरसों एवं ग्वार के उत्पादन में देश में शीर्ष पर है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c4-q20', 4, 'ch4-p2', 'Which agency promotes handicrafts and operates "Rajasthali" emporiums?', 'हस्तशिल्प को बढ़ावा देने व "राजस्थली" एम्पोरियम का संचालन कौन सी संस्था करती है?', ['RIICO', 'RAJSICO', 'RFC', 'RSEB'], ['RIICO', 'राजसीको (RAJSICO)', 'RFC', 'RSEB'], 1, 'RAJSICO (est. 1961) supports artisans and sells authentic Rajasthan crafts through Rajasthali.', 'राजसीको (1961) राजस्थली के माध्यम से हस्तशिल्प उत्पादों का विपणन करती है।', { pyqBadge: 'PYQ: RAS / CET', difficulty: 'Easy' }),
    mcq('c4-q21', 4, 'ch4-p2', 'Which city in Rajasthan is known as the "Textile City" or "Manchester of Rajasthan"?', 'राजस्थान का "मैनचेस्टर" (वस्त्र नगरी) किसे कहा जाता है?', ['Kota', 'Bhilwara', 'Pali', 'Ajmer'], ['कोटा', 'भीलवाड़ा', 'पाली', 'अजमेर'], 1, 'Bhilwara is India’s renowned hub for synthetic textiles and suiting.', 'भीलवाड़ा सिंथेटिक वस्त्र उद्योग के लिए प्रसिद्ध है।', { difficulty: 'Easy' }),
    mcq('c4-q22', 4, 'ch4-p2', 'Where is the main Solar Park hub "Bhadla" situated?', 'प्रमुख "भड़ला सोलर पार्क" किस क्षेत्र में स्थित है?', ['Bikaner', 'Phalodi / Jodhpur', 'Jaisalmer', 'Nagaur'], ['बीकानेर', 'फलोदी / जोधपुर', 'जैसलमेर', 'नागौर'], 1, 'Bhadla Solar Park has a commissioned capacity of ~2,245 MW.', 'भड़ला सोलर पार्क फलोदी/जोधपुर क्षेत्र में स्थित है।', { pyqBadge: 'PYQ: CET', difficulty: 'Easy' }),
    mcq('c4-q23', 4, 'ch4-p2', 'Which scheme guarantees 100 days of unskilled wage employment per rural household annually?', 'कौन सी योजना ग्रामीण परिवारों को प्रति वर्ष 100 दिन का रोजगार गारंटी प्रदान करती है?', ['MGNREGA', 'PM-KISAN', 'PMAY', 'PMFBY'], ['मनरेगा (MGNREGA)', 'PM-KISAN', 'PMAY', 'PMFBY'], 0, 'Enacted in 2005; Rajasthan also runs Indira Gandhi Shahari Rozgar Guarantee for urban areas.', 'मनरेगा (2005) के तहत 100 दिन का रोजगार गारंटी मिलता है।', { difficulty: 'Easy' }),
    mcq('c4-q24', 4, 'ch4-p2', 'Which place in Rajasthan hosts the famous Mahindra World City SEZ?', 'प्रसिद्ध महिंद्रा वर्ल्ड सिटी SEZ राजस्थान में कहाँ स्थित है?', ['Jodhpur', 'Jaipur', 'Kota', 'Udaipur'], ['जोधपुर', 'जयपुर', 'कोटा', 'उदयपुर'], 1, 'Mahindra World City is a major multi-product IT & engineering SEZ near Jaipur.', 'महिंद्रा वर्ल्ड सिटी जयपुर के निकट प्रमुख मल्टी-प्रोडक्ट SEZ है।', { difficulty: 'Easy' }),
    mcq('c4-q25', 4, 'ch4-p2', 'In which year did Rajasthan adopt its first Solar Energy Policy?', 'राजस्थान ने अपनी प्रथम सौर ऊर्जा नीति कब लागू की?', ['2005', '2011', '2015', '2019'], ['2005', '2011', '2015', '2019'], 1, 'Rajasthan launched India’s early landmark Solar Energy Policy in 2011 (updated in 2014 & 2019).', 'राजस्थान की प्रथम सौर ऊर्जा नीति वर्ष 2011 में आई।', { pyqBadge: 'PYQ: RAS Pre', difficulty: 'Moderate' }),
    mcq('c4-q26', 4, 'ch4-p2', 'What is the full form of RIICO?', 'RIICO का पूर्ण रूप क्या है?', ['Rajasthan Industrial Investment Corp.', 'Rajasthan State Industrial Development & Investment Corp.', 'Regional Industrial Infrastructure Corp.', 'Rajasthan Innovation & Investment Council'], ['राजस्थान इंडस्ट्रियल इन्वेस्टमेंट कॉर्प.', 'राजस्थान स्टेट इंडस्ट्रियल डेवलपमेंट एंड इन्वेस्टमेंट कॉर्प.', 'रीजनल इंडस्ट्रियल इंफ्रास्ट्रक्चर कॉर्प.', 'राजस्थान इनोवेशन एंड इन्वेस्टमेंट काउंसिल'], 1, 'RIICO is the premier industrial promotion agency of the Rajasthan Government.', 'RIICO राजस्थान सरकार की शीर्ष औद्योगिक विकास संस्था है।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Moderate' }),
    mcq('c4-q27', 4, 'ch4-p2', 'Where is the Central Arid Zone Research Institute (CAZRI) located?', 'केंद्रीय शुष्क क्षेत्र अनुसंधान संस्थान (CAZRI) कहाँ स्थित है?', ['Bikaner', 'Jodhpur', 'Jaisalmer', 'Jaipur'], ['बीकानेर', 'जोधपुर', 'जैसलमेर', 'जयपुर'], 1, 'CAZRI was established at Jodhpur in 1959 to research desert agriculture and afforestation.', 'काज़री (CAZRI) की स्थापना 1959 में जोधपुर में हुई।', { pyqBadge: 'PYQ: Patwari / CET', difficulty: 'Easy' }),
    mcq('c4-q28', 4, 'ch4-p2', 'Which city hosts the Rajasthan Stock/Agro commodity strength for Mustard Research (DRMR)?', 'राष्ट्रीय सरसों अनुसंधान निदेशालय (सेवर) कहाँ स्थित है?', ['Alwar', 'Bharatpur', 'Kota', 'Sri Ganganagar'], ['अलवर', 'भरतपुर', 'कोटा', 'श्रीगंगानगर'], 1, 'Directorate of Rapeseed-Mustard Research is at Sewar, Bharatpur (est. 1993).', 'सेवर (भरतपुर) में सरसों अनुसंधान निदेशालय स्थित है।', { pyqBadge: 'PYQ: VDO / CET', difficulty: 'Easy' }),
    mcq('c4-q29', 4, 'ch4-p2', 'Kharif crops in Rajasthan are typically sown during which season?', 'राजस्थान में खरीफ की फसलें किस मौसम में बोई जाती हैं?', ['Oct–Nov', 'June–July', 'March–April', 'Dec–Jan'], ['अक्टूबर–नवंबर', 'जून–जुलाई', 'मार्च–अप्रैल', 'दिसंबर–जनवरी'], 1, 'Bajra, Maize, Groundnut, Cotton, and Soybean are major Kharif (monsoon) crops.', 'बाजरा, मक्का, मूंगफली व कपास जून–जुलाई (मानसून) में बोई जाती हैं।', { difficulty: 'Easy' }),
    mcq('c4-q30', 4, 'ch4-p2', 'What is the full form of DMIC passing through Rajasthan?', 'राजस्थान से गुजरने वाले DMIC का पूर्ण रूप क्या है?', ['Delhi–Mumbai Industrial Corridor', 'Digital Marketing India Council', 'Desert Mining Infra Corp.', 'Direct Market Investment Channel'], ['दिल्ली–मुंबई इंडस्ट्रियल कॉरिडोर', 'डिजिटल मार्केटिंग इंडिया काउंसिल', 'डेजर्ट माइनिंग इंफ्रा कॉर्प.', 'डायरेक्ट मार्केट इन्वेस्टमेंट चैनल'], 0, 'Around 38% of the Delhi–Mumbai Industrial Corridor passes through Rajasthan.', 'DMIC का लगभग 38% भाग राजस्थान से होकर गुजरता है।', { pyqBadge: 'PYQ: RAS / CET', difficulty: 'Easy' }),
  ],
};
