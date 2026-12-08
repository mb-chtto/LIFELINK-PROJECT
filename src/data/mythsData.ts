import { MythFactItem } from '../types';

export const MYTHS_DATA: MythFactItem[] = [
  {
    id: 'myth-1',
    category: 'medical',
    image: '/src/assets/images/myth_emergency_care_1796323384676.jpg',
    imageAlt: {
      en: 'Emergency physicians attentively caring for a patient in an ICU bay',
      hi: 'ICU में रोगी की देखभाल करते हुए आपातकालीन चिकित्सक',
    },
    myth: {
      en: 'Doctors will not try as hard to save my life if they know I am a registered organ donor.',
      hi: 'यदि डॉक्टरों को पता चल जाए कि मैं पंजीकृत अंगदाता हूं, तो वे मेरी जान बचाने की पूरी कोशिश नहीं करेंगे।',
    },
    fact: {
      en: 'Saving the patient’s life is always the absolute first priority of every emergency and ICU medical team.',
      hi: 'किसी भी आपातकालीन या ICU चिकित्सा टीम की पहली और सर्वोच्च प्राथमिकता हमेशा रोगी का जीवन बचाना होती है।',
    },
    explanation: {
      en: 'The medical team treating an emergency patient is completely separate from the organ transplant team. Organ donation is only considered after all life-saving efforts have failed and death (including strict multi-doctor certification of brain-stem death) has been formally declared.',
      hi: 'आपातकालीन इलाज करने वाली डॉक्टर टीम और प्रत्यारोपण टीम पूरी तरह अलग होती हैं। अंगदान पर विचार केवल तभी किया जाता है जब जीवन बचाने के सभी प्रयास विफल हो जाएं और कानून के अनुसार मृत्यु (या चार डॉक्टरों द्वारा ब्रेन-स्टेम डेथ) प्रमाणित हो जाए।',
    },
    sourceRef: { en: 'NOTTO / MoHFW Guidelines', hi: 'NOTTO / स्वास्थ्य मंत्रालय दिशानिर्देश' },
  },
  {
    id: 'myth-2',
    category: 'legal',
    image: '/src/assets/images/myth_fair_allocation_1796323384307.jpg',
    imageAlt: {
      en: 'Illustration of balanced clinical scales and transparent hospital registry list',
      hi: 'संतुलित चिकित्सा तराजू और पारदर्शी अस्पताल प्रतीक्षा सूची का चित्रण',
    },
    myth: {
      en: 'Only wealthy or influential people can receive donated organs.',
      hi: 'केवल अमीर या प्रभावशाली लोगों को ही दान किए गए अंग मिल सकते हैं।',
    },
    fact: {
      en: 'Deceased organ allocation in India follows transparent medical urgency and waiting-list criteria, not wealth or social status.',
      hi: 'भारत में मरणोपरांत अंग आवंटन धन या पद पर नहीं, बल्कि पारदर्शी चिकित्सीय आवश्यकता और प्रतीक्षा सूची के नियमों पर आधारित है।',
    },
    explanation: {
      en: 'Under NOTTO, ROTTO, and SOTTO registries, donated deceased organs are allocated using clinical compatibility (blood group, tissue match, medical urgency, and waiting time). Buying or selling organs is strictly illegal and punishable under THOTA.',
      hi: 'NOTTO, ROTTO और SOTTO की रजिस्ट्री के तहत अंगों का आवंटन रक्त समूह, चिकित्सीय मिलान, गंभीरता और प्रतीक्षा अवधि के आधार पर होता है। अंगों की खरीद-फरोख्त THOTA के तहत दंडनीय अपराध है।',
    },
    sourceRef: { en: 'THOTA 1994 & NOTTO Allocation Policy', hi: 'THOTA 1994 एवं NOTTO आवंटन नीति' },
  },
  {
    id: 'myth-3',
    category: 'medical',
    image: '/src/assets/images/medical_ethics_team_1796322607327.jpg',
    imageAlt: {
      en: 'Doctors reviewing surgical protocol with dignity and care',
      hi: 'सम्मान और सावधानी के साथ शल्य प्रक्रिया की समीक्षा करते डॉक्टर',
    },
    myth: {
      en: 'Organ donation always causes severe disfigurement of the donor’s body.',
      hi: 'अंगदान से दाता का शरीर हमेशा बुरी तरह विकृत हो जाता है।',
    },
    fact: {
      en: 'Organ and tissue retrieval is performed with the same surgical care and respect as any standard operation.',
      hi: 'अंग और ऊतक निकालना एक सम्मानजनक और मानक शल्य चिकित्सा की तरह सावधानी से किया जाता है।',
    },
    explanation: {
      en: 'Trained surgeons retrieve organs through clean, carefully closed surgical incisions. In tissue or bone donation, prosthetic replacements maintain natural body contours, allowing families to conduct traditional last rites with complete dignity.',
      hi: 'प्रशिक्षित सर्जन सामान्य ऑपरेशन की तरह साफ चीरे लगाकर टांके लगाते हैं। हड्डी या ऊतक दान में शरीर का स्वाभाविक रूप बनाए रखा जाता है ताकि परिवार पूरे सम्मान के साथ अंतिम संस्कार कर सके।',
    },
    sourceRef: { en: 'NOTTO Surgical Care Protocol', hi: 'NOTTO शल्य प्रोटोकॉल' },
  },
  {
    id: 'myth-4',
    category: 'eligibility',
    image: '/src/assets/images/myth_senior_wellness_1796323384545.jpg',
    imageAlt: {
      en: 'Healthy senior citizens walking together peacefully in morning sunlight',
      hi: 'सुबह की धूप में टहलते हुए स्वस्थ वरिष्ठ नागरिक',
    },
    myth: {
      en: 'Older people are too old to pledge or donate organs and tissues.',
      hi: 'बुजुर्ग लोग अंग या ऊतक दान करने या शपथ लेने के लिए बहुत अधिक उम्र के होते हैं।',
    },
    fact: {
      en: 'There is no rigid upper age limit for pledging; medical suitability is evaluated organ by organ at the time of donation.',
      hi: 'शपथ लेने की कोई कठोर अधिकतम आयु सीमा नहीं है; दान के समय डॉक्टर प्रत्येक अंग की स्थिति का अलग आकलन करते हैं।',
    },
    explanation: {
      en: 'Healthy organs—especially corneas, livers, or kidneys—from older donors have successfully helped recipients in many clinical situations. Medical teams evaluate biological organ health rather than rejecting anyone by birth date alone.',
      hi: 'कई बार अधिक उम्र के स्वस्थ दाताओं के कॉर्निया, लिवर या गुर्दे सफलतापूर्वक प्रत्यारोपित किए जाते हैं। डॉक्टर केवल उम्र देखकर नहीं, बल्कि अंग की वास्तविक कार्यक्षमता देखकर निर्णय लेते हैं।',
    },
    sourceRef: { en: 'NOTTO Donor Eligibility FAQs', hi: 'NOTTO पात्रता FAQ' },
  },
  {
    id: 'myth-5',
    category: 'eligibility',
    image: '/src/assets/images/hero_organ_silhouette_1796322606676.jpg',
    imageAlt: {
      en: 'Medical silhouette highlighting healthy internal organs evaluated by doctors',
      hi: 'चिकित्सीय जांच के लिए स्वस्थ आंतरिक अंगों को दर्शाती मानव आकृति',
    },
    myth: {
      en: 'People with tattoos or piercings can never become organ donors.',
      hi: 'जिन लोगों के शरीर पर टैटू या पियर्सिंग होती है, वे कभी अंगदान नहीं कर सकते।',
    },
    fact: {
      en: 'Having a tattoo does not automatically disqualify someone from pledging or donating organs.',
      hi: 'शरीर पर टैटू होना किसी व्यक्ति को अंगदान से स्वतः अयोग्य नहीं ठहराता।',
    },
    explanation: {
      en: 'While recent unsterile tattoos may prompt temporary screening precautions for blood-borne infections, routine laboratory screening determines actual safety at the time of donation.',
      hi: 'हालांकि हाल ही में बनवाए गए टैटू के लिए संक्रमण की मानक जांच की जाती है, लेकिन टैटू होने मात्र से कोई व्यक्ति आजीवन अयोग्य नहीं होता।',
    },
    sourceRef: { en: 'Clinical Screening Guidelines', hi: 'चिकित्सीय जांच दिशानिर्देश' },
  },
  {
    id: 'myth-6',
    category: 'social',
    image: '/src/assets/images/awareness_family_talk_1796322608203.jpg',
    imageAlt: {
      en: 'Multi-generational family sharing compassionate values together at home',
      hi: 'घर पर करुणा और मूल्यों पर चर्चा करता बहु-पीढ़ी परिवार',
    },
    myth: {
      en: 'Organ donation is forbidden by major religions.',
      hi: 'प्रमुख धर्मों में अंगदान की अनुमति नहीं है।',
    },
    fact: {
      en: 'Almost all major world religions support or permit organ donation as an act of compassion, charity, and saving human life.',
      hi: 'लगभग सभी प्रमुख धर्म मानव जीवन बचाने और करुणा के कार्य के रूप में अंगदान का समर्थन या अनुमति देते हैं।',
    },
    explanation: {
      en: 'Hinduism, Islam, Christianity, Sikhism, Buddhism, and Jainism widely recognise charitable acts that relieve suffering and preserve life. Individuals who wish to clarify specific traditions can also consult community elders alongside medical guides.',
      hi: 'हिंदू, इस्लाम, ईसाई, सिख, बौद्ध और जैन परंपराओं के अनेक विद्वानों ने दूसरों का जीवन बचाने के इस परोपकारी कार्य को नैतिक रूप से सराहा है।',
    },
    sourceRef: { en: 'NOTTO Public Awareness Material', hi: 'NOTTO जन जागरूकता सामग्री' },
  },
  {
    id: 'myth-7',
    category: 'medical',
    image: '/src/assets/images/myth_liver_regen_1796323385461.jpg',
    imageAlt: {
      en: 'Stylized liver with regenerating leaf motif representing partial living donation',
      hi: 'पुनर्जीवन क्षमता और जीवित अंगदान को दर्शाता यकृत चित्रण',
    },
    myth: {
      en: 'Living people can donate all their vital organs.',
      hi: 'जीवित व्यक्ति अपने सभी महत्वपूर्ण अंग दान कर सकता है।',
    },
    fact: {
      en: 'Living donors can only donate select organs or tissues without endangering their own life, primarily one kidney or part of the liver.',
      hi: 'जीवित दाता केवल चुनिंदा अंग ही दान कर सकते हैं जिनसे उनके स्वयं के जीवन को खतरा न हो—जैसे एक गुर्दा या यकृत का हिस्सा।',
    },
    explanation: {
      en: 'Organs essential for single-organ survival—such as the heart or whole brain-dependent organs—are never taken from a living person. Living donation is strictly evaluated to protect the donor’s long-term health.',
      hi: 'हृदय जैसे एकल जीवन-रक्षक अंग कभी भी जीवित व्यक्ति से नहीं लिए जाते। जीवित दान में दाता के दीर्घकालिक स्वास्थ्य की सुरक्षा सर्वोपरि होती है।',
    },
    sourceRef: { en: 'THOTA Living Donation Rules', hi: 'THOTA जीवित दान नियम' },
  },
  {
    id: 'myth-8',
    category: 'legal',
    image: '/src/assets/images/myth_fair_allocation_1796323384307.jpg',
    imageAlt: {
      en: 'Balanced clinical scales representing legal and ethical safeguards under THOTA',
      hi: 'THOTA के तहत कानूनी और नैतिक सुरक्षा का प्रतीक संतुलित तराजू',
    },
    myth: {
      en: 'Organ donation and organ selling are basically the same thing.',
      hi: 'अंगदान और अंगों की बिक्री एक ही बात है।',
    },
    fact: {
      en: 'Organ donation is a voluntary, unpaid humanitarian gift; buying or selling organs is a serious criminal offence in India.',
      hi: 'अंगदान एक निःशुल्क और स्वैच्छिक मानवीय सेवा है; भारत में अंगों का व्यापार गंभीर दंडनीय अपराध है।',
    },
    explanation: {
      en: 'The Transplantation of Human Organs and Tissues Act (THOTA, 1994) strictly criminalises commercial trading, brokering, and financial inducement in organ transplantation, carrying heavy fines and imprisonment.',
      hi: 'THOTA 1994 अधिनियम अंगों की खरीद-फरोख्त या किसी भी वित्तीय लेन-देन पर सख्त कानूनी रोक लगाता है और इसमें कठोर सजा का प्रावधान है।',
    },
    sourceRef: { en: 'THOTA Act 1994 (India)', hi: 'THOTA अधिनियम 1994 (भारत)' },
  },
  {
    id: 'myth-9',
    category: 'eligibility',
    image: '/src/assets/images/myth_senior_wellness_1796323384545.jpg',
    imageAlt: {
      en: 'Everyday individuals walking outdoors showing varied eligibility is assessed by doctors',
      hi: 'चिकित्सकीय मूल्यांकन के अंतर्गत पात्रता दर्शाता चित्रण',
    },
    myth: {
      en: 'A person must be in 100% perfect health with zero medical history to pledge.',
      hi: 'अंगदान की शपथ लेने के लिए व्यक्ति का पूरी तरह 100% स्वस्थ होना आवश्यक है।',
    },
    fact: {
      en: 'Many people with managed conditions like controlled hypertension, diabetes, or glasses can still donate specific organs or tissues.',
      hi: 'नियंत्रित रक्तचाप, मधुमेह या चश्मा लगाने वाले कई व्यक्ति भी विशिष्ट अंग या ऊतक दान करने योग्य हो सकते हैं।',
    },
    explanation: {
      en: 'For example, wearing spectacles or having mild health conditions usually does not prevent corneal or tissue donation. Only specific active infections or severe systemic illnesses may limit suitability—assessed case by case by doctors.',
      hi: 'उदाहरण के लिए चश्मा पहनने से नेत्रदान पर कोई बाधा नहीं आती। कौन-सा अंग सुरक्षित है, इसका निर्णय दान के समय डॉक्टर जांच के बाद करते हैं।',
    },
    sourceRef: { en: 'NOTTO Eligibility Guidance', hi: 'NOTTO पात्रता दिशानिर्देश' },
  },
  {
    id: 'myth-10',
    category: 'social',
    image: '/src/assets/images/awareness_family_talk_1796322608203.jpg',
    imageAlt: {
      en: 'Family members discussing organ donation wishes together respectfully',
      hi: 'अंगदान की इच्छा पर सम्मानपूर्वक चर्चा करता परिवार',
    },
    myth: {
      en: 'A person’s family has no say or involvement once a pledge is registered.',
      hi: 'ऑनलाइन शपथ भरने के बाद परिवार की कोई भूमिका या सहमति बाकी नहीं रहती।',
    },
    fact: {
      en: 'In India, the consent of the next of kin (immediate family) is legally required before deceased organ retrieval can take place.',
      hi: 'भारत में मरणोपरांत अंगदान की प्रक्रिया शुरू होने से पहले निकटतम परिवार की सहमति कानूनी रूप से अनिवार्य है।',
    },
    explanation: {
      en: 'A donor pledge records your personal wish and helps guide your loved ones, but hospital transplant coordinators always consult and obtain written consent from the lawful next of kin. That is why telling your family is essential.',
      hi: 'आपका शपथ पत्र आपकी इच्छा को दर्शाता है, लेकिन अस्पताल में अंतिम सहमति परिवार से ही ली जाती है। इसलिए परिवार से पहले ही बात करना अत्यंत आवश्यक है।',
    },
    sourceRef: { en: 'THOTA & NOTTO Consent Process', hi: 'THOTA एवं NOTTO सहमति प्रक्रिया' },
  },
  {
    id: 'myth-11',
    category: 'medical',
    image: '/src/assets/images/myth_brain_panel_1796323385616.jpg',
    imageAlt: {
      en: 'Four doctors evaluating neuroimaging together to certify brain-stem death',
      hi: 'ब्रेन-स्टेम डेथ के प्रमाणन हेतु न्यूरोइमेजिंग की समीक्षा करते चार डॉक्टर',
    },
    myth: {
      en: 'Brain-stem death and coma are the same condition.',
      hi: 'ब्रेन-स्टेम डेथ और कोमा एक ही अवस्था होती हैं।',
    },
    fact: {
      en: 'Coma is a state of deep unconsciousness from which a person may recover; brain-stem death is irreversible and legally certified death.',
      hi: 'कोमा गहरी बेहोशी की अवस्था है जिसमें सुधार संभव हो सकता है, जबकि ब्रेन-स्टेम डेथ अपरिवर्तनीय और कानूनी रूप से प्रमाणित मृत्यु है।',
    },
    explanation: {
      en: 'In brain-stem death, all brain-stem functions—including breathing reflexes—have permanently ceased. Under Indian law, two separate examinations six hours apart by a panel of four qualified doctors are required to certify brain-stem death.',
      hi: 'ब्रेन-स्टेम डेथ में मस्तिष्क की सभी क्रियाएं स्थायी रूप से बंद हो जाती हैं। भारतीय कानून के अनुसार चार डॉक्टरों की टीम को 6 घंटे के अंतराल पर दो बार जांच करके इसे प्रमाणित करना होता है।',
    },
    sourceRef: { en: 'THOTA Brain-Stem Death Certification Rules', hi: 'THOTA ब्रेन-स्टेम डेथ नियम' },
  },
  {
    id: 'myth-12',
    category: 'legal',
    image: '/src/assets/images/myth_emergency_care_1796323384676.jpg',
    imageAlt: {
      en: 'Hospital clinical team ensuring transparent care without charging donor families',
      hi: 'दाता के परिवार से कोई अतिरिक्त शुल्क न लेने वाली अस्पताल टीम',
    },
    myth: {
      en: 'The donor’s family has to pay extra hospital bills for the organ retrieval surgery.',
      hi: 'अंग निकालने की सर्जरी का अतिरिक्त खर्च दाता के परिवार को उठाना पड़ता है।',
    },
    fact: {
      en: 'The donor’s family is never charged for organ retrieval, preservation, or transplant coordination procedures.',
      hi: 'अंग निकालने, सुरक्षित रखने या प्रत्यारोपण समन्वय के लिए दाता के परिवार से कोई शुल्क नहीं लिया जाता।',
    },
    explanation: {
      en: 'Medical expenses related to the deceased patient’s prior ICU treatment remain standard hospital care, whereas all costs directly associated with organ retrieval and testing for transplantation are borne by the transplant system/recipient side, never the donor’s family.',
      hi: 'पूर्व इलाज के सामान्य अस्पताल बिलों को छोड़कर अंगदान की जांच और सर्जरी से जुड़ा कोई भी खर्च दाता के परिवार पर नहीं डाला जाता।',
    },
    sourceRef: { en: 'NOTTO Standard Operating Procedure', hi: 'NOTTO मानक संचालन प्रक्रिया' },
  },
  {
    id: 'myth-13',
    category: 'eligibility',
    image: '/src/assets/images/myth_cornea_eye_1796323385518.jpg',
    imageAlt: {
      en: 'Scientific diagram of eye anatomy highlighting the clear front cornea layer',
      hi: 'आंख की स्पष्ट बाहरी कॉर्निया परत को दर्शाता वैज्ञानिक चित्र',
    },
    myth: {
      en: 'If someone wears glasses or has had cataract surgery, they cannot donate their eyes.',
      hi: 'चश्मा लगाने वाले या मोतियाबिंद का ऑपरेशन करा चुके लोग नेत्रदान नहीं कर सकते।',
    },
    fact: {
      en: 'People with spectacles, mild refractive errors, or prior cataract surgery can generally still donate their corneas.',
      hi: 'चश्मा लगाने वाले या मोतियाबिंद की सर्जरी करा चुके व्यक्ति भी सामान्यतः कॉर्निया दान कर सकते हैं।',
    },
    explanation: {
      en: 'Eye donation uses the clear front corneal tissue, not the deeper lens or retina. Eye banks examine the cornea directly after donation to confirm suitability.',
      hi: 'नेत्रदान में मुख्य रूप से आंख की बाहरी पारदर्शी परत (कॉर्निया) का उपयोग होता है, जिसका आकलन नेत्र बैंक द्वारा दान के बाद किया जाता है।',
    },
    sourceRef: { en: 'National Eye Bank / NOTTO Info', hi: 'राष्ट्रीय नेत्र बैंक / NOTTO जानकारी' },
  },
  {
    id: 'myth-14',
    category: 'legal',
    image: '/src/assets/images/legacy_hope_banner_1796322607406.jpg',
    imageAlt: {
      en: 'Botanical branch and lifeline symbolizing voluntary compassionate choice',
      hi: 'स्वैच्छिक करुणामय निर्णय का प्रतीक जीवन-रेखा चित्रण',
    },
    myth: {
      en: 'Once you register an organ donor pledge, you can never change your mind.',
      hi: 'एक बार अंगदान की शपथ दर्ज करने के बाद आप अपना निर्णय कभी नहीं बदल सकते।',
    },
    fact: {
      en: 'A pledge is completely voluntary and you can modify or withdraw your decision at any time.',
      hi: 'अंगदान की शपथ पूरी तरह स्वैच्छिक है और आप कभी भी अपना निर्णय बदल या वापस ले सकते हैं।',
    },
    explanation: {
      en: 'You may update your preferences through official NOTTO ABDM mechanisms and inform your family of any change in your wishes, since family consent guides final action.',
      hi: 'आप आधिकारिक NOTTO ABDM पोर्टल के माध्यम से अपनी जानकारी अपडेट कर सकते हैं और अपने परिवार को अपने बदले हुए निर्णय की सूचना दे सकते हैं।',
    },
    sourceRef: { en: 'NOTTO ABDM Portal Guidelines', hi: 'NOTTO ABDM पोर्टल दिशानिर्देश' },
  },
  {
    id: 'myth-15',
    category: 'social',
    image: '/src/assets/images/medical_ethics_team_1796322607327.jpg',
    imageAlt: {
      en: 'Healthcare professionals consulting verified digital medical portals',
      hi: 'सत्यापित डिजिटल स्वास्थ्य पोर्टल का उपयोग करते चिकित्सक',
    },
    myth: {
      en: 'Registering on an awareness website means you are officially registered with the government.',
      hi: 'किसी भी जागरूकता वेबसाइट पर फॉर्म भर देने से सरकारी अंगदाता पंजीकरण पूरा हो जाता है।',
    },
    fact: {
      en: 'Official Indian organ donor pledges are registered ONLY on the Government of India’s NOTTO ABDM portal (notto.abdm.gov.in).',
      hi: 'भारत में आधिकारिक अंगदाता शपथ केवल भारत सरकार के NOTTO ABDM पोर्टल (notto.abdm.gov.in) पर ही दर्ज होती है।',
    },
    explanation: {
      en: 'Educational websites like LIFE LINK only spread awareness and link you safely to the real government portal. Always verify the official .gov.in domain before entering personal details.',
      hi: 'LIFE LINK जैसी शैक्षिक वेबसाइटें केवल जागरूकता फैलाती हैं। अपनी व्यक्तिगत जानकारी या शपथ केवल आधिकारिक .gov.in वेबसाइट पर ही दर्ज करें।',
    },
    sourceRef: { en: 'NOTTO Official Portal (notto.abdm.gov.in)', hi: 'NOTTO आधिकारिक पोर्टल' },
  },
  {
    id: 'myth-16',
    category: 'eligibility',
    image: '/src/assets/images/hero_organ_silhouette_1796322606676.jpg',
    imageAlt: {
      en: 'Human silhouette representing compatibility across all blood groups',
      hi: 'सभी रक्त समूहों में अंग मिलान की आवश्यकता दर्शाता चित्रण',
    },
    myth: {
      en: 'People with rare blood groups or O-negative blood do not need to pledge because matches are uncommon.',
      hi: 'दुर्लभ रक्त समूह या O-निगेटिव रक्त वाले लोगों को शपथ लेने की जरूरत नहीं होती।',
    },
    fact: {
      en: 'Donors of every blood group—including rare ones—are vital because patients with those exact blood types are waiting for compatible organs.',
      hi: 'हर रक्त समूह—यहाँ तक कि दुर्लभ रक्त समूह—के दाता अत्यंत महत्वपूर्ण हैं, क्योंकि उन्हीं रक्त समूहों के रोगी भी अंगों की प्रतीक्षा कर रहे होते हैं।',
    },
    explanation: {
      en: 'Blood group compatibility is one of the primary matching criteria in transplantation. Patients with rarer blood groups often wait longer unless donors sharing their blood group also step forward.',
      hi: 'अंग मिलान में रक्त समूह की अनुकूलता प्रमुख आधार होती है। दुर्लभ रक्त समूह वाले रोगियों को अक्सर अधिक प्रतीक्षा करनी पड़ती है, इसलिए हर रक्त समूह का योगदान कीमती है।',
    },
    sourceRef: { en: 'NOTTO Clinical Matching Guidelines', hi: 'NOTTO क्लिनिकल मिलान दिशानिर्देश' },
  },
  {
    id: 'myth-17',
    category: 'medical',
    image: '/src/assets/images/myth_liver_regen_1796323385461.jpg',
    imageAlt: {
      en: 'Vital organ illustration representing multiple organ transplant needs beyond kidneys',
      hi: 'गुर्दों के अलावा अन्य प्रमुख अंगों की आवश्यकता दर्शाता चित्रण',
    },
    myth: {
      en: 'Waiting lists only exist for kidney transplants; other organs are rarely needed.',
      hi: 'प्रतीक्षा सूची केवल गुर्दा (किडनी) प्रत्यारोपण के लिए होती है; अन्य अंगों की ज्यादा जरूरत नहीं होती।',
    },
    fact: {
      en: 'Thousands of patients await livers, hearts, lungs, pancreases, corneas, skin, and heart valves in addition to kidneys.',
      hi: 'गुर्दों के साथ-साथ हजारों रोगी यकृत, हृदय, फेफड़े, अग्न्याशय, कॉर्निया, त्वचा और हृदय वाल्व की प्रतीक्षा कर रहे होते हैं।',
    },
    explanation: {
      en: 'While kidney failure is widely known because dialysis keeps patients waiting longer, patients with end-stage liver or heart failure have no long-term artificial machine substitute—making deceased organ donation urgently life-saving.',
      hi: 'डायलिसिस के कारण गुर्दे की बीमारी अधिक जानी जाती है, लेकिन यकृत और हृदय विफलता के रोगियों के पास कोई दीर्घकालिक मशीन विकल्प नहीं होता।',
    },
    sourceRef: { en: 'NOTTO Organ Registry Scope', hi: 'NOTTO अंग पंजीकरण विवरण' },
  },
  {
    id: 'myth-18',
    category: 'social',
    image: '/src/assets/images/legacy_hope_banner_1796322607406.jpg',
    imageAlt: {
      en: 'Serene botanical lifeline symbolizing peaceful respect for family rituals',
      hi: 'पारिवारिक रीति-रिवाजों के प्रति सम्मान का प्रतीक शांत चित्रण',
    },
    myth: {
      en: 'Organ donation delays a family’s funeral or last rites by several days.',
      hi: 'अंगदान से परिवार के अंतिम संस्कार में कई दिनों की देरी हो जाती है।',
    },
    fact: {
      en: 'Organ and tissue retrieval is coordinated promptly within hours so funeral arrangements proceed with dignity and minimal delay.',
      hi: 'अंग और ऊतक निकालने की प्रक्रिया कुछ ही घंटों में शीघ्रता से पूरी कर ली जाती है ताकि अंतिम संस्कार समय पर हो सके।',
    },
    explanation: {
      en: 'Because solid organs remain viable for only a short window, surgical teams work swiftly around the clock. Corneal retrieval usually takes less than an hour, and the body is respectfully returned to the family soon afterward.',
      hi: 'ठोस अंग केवल सीमित घंटों तक ही उपयोगी रहते हैं, इसलिए शल्य चिकित्सा दल तुरंत कार्य करते हैं। नेत्रदान में सामान्यतः एक घंटे से भी कम समय लगता है।',
    },
    sourceRef: { en: 'NOTTO Retrieval Coordination SOP', hi: 'NOTTO समन्वय SOP' },
  },
  {
    id: 'myth-19',
    category: 'medical',
    image: '/src/assets/images/myth_brain_panel_1796323385616.jpg',
    imageAlt: {
      en: 'Medical neuroimaging review showing brain function vs physiological organs',
      hi: 'मस्तिष्क के कार्यों और शारीरिक अंगों के अंतर को दर्शाती मेडिकल समीक्षा',
    },
    myth: {
      en: 'Receiving a donated organ transfers the donor’s personality, thoughts, or memories.',
      hi: 'दान किया गया अंग प्राप्त करने से दाता का व्यक्तित्व या यादें प्राप्तकर्ता में आ जाती हैं।',
    },
    fact: {
      en: 'Transplanted organs perform purely biological functions; thoughts, personality, and memories reside in the brain and never transfer.',
      hi: 'प्रत्यारोपित अंग केवल जैविक कार्य करते हैं; विचार, व्यक्तित्व और स्मृतियां मस्तिष्क में रहती हैं और स्थानांतरित नहीं होतीं।',
    },
    explanation: {
      en: 'A donated heart pumps blood and a donated kidney filters waste—just as before. Any emotional changes a recipient feels after surgery reflect natural gratitude, relief from chronic illness, or medication adjustment.',
      hi: 'दान किया गया हृदय केवल रक्त पंप करता है और गुर्दा रक्त छानता है। सर्जरी के बाद भावनात्मक बदलाव केवल बीमारी से राहत और कृतज्ञता के कारण होते हैं।',
    },
    sourceRef: { en: 'Medical Transplantation Physiology', hi: 'चिकित्सा प्रत्यारोपण विज्ञान' },
  },
  {
    id: 'myth-20',
    category: 'eligibility',
    image: '/src/assets/images/myth_fair_allocation_1796323384307.jpg',
    imageAlt: {
      en: 'Fair medical matching illustration based on blood group and size compatibility',
      hi: 'रक्त समूह और शारीरिक आकार के आधार पर निष्पक्ष अंग मिलान का चित्रण',
    },
    myth: {
      en: 'Organs can only be donated between people of the same gender.',
      hi: 'अंगदान केवल एक ही लिंग (पुरुष से पुरुष या महिला से महिला) के बीच ही हो सकता है।',
    },
    fact: {
      en: 'Organ matching depends on blood group, tissue compatibility, organ size, and medical urgency—not gender.',
      hi: 'अंगों का मिलान रक्त समूह, ऊतक अनुकूलता, अंग के आकार और चिकित्सकीय आवश्यकता पर निर्भर करता है—लिंग पर नहीं।',
    },
    explanation: {
      en: 'Doctors match donors and recipients across genders every day whenever clinical compatibility and physical organ size requirements fit safely.',
      hi: 'जब भी रक्त और चिकित्सीय मापदंड मेल खाते हैं, तो पुरुष और महिला के बीच सुरक्षित अंग प्रत्यारोपण नियमित रूप से किया जाता है।',
    },
    sourceRef: { en: 'NOTTO Clinical Matching Criteria', hi: 'NOTTO क्लिनिकल मिलान मानदंड' },
  },
  {
    id: 'myth-21',
    category: 'legal',
    image: '/src/assets/images/myth_cornea_eye_1796323385518.jpg',
    imageAlt: {
      en: 'Eye anatomy diagram illustrating cornea donation possible even after death at home',
      hi: 'घर पर मृत्यु के बाद भी संभव नेत्र/कॉर्निया दान का वैज्ञानिक चित्र',
    },
    myth: {
      en: 'Even eye or tissue donation is impossible unless death happens inside a big city ICU.',
      hi: 'यदि मृत्यु बड़े शहर के ICU में न हो, तो नेत्र या ऊतक दान भी असंभव है।',
    },
    fact: {
      en: 'Corneas and certain tissues can be donated after natural cardiac death at home when a nearby registered eye or tissue bank is contacted promptly.',
      hi: 'घर पर प्राकृतिक मृत्यु के बाद भी नजदीकी पंजीकृत नेत्र या ऊतक बैंक को समय पर सूचित करके कॉर्निया व ऊतक दान किए जा सकते हैं।',
    },
    explanation: {
      en: 'Unlike solid organs that require ventilator support after brain-stem death in an ICU, eye banks regularly dispatch trained technicians to homes or local hospitals within the approved 6-hour window after death.',
      hi: 'ठोस अंगों के विपरीत, नेत्र बैंक के प्रशिक्षित कर्मी मृत्यु के बाद निर्धारित 6 घंटे के भीतर घर या स्थानीय अस्पताल आकर सम्मानपूर्वक कॉर्निया प्राप्त कर सकते हैं।',
    },
    sourceRef: { en: 'National Eye Bank & NOTTO Guidelines', hi: 'राष्ट्रीय नेत्र बैंक एवं NOTTO दिशानिर्देश' },
  },
];
