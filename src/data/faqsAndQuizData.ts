import { FaqItem, GlossaryTerm, LocalizedText, ProcessStepItem, QuizQuestionItem } from '../types';

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    stepNumber: 1,
    title: {
      en: 'Learn About Organ & Tissue Donation',
      hi: 'अंग और ऊतक दान के बारे में सही जानकारी लें',
    },
    description: {
      en: 'Read medically verified resources from NOTTO and public healthcare materials to understand how living, deceased, and tissue donation work.',
      hi: 'जीवित, मरणोपरांत और ऊतक दान कैसे काम करते हैं, यह समझने के लिए NOTTO और प्रमाणित स्वास्थ्य स्रोतों से जानकारी पढ़ें।',
    },
    keyTakeaway: {
      en: 'Accurate knowledge removes fear and dispels common myths.',
      hi: 'सही जानकारी डर दूर करती है और भ्रांतियों को समाप्त करती है।',
    },
  },
  {
    stepNumber: 2,
    title: {
      en: 'Understand Your Donation Options',
      hi: 'अपने दान विकल्पों को समझें',
    },
    description: {
      en: 'Learn the distinction between solid organs (heart, kidneys, liver, lungs, pancreas, intestine) and tissues (corneas, skin, bone, heart valves), as well as living vs. deceased donation rules.',
      hi: 'ठोस अंगों और ऊतकों के बीच का अंतर तथा जीवित बनाम मरणोपरांत दान के कानूनी नियमों को समझें।',
    },
    keyTakeaway: {
      en: 'You can choose to pledge all organs and tissues or select specific ones.',
      hi: 'आप सभी अंगों व ऊतकों या चुनिंदा अंगों की शपथ का विकल्प चुन सकते हैं।',
    },
  },
  {
    stepNumber: 3,
    title: {
      en: 'Make an Informed Personal Decision',
      hi: 'सोच-समझकर व्यक्तिगत निर्णय लें',
    },
    description: {
      en: 'Reflect calmly on your personal values and medical understanding without external pressure. Organ donation is always a voluntary, altruistic choice.',
      hi: 'बिना किसी दबाव के अपने मूल्यों और समझ के आधार पर शांत मन से निर्णय लें। अंगदान सदैव स्वैच्छिक होता है।',
    },
    keyTakeaway: {
      en: 'Voluntary, informed willingness is the ethical cornerstone of donation.',
      hi: 'स्वैच्छिक और सूचित सहमति अंगदान की नैतिक नींव है।',
    },
  },
  {
    stepNumber: 4,
    title: {
      en: 'Discuss Your Wishes Openly with Family',
      hi: 'परिवार के साथ अपनी इच्छा पर खुलकर चर्चा करें',
    },
    description: {
      en: 'Share your decision with your parents, spouse, or close relatives. In India, next-of-kin consent is essential before deceased organ retrieval can proceed.',
      hi: 'अपने माता-पिता, जीवनसाथी या निकट परिजनों को अपने निर्णय के बारे में बताएं, क्योंकि भारत में मरणोपरांत दान में परिवार की सहमति अनिवार्य है।',
    },
    keyTakeaway: {
      en: 'An informed family can honour your wish confidently and peacefully.',
      hi: 'सूचित परिवार कठिन समय में आपकी इच्छा का सम्मान कर सकता है।',
    },
  },
  {
    stepNumber: 5,
    title: {
      en: 'Register Your Pledge on Official NOTTO Portal',
      hi: 'आधिकारिक NOTTO पोर्टल पर अपनी शपथ दर्ज करें',
    },
    description: {
      en: 'If eligible (18+ years in India), visit the official Government of India portal (notto.abdm.gov.in) to register your organ donation pledge and download your donor card.',
      hi: 'यदि आप पात्र हैं (भारत में 18+ वर्ष), तो भारत सरकार के आधिकारिक पोर्टल (notto.abdm.gov.in) पर जाकर शपथ दर्ज करें और डोनर कार्ड डाउनलोड करें।',
    },
    keyTakeaway: {
      en: 'Use only verified .gov.in government portals—never unofficial third-party forms.',
      hi: 'केवल सत्यापित .gov.in सरकारी पोर्टल का ही उपयोग करें।',
    },
  },
  {
    stepNumber: 6,
    title: {
      en: 'Medical & Legal Verification at Time of Need',
      hi: 'आवश्यकता के समय चिकित्सकीय और कानूनी सत्यापन',
    },
    description: {
      en: 'A registered pledge does not trigger automatic retrieval. Qualified doctors independently certify death (including a 4-doctor panel for brain-stem death), assess organ suitability, and obtain written family consent.',
      hi: 'शपथ पत्र स्वतः अनुमति नहीं देता। डॉक्टर स्वतंत्र रूप से मृत्यु प्रमाणित करते हैं, अंगों की उपयुक्तता जांचते हैं और परिवार की लिखित सहमति लेते हैं।',
    },
    keyTakeaway: {
      en: 'Strict THOTA medical and legal safeguards protect every donor and family.',
      hi: 'THOTA के कड़े चिकित्सीय और कानूनी नियम प्रत्येक दाता व परिवार की सुरक्षा करते हैं।',
    },
  },
  {
    stepNumber: 7,
    title: {
      en: 'Coordination by Authorised Medical Organisations',
      hi: 'अधिकृत चिकित्सा संगठनों द्वारा समन्वय और प्रत्यारोपण',
    },
    description: {
      en: 'NOTTO, ROTTO, and SOTTO coordinate transparent recipient matching from official waiting lists and accredited surgical retrieval at licensed transplant hospitals.',
      hi: 'NOTTO, ROTTO और SOTTO आधिकारिक प्रतीक्षा सूची से पारदर्शी मिलान और लाइसेंस प्राप्त अस्पतालों में प्रत्यारोपण का समन्वय करते हैं।',
    },
    keyTakeaway: {
      en: 'Every stage is tracked ethically by registered healthcare institutions.',
      hi: 'प्रत्येक चरण पंजीकृत स्वास्थ्य संस्थानों द्वारा नैतिक रूप से संचालित होता है।',
    },
  },
];

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'basics',
    question: {
      en: 'What is organ donation?',
      hi: 'अंगदान क्या है?',
    },
    answer: {
      en: 'Organ donation is the voluntary act of giving a healthy organ (such as a kidney, liver, heart, lungs, pancreas, or intestine) to be transplanted into a patient suffering from organ failure, governed by medical and legal safeguards.',
      hi: 'अंगदान किसी स्वस्थ अंग (जैसे गुर्दा, यकृत, हृदय, फेफड़े, अग्न्याशय या आंत) को स्वैच्छिक रूप से दान करने की प्रक्रिया है, ताकि अंग विफलता से पीड़ित किसी रोगी में उसका सुरक्षित प्रत्यारोपण किया जा सके।',
    },
    reference: { en: 'NOTTO Basic Guidelines', hi: 'NOTTO मूल दिशानिर्देश' },
  },
  {
    id: 'faq-2',
    category: 'basics',
    question: {
      en: 'What is tissue donation and how is it different from organ donation?',
      hi: 'ऊतक दान (Tissue Donation) क्या है और यह अंगदान से कैसे अलग है?',
    },
    answer: {
      en: 'Tissue donation involves corneas (eyes), skin, bone, and heart valves. Unlike solid organs which must be transplanted within hours after brain-stem death, tissues can generally be donated after cardiac death within approved timeframes and preserved in accredited tissue banks.',
      hi: 'ऊतक दान में कॉर्निया, त्वचा, हड्डी और हृदय वाल्व शामिल हैं। ठोस अंगों को ब्रेन-स्टेम डेथ के कुछ घंटों के भीतर प्रत्यारोपित करना होता है, जबकि ऊतक हृदय गति रुकने के बाद भी दान किए जा सकते हैं और ऊतक बैंकों में सुरक्षित रखे जाते हैं।',
    },
    reference: { en: 'NOTTO Tissue Banking Info', hi: 'NOTTO ऊतक बैंक जानकारी' },
  },
  {
    id: 'faq-3',
    category: 'eligibility',
    question: {
      en: 'Can a living person donate an organ?',
      hi: 'क्या एक जीवित व्यक्ति अंगदान कर सकता है?',
    },
    answer: {
      en: 'Yes. A healthy living adult may donate one kidney or a portion of the liver (which regenerates). Under THOTA in India, living donation is strictly regulated and primarily allowed for near relatives or after formal Authorisation Committee approval to prevent exploitation.',
      hi: 'हां। एक स्वस्थ जीवित वयस्क एक गुर्दा या यकृत (लिवर) का एक भाग दान कर सकता है। भारत में THOTA कानून के अंतर्गत जीवित दान मुख्यतः निकट संबंधियों या आधिकारिक स्वीकृति समिति की अनुमति से ही होता है।',
    },
    reference: { en: 'THOTA 1994, India', hi: 'THOTA 1994, भारत' },
  },
  {
    id: 'faq-4',
    category: 'eligibility',
    question: {
      en: 'Can older people pledge or donate organs?',
      hi: 'क्या बुजुर्ग लोग अंगदान की शपथ ले सकते हैं या दान कर सकते हैं?',
    },
    answer: {
      en: 'Yes. Adults of any age (18+) can pledge to donate. There is no fixed upper age cut-off for pledging; doctors evaluate each organ and tissue individually at the time of death to decide what is medically safe for transplantation.',
      hi: 'हां। 18 वर्ष से अधिक किसी भी आयु के व्यक्ति शपथ ले सकते हैं। इसकी कोई निश्चित अधिकतम आयु सीमा नहीं है; दान के समय डॉक्टर प्रत्येक अंग की चिकित्सकीय स्थिति की जांच करके निर्णय लेते हैं।',
    },
    reference: { en: 'NOTTO Donor Pledge FAQs', hi: 'NOTTO डोनर शपथ FAQ' },
  },
  {
    id: 'faq-5',
    category: 'eligibility',
    question: {
      en: 'Can people with medical conditions like diabetes or hypertension pledge?',
      hi: 'क्या मधुमेह (डायबिटीज) या उच्च रक्तचाप वाले व्यक्ति भी अंगदान की शपथ ले सकते हैं?',
    },
    answer: {
      en: 'Yes, you can register a pledge regardless of most pre-existing conditions. At the time of donation, qualified physicians review medical history and conduct tests to determine which specific organs or tissues (such as corneas or skin) remain suitable.',
      hi: 'हां, आप अधिकांश स्वास्थ्य स्थितियों के बावजूद शपथ दर्ज कर सकते हैं। दान के समय योग्य चिकित्सक जांच करके तय करते हैं कि कौन-से अंग या ऊतक (जैसे कॉर्निया या त्वचा) सुरक्षित रूप से दान किए जा सकते हैं।',
    },
    reference: { en: 'NOTTO Eligibility Overview', hi: 'NOTTO पात्रता विवरण' },
  },
  {
    id: 'faq-6',
    category: 'process',
    question: {
      en: 'What happens after registering a pledge on the official NOTTO portal?',
      hi: 'आधिकारिक NOTTO पोर्टल पर शपथ दर्ज करने के बाद क्या होता है?',
    },
    answer: {
      en: 'You receive an official digital donor pledge card expressing your intent. Importantly, pledging is not immediate medical authorisation—keep your family informed so they can honour your wish if deceased donation becomes possible.',
      hi: 'आपको एक आधिकारिक डिजिटल डोनर शपथ कार्ड प्राप्त होता है। ध्यान रहे, यह शपथ केवल आपकी इच्छा का प्रमाण है—इसलिए अपने परिवार को इसकी जानकारी अवश्य दें ताकि वे समय आने पर आपकी इच्छा का सम्मान कर सकें।',
    },
    reference: { en: 'NOTTO ABDM Portal', hi: 'NOTTO ABDM पोर्टल' },
  },
  {
    id: 'faq-7',
    category: 'legal',
    question: {
      en: 'Does the family have a role in the donation decision?',
      hi: 'क्या अंगदान के निर्णय में परिवार की भूमिका होती है?',
    },
    answer: {
      en: 'Yes, a vital role. Under Indian law, written consent from the lawful next of kin is required before deceased organ or tissue retrieval takes place, even if the individual holds a signed donor card.',
      hi: 'हां, परिवार की भूमिका अत्यंत महत्वपूर्ण है। भारतीय कानून के तहत डोनर कार्ड होने पर भी मरणोपरांत अंग निकालने से पहले निकटतम परिजनों की लिखित सहमति आवश्यक होती है।',
    },
    reference: { en: 'THOTA Legal Framework', hi: 'THOTA कानूनी ढांचा' },
  },
  {
    id: 'faq-8',
    category: 'legal',
    question: {
      en: 'Is organ donation completely free for the donor and their family?',
      hi: 'क्या अंगदान दाता और उनके परिवार के लिए पूरी तरह निःशुल्क होता है?',
    },
    answer: {
      en: 'Yes. Neither a donor nor a deceased donor’s family is ever paid for organs (selling is illegal), nor are they charged for the organ retrieval surgery or transplant testing.',
      hi: 'हां। अंगदान के लिए न तो कोई पैसा दिया या लिया जाता है (अंग बेचना अपराध है), और न ही दाता के परिवार से अंग निकालने की सर्जरी का कोई शुल्क लिया जाता है।',
    },
    reference: { en: 'NOTTO & THOTA Rules', hi: 'NOTTO एवं THOTA नियम' },
  },
  {
    id: 'faq-9',
    category: 'legal',
    question: {
      en: 'Can I change or withdraw my organ donation pledge later?',
      hi: 'क्या मैं बाद में अपनी अंगदान शपथ में बदलाव कर सकता हूं या इसे वापस ले सकता हूं?',
    },
    answer: {
      en: 'Yes. Pledging is entirely voluntary. You can update or withdraw your pledge through official NOTTO ABDM channels and inform your family members of your updated decision.',
      hi: 'हां। शपथ पूरी तरह स्वैच्छिक है। आप आधिकारिक NOTTO ABDM माध्यम से अपनी शपथ में बदलाव कर सकते हैं या उसे वापस ले सकते हैं, और परिवार को सूचित कर सकते हैं।',
    },
    reference: { en: 'NOTTO Pledge Policy', hi: 'NOTTO शपथ नीति' },
  },
  {
    id: 'faq-10',
    category: 'process',
    question: {
      en: 'How does brain-stem death differ from a coma?',
      hi: 'ब्रेन-स्टेम डेथ और कोमा में क्या अंतर है?',
    },
    answer: {
      en: 'A person in a coma is alive and has some brain activity with potential for recovery. Brain-stem death means permanent, irreversible loss of all brain-stem functions and breathing ability, certified independently by four medical experts.',
      hi: 'कोमा में व्यक्ति जीवित होता है और मस्तिष्क की कुछ गतिविधि बनी रहती है जिससे सुधार की संभावना रहती है। ब्रेन-स्टेम डेथ में मस्तिष्क के सभी कार्य स्थायी रूप से समाप्त हो जाते हैं और इसे चार विशेषज्ञ डॉक्टरों द्वारा प्रमाणित किया जाता है।',
    },
    reference: { en: 'THOTA Brain-Stem Death Guidelines', hi: 'THOTA ब्रेन-स्टेम डेथ दिशानिर्देश' },
  },
  {
    id: 'faq-11',
    category: 'process',
    question: {
      en: 'How is organ allocation regulated in India?',
      hi: 'भारत में दान किए गए अंगों का आवंटन कैसे नियंत्रित होता है?',
    },
    answer: {
      en: 'Organ allocation is overseen by government bodies—NOTTO (national), ROTTO (regional), and SOTTO (state)—using transparent waiting lists, blood-group compatibility, medical urgency, and time on the waitlist.',
      hi: 'अंगों का आवंटन सरकारी संस्थाओं—NOTTO (राष्ट्रीय), ROTTO (क्षेत्रीय) और SOTTO (राज्य)—द्वारा पारदर्शी प्रतीक्षा सूची, रक्त मिलान और चिकित्सकीय गंभीरता के आधार पर किया जाता है।',
    },
    reference: { en: 'NOTTO Allocation SOP', hi: 'NOTTO आवंटन SOP' },
  },
  {
    id: 'faq-12',
    category: 'basics',
    question: {
      en: 'Where can I find official information and register a pledge in India?',
      hi: 'भारत में आधिकारिक जानकारी और अंगदान शपथ पंजीकरण कहां से करें?',
    },
    answer: {
      en: 'Visit notto.mohfw.gov.in for official NOTTO guidelines and FAQs, and notto.abdm.gov.in to register your official Government of India organ donor pledge.',
      hi: 'आधिकारिक जानकारी और दिशानिर्देशों के लिए notto.mohfw.gov.in पर जाएं और भारत सरकार की आधिकारिक अंगदान शपथ दर्ज करने के लिए notto.abdm.gov.in का उपयोग करें।',
    },
    reference: { en: 'MoHFW / NOTTO', hi: 'स्वास्थ्य मंत्रालय / NOTTO' },
  },
  {
    id: 'faq-13',
    category: 'basics',
    question: {
      en: 'How many lives can one deceased organ and tissue donor help?',
      hi: 'एक मरणोपरांत अंग और ऊतक दाता कितने लोगों की मदद कर सकता है?',
    },
    answer: {
      en: 'According to NOTTO educational guidelines, one deceased organ donor can potentially save up to 8 lives through vital organ transplants (heart, 2 kidneys, liver, 2 lungs, pancreas, intestine) and enhance over 50 lives through tissue donation (corneas, skin, bone, heart valves).',
      hi: 'NOTTO के शैक्षिक दिशानिर्देशों के अनुसार, एक मृत अंगदाता अपने ठोस अंगों से 8 लोगों का जीवन बचा सकता है और ऊतक दान (कॉर्निया, त्वचा, हड्डी, हृदय वाल्व) से 50 से अधिक लोगों के जीवन में सुधार ला सकता है।',
    },
    reference: { en: 'NOTTO Awareness Material', hi: 'NOTTO जागरूकता सामग्री' },
  },
  {
    id: 'faq-14',
    category: 'eligibility',
    question: {
      en: 'What is the minimum age to register an organ donation pledge in India?',
      hi: 'भारत में अंगदान की शपथ लेने की न्यूनतम आयु क्या है?',
    },
    answer: {
      en: 'Adults aged 18 years and older can independently register a pledge on the official NOTTO portal. For individuals under 18, parental or legal guardian consent is required.',
      hi: '18 वर्ष या उससे अधिक आयु के वयस्क स्वतंत्र रूप से आधिकारिक NOTTO पोर्टल पर शपथ दर्ज कर सकते हैं। 18 वर्ष से कम आयु के लिए माता-पिता या अभिभावक की सहमति आवश्यक होती है।',
    },
    reference: { en: 'NOTTO Pledge Rules', hi: 'NOTTO शपथ नियम' },
  },
  {
    id: 'faq-15',
    category: 'process',
    question: {
      en: 'Can eyes be donated if someone passes away at home?',
      hi: 'यदि किसी व्यक्ति की मृत्यु घर पर होती है, तो क्या नेत्रदान किया जा सकता है?',
    },
    answer: {
      en: 'Yes. Eye (cornea) donation can take place after natural cardiac death at home or in a hospital, provided the nearest registered eye bank is contacted promptly (usually within 6 hours) and basic care steps like closing the eyelids and switching off overhead fans are followed.',
      hi: 'हां। घर या अस्पताल में प्राकृतिक मृत्यु के बाद भी (सामान्यतः 6 घंटे के भीतर) निकटतम पंजीकृत नेत्र बैंक को सूचित करके नेत्रदान (कॉर्निया दान) किया जा सकता है।',
    },
    reference: { en: 'National Eye Bank Guidance', hi: 'राष्ट्रीय नेत्र बैंक दिशानिर्देश' },
  },
  {
    id: 'faq-16',
    category: 'legal',
    question: {
      en: 'Does LIFE LINK collect or submit official donor pledges?',
      hi: 'क्या LIFE LINK आधिकारिक अंगदाता शपथ एकत्र या दर्ज करता है?',
    },
    answer: {
      en: 'No. LIFE LINK is strictly an educational awareness project. Official donor pledges in India are only registered directly on the Government of India’s NOTTO ABDM website (notto.abdm.gov.in).',
      hi: 'नहीं। LIFE LINK केवल एक शैक्षिक जागरूकता परियोजना है। भारत में आधिकारिक अंगदाता शपथ केवल भारत सरकार की NOTTO ABDM वेबसाइट (notto.abdm.gov.in) पर ही दर्ज होती है।',
    },
    reference: { en: 'LIFE LINK Scope Notice', hi: 'LIFE LINK सूचना' },
  },
];

