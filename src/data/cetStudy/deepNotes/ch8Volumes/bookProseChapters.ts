import { CetDeepSection } from '../../types';

/**
 * Literary textbook-style prose chapters for Chapter 8 (CET-G-08: Basic Computer Knowledge).
 * Flowing, clear textbook prose with minimal crisp key bullets — zero repetition of base tables.
 */
export const CH8_BOOK_PROSE_CHAPTERS: CetDeepSection[] = [
  {
    id: 'c8-book-architecture-memory',
    titleEn: 'Book Reading 1: Computer Architecture Generations, Memory Hierarchy & Bus Organization',
    titleHi: 'पुस्तक पाठ 1: कंप्यूटर पीढ़ियाँ, मेमोरी पदानुक्रम (Hierarchy) एवं बस संरचना',
    paragraphsEn: [
      'The evolution of modern computers traces through five distinct hardware generations defined by core electronic components: 1st Generation (1940–56) relied on fragile, power-hungry Vacuum Tubes (ENIAC, UNIVAC); 2nd Generation (1956–63) replaced tubes with smaller, faster Transistors; 3rd Generation (1964–71) introduced Integrated Circuits (ICs) on silicon chips (SSI/MSI), enabling multi-user operating systems; 4th Generation (1971–present) ushered in Microprocessors via Very Large Scale Integration (VLSI) and ULSI, birthing the Personal Computer (PC) revolution; and 5th Generation represents experimental Artificial Intelligence and parallel processing based on ultra-dense artificial neural networks and quantum computing.',
      'Inside the computer, memory follows a strict speed-versus-capacity hierarchy: CPU Registers (fastest, smallest, built directly into the processor) sit at the apex, followed by L1/L2/L3 Static RAM Cache, volatile Dynamic RAM (DRAM main memory), non-volatile Solid State Drives (SSDs), Hard Disk Drives (HDDs), and archival Magnetic Tapes. To transfer data across components, the motherboard uses three buses: the Data Bus (bidirectional, carrying actual bits), the Address Bus (unidirectional, specifying physical RAM locations), and the Control Bus (coordinating read/write timing signals).',
    ],
    paragraphsHi: [
      'आधुनिक कंप्यूटरों का विकास पाँच प्रमुख पीढ़ियों में हुआ है: प्रथम पीढ़ी (1940–56) वैक्यूम ट्यूब पर आधारित थी (ENIAC, UNIVAC); द्वितीय पीढ़ी (1956–63) में ट्रांजिस्टर आए जिससे कंप्यूटर छोटे व तेज़ हुए; तृतीय पीढ़ी (1964–71) ने सिलिकॉन चिप पर एकीकृत परिपथ (ICs) को जन्म दिया; चतुर्थ पीढ़ी (1971–वर्तमान) VLSI और माइक्रोप्रोसेसर पर आधारित है जिसने पर्सनल कंप्यूटर (PC) क्रांति लाई; और पाँचवीं पीढ़ी कृत्रिम बुद्धिमत्ता (AI) व समानांतर प्रसंस्करण पर केंद्रित है।',
      'कंप्यूटर के भीतर मेमोरी की गति और क्षमता का कड़ा पदानुक्रम होता है: CPU रजिस्टर (सबसे तेज़, सबसे छोटे, सीधे प्रोसेसर में) शीर्ष पर हैं, उसके बाद L1/L2 कैश, मुख्य रैम (DRAM), सॉलिड स्टेट ड्राइव (SSD), हार्ड डिस्क और मैग्नेटिक टेप आते हैं। मदरबोर्ड पर डेटा स्थानांतरण हेतु तीन बसें होती हैं: डेटा बस (द्विदिश, बाइट ले जाती है), एड्रेस बस (एकदिश, मेमोरी पता बताती है) और कंट्रोल बस (संकेत समन्वय)।',
    ],
    facts: [
      {
        hi: 'पीढ़ियाँ: 1st = वैक्यूम ट्यूब • 2nd = ट्रांजिस्टर • 3rd = IC • 4th = माइक्रोप्रोसेसर (VLSI)।',
        en: 'Generations: 1st = Vacuum tubes · 2nd = Transistors · 3rd = ICs · 4th = Microprocessor (VLSI).',
      },
      {
        hi: 'मेमोरी गति क्रम: CPU रजिस्टर > कैश (L1/L2) > RAM > SSD > HDD > मैग्नेटिक टेप।',
        en: 'Speed hierarchy: CPU Registers > Cache > RAM > SSD > HDD > Magnetic Tape.',
      },
      {
        hi: 'मदरबोर्ड बसें: डेटा बस (डेटा संचरण), एड्रेस बस (लोकेशन), कंट्रोल बस (टाइमिंग सिग्नल)।',
        en: 'Motherboard buses: Data bus (payload), Address bus (memory location), Control bus (timing).',
      },
    ],
  },
  {
    id: 'c8-book-os-file-systems',
    titleEn: 'Book Reading 2: Operating System Kernel, Process Management & File Allocation',
    titleHi: 'पुस्तक पाठ 2: ऑपरेटिंग सिस्टम कर्नेल, प्रक्रिया प्रबंधन एवं फाइल प्रणालियाँ',
    paragraphsEn: [
      'The Operating System (OS) is master system software acting as an essential bridge between human users, application programs, and physical hardware. At its heart lies the Kernel—the core program loaded into main memory during boot-up that continuously manages CPU scheduling, memory allocation, input/output devices, and file systems. Operating systems range from Single-user MS-DOS to Multi-user Unix/Linux, Multitasking Windows, and Real-Time Operating Systems (RTOS) used in aerospace and medical life-support.',
      'File management across secondary storage relies on structured file systems: FAT32 (File Allocation Table, widely compatible with older USB drives but limited to 4GB individual file sizes), NTFS (New Technology File System, supporting advanced permissions, encryption, and files exceeding 4GB on Windows), and ext4 (extended file system standard on Linux). When applications run, the OS CPU scheduler manages processes through states (Ready, Running, Blocked/Waiting, Terminated) using time-slicing and interrupt-driven priority algorithms to prevent system deadlock.',
    ],
    paragraphsHi: [
      'ऑपरेटिंग सिस्टम (OS) मुख्य सिस्टम सॉफ्टवेयर है जो यूजर, एप्लिकेशन और हार्डवेयर के बीच सेतु है। इसके केंद्र में कर्नेल (Kernel) होता है जो बूटिंग के समय रैम में लोड होकर CPU शेड्यूलिंग, मेमोरी आवंटन और I/O उपकरणों का प्रबंधन करता है। OS के विभिन्न प्रकार—सिंगल यूजर (MS-DOS), मल्टी-यूजर (Unix/Linux), मल्टीटास्किंग (Windows) और रियल-टाइम (RTOS)—अलग-अलग उद्देश्यों के लिए बने हैं।',
      'फाइल प्रबंधन हेतु फाइल सिस्टम काम आते हैं: FAT32 (पुराने USB हेतु, अधिकतम व्यक्तिगत फाइल आकार 4GB), NTFS (Windows का उन्नत फाइल सिस्टम जो 4GB से बड़ी फाइलें व सुरक्षा अनुमतियाँ संभालता है), और ext4 (Linux मानक)। जब सॉफ्टवेयर चलते हैं, तो OS शेड्यूलर प्रोसेस को Ready, Running और Waiting अवस्थाओं में प्रबंधित करता है ताकि सिस्टम डेडलॉक से बचा रहे।',
    ],
    facts: [
      {
        hi: 'कर्नेल (Kernel): ऑपरेटिंग सिस्टम का केंद्रीय भाग जो बूटिंग के समय मुख्य मेमोरी में लोड होता है।',
        en: 'Kernel: The core OS component loaded into primary RAM during computer boot-up.',
      },
      {
        hi: 'फाइल सिस्टम सीमाएँ: FAT32 (व्यक्तिगत फाइल अधिकतम 4GB) • NTFS (4GB से अधिक समर्थित)।',
        en: 'File systems: FAT32 (max individual file 4GB) · NTFS (supports files > 4GB with security).',
      },
      {
        hi: 'बूटिंग (Booting): कंप्यूटर चालू होने की प्रक्रिया; BIOS/UEFI फर्मवेयर से शुरू होती है।',
        en: 'Booting: Starting up a computer; initialized by firmware ROM/UEFI chip.',
      },
    ],
  },
  {
    id: 'c8-book-networking-osi-tcp',
    titleEn: 'Book Reading 3: Computer Networks, OSI Model Layers & IP Addressing',
    titleHi: 'पुस्तक पाठ 3: कंप्यूटर नेटवर्क, OSI मॉडल की 7 परतें एवं IP एड्रेसिंग',
    paragraphsEn: [
      'Networking connects independent computers to share data and peripherals across scales: PAN (Personal Area Network via Bluetooth), LAN (Local Area Network within a building using Ethernet/Wi-Fi), MAN (Metropolitan Area Network covering a city), and WAN (Wide Area Network, exemplified by the global Internet). To standardize communication, the ISO formulated the 7-layer OSI model—from Layer 1 (Physical layer transmitting raw bits over cables/hubs) up to Layer 7 (Application layer providing user interfaces via HTTP, FTP, and SMTP).',
      'At the network layer, devices are identified by IP addresses. IPv4 uses a 32-bit numerical address written as four octets separated by dots (e.g., 192.168.1.1), yielding roughly 4.3 billion unique addresses; due to IPv4 exhaustion, IPv6 was introduced using a 128-bit hexadecimal format separated by colons. Hardware components route this traffic: Hubs broadcast data blindly to all ports; Switches (Layer 2) direct frames to specific MAC addresses; Routers (Layer 3) connect distinct networks using IP routing tables; and Firewalls inspect incoming and outgoing packets against strict security rules.',
    ],
    paragraphsHi: [
      'कंप्यूटर नेटवर्क डेटा और संसाधनों को साझा करने के लिए विभिन्न दूरियों पर जुड़े होते हैं: PAN (ब्लूटूथ), LAN (एक इमारत में ईथरनेट/वाई-फाई), MAN (शहर स्तर पर), और WAN (वैश्विक इंटरनेट)। संचार को मानकीकृत करने के लिए ISO ने 7-लेयर OSI मॉडल बनाया है—लेयर 1 (फिजिकल — केबल व हब) से लेकर लेयर 7 (एप्लिकेशन — HTTP, FTP, SMTP) तक।',
      'नेटवर्क लेयर पर उपकरणों की पहचान IP पते से होती है। IPv4 एक 32-बिट पता है जो चार भागों में बंटा होता है (जैसे 192.168.1.1); IPv4 की कमी के कारण 128-बिट वाले IPv6 को अपनाया गया जो हेक्साडेसिमल रूप में होता है। हार्डवेयर उपकरणों में हब सभी पोर्ट पर डेटा भेजता है; स्विच (लेयर 2) MAC पते के आधार पर डेटा भेजता है; राउटर (लेयर 3) IP पतों से भिन्न नेटवर्कों को जोड़ता है; और फ़ायरवॉल अवांछित ट्रैफ़िक को रोकता है।',
    ],
    facts: [
      {
        hi: 'IP पते: IPv4 = 32-बिट (डॉटेड दशमलव) • IPv6 = 128-बिट (हेक्साडेसिमल कॉलम)।',
        en: 'IP addresses: IPv4 = 32-bit (dotted decimal) · IPv6 = 128-bit (hexadecimal colon-separated).',
      },
      {
        hi: 'OSI लेयर संक्षिप्त याद रखने की ट्रिक (नीचे से ऊपर): Please Do Not Throw Sausage Pizza Away (Physical, Data Link, Network, Transport, Session, Presentation, Application).',
        en: 'OSI 7 layers mnemonic (Bottom to Top): Physical, Data Link, Network, Transport, Session, Presentation, Application.',
      },
      {
        hi: 'राउटर बनाम स्विच: राउटर Layer 3 (IP एड्रेस) पर काम करता है; स्विच Layer 2 (MAC एड्रेस) पर।',
        en: 'Router vs Switch: Router operates at Layer 3 (IP); Switch operates at Layer 2 (MAC).',
      },
    ],
  },
  {
    id: 'c8-book-ms-office-excel',
    titleEn: 'Book Reading 4: MS Office Mastery — Word Formatting, Excel Formulas & PowerPoint',
    titleHi: 'पुस्तक पाठ 4: MS Office महारत — Word फॉर्मेटिंग, Excel सूत्र एवं PowerPoint',
    paragraphsEn: [
      'MS Office suite forms the core of practical computer questions in Rajasthan competitive examinations. In MS Word, document creation relies on paragraphs, styles, margins, mail merge, and keyboard shortcuts (Ctrl+K for hyperlink, Ctrl+H for find/replace, F7 for spelling check). In MS Excel, spreadsheets organize data in rows (numbered 1, 2, 3…) and columns (lettered A, B, C…), intersecting at cells. Every valid formula MUST begin with an equals sign (=). Absolute cell referencing uses the dollar sign ($A$1) to lock rows and columns during formula dragging, whereas relative referencing ($A1 or A1) updates dynamically.',
      'Excel functions frequently tested in exams include =SUM(), =AVERAGE(), =COUNT() (which counts strictly numeric cells), =COUNTA() (which counts all non-empty cells), =MAX(), =MIN(), =IF(condition, true_val, false_val), and =VLOOKUP(lookup_value, table_array, col_index, [range_lookup]) for exact vertical database matching. In MS PowerPoint, presentations comprise slides managed via Slide Master, custom animations, and transition effects, where F5 launches the slideshow from the very beginning and Shift+F5 begins from the active slide.',
    ],
    paragraphsHi: [
      'MS Office राजस्थान की प्रतियोगी परीक्षाओं का सबसे महत्वपूर्ण प्रायोगिक खंड है। MS Word में दस्तावेज निर्माण, मेल मर्ज और शॉर्टकट (जैसे Ctrl+K हाइपरलिंक, F7 वर्तनी जाँच) मुख्य हैं। MS Excel में स्प्रेडशीट पंक्तियों (1, 2, 3…) और कॉलम (A, B, C…) के कटान बिंदु यानी सेल से बनती है। प्रत्येक फॉर्मूला "=" चिह्न से शुरू होना चाहिए। निरपेक्ष सेल रेफरेंस ($A$1) फॉर्मूला खींचते समय सेल एड्रेस को स्थिर रखता है।',
      'परीक्षा में बार-बार पूछे जाने वाले Excel फ़ंक्शन हैं: =COUNT() (केवल संख्याएँ गिनता है), =COUNTA() (सभी गैर-खाली सेल गिनता है), =IF(), और =VLOOKUP() (लंबवत डेटा खोजने हेतु)। MS PowerPoint में स्लाइड शो शुरू करने के लिए F5 (शुरुआत से) और Shift+F5 (वर्तमान स्लाइड से) कुंजियों का उपयोग होता है।',
    ],
    facts: [
      {
        hi: 'Excel फॉर्मूला नियम: अनिवार्य रूप से "=" चिह्न से प्रारंभ होता है ($A$1 निरपेक्ष सेल है)।',
        en: 'Excel formula rule: Must start with "=" sign ($A$1 is absolute cell reference).',
      },
      {
        hi: 'COUNT बनाम COUNTA: COUNT केवल संख्या गिनता है • COUNTA सभी भरी हुई सेल गिनता है।',
        en: 'COUNT vs COUNTA: COUNT counts numbers only · COUNTA counts all non-empty cells.',
      },
      {
        hi: 'PowerPoint शॉर्टकट: F5 (प्रथम स्लाइड से शो) • Shift+F5 (वर्तमान स्लाइड से शो)।',
        en: 'PowerPoint shortcuts: F5 (start from beginning) · Shift+F5 (start from current slide).',
      },
    ],
  },
  {
    id: 'c8-book-cybersecurity-malware',
    titleEn: 'Book Reading 5: Cybersecurity Threats, Malware Anatomy & IT Act 2000',
    titleHi: 'पुस्तक पाठ 5: साइबर सुरक्षा खतरे, मालवेयर की संरचना एवं सूचना प्रौद्योगिकी अधिनियम 2000',
    paragraphsEn: [
      'As digital infrastructure expands, protecting data against cyber threats becomes vital. Malware (malicious software) encompasses several distinct vector types: Computer Viruses require a host file or program to replicate and spread when executed; Worms are standalone malicious programs that self-replicate across network connections without human intervention; Trojan Horses disguise themselves as legitimate, helpful software while containing hidden malicious payloads; and Ransomware encrypts victim files and demands cryptocurrency payments for decryption keys.',
      'Fraudulent social engineering techniques like Phishing use forged emails and counterfeit websites mimicking banks or government portals to trick users into revealing confidential passwords and OTPs. To secure systems, defensive measures deploy Firewalls (filtering incoming/outgoing packets based on security rules), Antivirus software, and encryption protocols (SSL/TLS). Legally, India governs cyberspace through the Information Technology Act, 2000 (substantially amended in 2008), which penalizes hacking, data theft, cyber terrorism, and online identity theft.',
    ],
    paragraphsHi: [
      'डिजिटल प्रसार के साथ साइबर खतरों से बचाव अनिवार्य हो गया है। मालवेयर (दुर्भावनापूर्ण सॉफ्टवेयर) कई रूपों में आते हैं: कंप्यूटर वायरस (एक्कुट होने पर होस्ट फाइल के जरिए फैलता है), वर्म (बिना किसी यूजर के हस्तक्षेप के नेटवर्क में खुद की प्रतियाँ बनाकर फैलता है), ट्रोजन हॉर्स (उपयोगी सॉफ्टवेयर के रूप में छिपकर नुकसान पहुँचाता है), और रैंसमवेयर (फाइलों को एन्क्रिप्ट कर फिरौती मांगता है)।',
      'फिशिंग जैसी सोशल इंजीनियरिंग तकनीकों में नकली ईमेल व वेबसाइट बनाकर पासवर्ड व OTP चुराए जाते हैं। बचाव के लिए फ़ायरवॉल, एंटीवायरस और एन्क्रिप्शन का उपयोग होता है। कानूनी रूप से भारत में साइबर अपराधों पर नियंत्रण हेतु सूचना प्रौद्योगिकी अधिनियम 2000 (संशोधित 2008) लागू है, जो हैकिंग, डेटा चोरी और साइबर आतंकवाद को दंडनीय बनाता है।',
    ],
    facts: [
      {
        hi: 'मालवेयर भेद: वायरस (होस्ट फाइल चाहिए) • वर्म (स्वयं फैलता है) • ट्रोजन (छद्म रूप) • रैनसमवेयर (फिरौती)।',
        en: 'Malware types: Virus (needs host) · Worm (self-replicating) · Trojan (disguised) · Ransomware (extortion).',
      },
      {
        hi: 'फ़िशिंग (Phishing): नकली ईमेल/वेबसाइट द्वारा गोपनीय पासवर्ड व बैंक विवरण चुराने की तकनीक।',
        en: 'Phishing: Fraudulent technique stealing credentials via fake emails mimicking legitimate entities.',
      },
      {
        hi: 'भारतीय कानून: सूचना प्रौद्योगिकी अधिनियम, 2000 (IT Act 2000, 2008 में व्यापक संशोधन)।',
        en: 'Indian Cyber Law: Information Technology Act, 2000 (major amendments in 2008).',
      },
    ],
  },
];
