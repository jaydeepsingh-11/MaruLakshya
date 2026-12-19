import { CetChapterDeepData } from '../types';
import { CH8_BOOK_PROSE_CHAPTERS } from './ch8Volumes/bookProseChapters';
import { CH8_VOL1_HARDWARE_OS_NET } from './ch8Volumes/vol1HardwareOsNet';
import { CH8_VOL2_OFFICE_CYBER } from './ch8Volumes/vol2OfficeCyber';

export const CH8_DEEP: CetChapterDeepData = {
  chapterId: 8,
  lastVerifiedDate: '2026-12-18',
  verifiedSources: [
    'NCERT Computer Science Class 11 & 12 (Official Textbooks)',
    'RS-CIT / VMOU Kota Official IT Syllabus & Study Modules',
    'CERT-In (Indian Computer Emergency Response Team) & Information Technology Act, 2000 (with 2008 amendments)',
    'ISO / IEC OSI 7-Layer Standards & IEEE Networking Specifications',
    'RSSB Graduate CET & Patwari Official Computer Question Banks',
  ],
  deepSections: [
    ...CH8_BOOK_PROSE_CHAPTERS,
    ...CH8_VOL1_HARDWARE_OS_NET,
    ...CH8_VOL2_OFFICE_CYBER,
    {
      id: 'c8-deep-number-osi',
      titleEn: 'Number Systems, CPU Cycle & OSI 7-Layer Network Model',
      titleHi: 'संख्या प्रणाली, CPU चक्र एवं OSI 7-लेयर नेटवर्क मॉडल',
      paragraphsEn: [
        'Digital computers compute internally in Binary (Base 2: 0 and 1). Octal (Base 8) groups 3 binary bits per digit, while Hexadecimal (Base 16: 0–9, A–F) groups 4 binary bits per digit—widely used in memory addresses and MAC addresses.',
        'At the core of the CPU (Central Processing Unit), the Control Unit (CU) coordinates the Fetch → Decode → Execute → Store instruction cycle while the ALU (Arithmetic Logic Unit) executes calculations and logical comparisons.',
      ],
      paragraphsHi: [
        'कंप्यूटर आंतरिक रूप से बाइनरी (आधार 2: 0 व 1) में कार्य करता है। ऑक्टल (आधार 8) में 3 बिट्स का एक समूह और हेक्साडेसिमल (आधार 16: 0–9, A–F) में 4 बिट्स का एक समूह होता है।',
        'CPU के भीतर कंट्रोल यूनिट (CU) Fetch → Decode → Execute → Store चक्र को नियंत्रित करती है, जबकि ALU गणितीय और तार्किक संक्रियाएँ करता है।',
      ],
      tables: [
        {
          id: 'c8-deep-tbl-num',
          titleEn: '4 Number Systems Comparison Table',
          titleHi: 'चारों संख्या प्रणालियों की तुलनात्मक तालिका',
          headersEn: ['System', 'Base (Radix)', 'Digits Used', 'Bits per Digit / Use'],
          headersHi: ['प्रणाली', 'आधार', 'प्रयुक्त अंक', 'प्रयोग / बिट्स'],
          rows: [
            { en: ['Binary', '2', '0, 1', '1 bit; native machine language'], hi: ['बाइनरी', '2', '0, 1', '1 बिट; मशीन की मूल भाषा'] },
            { en: ['Octal', '8', '0 to 7', '3 binary bits per digit'], hi: ['ऑक्टल', '8', '0 से 7', 'प्रति अंक 3 बाइनरी बिट्स'] },
            { en: ['Decimal', '10', '0 to 9', 'Human everyday arithmetic'], hi: ['दशमलव (Decimal)', '10', '0 से 9', 'सामान्य मानव गणना'] },
            { en: ['Hexadecimal', '16', '0–9, A–F (A=10..F=15)', '4 binary bits; IPv6, MAC & color codes'], hi: ['हेक्साडेसिमल', '16', '0–9, A–F', '4 बिट्स; IPv6, MAC पता व वेब रंग कोड'] },
          ],
        },
        {
          id: 'c8-deep-tbl-osi',
          titleEn: 'OSI 7-Layer Model (Bottom to Top: 1 → 7)',
          titleHi: 'OSI 7-लेयर मॉडल (नीचे से ऊपर: 1 → 7)',
          pyqBadge: 'RS-CIT Favorite',
          headersEn: ['Layer #', 'Name', 'PDU / Key Device / Protocol'],
          headersHi: ['लेयर क्रम', 'नाम', 'डेटा इकाई / उपकरण / प्रोटोकॉल'],
          rows: [
            { en: ['7', 'Application', 'HTTP, HTTPS, FTP, SMTP, DNS (user interface)'], hi: ['7', 'एप्लिकेशन (Application)', 'HTTP, HTTPS, FTP, SMTP, DNS'] },
            { en: ['6', 'Presentation', 'Encryption (SSL/TLS), compression, JPEG/ASCII'], hi: ['6', 'प्रेजेंटेशन (Presentation)', 'एन्क्रिप्शन, संपीड़न (Compression), फॉर्मेटिंग'] },
            { en: ['5', 'Session', 'Starts, manages & terminates sessions'], hi: ['5', 'सेशन (Session)', 'संवाद सत्र प्रारंभ, प्रबंधन व समापन'] },
            { en: ['4', 'Transport', 'Segments; TCP (reliable) & UDP (fast)'], hi: ['4', 'ट्रांसपोर्ट (Transport)', 'सेगमेंट; TCP (विश्वसनीय) व UDP (तीव्र)'] },
            { en: ['3', 'Network', 'Packets; IP addressing & Router'], hi: ['3', 'नेटवर्क (Network)', 'पैकेट; IP एड्रेसिंग व राउटर (Router)'] },
            { en: ['2', 'Data Link', 'Frames; MAC address & Switch / Bridge'], hi: ['2', 'डेटा लिंक (Data Link)', 'फ्रेम; MAC पता व स्विच (Switch)'] },
            { en: ['1', 'Physical', 'Bits (0/1); Cables, Hub, Repeater'], hi: ['1', 'फिजिकल (Physical)', 'बिट्स (0/1); केबल, हब, रिपीटर'] },
          ],
        },
      ],
    },
    {
      id: 'c8-deep-excel-dbms-cyber',
      titleEn: 'Excel Functions, DBMS/SQL Basics & Cyber Security (IT Act 2000)',
      titleHi: 'MS Excel सूत्र, DBMS/SQL मूल बातें एवं साइबर सुरक्षा (IT Act 2000)',
      paragraphsEn: [
        'Spreadsheet questions test whether you know what each formula returns—every Excel formula MUST start with an equal sign (=). In databases, a Primary Key uniquely identifies every row (no duplicates, no NULL), while a Foreign Key links two tables to maintain referential integrity.',
      ],
      paragraphsHi: [
        'MS Excel का प्रत्येक सूत्र "=" चिह्न से प्रारंभ होता है। डेटाबेस (RDBMS) में Primary Key प्रत्येक पंक्ति की अद्वितीय पहचान करती है (यह खाली/NULL या डुप्लिकेट नहीं हो सकती), जबकि Foreign Key दो तालिकाओं को आपस में जोड़ती है।',
      ],
      tables: [
        {
          id: 'c8-deep-tbl-excel',
          titleEn: 'Essential Excel Functions & SQL Command Groups',
          titleHi: 'प्रमुख MS Excel फ़ंक्शन एवं SQL कमांड वर्ग',
          headersEn: ['Function / SQL Type', 'Purpose / Examples'],
          headersHi: ['फ़ंक्शन / SQL वर्ग', 'कार्य / उदाहरण'],
          rows: [
            { en: ['=COUNT() vs =COUNTA()', 'COUNT counts ONLY numeric cells; COUNTA counts all non-empty cells'], hi: ['=COUNT() बनाम =COUNTA()', 'COUNT केवल संख्याएँ गिनता है; COUNTA सभी गैर-खाली सेल'] },
            { en: ['=IF(cond, true, false)', 'Logical branching inside cells'], hi: ['=IF(शर्त, सही, गलत)', 'तार्किक निर्णय फ़ंक्शन'] },
            { en: ['=VLOOKUP(val, range, col, 0)', 'Exact vertical table lookup (0/FALSE = exact match)'], hi: ['=VLOOKUP(...)', 'लंबवत तालिका में सटीक मान खोजने हेतु'] },
            { en: ['SQL: DDL / DML / DCL', 'DDL: CREATE, ALTER, DROP | DML: SELECT, INSERT, UPDATE, DELETE | DCL: GRANT, REVOKE'], hi: ['SQL वर्ग (DDL/DML/DCL)', 'DDL: CREATE, ALTER, DROP | DML: SELECT, INSERT, UPDATE, DELETE | DCL: GRANT, REVOKE'] },
            { en: ['IPv4 vs IPv6', 'IPv4 = 32-bit (4 octets, dotted decimal) | IPv6 = 128-bit (hexadecimal)'], hi: ['IPv4 बनाम IPv6', 'IPv4 = 32-बिट | IPv6 = 128-बिट (हेक्साडेसिमल)'] },
            { en: ['Common Malware & IT Act', 'Virus (needs host), Worm (self-replicates), Trojan (disguised), Ransomware (locks data); IT Act 2000 (amended 2008)'], hi: ['मालवेयर व IT Act', 'वायरस, वर्म (स्वतः फैलता है), ट्रोजन (छद्म), रैंसमवेयर; IT अधिनियम 2000'] },
          ],
        },
      ],
    },
  ],
  examTraps: [
    {
      trapEn: 'Confusing Bit, Nibble, and Byte.',
      trapHi: 'बिट, निबल और बाइट में भ्रम।',
      factEn: '1 Bit = 0 or 1. 1 Nibble = 4 Bits. 1 Byte = 8 Bits. 1 KB = 1024 Bytes (binary IEC convention in exams).',
      factHi: '1 बिट = 0 या 1। 1 निबल = 4 बिट्स। 1 बाइट = 8 बिट्स। 1 KB = 1024 बाइट्स।',
    },
    {
      trapEn: 'Thinking Save (Ctrl+S) and Save As (F12) are identical.',
      trapHi: 'Save (Ctrl+S) और Save As (F12) को एक जैसा समझ लेना।',
      factEn: 'Save updates the existing file in place; Save As (F12) creates a new copy with a different name, location, or file format.',
      factHi: 'Save मौजूदा फ़ाइल को अपडेट करता है, जबकि Save As (F12) नए नाम/स्थान/प्रारूप में अलग प्रति बनाता है।',
    },
    {
      trapEn: 'Confusing COUNT with COUNTA in MS Excel.',
      trapHi: 'MS Excel में COUNT और COUNTA फ़ंक्शन को एक मान लेना।',
      factEn: 'COUNT counts cells containing NUMBERS only; COUNTA counts ALL non-empty cells (text, numbers, symbols).',
      factHi: 'COUNT केवल संख्या वाली सेल गिनता है, जबकि COUNTA सभी गैर-खाली सेल (टेक्स्ट, संख्या, प्रतीक) गिनता है।',
    },
    {
      trapEn: 'Confusing Hub with Switch in computer networks.',
      trapHi: 'कंप्यूटर नेटवर्क में हब (Hub) और स्विच (Switch) को एक समझना।',
      factEn: 'A Hub broadcasts incoming data packets blindly to ALL ports; a Switch (Layer 2) intelligently forwards frames only to the specific destination MAC address.',
      factHi: 'हब आने वाले डेटा को सभी पोर्ट पर ब्रॉडकास्ट करता है, जबकि स्विच (Switch) केवल संबंधित लक्ष्य MAC पते पर ही पैकेट भेजता है।',
    },
    {
      trapEn: 'Assuming a Computer Virus can replicate across networks without a host file.',
      trapHi: 'कंप्यूटर वायरस को बिना होस्ट फाइल के नेटवर्क में अपने आप फैलने योग्य मान लेना।',
      factEn: 'A Virus requires a host program/file to spread when executed. A Worm is distinct because it self-replicates across networks independently without needing a host file.',
      factHi: 'वायरस को फैलने के लिए होस्ट फाइल/प्रोग्राम चाहिए, जबकि वर्म (Worm) बिना होस्ट फाइल के नेटवर्क में स्वतः फैलता है।',
    },
    {
      trapEn: 'Forgetting that every valid formula in MS Excel must start with "=".',
      trapHi: 'यह भूल जाना कि MS Excel का प्रत्येक सूत्र "=" से शुरू होना अनिवार्य है।',
      factEn: 'Typing SUM(A1:A5) without "=" treats it as plain text instead of executing calculation.',
      factHi: 'बिना "=" के SUM(A1:A5) लिखने पर एक्सेल इसे फॉर्मूला नहीं बल्कि सादा टेक्स्ट मान लेगा।',
    },
  ],
};
