import { CetChapter } from './types';
import { mcq } from './helpers';

export const CHAPTER_8: CetChapter = {
  id: 8,
  code: 'CET-G-08',
  slug: 'basic-computer-knowledge',
  titleEn: 'Basic Computer Knowledge',
  titleHi: 'बुनियादी कंप्यूटर ज्ञान',
  weightageEn: '8–10 Questions (16–20 Marks)',
  weightageHi: '8–10 प्रश्न (16–20 अंक)',
  priority: 'Scoring',
  overviewEn:
    'High-accuracy scoring section covering computer architecture, RAM/ROM memory hierarchy, MS Office (Word, Excel, PowerPoint), operating systems, networking protocols, and cyber security basics.',
  overviewHi:
    'यह अत्यंत स्कोरिंग खंड है जिसमें कंप्यूटर संरचना, मेमोरी (RAM/ROM), MS Office (Word, Excel, PowerPoint), ऑपरेटिंग सिस्टम, नेटवर्किंग प्रोटोकॉल और साइबर सुरक्षा के मूल प्रश्न पूछे जाते हैं।',
  expectedMcqCount: 15,
  parts: [
    {
      id: 'ch8-p1',
      partLabelEn: 'Notes',
      partLabelHi: 'नोट्स',
      titleEn: 'Computer Fundamentals, Memory, MS Office & Networking',
      titleHi: 'कंप्यूटर मूल बातें, मेमोरी, MS Office व नेटवर्किंग',
      summaryEn:
        'Master volatile vs non-volatile memory, Excel cell references/formulas, Word & PowerPoint shortcuts, OSI/TCP-IP basics, and malware types.',
      summaryHi:
        'अस्थायी बनाम स्थायी मेमोरी, Excel फॉर्मूले व सेल रेफरेंस, Word/PowerPoint शॉर्टकट, नेटवर्किंग डिवाइस एवं मालवेयर के प्रकारों को संक्षेप में दोहराएं।',
      keyPoints: [
        {
          en: 'RAM (Random Access Memory) is volatile primary memory; data clears when power turns off. ROM, Hard Disk, and SSD are non-volatile.',
          hi: 'RAM (रैंडम एक्सेस मेमोरी) अस्थायी (Volatile) प्राथमिक मेमोरी है; बिजली जाने पर डेटा मिट जाता है। ROM, हार्ड डिस्क व SSD स्थायी (Non-volatile) हैं।',
          pyqBadge: 'PYQ: CET / Patwari',
        },
        {
          en: 'Speed hierarchy of memory (fastest to slowest): CPU Registers > Cache (L1/L2/L3) > RAM > SSD > HDD > Magnetic Tape.',
          hi: 'मेमोरी गति क्रम (तेज़ से धीमा): CPU रजिस्टर > कैश (L1/L2/L3) > RAM > SSD > HDD > मैग्नेटिक टेप।',
          pyqBadge: 'PYQ: VDO / Jr. Acct.',
        },
        {
          en: 'In MS Excel, every formula begins with "="; absolute cell reference uses "$" (e.g., $A$1). Ctrl + ; inserts today’s date.',
          hi: 'MS Excel में प्रत्येक फॉर्मूला "=" से शुरू होता है; निरपेक्ष (Absolute) सेल रेफरेंस में "$" का उपयोग होता है (जैसे $A$1)। Ctrl + ; से आज की तिथि डलती है।',
          pyqBadge: 'PYQ: CET Grad 2024',
        },
        {
          en: 'Phishing uses fake emails/sites to steal credentials; Ransomware encrypts user files and demands payment; Firewall filters unauthorized traffic.',
          hi: 'फ़िशिंग नकली ईमेल/वेबसाइट से पासवर्ड चुराने की तकनीक है; रैनसमवेयर फ़ाइलों को एन्क्रिप्ट कर फिरौती मांगता है; फ़ायरवॉल अनधिकृत ट्रैफ़िक रोकता है।',
        },
      ],
      tables: [
        {
          id: 'ch8-t1',
          titleEn: 'Essential MS Office Keyboard Shortcuts',
          titleHi: 'महत्वपूर्ण MS Office कीबोर्ड शॉर्टकट',
          headersEn: ['Shortcut', 'Application', 'Function'],
          headersHi: ['शॉर्टकट', 'एप्लिकेशन', 'कार्य'],
          pyqBadge: 'PYQ: Patwari / CET',
          rows: [
            { en: ['Ctrl + K', 'Word / Excel', 'Insert Hyperlink'], hi: ['Ctrl + K', 'Word / Excel', 'हाइपरलिंक जोड़ना'] },
            { en: ['Ctrl + H', 'Word / Excel', 'Find and Replace'], hi: ['Ctrl + H', 'Word / Excel', 'खोजें और बदलें (Find & Replace)'] },
            { en: ['F5', 'PowerPoint', 'Start Slide Show from beginning'], hi: ['F5', 'PowerPoint', 'शुरू से स्लाइड शो चलाना'] },
            { en: ['Shift + F5', 'PowerPoint', 'Start Slide Show from current slide'], hi: ['Shift + F5', 'PowerPoint', 'वर्तमान स्लाइड से शो चलाना'] },
            { en: ['F2', 'Excel', 'Edit active cell contents'], hi: ['F2', 'Excel', 'सक्रिय सेल को संपादित करना'] },
            { en: ['F7', 'MS Office', 'Spelling & Grammar check'], hi: ['F7', 'MS Office', 'वर्तनी व व्याकरण जांच'] },
          ],
        },
        {
          id: 'ch8-t2',
          titleEn: 'Key Storage Units & Network Protocols',
          titleHi: 'स्टोरेज इकाइयाँ व प्रमुख नेटवर्क प्रोटोकॉल',
          headersEn: ['Term', 'Exact Value / Port', 'Exam Pointer'],
          headersHi: ['शब्द', 'मान / पोर्ट', 'परीक्षा बिंदु'],
          rows: [
            { en: ['1 Nibble / 1 Byte', '4 Bits / 8 Bits', 'Smallest addressable unit = Byte'], hi: ['1 निबल / 1 बाइट', '4 बिट / 8 बिट', 'सबसे छोटी एड्रेस योग्य इकाई = बाइट'] },
            { en: ['1 KB / 1 MB / 1 GB', '1024 B / 1024 KB / 1024 MB', 'Binary power 2^10'], hi: ['1 KB / 1 MB / 1 GB', '1024 B / 1024 KB / 1024 MB', 'द्विआधारी घात 2^10'] },
            { en: ['HTTP / HTTPS', 'Port 80 / Port 443', 'Secure web uses SSL/TLS'], hi: ['HTTP / HTTPS', 'पोर्ट 80 / पोर्ट 443', 'सुरक्षित वेब SSL/TLS उपयोग करता है'] },
            { en: ['SMTP / POP3', 'Port 25 / Port 110', 'Sending / Receiving Email'], hi: ['SMTP / POP3', 'पोर्ट 25 / पोर्ट 110', 'ईमेल भेजने / प्राप्त करने हेतु'] },
          ],
        },
      ],
    },
  ],
  mcqs: [
    mcq('c8-q1', 8, 'ch8-p1', 'Which of the following is the fastest memory in a computer system?', 'कंप्यूटर प्रणाली में निम्न में से सबसे तेज़ मेमोरी कौन सी है?', ['RAM', 'Hard Disk', 'CPU Registers', 'DVD-ROM'], ['RAM', 'हार्ड डिस्क', 'CPU रजिस्टर', 'DVD-ROM'], 2, 'CPU Registers reside directly inside the processor and offer the lowest access latency, faster even than L1 cache and RAM.', 'CPU रजिस्टर सीधे प्रोसेसर के अंदर स्थित होते हैं और कैश व RAM से भी अधिक तेज़ गति प्रदान करते हैं।', { pyqBadge: 'PYQ: CET / Patwari', difficulty: 'Easy' }),
    mcq('c8-q2', 8, 'ch8-p1', 'How many bits are equal to 1 Nibble?', '1 निबल कितने बिट के बराबर होता है?', ['2 bits', '4 bits', '8 bits', '16 bits'], ['2 बिट', '4 बिट', '8 बिट', '16 बिट'], 1, '1 Nibble equals 4 bits (half a byte), whereas 1 Byte equals 8 bits.', '1 निबल में 4 बिट होते हैं (आधा बाइट), जबकि 1 बाइट में 8 बिट होते हैं।', { pyqBadge: 'PYQ: VDO', difficulty: 'Easy' }),
    mcq('c8-q3', 8, 'ch8-p1', 'Which shortcut key starts a Microsoft PowerPoint slide show from the current slide?', 'PowerPoint में वर्तमान स्लाइड से स्लाइड शो शुरू करने की शॉर्टकट कुंजी कौन सी है?', ['F5', 'Shift + F5', 'Ctrl + F5', 'Alt + F5'], ['F5', 'Shift + F5', 'Ctrl + F5', 'Alt + F5'], 1, 'F5 starts from the first slide, while Shift + F5 starts the presentation from the currently selected slide.', 'F5 पहली स्लाइड से शो शुरू करता है जबकि Shift + F5 वर्तमान स्लाइड से स्लाइड शो चलाता है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Moderate' }),
    mcq('c8-q4', 8, 'ch8-p1', 'Which symbol is used to create an absolute cell reference in MS Excel?', 'MS Excel में निरपेक्ष (Absolute) सेल रेफरेंस बनाने हेतु किस चिह्न का उपयोग होता है?', ['#', '&', '$', '%'], ['#', '&', '$', '%'], 2, 'The dollar sign ($) locks column and/or row references, e.g., $A$1, when copying formulas.', 'डॉलर चिह्न ($) फॉर्मूला कॉपी करते समय पंक्ति व कॉलम रेफरेंस ($A$1) को स्थिर रखता है।', { pyqBadge: 'PYQ: CET Grad', difficulty: 'Easy' }),
    mcq('c8-q5', 8, 'ch8-p1', 'Which protocol is primarily used to send emails from a client to a mail server?', 'ईमेल भेजने के लिए मुख्य रूप से किस प्रोटोकॉल का उपयोग किया जाता है?', ['POP3', 'IMAP', 'SMTP', 'FTP'], ['POP3', 'IMAP', 'SMTP', 'FTP'], 2, 'Simple Mail Transfer Protocol (SMTP) handles outgoing email; POP3 and IMAP handle incoming mail retrieval.', 'SMTP (Simple Mail Transfer Protocol) ईमेल भेजने के लिए प्रयुक्त होता है; POP3 और IMAP ईमेल प्राप्त करने हेतु।', { pyqBadge: 'PYQ: Jr. Acct.', difficulty: 'Moderate' }),
    mcq('c8-q6', 8, 'ch8-p1', 'Which of the following is NOT an input device?', 'निम्नलिखित में से कौन सा इनपुट डिवाइस नहीं है?', ['MICR', 'OCR', 'Plotter', 'Trackball'], ['MICR', 'OCR', 'प्लॉटर', 'ट्रैकबॉल'], 2, 'A Plotter is a hard-copy vector output device used for engineering drawings and banners.', 'प्लॉटर एक आउटपुट डिवाइस है जो इंजीनियरिंग आरेख व बड़े बैनर प्रिंट करने हेतु उपयोग होता है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c8-q7', 8, 'ch8-p1', 'Which MS Word shortcut opens the Find and Replace dialog box?', 'MS Word में Find and Replace डायलॉग बॉक्स खोलने का शॉर्टकट क्या है?', ['Ctrl + F', 'Ctrl + H', 'Ctrl + K', 'Ctrl + R'], ['Ctrl + F', 'Ctrl + H', 'Ctrl + K', 'Ctrl + R'], 1, 'Ctrl + H directly opens the Replace tab inside the Find and Replace dialog in MS Office apps.', 'Ctrl + H सीधे Find and Replace बॉक्स का Replace टैब खोलता है।', { difficulty: 'Easy' }),
    mcq('c8-q8', 8, 'ch8-p1', 'Which generation of computers introduced Integrated Circuits (IC)?', 'कंप्यूटर की किस पीढ़ी में इंटीग्रेटेड सर्किट (IC) का उपयोग शुरू हुआ?', ['First Generation', 'Second Generation', 'Third Generation', 'Fourth Generation'], ['प्रथम पीढ़ी', 'द्वितीय पीढ़ी', 'तृतीय पीढ़ी', 'चतुर्थ पीढ़ी'], 2, '1st Gen: Vacuum Tubes; 2nd Gen: Transistors; 3rd Gen: ICs (SSI/MSI); 4th Gen: Microprocessors (VLSI).', 'प्रथम: वैक्यूम ट्यूब, द्वितीय: ट्रांजिस्टर, तृतीय: IC (एकीकृत परिपथ), चतुर्थ: माइक्रोप्रोसेसर।', { pyqBadge: 'PYQ: VDO', difficulty: 'Easy' }),
    mcq('c8-q9', 8, 'ch8-p1', 'What does HTTPS stand for?', 'HTTPS का पूर्ण रूप क्या है?', ['HyperText Transfer Protocol System', 'HyperText Transfer Protocol Secure', 'High Transfer Text Protocol Service', 'HyperTerminal Transfer Protocol Secure'], ['हाइपरटेक्स्ट ट्रांसफर प्रोटोकॉल सिस्टम', 'हाइपरटेक्स्ट ट्रांसफर प्रोटोकॉल सिक्योर', 'हाई ट्रांसफर टेक्स्ट प्रोटोकॉल सर्विस', 'हाइपरटर्मिनल ट्रांसफर प्रोटोकॉल सिक्योर'], 1, 'HTTPS encrypts HTTP traffic using SSL/TLS over default TCP port 443.', 'HTTPS, SSL/TLS एन्क्रिप्शन के साथ पोर्ट 443 पर सुरक्षित संचार करता है।', { difficulty: 'Easy' }),
    mcq('c8-q10', 8, 'ch8-p1', 'Which software component directly manages hardware resources and acts as an interface between user and hardware?', 'कौन सा सॉफ्टवेयर सीधे हार्डवेयर संसाधनों का प्रबंधन कर उपयोगकर्ता व हार्डवेयर के बीच सेतु का कार्य करता है?', ['Compiler', 'Operating System', 'Spreadsheet', 'Browser'], ['कंपाइलर', 'ऑपरेटिंग सिस्टम', 'स्प्रेडशीट', 'ब्राउज़र'], 1, 'The Operating System (Windows, Linux, macOS) handles memory, CPU scheduling, file systems, and I/O devices.', 'ऑपरेटिंग सिस्टम (Windows, Linux, macOS) मेमोरी, प्रोसेसर और I/O उपकरणों का प्रबंधन करता है।', { difficulty: 'Easy' }),
    mcq('c8-q11', 8, 'ch8-p1', 'In MS Excel, what is the output of =SUM(5, 10, 15)/3?', 'MS Excel में =SUM(5, 10, 15)/3 का मान क्या होगा?', ['5', '10', '15', '30'], ['5', '10', '15', '30'], 1, 'SUM(5, 10, 15) returns 30; dividing by 3 gives 10.', 'SUM(5, 10, 15) का मान 30 होता है; 3 से भाग देने पर 10 प्राप्त होता है।', { difficulty: 'Easy' }),
    mcq('c8-q12', 8, 'ch8-p1', 'Which cyber attack encrypts a victim’s files and demands money to unlock them?', 'कौन सा साइबर हमला पीड़ित की फ़ाइलों को एन्क्रिप्ट करके खोलने के बदले फिरौती मांगता है?', ['Phishing', 'Ransomware', 'Spyware', 'Adware'], ['फ़िशिंग', 'रैनसमवेयर', 'स्पाईवेयर', 'एडवेयर'], 1, 'Ransomware locks access to files or systems using encryption until a ransom payment is demanded.', 'रैनसमवेयर फ़ाइलों को लॉक/एन्क्रिप्ट कर उन्हें अनलॉक करने के बदले फिरौती मांगता है।', { pyqBadge: 'PYQ: CET', difficulty: 'Moderate' }),
    mcq('c8-q13', 8, 'ch8-p1', 'Which function key checks Spelling and Grammar in MS Word?', 'MS Word में वर्तनी व व्याकरण जांचने हेतु किस फंक्शन कुंजी का उपयोग होता है?', ['F2', 'F5', 'F7', 'F12'], ['F2', 'F5', 'F7', 'F12'], 2, 'F7 runs Spelling & Grammar; F12 opens Save As; F2 edits cell in Excel / renames file in Windows.', 'F7 से वर्तनी व व्याकरण जांच होती है; F12 से Save As खुलता है।', { pyqBadge: 'PYQ: Patwari', difficulty: 'Easy' }),
    mcq('c8-q14', 8, 'ch8-p1', 'Which device connects two different networks using IP addresses and routes packets?', 'IP पते का उपयोग कर दो अलग-अलग नेटवर्क को जोड़ने व पैकेट रूट करने वाला उपकरण कौन सा है?', ['Hub', 'Repeater', 'Router', 'Switch (L2)'], ['हब', 'रिपीटर', 'राउटर', 'स्विच (L2)'], 2, 'A Router operates at OSI Layer 3 (Network Layer) and directs data packets across distinct networks using IP addresses.', 'राउटर OSI की नेटवर्क लेयर (लेयर 3) पर कार्य करता है और IP पतों के आधार पर डेटा रूट करता है।', { difficulty: 'Moderate' }),
    mcq('c8-q15', 8, 'ch8-p1', 'Which memory type is non-volatile and can be electrically erased and reprogrammed in blocks?', 'कौन सी मेमोरी स्थायी (Non-volatile) होती है तथा ब्लॉक में विद्युत रूप से मिटाई व पुनः लिखी जा सकती है?', ['SRAM', 'DRAM', 'Flash Memory', 'Mask ROM'], ['SRAM', 'DRAM', 'फ़्लैश मेमोरी', 'मास्क ROM'], 2, 'Flash Memory (used in USB drives and SSDs) is EEPROM-derived non-volatile storage erasable in blocks.', 'फ़्लैश मेमोरी (SSD व पेन ड्राइव में प्रयुक्त) ब्लॉक में विद्युत रूप से मिटने योग्य स्थायी मेमोरी है।', { pyqBadge: 'PYQ: VDO / CET', difficulty: 'Moderate' }),
  ],
};
