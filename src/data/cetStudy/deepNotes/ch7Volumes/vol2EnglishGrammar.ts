import { CetDeepSection } from '../../types';

/**
 * Chapter 7 Reference Volume 2: Active-Passive Conversion Matrix, Conditionals,
 * Fixed Prepositions (new set), One-Word Substitutions & Idioms.
 */
export const CH7_VOL2_ENGLISH_GRAMMAR: CetDeepSection[] = [
  {
    id: 'c7-vol2-voice-conditionals',
    titleEn: 'Active → Passive Conversion Matrix & The 4 Conditionals',
    titleHi: 'Active → Passive रूपांतरण एवं चारों Conditionals तालिका',
    paragraphsEn: [
      'Remember the universal Passive core: "be-form + V3". Pair it alongside the four standard Conditional structures so you solve sentence-transformation and fill-in-the-blank items instantly.',
    ],
    paragraphsHi: [
      'Passive Voice में सदैव "be-रूप + V3" नियम चलता है। इसे चारों Conditionals की मानक संरचनाओं के साथ जोड़कर देखें।',
    ],
    tables: [
      {
        id: 'c7-vol2-tbl-voice',
        titleEn: 'Active → Passive Voice Tense Matrix (Verified)',
        titleHi: 'Active से Passive Voice परिवर्तन तालिका',
        pyqBadge: 'Wren & Martin',
        headersEn: ['Tense / Type', 'Active Form', 'Passive Form'],
        headersHi: ['काल / प्रकार', 'Active रूप', 'Passive रूप'],
        rows: [
          { en: ['Simple Present', 'V1 / V1+s/es', 'is / am / are + V3'], hi: ['Simple Present', 'V1 / V1+s/es', 'is / am / are + V3'] },
          { en: ['Present / Past Cont.', 'is/are/was/were + V-ing', 'is/are/was/were + BEING + V3'], hi: ['Present / Past Cont.', 'is/are/was/were + V-ing', 'is/are/was/were + BEING + V3'] },
          { en: ['Present / Past Perfect', 'has/have/had + V3', 'has/have/had + BEEN + V3'], hi: ['Present / Past Perfect', 'has/have/had + V3', 'has/have/had + BEEN + V3'] },
          { en: ['Simple Past / Future', 'V2 | will/shall + V1', 'was/were + V3 | will/shall + BE + V3'], hi: ['Simple Past / Future', 'V2 | will/shall + V1', 'was/were + V3 | will/shall + BE + V3'] },
          { en: ['Modal Verbs', 'can/must/should + V1', 'Modal + BE + V3'], hi: ['Modal Verbs', 'can/must/should + V1', 'Modal + BE + V3'] },
          { en: ['Imperative (Order)', 'Open the door.', 'Let the door be opened.'], hi: ['Imperative (आज्ञा)', 'Open the door.', 'Let the door be opened.'] },
        ],
      },
      {
        id: 'c7-vol2-tbl-cond',
        titleEn: 'The 4 Conditional Clauses & Key Fixed Prepositions',
        titleHi: 'चारों Conditionals एवं नए निश्चित Prepositions',
        headersEn: ['Structure / Expression', 'Exact Grammar Rule'],
        headersHi: ['संरचना / वाक्यांश', 'सटीक व्याकरण नियम'],
        rows: [
          { en: ['Zero / First Conditional', 'If + V1, V1 (fact) | If + V1, will + V1 (likely future)'], hi: ['Zero / First Conditional', 'If + V1, V1 (सत्य) | If + V1, will + V1 (भविष्य)'] },
          { en: ['Second Conditional', 'If + V2 / were, would + V1 (imaginary present)'], hi: ['Second Conditional', 'If + V2 / were, would + V1 (काल्पनिक वर्तमान)'] },
          { en: ['Third Conditional', 'If + had + V3, would have + V3 (unreal past)'], hi: ['Third Conditional', 'If + had + V3, would have + V3 (भूतकालीन पछतावा)'] },
          { en: ['Angry WITH / AT', 'Angry WITH a person | Angry AT a thing/situation'], hi: ['Angry WITH / AT', 'व्यक्ति से = WITH | बात/वस्तु पर = AT'] },
          { en: ['Die OF / FROM', 'Die OF a disease (cancer) | Die FROM a cause (accident/hunger)'], hi: ['Die OF / FROM', 'रोग से = OF | अन्य कारण/दुर्घटना से = FROM'] },
          { en: ['Good AT | Abstain FROM | Insist ON', 'Also: Congratulate ON, Accused OF, Prevent FROM, Succeed IN'], hi: ['निश्चित Prepositions युग्म', 'Good AT, Abstain FROM, Insist ON, Congratulate ON, Accused OF'] },
        ],
      },
    ],
  },
  {
    id: 'c7-vol2-vocab-idioms',
    titleEn: 'High-Frequency One-Word Substitutions & Classic Idioms',
    titleHi: 'प्रमुख वाक्यांश के लिए एक शब्द (One-Word) एवं प्रसिद्ध अंग्रेज़ी मुहावरे',
    paragraphsEn: [
      'A curated revision list of repeatedly tested English vocabulary roots (Omni-, Phil-, Mis-) and core idioms frequently featured in CET and Junior Accountant papers.',
    ],
    paragraphsHi: [
      'CET और जूनियर अकाउंटेंट परीक्षाओं में बार-बार आने वाले अंग्रेज़ी एक-शब्द स्थानापन्न और प्रसिद्ध मुहावरों की संक्षिप्त सारणी।',
    ],
    tables: [
      {
        id: 'c7-vol2-tbl-ows',
        titleEn: 'Essential One-Word Substitutions & Idioms',
        titleHi: 'महत्वपूर्ण One-Word Substitutions व Idioms',
        pyqBadge: 'PYQ: CET / Jr. Acct.',
        headersEn: ['Term / Idiom', 'Exact Meaning'],
        headersHi: ['शब्द / मुहावरा', 'सटीक अर्थ'],
        rows: [
          { en: ['Omniscient / Omnipotent / Omnipresent', 'All-knowing / All-powerful / Present everywhere'], hi: ['Omniscient / Omnipotent / Omnipresent', 'सर्वज्ञ / सर्वशक्तिमान / सर्वव्यापी'] },
          { en: ['Philanthropist / Misanthrope', 'Lover of mankind / Hater of mankind'], hi: ['Philanthropist / Misanthrope', 'परोपकारी (मानव प्रेमी) / मानव द्वेषी'] },
          { en: ['Infallible / Inevitable', 'Incapable of making mistakes / Certain to happen'], hi: ['Infallible / Inevitable', 'अचूक / अवश्यंभावी'] },
          { en: ['Teetotaller / Iconoclast', 'Never drinks alcohol / Breaks traditional beliefs/idols'], hi: ['Teetotaller / Iconoclast', 'पूर्णतः मद्यत्यागी / रूढ़ि-भंजक'] },
          { en: ['Break the ice', 'Initiate friendly conversation / ease awkwardness'], hi: ['Break the ice', 'चुप्पी तोड़ना / संवाद आरंभ करना'] },
          { en: ['Burn the midnight oil', 'Study or work very late into the night'], hi: ['Burn the midnight oil', 'देर रात तक कठिन परिश्रम करना'] },
          { en: ['Leave no stone unturned', 'Try every possible method to succeed'], hi: ['Leave no stone unturned', 'कोई कसर न छोड़ना / भरसक प्रयास करना'] },
          { en: ['Blessing in disguise', 'Something good that initially seemed bad'], hi: ['Blessing in disguise', 'अप्रत्यक्ष वरदान (दुर्भाग्य में छिपा सौभाग्य)'] },
        ],
      },
    ],
  },
];