export const QUIZ_QUESTIONS: QuizQuestionItem[] = [
  {
    id: 1,
    question: {
      en: 'Up to how many lives can one deceased solid-organ donor potentially save?',
      hi: 'एक मृत ठोस-अंग दाता संभावित रूप से अधिकतम कितने लोगों की जान बचा सकता है?',
    },
    options: [
      { en: 'Up to 2 lives', hi: 'अधिकतम 2 जीवन' },
      { en: 'Up to 8 lives', hi: 'अधिकतम 8 जीवन' },
      { en: 'Up to 20 lives', hi: 'अधिकतम 20 जीवन' },
      { en: 'Only 1 life', hi: 'केवल 1 जीवन' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Heart, 2 kidneys, liver, 2 lungs, pancreas, and intestine from one deceased donor can save up to 8 lives (NOTTO educational guidelines).',
      hi: 'एक दाता के हृदय, 2 गुर्दे, यकृत, 2 फेफड़े, अग्न्याशय और आंत से अधिकतम 8 लोगों की जान बच सकती है।',
    },
  },
  {
    id: 2,
    question: {
      en: 'Which law regulates organ and tissue donation and prohibits commercial organ trading in India?',
      hi: 'भारत में कौन-सा कानून अंग व ऊतक दान को नियंत्रित करता है और अंगों के व्यापार पर रोक लगाता है?',
    },
    options: [
      { en: 'Indian Contract Act, 1872', hi: 'भारतीय संविदा अधिनियम, 1872' },
      { en: 'Transplantation of Human Organs and Tissues Act (THOTA), 1994', hi: 'मानव अंग एवं ऊतक प्रत्यारोपण अधिनियम (THOTA), 1994' },
      { en: 'Consumer Protection Act, 2019', hi: 'उपभोक्ता संरक्षण अधिनियम, 2019' },
      { en: 'Information Technology Act, 2000', hi: 'सूचना प्रौद्योगिकी अधिनियम, 2000' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'THOTA, 1994 (and its amendments) provides the legal framework for ethical organ donation and bans commercial organ trading.',
      hi: 'THOTA 1994 भारत में नैतिक अंगदान का कानूनी ढांचा तय करता है और अंगों के व्यापार को दंडनीय बनाता है।',
    },
  },
  {
    id: 3,
    question: {
      en: 'Which is the ONLY official Government of India portal to register an organ donation pledge?',
      hi: 'भारत में अंगदान की आधिकारिक शपथ दर्ज करने के लिए सही सरकारी पोर्टल कौन-सा है?',
    },
    options: [
      { en: 'Any private hospital social media page', hi: 'किसी भी निजी अस्पताल का सोशल मीडिया पेज' },
      { en: 'notto.abdm.gov.in (Official NOTTO ABDM Portal)', hi: 'notto.abdm.gov.in (आधिकारिक NOTTO ABDM पोर्टल)' },
      { en: 'A student awareness blog form', hi: 'कोई भी छात्र जागरूकता ब्लॉग फॉर्म' },
      { en: 'A commercial insurance marketplace', hi: 'कोई व्यावसायिक बीमा वेबसाइट' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Official Indian organ donor pledges are registered on notto.abdm.gov.in under NOTTO and ABDM.',
      hi: 'आधिकारिक शपथ केवल भारत सरकार के notto.abdm.gov.in पोर्टल पर ही पंजीकृत होती है।',
    },
  },
  {
    id: 4,
    question: {
      en: 'What is the crucial difference between a coma and brain-stem death?',
      hi: 'कोमा और ब्रेन-स्टेम डेथ के बीच मुख्य अंतर क्या है?',
    },
    options: [
      { en: 'They are medically identical', hi: 'दोनों चिकित्सकीय रूप से एक ही हैं' },
      { en: 'Brain-stem death is irreversible death certified by a 4-doctor panel; coma is unconsciousness with brain activity', hi: 'ब्रेन-स्टेम डेथ अपरिवर्तनीय मृत्यु है जिसे 4 डॉक्टर प्रमाणित करते हैं; कोमा में मस्तिष्क गतिविधि शेष रहती है' },
      { en: 'Coma only occurs after surgery', hi: 'कोमा केवल सर्जरी के बाद होता है' },
      { en: 'Brain-stem death lasts only 10 minutes', hi: 'ब्रेन-स्टेम डेथ केवल 10 मिनट की होती है' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'In brain-stem death, all brain-stem functions have permanently ceased; in a coma, brain activity persists and recovery may occur.',
      hi: 'ब्रेन-स्टेम डेथ में मस्तिष्क की क्रिया स्थायी रूप से समाप्त हो जाती है, जबकि कोमा गहरी बेहोशी की अवस्था है जिसमें सुधार संभव हो सकता है।',
    },
  },
  {
    id: 5,
    question: {
      en: 'Which solid internal organ has the remarkable ability to regenerate after partial living donation?',
      hi: 'आंशिक जीवित दान के बाद कौन-सा ठोस आंतरिक अंग स्वयं को फिर से विकसित (regenerate) कर सकता है?',
    },
    options: [
      { en: 'Heart', hi: 'हृदय' },
      { en: 'Cornea', hi: 'कॉर्निया' },
      { en: 'Liver', hi: 'यकृत (लिवर)' },
      { en: 'Pancreas', hi: 'अग्न्याशय' },
    ],
    correctIndex: 2,
    explanation: {
      en: 'The liver can regenerate to near-full functional size in both the living donor and the recipient after partial liver donation.',
      hi: 'आंशिक लिवर दान के बाद दाता और प्राप्तकर्ता दोनों में यकृत कुछ समय में अपने सामान्य आकार के करीब पुनः विकसित हो जाता है।',
    },
  },
  {
    id: 6,
    question: {
      en: 'Why is it essential to tell your family even after registering an online donor pledge in India?',
      hi: 'भारत में ऑनलाइन शपथ दर्ज करने के बाद भी परिवार को बताना क्यों आवश्यक है?',
    },
    options: [
      { en: 'Because written next-of-kin consent is legally required before deceased organ retrieval', hi: 'क्योंकि मरणोपरांत अंगदान के लिए निकटतम परिवार की लिखित सहमति कानूनी रूप से आवश्यक है' },
      { en: 'Because the family must pay hospital fees', hi: 'क्योंकि परिवार को अस्पताल शुल्क देना होता है' },
      { en: 'Because online pledges expire in 24 hours', hi: 'क्योंकि ऑनलाइन शपथ 24 घंटे में समाप्त हो जाती है' },
      { en: 'It is optional and never checked', hi: 'यह आवश्यक नहीं है और कभी नहीं पूछा जाता' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'In India, hospitals always require the next of kin’s formal consent before deceased donation proceeds.',
      hi: 'भारत में अस्पताल मरणोपरांत अंगदान से पहले परिवार की औपचारिक सहमति अवश्य लेते हैं।',
    },
  },
  {
    id: 7,
    question: {
      en: 'Which of the following is a tissue that can typically be donated after natural cardiac death?',
      hi: 'इनमें से कौन-सा ऊतक सामान्यतः हृदय गति रुकने (कार्डियक डेथ) के बाद दान किया जा सकता है?',
    },
    options: [
      { en: 'Whole Heart', hi: 'पूरा हृदय' },
      { en: 'Cornea (Eye Tissue)', hi: 'कॉर्निया (नेत्र ऊतक)' },
      { en: 'Whole Lungs', hi: 'पूरे फेफड़े' },
      { en: 'Intestine', hi: 'आंत' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Corneas, skin, bone, and heart valves can generally be donated as tissues after cardiac death within approved hour windows.',
      hi: 'कॉर्निया, त्वचा, हड्डी और हृदय वाल्व जैसे ऊतक हृदय गति रुकने के बाद निर्धारित समय में दान किए जा सकते हैं।',
    },
  },
  {
    id: 8,
    question: {
      en: 'What is the minimum age to independently register an organ donation pledge in India?',
      hi: 'भारत में स्वतंत्र रूप से अंगदान की शपथ दर्ज करने की न्यूनतम आयु क्या है?',
    },
    options: [
      { en: '12 years', hi: '12 वर्ष' },
      { en: '18 years', hi: '18 वर्ष' },
      { en: '25 years', hi: '25 वर्ष' },
      { en: '35 years', hi: '35 वर्ष' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Adults aged 18 and older can independently pledge on NOTTO; minors require parental or guardian consent.',
      hi: '18 वर्ष या अधिक के वयस्क स्वतंत्र रूप से शपथ ले सकते हैं; नाबालिगों के लिए अभिभावक की सहमति जरूरी है।',
    },
  },
  {
    id: 9,
    question: {
      en: 'Does registering as an organ donor affect emergency life-saving treatment in a hospital?',
      hi: 'क्या अंगदाता के रूप में पंजीकृत होने से अस्पताल में आपातकालीन इलाज प्रभावित होता है?',
    },
    options: [
      { en: 'Yes, doctors stop treatment early', hi: 'हां, डॉक्टर इलाज जल्दी रोक देते हैं' },
      { en: 'No—saving the patient’s life is always the sole priority of the treating team', hi: 'नहीं—रोगी की जान बचाना हमेशा इलाज करने वाली टीम की एकमात्र प्राथमिकता होती है' },
      { en: 'Only for patients over age 60', hi: 'केवल 60 वर्ष से अधिक उम्र के रोगियों के लिए' },
      { en: 'Only in private clinics', hi: 'केवल निजी क्लीनिकों में' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Emergency doctors and transplant teams are strictly separate; saving life always comes first.',
      hi: 'आपातकालीन डॉक्टर और प्रत्यारोपण टीम अलग होती हैं; रोगी का जीवन बचाना हमेशा सर्वोच्च प्राथमिकता है।',
    },
  },
  {
    id: 10,
    question: {
      en: 'Who determines whether a person’s organs are medically suitable for transplantation at the time of donation?',
      hi: 'दान के समय यह कौन तय करता है कि अंग प्रत्यारोपण के लिए चिकित्सकीय रूप से उपयुक्त हैं या नहीं?',
    },
    options: [
      { en: 'An automated website quiz', hi: 'कोई स्वचालित वेबसाइट क्विज़' },
      { en: 'Qualified transplant physicians and clinical teams after medical evaluation', hi: 'विस्तृत जांच के बाद योग्य डॉक्टर और प्रत्यारोपण टीम' },
      { en: 'The donor’s neighbours', hi: 'दाता के पड़ोसी' },
      { en: 'Nobody—all organs are always accepted', hi: 'कोई नहीं—सभी अंग हमेशा स्वीकार किए जाते हैं' },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Medical suitability is always assessed individually by qualified clinicians using blood tests, imaging, and health screening.',
      hi: 'चिकित्सकीय उपयुक्तता का निर्णय हमेशा योग्य डॉक्टर जांच रिपोर्ट और स्वास्थ्य मूल्यांकन के आधार पर करते हैं।',
    },
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: { en: 'NOTTO', hi: 'NOTTO (राष्ट्रीय अंग एवं ऊतक प्रत्यारोपण संगठन)' },
    definition: {
      en: 'National Organ and Tissue Transplant Organisation—the apex Government of India body under MoHFW coordinating national transplant policy, registries, and awareness.',
      hi: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय के अधीन भारत सरकार की शीर्ष संस्था जो राष्ट्रीय अंग प्रत्यारोपण नीति और पंजीकरण का समन्वय करती है।',
    },
  },
  {
    term: { en: 'THOTA (1994)', hi: 'THOTA (1994)' },
    definition: {
      en: 'Transplantation of Human Organs and Tissues Act—the central Indian legislation regulating organ retrieval, brain-stem death certification, and banning commercial trade.',
      hi: 'मानव अंग एवं ऊतक प्रत्यारोपण अधिनियम—भारत का केंद्रीय कानून जो अंगदान को नियंत्रित करता है और अंग व्यापार को प्रतिबंधित करता है।',
    },
  },
  {
    term: { en: 'Brain-Stem Death', hi: 'ब्रेन-स्टेम डेथ' },
    definition: {
      en: 'Irreversible loss of all functions of the brain stem, certified independently by a panel of four doctors under Indian law while machines temporarily support oxygen supply.',
      hi: 'मस्तिष्क के स्टेम के सभी कार्यों की अपरिवर्तनीय समाप्ति, जिसे भारतीय कानून के तहत 4 डॉक्टरों की समिति प्रमाणित करती है।',
    },
  },
  {
    term: { en: 'Pledge vs. Authorisation', hi: 'शपथ बनाम स्वीकृति' },
    definition: {
      en: 'A pledge records personal willingness on NOTTO; actual medical authorisation requires clinical death certification, suitability screening, and next-of-kin consent.',
      hi: 'शपथ आपकी व्यक्तिगत इच्छा दर्ज करती है, जबकि वास्तविक दान के लिए मृत्यु प्रमाणन, स्वास्थ्य जांच और परिवार की लिखित सहमति आवश्यक होती है।',
    },
  },
  {
    term: { en: 'ROTTO & SOTTO', hi: 'ROTTO एवं SOTTO' },
    definition: {
      en: 'Regional and State Organ & Tissue Transplant Organisations that coordinate hospitals, waiting lists, and organ transport across regions and states.',
      hi: 'क्षेत्रीय एवं राज्य स्तरीय अंग व ऊतक प्रत्यारोपण संगठन जो अस्पतालों और प्रतीक्षा सूची का समन्वय करते हैं।',
    },
  },
  {
    term: { en: 'Immunosuppressants', hi: 'इम्यूनोसप्रेसेंट्स' },
    definition: {
      en: 'Medications taken by transplant recipients under specialist supervision so their immune system accepts the donated organ safely.',
      hi: 'प्रत्यारोपण के बाद प्राप्तकर्ता द्वारा ली जाने वाली विशेष दवाएं ताकि शरीर दान किए गए अंग को सुरक्षित रूप से स्वीकार करे।',
    },
  },
];

export const DID_YOU_KNOW_FACTS: LocalizedText[] = [
  {
    en: 'Wearing spectacles or having mild health conditions usually does not stop someone from donating corneas—eye banks evaluate tissue directly.',
    hi: 'चश्मा पहनने या सामान्य स्वास्थ्य स्थितियों से अक्सर नेत्रदान पर कोई बाधा नहीं आती—नेत्र बैंक दान के बाद कॉर्निया की जांच करते हैं।',
  },
  {
    en: 'The liver is the only solid internal organ in the human body that can regenerate back toward its original functional size after partial donation.',
    hi: 'मानव शरीर में यकृत (लिवर) एकमात्र ठोस आंतरिक अंग है जो आंशिक दान के बाद पुनः विकसित हो सकता है।',
  },
  {
    en: 'In India, telling your family about your donor pledge is just as important as registering online, because family consent is legally required.',
    hi: 'भारत में ऑनलाइन शपथ दर्ज करने के साथ-साथ परिवार को बताना भी उतना ही जरूरी है, क्योंकि परिवार की सहमति कानूनी रूप से अनिवार्य है।',
  },
  {
    en: 'Skin donation retrieves only an ultra-thin outer layer from non-visible areas and helps protect severe burn survivors from fatal infections.',
    hi: 'त्वचा दान में केवल अत्यंत पतली बाहरी परत ली जाती है, जो गंभीर रूप से जले रोगियों को संक्रमण से बचाने में जीवनरक्षक सिद्ध होती है।',
  },
];
