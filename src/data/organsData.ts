import { OrganInfo } from '../types';

export const ORGANS_DATA: OrganInfo[] = [
  {
    id: 'kidney',
    category: 'organ',
    name: { en: 'Kidney', hi: 'गुर्दा (किडनी)' },
    donationType: { en: 'Living or Deceased Donation', hi: 'जीवित या मरणोपरांत दान' },
    basicFunction: {
      en: 'Filters waste products, excess fluid, and toxins from the blood to produce urine while balancing electrolytes and blood pressure.',
      hi: 'रक्त से अपशिष्ट पदार्थों, अतिरिक्त तरल और विषाक्त तत्वों को छानकर मूत्र बनाता है तथा रक्तचाप व खनिज संतुलन बनाए रखता है।',
    },
    howDonationHelps: {
      en: 'Replaces failed kidneys in patients with end-stage renal disease, freeing them from lifelong dependency on frequent dialysis.',
      hi: 'गंभीर गुर्दा विफलता वाले रोगियों को नियमित डायलिसिस की निर्भरता से मुक्त कर सामान्य जीवन जीने में सहायता करता है।',
    },
    relevantInfo: {
      en: 'Healthy individuals have two kidneys and can live normally with one; therefore, kidney donation is possible both from living donors (under THOTA rules) and deceased donors.',
      hi: 'स्वस्थ व्यक्ति में दो गुर्दे होते हैं और एक गुर्दे के साथ सामान्य जीवन जिया जा सकता है; इसलिए यह जीवित (THOTA नियमों के अंतर्गत) और मरणोपरांत दोनों रूप से दान किया जा सकता है।',
    },
    bodyX: 59,
    bodyY: 50,
    accentColor: '#2878C8',
  },
  {
    id: 'liver',
    category: 'organ',
    name: { en: 'Liver', hi: 'यकृत (लिवर)' },
    donationType: { en: 'Living (Partial) or Deceased Donation', hi: 'जीवित (आंशिक) या मरणोपरांत दान' },
    basicFunction: {
      en: 'Processes nutrients from food, produces bile for digestion, synthesises vital blood-clotting proteins, and detoxifies medicines and chemicals.',
      hi: 'भोजन के पोषक तत्वों को संसाधित करता है, पाचन के लिए पित्त बनाता है, रक्त का थक्का जमाने वाले प्रोटीन बनाता है और शरीर से विषैले तत्व निकालता है।',
    },
    howDonationHelps: {
      en: 'Saves patients facing acute liver failure, severe cirrhosis, or congenital metabolic conditions where no artificial machine can replace liver functions long-term.',
      hi: 'तीव्र लिवर फेलियर या गंभीर सिरोसिस से जूझ रहे रोगियों का जीवन बचाता है, क्योंकि लिवर के कार्यों का कोई दीर्घकालिक कृत्रिम विकल्प नहीं है।',
    },
    relevantInfo: {
      en: 'The liver is the only solid internal organ capable of regenerating. A living donor can donate a carefully evaluated lobe, while a deceased donor’s liver may even be split to help two recipients.',
      hi: 'लिवर एकमात्र ठोस आंतरिक अंग है जो स्वयं को पुनर्जीवित (regenerate) कर सकता है। जीवित दाता इसका एक हिस्सा दान कर सकता है और मरणोपरांत पूरा लिवर दान किया जा सकता है।',
    },
    bodyX: 43,
    bodyY: 44,
    accentColor: '#20A89A',
  },
  {
    id: 'heart',
    category: 'organ',
    name: { en: 'Heart', hi: 'हृदय (हार्ट)' },
    donationType: { en: 'Deceased (Brain-Stem Death) Only', hi: 'केवल मरणोपरांत (ब्रेन-स्टेम डेथ) दान' },
    basicFunction: {
      en: 'Pumps oxygen-rich blood throughout the body and circulates oxygen-poor blood to the lungs continuously.',
      hi: 'पूरे शरीर में ऑक्सीजन युक्त रक्त पंप करता है और फेफड़ों तक ऑक्सीजन रहित रक्त पहुंचाता है।',
    },
    howDonationHelps: {
      en: 'Provides a life-saving chance for patients with end-stage heart failure or severe cardiomyopathies when medications and devices are no longer sufficient.',
      hi: 'अंतिम चरण की हृदय विफलता से पीड़ित रोगियों को नया जीवन प्रदान करता है जब दवाएं या उपकरण पर्याप्त न रहें।',
    },
    relevantInfo: {
      en: 'Heart transplantation requires retrieval after certified brain-stem death and rapid surgical transport—typically within a tight window of a few hours.',
      hi: 'हृदय प्रत्यारोपण केवल प्रमाणित ब्रेन-स्टेम डेथ के बाद ही संभव है और इसे कुछ ही घंटों के भीतर शीघ्रता से प्रत्यारोपित किया जाना आवश्यक होता है।',
    },
    bodyX: 52,
    bodyY: 32,
    accentColor: '#E65B64',
  },
  {
    id: 'lungs',
    category: 'organ',
    name: { en: 'Lungs', hi: 'फेफड़े (लंग्स)' },
    donationType: { en: 'Deceased Donation (Rarely Living Lobe)', hi: 'मरणोपरांत दान' },
    basicFunction: {
      en: 'Transfers inhaled oxygen into the bloodstream and removes carbon dioxide waste with every breath.',
      hi: 'प्रत्येक सांस के साथ ऑक्सीजन को रक्तप्रवाह में पहुंचाते हैं और कार्बन डाइऑक्साइड को बाहर निकालते हैं।',
    },
    howDonationHelps: {
      en: 'Helps patients with severe chronic lung diseases such as pulmonary fibrosis or end-stage COPD breathe independently again.',
      hi: 'पल्मोनरी फाइब्रोसिस या गंभीर फेफड़े की बीमारी से जूझ रहे रोगियों को फिर से स्वतंत्र रूप से सांस लेने में मदद करता है।',
    },
    relevantInfo: {
      en: 'One deceased donor can donate either a single lung or both lungs depending on clinical size, blood group matching, and lung health assessment.',
      hi: 'चिकित्सीय जांच और आकार के मिलान के आधार पर एक दाता से एक या दोनों फेफड़े प्रत्यारोपित किए जा सकते हैं।',
    },
    bodyX: 41,
    bodyY: 29,
    accentColor: '#2878C8',
  },
  {
    id: 'pancreas',
    category: 'organ',
    name: { en: 'Pancreas', hi: 'अग्न्याशय (पैंक्रियास)' },
    donationType: { en: 'Deceased Donation', hi: 'मरणोपरांत दान' },
    basicFunction: {
      en: 'Produces digestive enzymes and essential hormones—especially insulin—that regulate blood sugar levels.',
      hi: 'पाचन एंजाइम और रक्त शर्करा (शुगर) को नियंत्रित करने वाला महत्वपूर्ण हार्मोन इंसुलिन बनाता है।',
    },
    howDonationHelps: {
      en: 'Can restore natural insulin production in select patients with severe, brittle Type 1 diabetes and related complications.',
      hi: 'गंभीर टाइप-1 मधुमेह और जटिलताओं से पीड़ित चयनित रोगियों में प्राकृतिक इंसुलिन उत्पादन बहाल कर सकता है।',
    },
    relevantInfo: {
      en: 'Often evaluated alongside kidney transplantation for patients experiencing diabetic kidney failure, subject to specialist surgical suitability.',
      hi: 'मधुमेह से होने वाली गुर्दा विफलता के रोगियों में कई बार गुर्दा प्रत्यारोपण के साथ इसका मूल्यांकन किया जाता है।',
    },
    bodyX: 54,
    bodyY: 46,
    accentColor: '#20A89A',
  },
  {
    id: 'intestine',
    category: 'organ',
    name: { en: 'Intestine', hi: 'आंत (इंटेस्टाइन)' },
    donationType: { en: 'Deceased Donation (Select Cases)', hi: 'मरणोपरांत दान (चयनित मामले)' },
    basicFunction: {
      en: 'Digests food and absorbs essential nutrients, vitamins, and fluids into the bloodstream.',
      hi: 'भोजन को पचाती है और आवश्यक पोषक तत्वों, विटामिन व तरल पदार्थों को रक्त में अवशोषित करती है।',
    },
    howDonationHelps: {
      en: 'Supports patients with irreversible intestinal failure who cannot absorb nutrition orally and face complications from long-term intravenous feeding.',
      hi: 'आंतों की गंभीर विफलता वाले रोगियों की मदद करता है जो सामान्य रूप से पोषण अवशोषित नहीं कर पाते।',
    },
    relevantInfo: {
      en: 'Intestinal transplantation is a highly specialised procedure carried out at select advanced medical centres after strict clinical evaluation.',
      hi: 'आंत प्रत्यारोपण एक अत्यंत विशिष्ट प्रक्रिया है जो केवल चुनिंदा उन्नत चिकित्सा केंद्रों में गहन जांच के बाद की जाती है।',
    },
    bodyX: 50,
    bodyY: 58,
    accentColor: '#123B68',
  },
  {
    id: 'cornea',
    category: 'tissue',
    name: { en: 'Cornea (Eye Tissue)', hi: 'कॉर्निया (नेत्र ऊतक)' },
    donationType: { en: 'Deceased Tissue Donation', hi: 'मरणोपरांत ऊतक दान' },
    basicFunction: {
      en: 'The clear, dome-shaped front window of the eye that focuses light onto the retina so we can see clearly.',
      hi: 'आंख की पारदर्शी सामने की परत जो प्रकाश को रेटिना पर केंद्रित करती है जिससे स्पष्ट दिखाई देता है।',
    },
    howDonationHelps: {
      en: 'Restores sight to individuals affected by corneal scarring, infections, or injuries (corneal blindness).',
      hi: 'कॉर्नियल चोट, संक्रमण या धुंधलेपन से दृष्टि खो चुके लोगों की आंखों की रोशनी वापस लाता है।',
    },
    relevantInfo: {
      en: 'Eye donation is possible after natural cardiac death—usually within 6 hours—and does not alter facial appearance. One donor’s corneas can help two people see.',
      hi: 'हृदय गति रुकने के बाद (सामान्यतः 6 घंटे के भीतर) नेत्रदान किया जा सकता है। इससे चेहरे की बनावट नहीं बदलती और दो लोगों को रोशनी मिल सकती है।',
    },
    bodyX: 50,
    bodyY: 10,
    accentColor: '#2878C8',
  },
  {
    id: 'skin',
    category: 'tissue',
    name: { en: 'Skin', hi: 'त्वचा (स्किन)' },
    donationType: { en: 'Deceased Tissue Donation', hi: 'मरणोपरांत ऊतक दान' },
    basicFunction: {
      en: 'Acts as the body’s largest protective barrier against infection, fluid loss, and temperature extremes.',
      hi: 'संक्रमण, तरल हानि और तापमान के बदलाव से शरीर की रक्षा करने वाला सबसे बड़ा सुरक्षा कवच है।',
    },
    howDonationHelps: {
      en: 'Serves as a biological dressing for severe burn survivors, reducing life-threatening infections, pain, and fluid loss during healing.',
      hi: 'गंभीर रूप से जले हुए रोगियों के लिए जैविक आवरण के रूप में संक्रमण और दर्द को कम करके जीवन बचाने में मदद करती है।',
    },
    relevantInfo: {
      en: 'Only a very thin outer layer is gently retrieved from non-visible areas like the back and thighs, and stored safely in accredited skin banks.',
      hi: 'पीठ और जांघ जैसे हिस्सों से त्वचा की केवल एक अत्यंत पतली बाहरी परत ली जाती है और मान्यता प्राप्त स्किन बैंक में सुरक्षित रखी जाती है।',
    },
    bodyX: 31,
    bodyY: 42,
    accentColor: '#20A89A',
  },
  {
    id: 'bone',
    category: 'tissue',
    name: { en: 'Bone & Connective Tissue', hi: 'हड्डी एवं संयोजी ऊतक' },
    donationType: { en: 'Deceased (or Living Surgical) Donation', hi: 'मरणोपरांत (या शल्य चिकित्सा के दौरान) दान' },
    basicFunction: {
      en: 'Provides structural support, protects internal organs, and enables movement together with tendons and ligaments.',
      hi: 'शरीर को ढांचागत सहारा देती है, आंतरिक अंगों की रक्षा करती है और चलने-फिरने में मदद करती है।',
    },
    howDonationHelps: {
      en: 'Reconstructs bone loss caused by trauma, bone tumours, or joint failure—often preventing amputation and restoring mobility.',
      hi: 'दुर्घटना, ट्यूमर या जोड़ खराब होने से हुई हड्डी की क्षति की मरम्मत कर अंग-विच्छेदन से बचाने और गतिशीलता लौटाने में मदद करती है।',
    },
    relevantInfo: {
      en: 'Retrieved bone tissue can be sterilised, processed, and preserved in accredited bone banks; prosthetic reconstruction maintains full body dignity.',
      hi: 'प्राप्त हड्डी के ऊतकों को बोन बैंक में सुरक्षित रखा जाता है और दाता के शरीर की गरिमा बनाए रखने हेतु कृत्रिम सहारा लगाया जाता है।',
    },
    bodyX: 68,
    bodyY: 72,
    accentColor: '#123B68',
  },
  {
    id: 'heart-valves',
    category: 'tissue',
    name: { en: 'Heart Valves', hi: 'हृदय वाल्व (हार्ट वाल्व)' },
    donationType: { en: 'Deceased Tissue Donation', hi: 'मरणोपरांत ऊतक दान' },
    basicFunction: {
      en: 'Four delicate one-way flaps inside the heart that ensure blood flows in the proper direction without leaking backward.',
      hi: 'हृदय के भीतर एकतरफा द्वार की तरह काम करते हैं ताकि रक्त सही दिशा में प्रवाहित होता रहे।',
    },
    howDonationHelps: {
      en: 'Replaces damaged or congenitally malformed valves in infants, children, and adults—especially where natural human tissue reduces clotting risk.',
      hi: 'जन्मजात दोष या बीमारी से क्षतिग्रस्त वाल्व वाले बच्चों व वयस्कों के हृदय की कार्यक्षमता सुधारने में सहायक होते हैं।',
    },
    relevantInfo: {
      en: 'Even when an entire heart cannot be used for whole-organ transplantation, its valves may still be suitable for tissue banking and valve repair.',
      hi: 'यदि पूरा हृदय प्रत्यारोपण के लिए उपयुक्त न हो, तब भी उसके वाल्व कई बार ऊतक बैंक में सुरक्षित रखकर जीवन बचाने के काम आ सकते हैं।',
    },
    bodyX: 49,
    bodyY: 36,
    accentColor: '#E65B64',
  },
];
