import { CetChapterDeepData } from '../types';
import { CH4_BOOK_PROSE_CHAPTERS } from './ch4Volumes/bookProseChapters';
import { CH4_VOL1_BANKING_GST_REFORMS } from './ch4Volumes/vol1BankingGstReforms';
import { CH4_VOL2_RAJ_ECONOMY_SCHEMES } from './ch4Volumes/vol2RajEconomySchemes';

export const CH4_DEEP: CetChapterDeepData = {
  chapterId: 4,
  lastVerifiedDate: '2026-12-18',
  verifiedSources: [
    'NCERT Economics Class 11 & 12 (Indian Economic Development & Introductory Macroeconomics)',
    'Reserve Bank of India (RBI) — Handbook of Statistics on Indian Economy & MPC Framework',
    'Directorate of Economics & Statistics, Rajasthan — Economic Review (Annual Reference)',
    'Ministry of Finance, Government of India — Union Budget Terminology & PIB Releases',
    'GST Council Official Documentation (gstcouncil.gov.in — incl. 56th Meeting GST 2.0 Rationalisation)',
    'SEBI, NABARD, SIDBI & NITI Aayog Official Institutional Portals',
    'National Statistical Office (NSO / MoSPI) & CACP Official MSP Policy Releases',
    'RIICO, BIP & Rajasthan Cooperative Department Official Records',
  ],
  deepSections: [
    ...CH4_BOOK_PROSE_CHAPTERS,
    ...CH4_VOL1_BANKING_GST_REFORMS,
    ...CH4_VOL2_RAJ_ECONOMY_SCHEMES,
    {
      id: 'c4-deep-national-income-deficits',
      titleEn: 'National Income Aggregates, Inflation & Budget Deficits',
      titleHi: 'राष्ट्रीय आय समुच्चय, मुद्रास्फीति एवं बजट घाटे',
      paragraphsEn: [
        'Every macroeconomics question revolves around three clean conversion pairs: Gross vs Net (Depreciation), Domestic vs National (Net Factor Income from Abroad — NFIA), and Market Price vs Factor Cost (Net Indirect Taxes = Indirect Taxes − Subsidies). In India, official GDP estimates are released by the National Statistical Office (NSO) at constant (base year 2011–12) and current prices.',
        'For government finances, Primary Deficit measures the current year’s borrowing requirement excluding interest obligations on past debt, making it the sharpest indicator of current fiscal discipline.',
      ],
      paragraphsHi: [
        'राष्ट्रीय आय के प्रश्न तीन मूल सूत्रों से हल होते हैं: सकल (Gross) बनाम शुद्ध (Net) = मूल्यह्रास (Depreciation); घरेलू बनाम राष्ट्रीय = विदेशों से शुद्ध कारक आय (NFIA); और बाजार मूल्य (MP) बनाम कारक लागत (FC) = शुद्ध अप्रत्यक्ष कर (NIT)। भारत में GDP के आधिकारिक आँकड़े राष्ट्रीय सांख्यिकी कार्यालय (NSO) द्वारा जारी किए जाते हैं।',
        'राजकोषीय नीति में प्राथमिक घाटा (Primary Deficit = राजकोषीय घाटा − ब्याज भुगतान) वर्तमान वर्ष की वास्तविक उधारी का सबसे सटीक सूचक है।',
      ],
      tables: [
        {
          id: 'c4-deep-tbl-macro',
          titleEn: 'Macroeconomic Formulas & Deficit Definitions',
          titleHi: 'समष्टि अर्थशास्त्र सूत्र एवं घाटे की परिभाषाएँ',
          pyqBadge: 'Verified NCERT',
          headersEn: ['Concept', 'Exact Formula / Meaning'],
          headersHi: ['अवधारणा', 'सटीक सूत्र / अर्थ'],
          rows: [
            { en: ['NDP / NNP', 'NDP = GDP − Depreciation | NNP = GNP − Depreciation'], hi: ['NDP / NNP', 'NDP = GDP − मूल्यह्रास | NNP = GNP − मूल्यह्रास'] },
            { en: ['GNP', 'GDP + NFIA (Net Factor Income from Abroad)'], hi: ['GNP', 'GDP + NFIA (विदेशों से शुद्ध कारक आय)'] },
            { en: ['National Income (NI)', 'NNP at Factor Cost = NNP_MP − Net Indirect Taxes'], hi: ['राष्ट्रीय आय (NI)', 'कारक लागत पर NNP = NNP_MP − शुद्ध अप्रत्यक्ष कर'] },
            { en: ['Revenue Deficit', 'Revenue Expenditure − Revenue Receipts'], hi: ['राजस्व घाटा', 'राजस्व व्यय − राजस्व प्राप्तियाँ'] },
            { en: ['Fiscal Deficit', 'Total Expenditure − Total Receipts (excluding borrowings)'], hi: ['राजकोषीय घाटा', 'कुल व्यय − उधार रहित कुल प्राप्तियाँ'] },
            { en: ['Primary Deficit', 'Fiscal Deficit − Interest Payments'], hi: ['प्राथमिक घाटा', 'राजकोषीय घाटा − ब्याज भुगतान'] },
            { en: ['Demand-Pull vs Cost-Push', 'Demand-Pull: excess aggregate demand; Cost-Push: higher input/oil costs'], hi: ['माँग-जनित बनाम लागत-जनित मुद्रास्फीति', 'माँग-जनित: अतिरिक्त माँग; लागत-जनित: कच्चे माल/ईंधन की लागत वृद्धि'] },
            { en: ['Stagflation', 'High Inflation + Stagnant Growth + High Unemployment simultaneously'], hi: ['स्टैगफ्लेशन (निस्पंद स्फीति)', 'उच्च मुद्रास्फीति + मंदी (स्थिर विकास) + उच्च बेरोजगारी'] },
          ],
        },
        {
          id: 'c4-deep-tbl-fyp',
          titleEn: 'Five-Year Plans of India (Quick Landmark Table)',
          titleHi: 'भारत की पंचवर्षीय योजनाएँ (प्रमुख मॉडल एवं लक्ष्य)',
          headersEn: ['Plan', 'Period', 'Model / Key Landmark'],
          headersHi: ['योजना', 'अवधि', 'मॉडल / मुख्य विशेषता'],
          rows: [
            { en: ['1st Plan', '1951–56', 'Harrod–Domar model; focus on Agriculture & Irrigation (Bhakra-Nangal)'], hi: ['प्रथम योजना', '1951–56', 'हैरॉड-डोमर मॉडल; कृषि व सिंचाई पर बल'] },
            { en: ['2nd Plan', '1956–61', 'P.C. Mahalanobis model; Heavy Industries (Bhilai, Durgapur, Rourkela)'], hi: ['द्वितीय योजना', '1956–61', 'पी.सी. महालनोबिस मॉडल; भारी उद्योग'] },
            { en: ['4th / 5th Plan', '1969–74 / 1974–78', '14 Bank Nationalization (1969) | "Garibi Hatao" slogan (5th)'], hi: ['चतुर्थ / पंचम योजना', '1969–74 / 1974–78', '14 बैंकों का राष्ट्रीयकरण (1969) | "गरीबी हटाओ" (5वीं)'] },
            { en: ['8th Plan', '1992–97', 'Post-1991 LPG Reforms; Human Resource Development'], hi: ['आठवीं योजना', '1992–97', '1991 के LPG सुधारों के बाद मानव संसाधन विकास'] },
            { en: ['12th Plan (Last)', '2012–17', 'Faster, Sustainable & More Inclusive Growth (replaced by NITI Aayog, 2015)'], hi: ['बारहवीं (अंतिम) योजना', '2012–17', 'तीव्र, संपोषणीय व समावेशी विकास (2015 में नीति आयोग)'] },
          ],
        },
      ],
    },
    {
      id: 'c4-deep-raj-livestock-energy',
      titleEn: 'Rajasthan Livestock Breeds, Energy Hubs & Tourism Circuits',
      titleHi: 'राजस्थान की पशुधन नस्लें, ऊर्जा केंद्र एवं पर्यटन सर्किट',
      paragraphsEn: [
        'Animal husbandry contributes a vital cushion to Rajasthan’s rural GDP, especially in arid districts where crop failure risks are high. RSSB exams frequently test exact matching of indigenous cattle, sheep, goat, and camel breeds to their native belts.',
        'In energy, Rajasthan is a national leader in solar capacity (including the Bhadla Solar Park in Phalodi/Jodhpur region) alongside thermal plants (Suratgarh, Kota, Chhabra), nuclear power (Rawatbhata, Chittorgarh — India’s 2nd nuclear power plant built with Canadian collaboration), and wind energy corridors in Jaisalmer and Pratapgarh.',
      ],
      paragraphsHi: [
        'शुष्क जलवायु के कारण पशुपालन राजस्थान की ग्रामीण अर्थव्यवस्था की रीढ़ है। RSSB परीक्षाओं में गाय, भेड़, बकरी व ऊँट की देशी नस्लों और उनके मूल क्षेत्रों का मिलान बार-बार पूछा जाता है।',
        'ऊर्जा क्षेत्र में राजस्थान भड़ला सोलर पार्क के साथ सौर ऊर्जा में अग्रणी है, जबकि रावतभाटा (चित्तौड़गढ़) में कनाडा के सहयोग से स्थापित भारत का दूसरा परमाणु ऊर्जा संयंत्र स्थित है।',
      ],
      tables: [
        {
          id: 'c4-deep-tbl-breeds',
          titleEn: 'Verified Indigenous Livestock Breeds of Rajasthan',
          titleHi: 'राजस्थान की प्रमुख देशी पशुधन नस्लें',
          pyqBadge: 'RSSB Repeated',
          headersEn: ['Animal', 'Major Breeds', 'Signature Region / Fact'],
          headersHi: ['पशु', 'प्रमुख नस्लें', 'मूल क्षेत्र / विशेषता'],
          rows: [
            { en: ['Cattle (Cow)', 'Tharparkar, Rathi, Gir, Kankrej, Nagauri, Malvi', 'Rathi = "Kamdhenu of Rajasthan"; Nagauri = best draft bullock'], hi: ['गाय', 'थारपारकर, राठी, गिर, काँकरेज, नागौरी, मालवी', 'राठी = "राजस्थान की कामधेनु"; नागौरी = श्रेष्ठ भारवाहक'] },
            { en: ['Sheep', 'Chokla, Jaisalmeri, Marwari, Magra, Pugal, Sonadi', 'Chokla = "Merino of India" (finest carpet wool)'], hi: ['भेड़', 'चोकला, जैसलमेरी, मारवाड़ी, मगरा, पूगल, सोनाड़ी', 'चोकला = "भारत की मेरिनो" (उत्तम ऊन)'] },
            { en: ['Goat', 'Jamunapari, Barbari, Sirohi, Marwari, Jakhrana', 'Jakhrana (Alwar) & Jamunapari = high milk yield'], hi: ['बकरी', 'जमुनापारी, बरबरी, सिरोही, मारवाड़ी, जखराना', 'जखराना व जमुनापारी = उच्च दुग्ध उत्पादन'] },
            { en: ['Buffalo / Camel', 'Buffalo: Murrah, Bhadawari | Camel: Nachna, Bikaneri, Jaisalmeri', 'Nachna camel famous for speed & dance; State Heritage Animal: Camel (2014)'], hi: ['भैंस / ऊँट', 'भैंस: मुर्रा, भदावरी | ऊँट: नाचना, बीकानेरी, जैसलमेरी', 'नाचना ऊँट गति हेतु प्रसिद्ध; ऊँट = राज्य पशु (पशुधन श्रेणी, 2014)'] },
          ],
        },
        {
          id: 'c4-deep-tbl-tourism',
          titleEn: 'Major Energy Plants & Tourism Circuits',
          titleHi: 'प्रमुख ऊर्जा संयंत्र एवं पर्यटन सर्किट',
          headersEn: ['Sector', 'Hub / Circuit', 'Verified Detail'],
          headersHi: ['क्षेत्र', 'केंद्र / सर्किट', 'सत्यापित विवरण'],
          rows: [
            { en: ['Nuclear Power', 'Rawatbhata (RAPP)', 'Chittorgarh; Pressurized Heavy Water Reactor (Canada collab.)'], hi: ['परमाणु ऊर्जा', 'रावतभाटा (RAPP)', 'चित्तौड़गढ़; कनाडा के सहयोग से स्थापित'] },
            { en: ['Supercritical Thermal', 'Suratgarh, Chhabra, Kota', 'Key coal-based base-load plants under RVUNL'], hi: ['तापीय ऊर्जा', 'सूरतगढ़, छबड़ा, कोटा', 'RVUNL के प्रमुख कोयला आधारित संयंत्र'] },
            { en: ['Solar & Wind', 'Bhadla Solar Park | Jaisalmer–Barmer–Pratapgarh', 'One of the world’s largest solar parks; strong desert wind corridor'], hi: ['सौर व पवन ऊर्जा', 'भड़ला सोलर पार्क | जैसलमेर–बाड़मेर–प्रतापगढ़', 'विश्व के सबसे बड़े सोलर पार्कों में शामिल'] },
            { en: ['Desert Circuit', 'Jaisalmer–Jodhpur–Bikaner–Barmer', 'Major international heritage & sand-dune tourism circuit'], hi: ['मरु (Desert) सर्किट', 'जैसलमेर–जोधपुर–बीकानेर–बाड़मेर', 'प्रमुख अंतरराष्ट्रीय हेरिटेज व मरुस्थल पर्यटन'] },
            { en: ['Golden Triangle', 'Delhi–Agra–Jaipur', 'India’s iconic heritage tourism corridor'], hi: ['स्वर्णिम त्रिभुज', 'दिल्ली–आगरा–जयपुर', 'भारत का सर्वाधिक प्रसिद्ध पर्यटन मार्ग'] },
          ],
        },
      ],
    },
  ],
  examTraps: [
    {
      trapEn: 'Mixing up WPI (Wholesale Price Index) and CPI (Consumer Price Index).',
      trapHi: 'थोक मूल्य सूचकांक (WPI) और उपभोक्ता मूल्य सूचकांक (CPI) में भ्रम।',
      factEn: 'WPI excludes SERVICES and is published by DPIIT (Ministry of Commerce). CPI includes goods AND services and is published by NSO (MoSPI); RBI uses CPI (Combined) as its inflation target.',
      factHi: 'WPI में सेवाएँ (Services) शामिल नहीं होतीं; CPI (NSO द्वारा जारी) में वस्तुएँ व सेवाएँ दोनों शामिल होती हैं और RBI इसी को मुद्रास्फीति लक्ष्य मानता है।',
    },
    {
      trapEn: 'Confusing Balance of Payments Current Account vs Capital Account.',
      trapHi: 'चालू खाता (Current Account) और पूँजी खाता (Capital Account) मिला देना।',
      factEn: 'Current Account = Goods, Services, Remittances, Income. Capital Account = FDI, FPI, External Borrowings, Forex Reserves change.',
      factHi: 'चालू खाता = वस्तु, सेवा, प्रेषण (Remittances), आय। पूँजी खाता = FDI, FPI, बाह्य ऋण।',
    },
    {
      trapEn: 'Assuming Petroleum products and Alcohol are already taxed under GST.',
      trapHi: 'पेट्रोलियम उत्पाद व मानव उपभोग की मदिरा को GST के दायरे में मान लेना।',
      factEn: 'Alcohol for human consumption is constitutionally outside GST permanently. Five petroleum items (Crude, Diesel, Petrol, Natural Gas, ATF) remain outside GST until the GST Council recommends otherwise.',
      factHi: 'मानव उपभोग हेतु मदिरा स्थायी रूप से GST के बाहर है। पाँच पेट्रोलियम उत्पाद (कच्चा तेल, डीजल, पेट्रोल, प्राकृतिक गैस, ATF) GST परिषद की आगामी सिफारिश तक बाहर हैं।',
    },
    {
      trapEn: 'Confusing who recommends MSP versus who approves it.',
      trapHi: 'MSP की सिफारिश करने वाली संस्था और अंतिम घोषणा करने वाली संस्था में भ्रम।',
      factEn: 'CACP (Commission for Agricultural Costs and Prices) only RECOMMENDS MSP. Final approval/announcement is made by the CCEA (Cabinet Committee on Economic Affairs).',
      factHi: 'CACP केवल MSP की सिफारिश करता है; अंतिम स्वीकृति व घोषणा आर्थिक मामलों की मंत्रिमंडलीय समिति (CCEA) करती है।',
    },
    {
      trapEn: 'Mixing up Father of Green Revolution globally vs in India.',
      trapHi: 'विश्व स्तर और भारत में हरित क्रांति के जनक के नाम बदल देना।',
      factEn: 'Global Father of Green Revolution = Dr. Norman Borlaug (Nobel Peace Prize 1970). Indian Father of Green Revolution = Dr. M.S. Swaminathan.',
      factHi: 'विश्व में हरित क्रांति के जनक = डॉ. नॉर्मन बोरलॉग (नोबेल 1970)। भारत में हरित क्रांति के जनक = डॉ. एम.एस. स्वामीनाथन।',
    },
    {
      trapEn: 'Using old 12% and 28% GST slabs as current active tiers after Sept 2025.',
      trapHi: 'सितंबर 2025 के बाद भी 12% व 28% GST स्लैब को सक्रिय मुख्य स्लैब मान लेना।',
      factEn: 'Under GST 2.0 (effective 22 September 2025, following the 56th GST Council meeting), the 12% and 28% brackets were collapsed into 0%, 5% (merit), 18% (standard), and a special 40% demerit/luxury rate (3% on gold).',
      factHi: '22 सितंबर 2025 से प्रभावी GST 2.0 के अंतर्गत 12% व 28% स्लैब को समाप्त कर 0%, 5% (मेरिट), 18% (मानक) तथा विलासिता/हानिकारक वस्तुओं पर विशेष 40% दर (सोने पर 3%) लागू की गई है।',
    },
  ],
};
