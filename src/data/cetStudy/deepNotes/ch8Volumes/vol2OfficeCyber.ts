import { CetDeepSection } from '../../types';

/**
 * Chapter 8 Reference Volume 2: MS Office Shortcuts (Word/Excel/PPT expansion),
 * Cyber Security Threats (Phishing, Spyware, Adware) & IT Act Key Sections.
 */
export const CH8_VOL2_OFFICE_CYBER: CetDeepSection[] = [
  {
    id: 'c8-vol2-shortcuts-cyber',
    titleEn: 'Comprehensive MS Office Shortcuts & Cyber Security Matrix',
    titleHi: 'व्यापक MS Office शॉर्टकट एवं साइबर सुरक्षा संदर्भ तालिका',
    paragraphsEn: [
      'A consolidated quick-reference sheet covering expanded keyboard shortcuts for Word, Excel, and PowerPoint alongside cyber threat definitions and Information Technology Act provisions.',
    ],
    paragraphsHi: [
      'Word, Excel व PowerPoint के विस्तारित कीबोर्ड शॉर्टकट तथा साइबर खतरों व IT अधिनियम के प्रमुख प्रावधानों की सारणी।',
    ],
    tables: [
      {
        id: 'c8-vol2-tbl-shortcuts-exp',
        titleEn: 'Expanded MS Office Keyboard Shortcuts',
        titleHi: 'विस्तृत MS Office कीबोर्ड शॉर्टकट',
        pyqBadge: 'RS-CIT / Patwari',
        headersEn: ['Shortcut', 'App', 'Function'],
        headersHi: ['शॉर्टकट', 'एप्लिकेशन', 'कार्य'],
        rows: [
          { en: ['Ctrl + N / Ctrl + O', 'MS Office', 'Open new document / Open existing file'], hi: ['Ctrl + N / Ctrl + O', 'MS Office', 'नया दस्तावेज़ खोलना / मौजूदा फ़ाइल खोलना'] },
          { en: ['Ctrl + P / Ctrl + S', 'MS Office', 'Print dialog / Save document'], hi: ['Ctrl + P / Ctrl + S', 'MS Office', 'प्रिंट संवाद खोलना / फ़ाइल सहेजना'] },
          { en: ['Ctrl + B / Ctrl + I / Ctrl + U', 'MS Word', 'Bold / Italicize / Underline selected text'], hi: ['Ctrl + B / Ctrl + I / Ctrl + U', 'MS Word', 'टेक्स्ट को बोल्ड / इटैलिक / अंडरलाइन करना'] },
          { en: ['Ctrl + Shift + > / <', 'MS Word', 'Increase font size / Decrease font size'], hi: ['Ctrl + Shift + > / <', 'MS Word', 'फ़ॉन्ट आकार बढ़ाना / घटाना'] },
          { en: ['Ctrl + F1', 'MS Office', 'Expand or collapse the Ribbon menu'], hi: ['Ctrl + F1', 'MS Office', 'रिबन मेनू को फैलाना या सिकोड़ना'] },
          { en: ['F12', 'MS Office', 'Open Save As dialog box'], hi: ['F12', 'MS Office', 'Save As डायलॉग बॉक्स खोलना'] },
        ],
      },
      {
        id: 'c8-vol2-tbl-cyber-threats',
        titleEn: 'Cyber Security Threats & IT Act 2000 Provisions',
        titleHi: 'साइबर सुरक्षा खतरे एवं IT अधिनियम 2000 के प्रावधान',
        headersEn: ['Threat / Act', 'Description & Impact'],
        headersHi: ['खतरा / अधिनियम', 'विवरण एवं प्रभाव'],
        rows: [
          { en: ['Spyware', 'Secretly monitors user activity, keystrokes, and browsing data without consent'], hi: ['स्पाईवेयर (Spyware)', 'यूजर की गतिविधियों व कीस्ट्रोक्स को छुपकर रिकॉर्ड करना'] },
          { en: ['Adware', 'Automatically downloads or displays unwanted popup advertisements'], hi: ['एडवेयर (Adware)', 'ब्राउज़र में अवांछित विज्ञापन और पॉप-अप दिखाना'] },
          { en: ['Denial of Service (DoS)', 'Floods a server with fake traffic to crash or exhaust its services'], hi: ['Denial of Service (DoS)', 'सर्वर पर फर्जी ट्रैफिक भेजकर उसे क्रैश करना'] },
          { en: ['IT Act, 2000', 'India’s primary cyber law enacted 17 Oct 2000; major amendments added in 2008'], hi: ['IT अधिनियम, 2000', 'भारत का मुख्य साइबर कानून (17 अक्टूबर 2000 लागू, 2008 में संशोधन)'] },
          { en: ['CERT-In', 'Indian Computer Emergency Response Team — national nodal agency for cyber security'], hi: ['CERT-In', 'भारतीय कंप्यूटर आपातकालीन प्रतिक्रिया टीम (राष्ट्रीय नोडल एजेंसी)'] },
        ],
      },
    ],
  },
];
