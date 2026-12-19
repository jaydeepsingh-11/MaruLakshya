import { CetDeepSection } from '../../types';

/**
 * Chapter 8 Reference Volume 1: Hardware Ports, Operating System Classifications,
 * Network Devices & Extended MS Office Formulas (zero overlap with base tables).
 */
export const CH8_VOL1_HARDWARE_OS_NET: CetDeepSection[] = [
  {
    id: 'c8-vol1-ports-os',
    titleEn: 'Computer Hardware Ports, Storage Standards & OS Types',
    titleHi: 'कंप्यूटर हार्डवेयर पोर्ट, स्टोरेज मानक एवं ऑपरेटिंग सिस्टम प्रकार',
    paragraphsEn: [
      'Examiners frequently test physical computer ports (USB types, HDMI, RJ45 Ethernet, VGA) and storage capacities alongside operating system classifications.',
    ],
    paragraphsHi: [
      'प्रतियोगिता परीक्षाओं में भौतिक पोर्ट (USB, HDMI, RJ45, VGA), स्टोरेज मानक और ऑपरेटिंग सिस्टम के वर्गीकरण से संबंधित प्रश्न बार-बार पूछे जाते हैं।',
    ],
    tables: [
      {
        id: 'c8-vol1-tbl-ports',
        titleEn: 'Common Computer Ports & Connector Types',
        titleHi: 'प्रमुख कंप्यूटर पोर्ट एवं कनेक्टर प्रकार',
        pyqBadge: 'RS-CIT Standard',
        headersEn: ['Port / Connector', 'Primary Function / Device'],
        headersHi: ['पोर्ट / कनेक्टर', 'मुख्य कार्य / उपकरण'],
        rows: [
          { en: ['USB (Type-A, B, C)', 'Universal standard for mice, keyboards, flash drives & charging'], hi: ['USB (टाइप-A, B, C)', 'माउस, कीबोर्ड, पेन ड्राइव और चार्जिंग हेतु सार्वभौमिक पोर्ट'] },
          { en: ['HDMI / DisplayPort', 'Transmits uncompressed high-definition digital video & audio to displays'], hi: ['HDMI / DisplayPort', 'उच्च परिभाषा डिजिटल वीडियो व ऑडियो मॉनिटर/टी वी तक पहुँचाना'] },
          { en: ['RJ45 Ethernet', '8-pin modular connector for wired local area network (LAN) cables'], hi: ['RJ45 ईथरनेट', 'वायर्ड लोकल एरिया नेटवर्क (LAN) केबल हेतु 8-पिन कनेक्टर'] },
          { en: ['VGA / DVI', 'Older analog (VGA) and digital (DVI) video display connectors'], hi: ['VGA / DVI', 'पुराने एनालॉग (VGA) और डिजिटल (DVI) वीडियो डिस्प्ले कनेक्टर'] },
          { en: ['3.5mm Audio Jack', 'Headphones, microphones, and analog audio speakers'], hi: ['3.5mm ऑडियो जैक', 'हेडफोन, माइक्रोफोन और एनालॉग स्पीकर हेतु'] },
        ],
      },
      {
        id: 'c8-vol1-tbl-os-types',
        titleEn: 'Operating System Classification & Features',
        titleHi: 'ऑपरेटिंग सिस्टम वर्गीकरण एवं विशेषताएँ',
        headersEn: ['OS Category', 'Key Characteristic & Examples'],
        headersHi: ['OS श्रेणी', 'मुख्य विशेषता एवं उदाहरण'],
        rows: [
          { en: ['Batch OS', 'Jobs batched together with similar needs; no user interaction (e.g., IBM OS/360)'], hi: ['बैच OS', 'समान कार्यों के समूहों को बिना यूजर संवाद के चलाना (IBM OS/360)'] },
          { en: ['Time-Sharing / Multitasking', 'CPU time-slices among multiple users/programs (Windows, Linux, macOS)'], hi: ['टाइम-शेयरिंग / मल्टीटास्किंग', 'CPU समय को कई कार्यों में विभाजित करना (Windows, Linux, macOS)'] },
          { en: ['Real-Time OS (RTOS)', 'Strict fixed time constraints for critical execution (aviation, medical pacemakers)'], hi: ['रियल-टाइम OS (RTOS)', 'निश्चित समयावधि में तुरंत निष्पादन (विमानन, चिकित्सा पेसमेकर)'] },
          { en: ['Distributed OS', 'Manages a group of independent computers acting as a single system'], hi: ['डिस्टर्ब्यूटेड OS', 'स्वतंत्र कंप्यूटरों के समूह को एक एकल प्रणाली के रूप में चलाना'] },
        ],
      },
    ],
  },
  {
    id: 'c8-vol1-excel-formulas-ext',
    titleEn: 'Extended MS Excel Functions & Network Topologies',
    titleHi: 'विस्तृत MS Excel फ़ंक्शन एवं नेटवर्क टोपोलॉजी',
    paragraphsEn: [
      'A compact reference for advanced Excel text/date functions and network topologies (Star, Bus, Ring, Mesh) frequently featured in RSSB IT papers.',
    ],
    paragraphsHi: [
      'उन्नत Excel टेक्स्ट/दिनांक फ़ंक्शन तथा नेटवर्क टोपोलॉजी (Star, Bus, Ring, Mesh) के त्वरित पुनरावलोकन हेतु संदर्भ तालिका।',
    ],
    tables: [
      {
        id: 'c8-vol1-tbl-excel-ext',
        titleEn: 'Advanced Excel Functions & Network Topologies',
        titleHi: 'उन्नत Excel फ़ंक्शन एवं नेटवर्क टोपोलॉजी',
        headersEn: ['Function / Topology', 'Exact Operation / Description'],
        headersHi: ['फ़ंक्शन / टोपोलॉजी', 'सटीक कार्य / विवरण'],
        rows: [
          { en: ['=CONCATENATE() / &', 'Joins two or more text strings into one (e.g., ="Ram" & " " & "Kumar")'], hi: ['=CONCATENATE() / &', 'दो या अधिक टेक्स्ट स्ट्रिंग को जोड़ना (जैसे ="Ram" & " " & "Kumar")'] },
          { en: ['=UPPER() / =LOWER() / =PROPER()', 'Converts text to ALL CAPS / all lowercase / Title Case'], hi: ['=UPPER() / =LOWER() / =PROPER()', 'टेक्स्ट को बड़े अक्षरों / छोटे अक्षरों / शीर्षक प्रारूप में बदलना'] },
          { en: ['=TODAY() / =NOW()', 'Returns current system date / returns current date and time'], hi: ['=TODAY() / =NOW()', 'वर्तमान सिस्टम दिनांक / दिनांक व समय दोनों लौटाना'] },
          { en: ['Star Topology', 'All nodes connected to a central Hub or Switch (most common LAN layout)'], hi: ['स्टार टोपोलॉजी', 'सभी नोड एक केंद्रीय हब या स्विच से जुड़े होते हैं (सबसे आम LAN layout)'] },
          { en: ['Bus Topology', 'All devices attached to a single central cable (backbone); cable break halts network'], hi: ['बस टोपोलॉजी', 'सभी उपकरण एक मुख्य केबल (बैकबोर्न) से जुड़े होते हैं'] },
          { en: ['Mesh Topology', 'Every device connected to multiple/all other devices for maximum redundancy'], hi: ['मेश टोपोलॉजी', 'प्रत्येक उपकरण अन्य सभी उपकरणों से सीधे जुड़ा होता है (सर्वाधिक विश्वसनीय)'] },
        ],
      },
    ],
  },
];
