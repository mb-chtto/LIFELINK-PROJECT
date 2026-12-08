import { Language } from '../types';

export const NOTTO_PLEDGE_URL = 'https://notto.abdm.gov.in/';
export const NOTTO_INFO_URL = 'https://notto.mohfw.gov.in/';
export const MOHFW_URL = 'https://www.mohfw.gov.in/';

export const UI_TEXT: Record<Language, {
  brandName: string;
  tagline: string;
  officialInfoLabel: string;
  languageSwitchLabel: string;
  nav: {
    home: string;
    awareness: string;
    organs: string;
    myths: string;
    faqs: string;
    process: string;
    resources: string;
    quiz: string;
    contact: string;
    becomeDonor: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    exploreCta: string;
    becomeDonorCta: string;
    redirectNotice: string;
  };
  home: {
    whyMattersTitle: string;
    whyMattersBody: string;
    overviewCards: {
      id: 'awareness' | 'organs' | 'process' | 'myths';
      title: string;
      description: string;
      actionLabel: string;
    }[];
    impactTitle: string;
    impactSubtitle: string;
    impactFigures: {
      value: string;
      numericEnd: number;
      suffix: string;
      label: string;
      detail: string;
      source: string;
    }[];
    didYouKnowLabel: string;
    nextFactLabel: string;
    whyMattersPoints: string[];
    pillarsTitle: string;
    pillarsSubtitle: string;
    pathwaysTitle: string;
    pathwaysSubtitle: string;
    pathways: {
      title: string;
      summary: string;
      organsList: string;
    }[];
    anatomyPreviewTitle: string;
    anatomyPreviewBody: string;
    anatomyPreviewBtn: string;
    campaignBannerTitle: string;
    campaignBannerText: string;
    quizBannerTitle: string;
    quizBannerDesc: string;
    quizBannerBtn: string;
    faqQuickBtn: string;
    motivationalQuote: string;
    motivationalSub: string;
  };
  awareness: {
    title: string;
    subtitle: string;
    whatIsTitle: string;
    whatIsBody: string;
    whyImportantTitle: string;
    whyImportantBody: string;
    howHelpsTitle: string;
    howHelpsBody: string;
    shortageTitle: string;
    shortageBody: string;
    comparisonTitle: string;
    comparisonSubtitle: string;
    organCol: string;
    tissueCol: string;
    comparisonRows: { aspect: string; organ: string; tissue: string }[];
    familyRoleTitle: string;
    familyRoleBody: string;
    familyConversationTipsTitle: string;
    familyTips: string[];
  };
  organs: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterOrgans: string;
    filterTissues: string;
    bodyMapTitle: string;
    bodyMapSubtitle: string;
    selectedPrompt: string;
    functionLabel: string;
    helpsLabel: string;
    donationInfoLabel: string;
    subsectionsTitle: string;
    typesTitle: string;
    typesList: { title: string; desc: string }[];
    eligibilityTitle: string;
    eligibilityBody: string;
    precautionsTitle: string;
    precautionsList: { title: string; desc: string }[];
    risksTitle: string;
    risksBody: string;
    recoveryTitle: string;
    recoveryLivingLabel: string;
    recoveryLivingBody: string;
    recoveryRecipientLabel: string;
    recoveryRecipientBody: string;
    medicalDisclaimer: string;
  };
  myths: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterMedical: string;
    filterLegal: string;
    filterEligibility: string;
    filterSocial: string;
    mythLabel: string;
    factLabel: string;
    revealBtn: string;
    hideBtn: string;
    revealAllBtn: string;
    resetAllBtn: string;
    sourceLabel: string;
  };
  process: {
    title: string;
    subtitle: string;
    pledgeClarificationTitle: string;
    pledgeClarificationBody: string;
    keyTakeawayLabel: string;
    officialPortalCta: string;
    officialInfoCta: string;
  };
  faqs: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    categoryLabels: {
      basics: string;
      eligibility: string;
      process: string;
      legal: string;
    };
    noResults: string;
    clearSearch: string;
    referenceLabel: string;
  };
  quiz: {
    title: string;
    subtitle: string;
    questionProgress: string;
    previousBtn: string;
    nextBtn: string;
    finishBtn: string;
    retakeBtn: string;
    scoreHeading: string;
    scoreSubtitle: string;
    reviewHeading: string;
    yourAnswer: string;
    correctAnswer: string;
    selectOptionHint: string;
  };
  resources: {
    title: string;
    subtitle: string;
    nonAffiliationNotice: string;
    officialLinksTitle: string;
    openNewTab: string;
    links: {
      title: string;
      org: string;
      desc: string;
      url: string;
      cta: string;
    }[];
    brochureTitle: string;
    brochureDesc: string;
    printBtn: string;
    downloadBtn: string;
    shareTitle: string;
    shareDesc: string;
    shareBtn: string;
    copiedNotice: string;
    glossaryTitle: string;
    glossarySubtitle: string;
  };
  contact: {
    title: string;
    subtitle: string;
    demoModeNotice: string;
    privacyWarning: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    categoryLabel: string;
    categories: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
    sendAnotherBtn: string;
    recentDemoTitle: string;
    validationEmail: string;
    validationMessage: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    officialResourcesTitle: string;
    feedbackLinkLabel: string;
    disclaimer: string;
    copyright: string;
  };
  backToTop: string;
}> = {
  en: {
    brandName: 'LIFE LINK',
    tagline: 'One Decision. Many Lives. Endless Hope.',
    officialInfoLabel: 'Official NOTTO Info',
    languageSwitchLabel: 'हिंदी',
    nav: {
      home: 'Home',
      awareness: 'Awareness',
      organs: 'Organ Info',
      myths: 'Myths & Facts',
      faqs: 'FAQs',
      process: 'Donation Process',
      resources: 'Resources',
      quiz: 'Awareness Quiz',
      contact: 'Contact & Feedback',
      becomeDonor: 'Become an Organ Donor',
    },
    hero: {
      kicker: 'Public Healthcare Education & Organ Donation Awareness',
      headline: 'Give the Gift of Life.',
      subheadline:
        'Organ and tissue donation is a compassionate decision that can save lives and restore health for patients waiting for critical transplants. Learn accurate medical facts, clear common misconceptions, and discover how to pledge through official channels.',
      exploreCta: 'Explore Organ Donation',
      becomeDonorCta: 'Become a Donor',
      redirectNotice: 'Official pledges are registered exclusively on the Government of India NOTTO ABDM portal.',
    },
    home: {
      whyMattersTitle: 'Why Organ Donation Matters',
      whyMattersBody:
        'Every year, thousands of patients face end-stage organ failure where transplantation offers the best—or only—medical path toward recovery. Yet misconceptions, hesitation, and lack of family dialogue keep many people from understanding how safe, ethical, and life-affirming organ and tissue donation truly is.',
      overviewCards: [
        {
          id: 'awareness',
          title: 'Understanding Organ Donation',
          description:
            'Learn how organs and tissues help recipients recover, why awareness is urgent, and why sharing your wishes with family matters.',
          actionLabel: 'Read Awareness Guide',
        },
        {
          id: 'organs',
          title: 'Who Can Become a Donor?',
          description:
            'Explore all 10 major organs and tissues, living vs deceased donation, medical eligibility assessments, and recovery care.',
          actionLabel: 'Explore Organs & Eligibility',
        },
        {
          id: 'process',
          title: 'Types of Organ Donation',
          description:
            'Understand living donation, deceased brain-stem death donation, and the 7-step transparent pathway overseen by medical authorities.',
          actionLabel: 'View Donation Process',
        },
        {
          id: 'myths',
          title: 'Myths vs Facts',
          description:
            'Reveal scientifically accurate explanations for 21 widespread misconceptions about medical care, age, religion, and legality.',
          actionLabel: 'Check Myths & Facts',
        },
      ],
      whyMattersPoints: [
        'One deceased donor can help save up to 8 lives with vital organs and improve 50+ lives with tissues.',
        'All organ donation and transplantation in India is strictly regulated by THOTA (1994) and NOTTO.',
        'Discussing your wishes with family ensures loved ones understand and honour your choice.',
      ],
      pillarsTitle: 'Explore Essential Awareness Topics',
      pillarsSubtitle: 'Clear, beginner-friendly modules designed to guide you step by step.',
      pathwaysTitle: 'How Organ & Tissue Donation Helps',
      pathwaysSubtitle:
        'Transplantation spans three distinct medical pathways—each governed by clinical evaluation and ethical consent.',
      pathways: [
        {
          title: 'Living Donation',
          summary:
            'A healthy adult donates one kidney or a regenerating liver lobe under THOTA safeguards, primarily for near relatives.',
          organsList: 'Kidney · Partial Liver',
        },
        {
          title: 'Deceased Brain-Stem Death Donation',
          summary:
            'Following independent 4-doctor certification and written family consent, vital organs support multiple critically ill patients.',
          organsList: 'Heart · Lungs · Liver · Kidneys · Pancreas · Intestine',
        },
        {
          title: 'Tissue & Eye Donation',
          summary:
            'Possible even after natural cardiac death within approved hours, restoring vision, healing severe burns, and rebuilding bone.',
          organsList: 'Corneas · Skin · Bone · Heart Valves',
        },
      ],
      anatomyPreviewTitle: 'Interactive Anatomy & 10-Organ Guide',
      anatomyPreviewBody:
        'Click organs on our interactive human body explorer to inspect how kidneys, liver, heart, lungs, pancreas, intestine, corneas, skin, bone, and heart valves save and restore lives.',
      anatomyPreviewBtn: 'Open Interactive Body Map',
      impactTitle: 'Verified Educational Perspective',
      impactSubtitle:
        'Educational figures grounded in NOTTO (National Organ & Tissue Transplant Organisation) and Indian legal guidelines—never fabricated estimates.',
      impactFigures: [
        {
          value: '8',
          numericEnd: 8,
          suffix: '',
          label: 'Vital Solid Organs',
          detail:
            'Heart, 2 kidneys, liver, 2 lungs, pancreas, and intestine from one deceased donor can potentially save up to 8 lives.',
          source: 'Source: NOTTO / MoHFW Educational Guidelines (Verified Reference)',
        },
        {
          value: '50+',
          numericEnd: 50,
          suffix: '+',
          label: 'Lives Enhanced via Tissues',
          detail:
            'Donated corneas, skin, bone, and heart valves can restore eyesight, heal severe burns, and improve mobility for many recipients.',
          source: 'Source: NOTTO Tissue Donation Awareness Material',
        },
        {
          value: '18+',
          numericEnd: 18,
          suffix: '+',
          label: 'Minimum Independent Pledge Age',
          detail:
            'Under the Transplantation of Human Organs and Tissues Act (THOTA, 1994), adults aged 18+ in India can independently pledge organs.',
          source: 'Source: THOTA 1994 & NOTTO Guidelines, India',
        },
        {
          value: '1',
          numericEnd: 1,
          suffix: '',
          label: 'Family Conversation Matters Most',
          detail:
            'Because next-of-kin consent is integral to deceased donation in India, sharing your decision openly with family is essential.',
          source: 'Source: NOTTO Pledge Protocol (notto.mohfw.gov.in)',
        },
      ],
      didYouKnowLabel: 'Did You Know?',
      nextFactLabel: 'Next Fact',
      campaignBannerTitle: 'Share Informed Awareness in Your Community',
      campaignBannerText:
        'A single respectful conversation at home removes uncertainty during difficult times and helps loved ones honour a person’s compassionate wish.',
      quizBannerTitle: 'Test Your Understanding: 10-Question Awareness Quiz',
      quizBannerDesc:
        'Check how well you can separate organ donation facts from everyday myths. Instant explanations included—no account required.',
      quizBannerBtn: 'Start Awareness Quiz',
      faqQuickBtn: 'Browse 16 FAQs',
      motivationalQuote: '“Your legacy can live on through someone else’s tomorrow.”',
      motivationalSub:
        'Inform yourself with verified medical knowledge, speak openly with your family, and use official NOTTO portals if you choose to pledge.',
    },
    awareness: {
      title: 'Understanding Organ & Tissue Donation',
      subtitle:
        'Clear, accessible education on how organ donation works, why family dialogue is crucial, and how transplantation supports patients.',
      whatIsTitle: 'What is Organ Donation?',
      whatIsBody:
        'Organ donation is the voluntary, legally regulated process of giving healthy organs or tissues from one person (the donor) to be medically transplanted into another person (the recipient) whose own organ has failed or tissue is severely damaged. In India, organ and tissue donation and transplantation are strictly governed by the Transplantation of Human Organs and Tissues Act (THOTA), 1994 and its subsequent amendments to ensure safety, transparency, and ethical care.',
      whyImportantTitle: 'Why is Organ Donation Important?',
      whyImportantBody:
        'Conditions such as chronic kidney failure, advanced liver disease, severe heart failure, corneal blindness, and extensive burn injuries affect millions of individuals. While medications or dialysis can support some patients temporarily, transplantation is often the definitive medical intervention that restores organ function, independence, and quality of life.',
      howHelpsTitle: 'How Donation Helps Patients',
      howHelpsBody:
        'A successful transplant relieves patients from life-threatening organ failure or lifelong dependency on invasive treatments. Corneal transplants restore sight to people with corneal blindness; skin grafts protect burn survivors against fatal infections; kidney and liver transplants allow recipients to return to families, studies, and livelihoods.',
      shortageTitle: 'The Gap Between Need and Awareness',
      shortageBody:
        'Across India and worldwide, far more patients await life-saving transplants than there are donated organs available. A major barrier is not unwillingness, but lack of awareness about brain-stem death, myths around disfigurement or medical neglect, and families being unaware of their loved one’s wishes. Education bridges this gap ethically.',
      comparisonTitle: 'Organ Donation vs. Tissue Donation',
      comparisonSubtitle:
        'Both save or transform lives, but they differ in medical timelines, storage, and clinical procedures.',
      organCol: 'Solid Organ Donation',
      tissueCol: 'Tissue Donation',
      comparisonRows: [
        {
          aspect: 'Examples',
          organ: 'Kidneys, liver, heart, lungs, pancreas, intestine.',
          tissue: 'Corneas (eyes), skin, bone, heart valves, blood vessels.',
        },
        {
          aspect: 'When it occurs',
          organ:
            'Living donation (e.g., one kidney or liver segment) or deceased donation after medically certified brain-stem death in an ICU.',
          tissue:
            'Typically after cardiac death (and certain living surgical contexts like bone), within specific medically approved hour windows.',
        },
        {
          aspect: 'Preservation & Timing',
          organ:
            'Requires continuous blood supply until surgical retrieval and must be transplanted rapidly within hours.',
          tissue:
            'Can be processed and stored safely in accredited tissue or eye banks for extended periods before transplantation.',
        },
        {
          aspect: 'Matching & Impact',
          organ:
            'Requires blood-group and clinical compatibility matching; can save up to 8 lives per deceased donor.',
          tissue:
            'Generally requires less complex matching and can restore vision, heal burns, and reconstruct joints for 50+ individuals.',
        },
      ],
      familyRoleTitle: 'The Vital Role of Families',
      familyRoleBody:
        'In India, even when an individual registers an organ donation pledge online, the legal and ethical consent of the next of kin (immediate family) is required before deceased organ retrieval can proceed. When families are surprised by a pledge during grief, making a decision feels overwhelming. When you talk about your decision beforehand, your family feels confident honouring your values.',
      familyConversationTipsTitle: 'How to Start the Conversation at Home',
      familyTips: [
        'Share accurate information together—show them official NOTTO explanations rather than relying on rumours.',
        'Explain your personal motivation calmly: wanting to help others live healthier lives.',
        'Clarify that organ donation never interferes with emergency life-saving treatment.',
        'Keep a copy or confirmation of your NOTTO pledge accessible and let two close family members know.',
      ],
    },
    organs: {
      title: 'Organ & Tissue Information Guide',
      subtitle:
        'Explore interactive anatomical details, donation types, clinical eligibility, safeguards, risks, and recovery facts.',
      filterAll: 'All (10)',
      filterOrgans: 'Solid Organs (6)',
      filterTissues: 'Tissues (4)',
      bodyMapTitle: 'Interactive Human Body Explorer',
      bodyMapSubtitle:
        'Select any highlighted organ or tissue marker on the body diagram—or choose from the quick list—to inspect its function and transplant role.',
      selectedPrompt: 'Selected Organ / Tissue',
      functionLabel: 'Basic Function',
      helpsLabel: 'How Donation Helps',
      donationInfoLabel: 'Donation Context',
      subsectionsTitle: 'Clinical & Ethical Overview',
      typesTitle: 'A. Types of Organ & Tissue Donation',
      typesList: [
        {
          title: 'Living Donation',
          desc: 'A healthy adult donates one kidney or a portion of the liver (which can regenerate) while alive. In India, living donation is strictly regulated under THOTA—primarily permitted for near relatives or after formal Authorisation Committee approval.',
        },
        {
          title: 'Deceased Donation',
          desc: 'Donation of organs and tissues after death, carried out with documented family consent and oversight by registered hospitals and transplant networks like NOTTO, ROTTO, and SOTTO.',
        },
        {
          title: 'Organ Donation After Brain-Stem Death',
          desc: 'Brain-stem death is the irreversible loss of all brain-stem functions while a ventilator temporarily maintains oxygen flow to vital organs. Certified independently by a panel of four doctors under Indian law, it enables multi-organ donation.',
        },
        {
          title: 'Tissue Donation',
          desc: 'Donation of corneas, skin, bone, and heart valves—usually possible even after natural cardiac death within medically specified hours—helping restore sight, cover severe burns, and rebuild bone or cardiac structures.',
        },
      ],
      eligibilityTitle: 'B. Medical Eligibility',
      eligibilityBody:
        'Almost anyone—regardless of age, gender, or background—can register an intent to pledge. However, actual medical suitability to donate at the time of donation is never self-diagnosed or guaranteed in advance. Qualified transplant physicians and surgical teams evaluate organ health, medical history, infection screening, and age-related factors at the exact time of evaluation to protect both donors and recipients.',
      precautionsTitle: 'C. Precautions & Ethical Safeguards',
      precautionsList: [
        {
          title: 'Comprehensive Medical Evaluation',
          desc: 'Thorough blood, imaging, and organ-function tests verify donor safety (in living donation) and transplant viability.',
        },
        {
          title: 'Open Family Communication',
          desc: 'Discussing wishes beforehand prevents distress and ensures informed next-of-kin consent during bereavement.',
        },
        {
          title: 'Legal & Ethical Safeguards',
          desc: 'THOTA strictly prohibits commercial organ trading and enforces transparent allocation waiting lists managed by government authorities.',
        },
        {
          title: 'Registered Medical Institutions Only',
          desc: 'Transplants and retrievals must only take place at government-licensed, registered transplant hospitals with accredited teams.',
        },
      ],
      risksTitle: 'D. Risks and Possible Complications',
      risksBody:
        'Living organ donation is major surgery and carries real medical and surgical risks—including bleeding, infection, pain, anaesthesia reactions, or long-term adjustment—which transplant teams explain in detail during mandatory counselling. Deceased donation follows a strict, medically regulated surgical protocol respectful of the body. No surgical procedure is risk-free, and no outcomes should ever be promised as guaranteed.',
      recoveryTitle: 'E. After-Effects and Recovery',
      recoveryLivingLabel: 'For Living Donors',
      recoveryLivingBody:
        'Living donors typically stay in hospital for several days under close monitoring and require weeks of guided physical recovery before resuming normal routines. Regular follow-up checkups monitor remaining kidney or regenerating liver health.',
      recoveryRecipientLabel: 'For Transplant Recipients',
      recoveryRecipientBody:
        'Recipients undergo gradual recovery in specialised post-transplant units and take prescribed immunosuppressant medications long-term so their body accepts the donated organ, alongside ongoing medical follow-up.',
      medicalDisclaimer:
        'Educational Notice: This information is strictly for public awareness and educational learning. It is not medical advice, diagnosis, or clinical guidance. Consult qualified doctors or official NOTTO resources for medical decisions.',
    },
    myths: {
      title: 'Myths vs. Facts',
      subtitle:
        'Misinformation is one of the biggest barriers to organ donation. Click “Reveal the Fact” on any card to uncover evidence-based explanations.',
      filterAll: 'All Topics',
      filterMedical: 'Medical Care',
      filterLegal: 'Law & Ethics',
      filterEligibility: 'Eligibility',
      filterSocial: 'Beliefs & Family',
      mythLabel: 'Common Myth',
      factLabel: 'Verified Fact',
      revealBtn: 'Reveal the Fact',
      hideBtn: 'Hide Explanation',
      revealAllBtn: 'Reveal All Facts',
      resetAllBtn: 'Collapse All',
      sourceLabel: 'Basis',
    },
    process: {
      title: 'How the Organ Donation Process Works',
      subtitle:
        'A transparent 7-step overview from learning and family conversation to official NOTTO pledging and regulated clinical coordination.',
      pledgeClarificationTitle: 'Important Distinction: Pledge vs. Medical Authorisation',
      pledgeClarificationBody:
        'Registering a pledge on the official NOTTO portal expresses your personal intention to donate—it is NOT an automatic or immediate medical authorisation. Actual donation only happens after independent medical certification, suitability screening, legal verification under THOTA, and documented consent from your next of kin.',
      keyTakeawayLabel: 'Key Takeaway',
      officialPortalCta: 'Visit Official NOTTO Pledge Portal',
      officialInfoCta: 'Read Official NOTTO Guidelines',
    },
    faqs: {
      title: 'Frequently Asked Questions',
      subtitle:
        'Search clear answers to 16 common questions about organ and tissue donation, Indian regulations, brain-stem death, and pledging.',
      searchPlaceholder: 'Search questions (e.g., age, family, brain death, cost, pledge)...',
      allCategories: 'All Questions',
      categoryLabels: {
        basics: 'Basics',
        eligibility: 'Eligibility',
        process: 'Process & Brain Death',
        legal: 'Legal & Family',
      },
      noResults: 'No matching questions found for your search.',
      clearSearch: 'Clear Search',
      referenceLabel: 'Reference',
    },
    quiz: {
      title: 'Organ Donation Awareness Quiz',
      subtitle:
        '10 educational multiple-choice questions to check your knowledge. No login required—review explanations immediately upon completion.',
      questionProgress: 'Question',
      previousBtn: 'Previous',
      nextBtn: 'Next Question',
      finishBtn: 'View Results',
      retakeBtn: 'Retake Quiz',
      scoreHeading: 'Your Awareness Score',
      scoreSubtitle: 'Review every question below with verified educational explanations.',
      reviewHeading: 'Detailed Answer Review',
      yourAnswer: 'Your answer',
      correctAnswer: 'Correct answer',
      selectOptionHint: 'Select one option to continue.',
    },
    resources: {
      title: 'Official Resources & Awareness Toolkit',
      subtitle:
        'Direct links to Government of India organ donation portals, key terminology, printable awareness summaries, and community sharing tools.',
      nonAffiliationNotice:
        'Independence Notice: LIFE LINK is an independent student educational awareness project. It is NOT affiliated with, endorsed by, or operated by the Government of India, MoHFW, or NOTTO.',
      officialLinksTitle: 'Verified Government & Health Portals',
      openNewTab: 'Opens in new tab',
      links: [
        {
          title: 'Official Organ Donation Pledge Registration (NOTTO ABDM)',
          org: 'National Organ & Tissue Transplant Organisation / ABDM',
          desc: 'The official Government of India portal to register or download a verified organ and tissue donor pledge card.',
          url: NOTTO_PLEDGE_URL,
          cta: 'Open Pledge Portal',
        },
        {
          title: 'NOTTO Official Information Website',
          org: 'Directorate General of Health Services, MoHFW',
          desc: 'Access official guidelines, THOTA legal documents, SOPs, state transplant networks (ROTTO/SOTTO), and FAQs.',
          url: NOTTO_INFO_URL,
          cta: 'Visit NOTTO Website',
        },
        {
          title: 'Ministry of Health and Family Welfare (MoHFW)',
          org: 'Government of India',
          desc: 'National public health programmes, policy updates, and national organ transplant initiatives.',
          url: MOHFW_URL,
          cta: 'Visit MoHFW Portal',
        },
      ],
      brochureTitle: 'Printable & Downloadable Awareness Brochure',
      brochureDesc:
        'Use a clean summary sheet for classroom discussions, family conversations, or community awareness boards.',
      printBtn: 'Print Awareness Summary',
      downloadBtn: 'Download Awareness Guide (.html)',
      shareTitle: 'Share This Awareness Portal',
      shareDesc:
        'Help friends and family discover accurate organ donation facts by sharing LIFE LINK.',
      shareBtn: 'Share LIFE LINK',
      copiedNotice: 'Portal link copied to clipboard.',
      glossaryTitle: 'Key Organ Donation Terminology',
      glossarySubtitle: 'Plain-language definitions of medical and legal terms you may encounter.',
    },
    contact: {
      title: 'Contact & Educational Feedback',
      subtitle:
        'Share suggestions, educational questions, or feedback about this awareness portal.',
      demoModeNotice:
        'Local Demonstration Mode: Submissions are validated and stored only in your browser’s local storage for demonstration. No data is transmitted to a hospital or government server.',
      privacyWarning:
        'Please do NOT enter Aadhaar numbers, personal medical records, donor registration numbers, or sensitive health details.',
      nameLabel: 'Your Name (Optional)',
      namePlaceholder: 'e.g., Ananya Sharma',
      emailLabel: 'Email Address (Optional)',
      emailPlaceholder: 'e.g., name@example.com',
      categoryLabel: 'Feedback Category',
      categories: [
        'General Feedback',
        'Educational Content Suggestion',
        'Accessibility / Translation Note',
        'Student Project Inquiry',
      ],
      messageLabel: 'Message',
      messagePlaceholder: 'Share your thoughts or suggestions on how we can make this awareness resource clearer...',
      submitBtn: 'Submit Feedback (Demo)',
      successTitle: 'Feedback Recorded Locally',
      successDesc:
        'Thank you for your feedback. In this student demonstration mode, your entry has been saved locally in this browser.',
      sendAnotherBtn: 'Send Another Note',
      recentDemoTitle: 'Recent Local Demo Submissions (This Browser Only)',
      validationEmail: 'Please enter a valid email address or leave the optional field blank.',
      validationMessage: 'Please enter a message of at least 10 characters.',
    },
    footer: {
      description:
        'An educational capstone initiative dedicated to clear, medically accurate organ and tissue donation awareness and guiding citizens to official NOTTO resources.',
      quickLinksTitle: 'Portal Sections',
      officialResourcesTitle: 'Official Links',
      feedbackLinkLabel: 'Feedback & Contact',
      disclaimer:
        'LIFE LINK is an educational awareness project. It does not provide medical diagnosis, transplant services or official donor registration. For verified information and donor pledging in India, visit the official NOTTO website.',
      copyright: '© 2026 LIFE LINK Educational Awareness Portal. Built for public health education.',
    },
    backToTop: 'Back to top',
  },
  hi: {
    brandName: 'LIFE LINK',
    tagline: 'एक निर्णय। अनेक जीवन। अनंत आशा।',
    officialInfoLabel: 'आधिकारिक NOTTO जानकारी',
    languageSwitchLabel: 'English',
    nav: {
      home: 'होम',
      awareness: 'जागरूकता',
      organs: 'अंग जानकारी',
      myths: 'मिथक और तथ्य',
      faqs: 'सामान्य प्रश्न',
      process: 'दान प्रक्रिया',
      resources: 'संसाधन',
      quiz: 'जागरूकता क्विज़',
      contact: 'संपर्क और सुझाव',
      becomeDonor: 'अंगदाता बनें',
    },
    hero: {
      kicker: 'जन स्वास्थ्य शिक्षा एवं अंगदान जागरूकता पहल',
      headline: 'जीवन का अमूल्य उपहार दें।',
      subheadline:
        'अंग और ऊतक दान एक करुणामय निर्णय है जो प्रत्यारोपण की प्रतीक्षा कर रहे रोगियों का जीवन बचा सकता है और स्वास्थ्य सुधार सकता है। सही चिकित्सीय तथ्य जानें, भ्रांतियां दूर करें और आधिकारिक सरकारी पोर्टल से जुड़ें।',
      exploreCta: 'अंगदान के बारे में जानें',
      becomeDonorCta: 'अंगदाता बनें',
      redirectNotice: 'आधिकारिक शपथ (Pledge) केवल भारत सरकार के NOTTO ABDM पोर्टल पर ही पंजीकृत होती है।',
    },
    home: {
      whyMattersTitle: 'अंगदान क्यों महत्वपूर्ण है',
      whyMattersBody:
        'हर वर्ष हजारों रोगी गंभीर अंग विफलता से जूझते हैं, जहाँ प्रत्यारोपण ही स्वस्थ जीवन की एकमात्र उम्मीद होता है। भ्रांतियों, झिझक और परिवार में संवाद की कमी के कारण कई लोग इस सुरक्षित और जीवनदायी प्रक्रिया को पूरी तरह नहीं समझ पाते।',
      overviewCards: [
        {
          id: 'awareness',
          title: 'अंगदान को समझें',
          description:
            'जानें कि अंग और ऊतक दान रोगियों की कैसे मदद करते हैं, जागरूकता क्यों आवश्यक है, और परिवार से संवाद क्यों जरूरी है।',
          actionLabel: 'जागरूकता मार्गदर्शिका पढ़ें',
        },
        {
          id: 'organs',
          title: 'अंगदाता कौन बन सकता है?',
          description:
            'सभी 10 प्रमुख अंगों व ऊतकों, जीवित बनाम मरणोपरांत दान, चिकित्सकीय पात्रता और स्वास्थ्य-लाभ की जानकारी देखें।',
          actionLabel: 'अंग और पात्रता देखें',
        },
        {
          id: 'process',
          title: 'अंगदान के प्रकार एवं प्रक्रिया',
          description:
            'जीवित दान, ब्रेन-स्टेम डेथ के बाद दान, और चिकित्सकीय संस्थानों द्वारा संचालित 7-चरणीय पारदर्शी प्रक्रिया समझें।',
          actionLabel: 'दान प्रक्रिया देखें',
        },
        {
          id: 'myths',
          title: 'मिथक बनाम तथ्य',
          description:
            'इलाज, उम्र, धर्म और कानून से जुड़ी 21 आम भ्रांतियों के पीछे के वैज्ञानिक और आधिकारिक तथ्य चित्रों सहित जानें।',
          actionLabel: 'मिथक और तथ्य जांचें',
        },
      ],
      whyMattersPoints: [
        'एक मृत दाता प्रमुख अंगों से अधिकतम 8 जीवन बचा सकता है और ऊतकों से 50+ जीवन संवार सकता है।',
        'भारत में सभी अंगदान और प्रत्यारोपण THOTA (1994) और NOTTO द्वारा सख्ती से नियंत्रित हैं।',
        'परिवार से अपनी इच्छा साझा करने से कठिन समय में प्रियजनों को सही निर्णय लेने में मदद मिलती है।',
      ],
      pillarsTitle: 'प्रमुख जागरूकता विषय देखें',
      pillarsSubtitle: 'सरल और स्पष्ट शैक्षिक अनुभाग जो आपको चरण-दर-चरण मार्गदर्शन देते हैं।',
      pathwaysTitle: 'अंग एवं ऊतक दान कैसे मदद करता है',
      pathwaysSubtitle:
        'प्रत्यारोपण तीन प्रमुख चिकित्सीय मार्गों में बंटा है—प्रत्येक पूर्ण चिकित्सकीय जांच व नैतिक सहमति पर आधारित है।',
      pathways: [
        {
          title: 'जीवित अंगदान (Living Donation)',
          summary:
            'स्वस्थ वयस्क THOTA नियमों के तहत मुख्य रूप से निकट संबंधियों के लिए एक गुर्दा या लिवर का हिस्सा दान कर सकता है।',
          organsList: 'गुर्दा · आंशिक यकृत (लिवर)',
        },
        {
          title: 'ब्रेन-स्टेम डेथ के बाद दान',
          summary:
            '4 डॉक्टरों की स्वतंत्र टीम द्वारा प्रमाणन और परिवार की सहमति के बाद महत्वपूर्ण अंग कई गंभीर रोगियों की जान बचाते हैं।',
          organsList: 'हृदय · फेफड़े · यकृत · गुर्दे · अग्न्याशय · आंत',
        },
        {
          title: 'ऊतक एवं नेत्र दान',
          summary:
            'हृदय गति रुकने के बाद निर्धारित घंटों के भीतर संभव—दृष्टि लौटाने, गंभीर जलन ठीक करने व हड्डी पुनर्निर्माण में सहायक।',
          organsList: 'कॉर्निया · त्वचा · हड्डी · हृदय वाल्व',
        },
      ],
      anatomyPreviewTitle: 'इंटरैक्टिव मानव शरीर व 10-अंग मार्गदर्शिका',
      anatomyPreviewBody:
        'हमारे इंटरैक्टिव बॉडी एक्सप्लोरर पर अंगों को क्लिक करके जानें कि गुर्दे, लिवर, हृदय, फेफड़े, कॉर्निया, त्वचा और हड्डी कैसे जीवन बचाते हैं।',
      anatomyPreviewBtn: 'इंटरैक्टिव बॉडी मैप खोलें',
      impactTitle: 'प्रमाणित शैक्षिक दृष्टिकोण',
      impactSubtitle:
        'NOTTO (राष्ट्रीय अंग एवं ऊतक प्रत्यारोपण संगठन) और भारतीय कानूनी दिशानिर्देशों पर आधारित शैक्षिक तथ्य—कोई काल्पनिक आंकड़े नहीं।',
      impactFigures: [
        {
          value: '8',
          numericEnd: 8,
          suffix: '',
          label: 'प्रमुख ठोस अंग',
          detail:
            'एक मृतक अंगदाता का हृदय, 2 गुर्दे, यकृत, 2 फेफड़े, अग्न्याशय और आंत संभावित रूप से 8 लोगों की जान बचा सकते हैं।',
          source: 'स्रोत: NOTTO / स्वास्थ्य एवं परिवार कल्याण मंत्रालय दिशानिर्देश',
        },
        {
          value: '50+',
          numericEnd: 50,
          suffix: '+',
          label: 'ऊतक दान से बेहतर जीवन',
          detail:
            'कॉर्निया, त्वचा, हड्डी और हृदय वाल्व का दान अनेक लोगों की दृष्टि लौटाने, गंभीर जलन ठीक करने और गतिशीलता बढ़ाने में मदद करता है।',
          source: 'स्रोत: NOTTO ऊतक दान जागरूकता सामग्री',
        },
        {
          value: '18+',
          numericEnd: 18,
          suffix: '+',
          label: 'शपथ की न्यूनतम आयु',
          detail:
            'मानव अंग एवं ऊतक प्रत्यारोपण अधिनियम (THOTA, 1994) के अंतर्गत भारत में 18 वर्ष या अधिक के वयस्क स्वतंत्र रूप से अंगदान की शपथ ले सकते हैं।',
          source: 'स्रोत: THOTA 1994 एवं NOTTO दिशानिर्देश, भारत',
        },
        {
          value: '1',
          numericEnd: 1,
          suffix: '',
          label: 'परिवार से संवाद सबसे जरूरी',
          detail:
            'भारत में मरणोपरांत अंगदान के लिए निकटतम परिजनों की सहमति आवश्यक होती है, इसलिए अपने निर्णय की जानकारी परिवार को अवश्य दें।',
          source: 'स्रोत: NOTTO शपथ प्रोटोकॉल (notto.mohfw.gov.in)',
        },
      ],
      didYouKnowLabel: 'क्या आप जानते हैं?',
      nextFactLabel: 'अगला तथ्य',
      campaignBannerTitle: 'अपने परिवार और समुदाय में सही जानकारी साझा करें',
      campaignBannerText:
        'घर पर एक शांत और स्पष्ट बातचीत कठिन समय में भ्रम दूर करती है और प्रियजनों को आपकी मानवीय इच्छा का सम्मान करने में मदद करती है।',
      quizBannerTitle: 'अपना ज्ञान परखें: 10-प्रश्नों की जागरूकता क्विज़',
      quizBannerDesc:
        'जांचें कि आप अंगदान से जुड़े तथ्यों और मिथकों को कितनी अच्छी तरह पहचानते हैं। तुरंत स्पष्टीकरण के साथ—लॉगिन की आवश्यकता नहीं।',
      quizBannerBtn: 'जागरूकता क्विज़ शुरू करें',
      faqQuickBtn: '16 सामान्य प्रश्न देखें',
      motivationalQuote: '“आपका निर्णय किसी और के कल में नई रोशनी बन सकता है।”',
      motivationalSub:
        'सही चिकित्सीय जानकारी प्राप्त करें, अपने परिवार से खुलकर बात करें और शपथ लेने हेतु आधिकारिक NOTTO पोर्टल का उपयोग करें।',
    },
    awareness: {
      title: 'अंग एवं ऊतक दान को समझें',
      subtitle:
        'अंगदान क्या है, यह कैसे जीवन बचाता है और इसमें परिवार की क्या भूमिका होती है—सरल भाषा में संपूर्ण जानकारी।',
      whatIsTitle: 'अंगदान क्या है?',
      whatIsBody:
        'अंगदान एक स्वैच्छिक और कानूनी रूप से विनियमित प्रक्रिया है, जिसमें एक व्यक्ति (दाता) के स्वस्थ अंग या ऊतक को चिकित्सीय रूप से दूसरे व्यक्ति (प्राप्तकर्ता) में प्रत्यारोपित किया जाता है, जिसका स्वयं का अंग काम करना बंद कर चुका हो। भारत में यह पूरी प्रक्रिया मानव अंग एवं ऊतक प्रत्यारोपण अधिनियम (THOTA), 1994 के तहत संचालित होती है।',
      whyImportantTitle: 'अंगदान क्यों महत्वपूर्ण है?',
      whyImportantBody:
        'गुर्दे की विफलता, गंभीर यकृत रोग, हृदय रोग, कॉर्नियल अंधापन और गंभीर जलन जैसी स्थितियां लाखों लोगों को प्रभावित करती हैं। दवाओं या डायलिसिस से अस्थायी सहारा मिल सकता है, परंतु कई मामलों में प्रत्यारोपण ही स्थायी सुधार का मार्ग होता है।',
      howHelpsTitle: 'दान रोगियों की कैसे मदद करता है?',
      howHelpsBody:
        'सफल प्रत्यारोपण रोगियों को जीवन-घातक स्थिति से बाहर निकालता है। कॉर्निया प्रत्यारोपण दृष्टि लौटाता है, त्वचा दान जलन के मरीजों को संक्रमण से बचाता है, और गुर्दा या यकृत प्रत्यारोपण व्यक्ति को सामान्य पारिवारिक व कार्यशील जीवन में लौटने का अवसर देता है।',
      shortageTitle: 'आवश्यकता और जागरूकता के बीच का अंतर',
      shortageBody:
        'प्रत्यारोपण की प्रतीक्षा करने वाले रोगियों की संख्या उपलब्ध अंगों से कहीं अधिक है। इसका मुख्य कारण अंगों के प्रति अनिच्छा नहीं, बल्कि ब्रेन-स्टेम डेथ के बारे में जानकारी की कमी, अंधविश्वास और परिवार के भीतर संवाद का अभाव है।',
      comparisonTitle: 'अंगदान बनाम ऊतक दान',
      comparisonSubtitle:
        'दोनों ही जीवन बचाते या संवारते हैं, लेकिन इनकी चिकित्सीय समय-सीमा और प्रक्रिया भिन्न होती है।',
      organCol: 'ठोस अंगदान (Organ Donation)',
      tissueCol: 'ऊतक दान (Tissue Donation)',
      comparisonRows: [
        {
          aspect: 'उदाहरण',
          organ: 'गुर्दे (किडनी), यकृत (लिवर), हृदय, फेफड़े, अग्न्याशय, आंत।',
          tissue: 'कॉर्निया (आंखें), त्वचा, हड्डी, हृदय वाल्व, रक्त वाहिकाएं।',
        },
        {
          aspect: 'यह कब होता है',
          organ:
            'जीवित अवस्था में (जैसे एक किडनी या लिवर का हिस्सा) अथवा ICU में चिकित्सकीय रूप से प्रमाणित ब्रेन-स्टेम डेथ के बाद।',
          tissue:
            'सामान्यतः हृदय गति रुकने (कार्डियक डेथ) के बाद निर्धारित घंटों के भीतर (तथा कुछ जीवित शल्य परिस्थितियों में हड्डी)।',
        },
        {
          aspect: 'संरक्षण और समय',
          organ:
            'प्रत्यारोपण तक रक्त प्रवाह की आवश्यकता होती है और इसे कुछ ही घंटों के भीतर प्रत्यारोपित करना जरूरी होता है।',
          tissue:
            'इन्हें मान्यता प्राप्त ऊतक या नेत्र बैंकों में सुरक्षित रूप से लंबे समय तक संग्रहीत किया जा सकता है।',
        },
        {
          aspect: 'मिलान और प्रभाव',
          organ:
            'रक्त समूह और क्लिनिकल मिलान आवश्यक; एक मृत दाता से अधिकतम 8 लोगों का जीवन बच सकता है।',
          tissue:
            'जटिल मिलान की कम आवश्यकता; 50 से अधिक लोगों की दृष्टि, त्वचा या हड्डी की मरम्मत में सहायक।',
        },
      ],
      familyRoleTitle: 'परिवार की निर्णायक भूमिका',
      familyRoleBody:
        'भारत में ऑनलाइन शपथ पत्र (Pledge) भरने के बाद भी मरणोपरांत अंगदान से पहले निकटतम परिजनों की लिखित सहमति आवश्यक होती है। यदि परिवार को आपकी इच्छा के बारे में पहले से पता हो, तो वे कठिन समय में भी आत्मविश्वास के साथ सही निर्णय ले पाते हैं।',
      familyConversationTipsTitle: 'परिवार से बातचीत शुरू करने के सरल तरीके',
      familyTips: [
        'अफवाहों के बजाय NOTTO की आधिकारिक जानकारी परिवार के साथ साझा करें।',
        'शांत भाव से बताएं कि आपका उद्देश्य दूसरों के जीवन में स्वास्थ्य और आशा लाना है।',
        'स्पष्ट करें कि अंगदान की शपथ कभी भी किसी के आपातकालीन इलाज को प्रभावित नहीं करती।',
        'अपने NOTTO शपथ पत्र की जानकारी परिवार के कम से कम दो सदस्यों को अवश्य दें।',
      ],
    },
    organs: {
      title: 'अंग एवं ऊतक जानकारी मार्गदर्शिका',
      subtitle:
        'इंटरैक्टिव मानव शरीर आरेख, 10 प्रमुख अंगों/ऊतकों के कार्य, दान के प्रकार, पात्रता, सावधानियां और रिकवरी की जानकारी देखें।',
      filterAll: 'सभी (10)',
      filterOrgans: 'ठोस अंग (6)',
      filterTissues: 'ऊतक (4)',
      bodyMapTitle: 'इंटरैक्टिव मानव शरीर एक्सप्लोरर',
      bodyMapSubtitle:
        'शरीर के आरेख पर किसी भी चिह्नित अंग या ऊतक बिंदु पर क्लिक करें और उसका कार्य व प्रत्यारोपण महत्व जानें।',
      selectedPrompt: 'चयनित अंग / ऊतक',
      functionLabel: 'मुख्य कार्य',
      helpsLabel: 'दान से कैसे मदद मिलती है',
      donationInfoLabel: 'दान संबंधी जानकारी',
      subsectionsTitle: 'चिकित्सीय और नैतिक विवरण',
      typesTitle: 'A. अंगदान के प्रकार',
      typesList: [
        {
          title: 'जीवित अंगदान (Living Donation)',
          desc: 'स्वस्थ वयस्क व्यक्ति अपने जीवनकाल में एक गुर्दा या यकृत का एक हिस्सा दान कर सकता है। भारत में यह THOTA कानून के तहत मुख्य रूप से निकट संबंधियों या आधिकारिक स्वीकृति समिति की अनुमति से ही संभव है।',
        },
        {
          title: 'मरणोपरांत अंगदान (Deceased Donation)',
          desc: 'मृत्यु के पश्चात परिवार की सहमति और पंजीकृत अस्पतालों व NOTTO/ROTTO/SOTTO नेटवर्क की निगरानी में किया जाने वाला दान।',
        },
        {
          title: 'ब्रेन-स्टेम डेथ के बाद अंगदान',
          desc: 'ब्रेन-स्टेम डेथ में मस्तिष्क के कार्य स्थायी रूप से समाप्त हो जाते हैं, जबकि वेंटिलेटर से अंगों को अस्थायी ऑक्सीजन मिलती रहती है। भारतीय कानून के तहत 4 डॉक्टरों की स्वतंत्र समिति इसे प्रमाणित करती है।',
        },
        {
          title: 'ऊतक दान (Tissue Donation)',
          desc: 'हृदय गति रुकने के बाद निर्धारित घंटों के भीतर कॉर्निया, त्वचा, हड्डी और हृदय वाल्व का दान किया जा सकता है।',
        },
      ],
      eligibilityTitle: 'B. चिकित्सकीय पात्रता',
      eligibilityBody:
        'लगभग कोई भी वयस्क व्यक्ति अंगदान की इच्छा व्यक्त (Pledge) कर सकता है। हालांकि, दान के वास्तविक समय पर कौन-से अंग या ऊतक उपयुक्त हैं, इसका आकलन केवल योग्य डॉक्टर और प्रत्यारोपण टीम द्वारा विस्तृत जांच के बाद ही किया जाता है। पहले से कोई सार्वभौमिक गारंटी नहीं दी जा सकती।',
      precautionsTitle: 'C. सावधानियां और सुरक्षा उपाय',
      precautionsList: [
        {
          title: 'पूर्ण चिकित्सकीय जांच',
          desc: 'रक्त परीक्षण, इमेजिंग और संक्रमण जांच द्वारा दाता और प्राप्तकर्ता दोनों की सुरक्षा सुनिश्चित की जाती है।',
        },
        {
          title: 'परिवार से स्पष्ट संवाद',
          desc: 'पहले से चर्चा करने से अंतिम समय में परिवार पर अनावश्यक मानसिक दबाव नहीं पड़ता।',
        },
        {
          title: 'कानूनी एवं नैतिक सुरक्षा',
          desc: 'THOTA कानून अंगों की खरीद-फरोख्त पर पूर्ण प्रतिबंध लगाता है और पारदर्शी प्रतीक्षा सूची सुनिश्चित करता है।',
        },
        {
          title: 'केवल पंजीकृत अस्पताल',
          desc: 'अंग निकालना और प्रत्यारोपण केवल सरकार द्वारा लाइसेंस प्राप्त मान्यता प्राप्त अस्पतालों में ही किया जाना चाहिए।',
        },
      ],
      risksTitle: 'D. जोखिम और संभावित जटिलताएं',
      risksBody:
        'जीवित अंगदान एक प्रमुख शल्य क्रिया है जिसमें रक्तस्राव, संक्रमण, दर्द या एनेस्थीसिया संबंधी जोखिम शामिल हो सकते हैं—जिनकी पूरी जानकारी डॉक्टर परामर्श के दौरान देते हैं। मरणोपरांत दान सम्मानजनक और नियंत्रित शल्य प्रोटोकॉल से होता है। किसी भी चिकित्सा प्रक्रिया में शत-प्रतिशत जोखिम-मुक्त होने की गारंटी नहीं होती।',
      recoveryTitle: 'E. प्रभाव और स्वास्थ्य-लाभ (Recovery)',
      recoveryLivingLabel: 'जीवित अंगदाताओं के लिए',
      recoveryLivingBody:
        'जीवित दाता कुछ दिनों तक अस्पताल की देखरेख में रहते हैं और कुछ सप्ताह में सामान्य दिनचर्या में लौट आते हैं। नियमित जांच से बचे हुए गुर्दे या पुनर्जीवित हो रहे यकृत की निगरानी की जाती है।',
      recoveryRecipientLabel: 'प्रत्यारोपण प्राप्तकर्ताओं के लिए',
      recoveryRecipientBody:
        'प्राप्तकर्ताओं को विशेष देखभाल इकाई में रखा जाता है और नए अंग को शरीर द्वारा स्वीकार किए जाने हेतु नियमित दवाएं (इम्यूनोसप्रेसेंट्स) व फॉलो-अप आवश्यक होते हैं।',
      medicalDisclaimer:
        'शैक्षिक सूचना: यह जानकारी केवल जन जागरूकता और शिक्षा के लिए है, चिकित्सीय सलाह या निदान का विकल्प नहीं है। स्वास्थ्य संबंधी निर्णयों के लिए योग्य डॉक्टर या आधिकारिक NOTTO दिशानिर्देशों से परामर्श लें।',
    },
    myths: {
      title: 'मिथक बनाम तथ्य',
      subtitle:
        'गलत जानकारी अंगदान की राह में सबसे बड़ी बाधा है। किसी भी कार्ड पर “तथ्य जानें” दबाकर प्रमाणित स्पष्टीकरण पढ़ें।',
      filterAll: 'सभी विषय',
      filterMedical: 'चिकित्सा देखभाल',
      filterLegal: 'कानून एवं नैतिकता',
      filterEligibility: 'पात्रता',
      filterSocial: 'समाज एवं परिवार',
      mythLabel: 'प्रचलित मिथक',
      factLabel: 'प्रमाणित तथ्य',
      revealBtn: 'तथ्य जानें',
      hideBtn: 'विवरण छिपाएं',
      revealAllBtn: 'सभी तथ्य दिखाएं',
      resetAllBtn: 'सभी बंद करें',
      sourceLabel: 'आधार',
    },
    process: {
      title: 'अंगदान की प्रक्रिया कैसे काम करती है',
      subtitle:
        'सही जानकारी प्राप्त करने और परिवार से बातचीत से लेकर आधिकारिक NOTTO शपथ और सुरक्षित प्रत्यारोपण तक 7 स्पष्ट चरण।',
      pledgeClarificationTitle: 'महत्वपूर्ण अंतर: शपथ (Pledge) बनाम चिकित्सकीय स्वीकृति',
      pledgeClarificationBody:
        'आधिकारिक NOTTO पोर्टल पर शपथ दर्ज करना केवल आपकी इच्छा व्यक्त करना है—यह स्वतः या तत्काल अंगदान की अनुमति नहीं है। वास्तविक दान केवल स्वतंत्र चिकित्सकीय प्रमाणन, उपयुक्तता जांच, THOTA कानूनी सत्यापन और परिवार की सहमति के बाद ही होता है।',
      keyTakeawayLabel: 'मुख्य बिंदु',
      officialPortalCta: 'आधिकारिक NOTTO शपथ पोर्टल खोलें',
      officialInfoCta: 'NOTTO दिशानिर्देश पढ़ें',
    },
    faqs: {
      title: 'अक्सर पूछे जाने वाले प्रश्न (FAQs)',
      subtitle:
        'अंग एवं ऊतक दान, भारतीय कानून, ब्रेन-स्टेम डेथ और शपथ प्रक्रिया से जुड़े 16 प्रमुख प्रश्नों के उत्तर खोजें।',
      searchPlaceholder: 'प्रश्न खोजें (जैसे: आयु, परिवार, ब्रेन डेथ, शुल्क, शपथ)...',
      allCategories: 'सभी प्रश्न',
      categoryLabels: {
        basics: 'मूल बातें',
        eligibility: 'पात्रता',
        process: 'प्रक्रिया व ब्रेन डेथ',
        legal: 'कानून व परिवार',
      },
      noResults: 'आपकी खोज से मेल खाने वाला कोई प्रश्न नहीं मिला।',
      clearSearch: 'खोज साफ़ करें',
      referenceLabel: 'संदर्भ',
    },
    quiz: {
      title: 'अंगदान जागरूकता क्विज़',
      subtitle:
        '10 बहुविकल्पीय प्रश्नों के माध्यम से अपनी समझ जांचें। लॉगिन की आवश्यकता नहीं—अंत में सभी उत्तरों का स्पष्टीकरण देखें।',
      questionProgress: 'प्रश्न',
      previousBtn: 'पिछला',
      nextBtn: 'अगला प्रश्न',
      finishBtn: 'परिणाम देखें',
      retakeBtn: 'क्विज़ फिर से दें',
      scoreHeading: 'आपका जागरूकता स्कोर',
      scoreSubtitle: 'नीचे प्रत्येक प्रश्न का सही उत्तर और संक्षिप्त स्पष्टीकरण पढ़ें।',
      reviewHeading: 'विस्तृत उत्तर समीक्षा',
      yourAnswer: 'आपका उत्तर',
      correctAnswer: 'सही उत्तर',
      selectOptionHint: 'आगे बढ़ने के लिए एक विकल्प चुनें।',
    },
    resources: {
      title: 'आधिकारिक संसाधन और जागरूकता सामग्री',
      subtitle:
        'भारत सरकार के आधिकारिक अंगदान पोर्टल, प्रमुख शब्दावली, प्रिंट करने योग्य विवरणिका और साझाकरण उपकरण।',
      nonAffiliationNotice:
        'स्वतंत्रता सूचना: LIFE LINK एक स्वतंत्र शैक्षिक छात्र परियोजना है। यह भारत सरकार, स्वास्थ्य मंत्रालय (MoHFW) या NOTTO से संबद्ध या उनके द्वारा अनुमोदित नहीं है।',
      officialLinksTitle: 'प्रमाणित सरकारी एवं स्वास्थ्य पोर्टल',
      openNewTab: 'नए टैब में खुलेगा',
      links: [
        {
          title: 'आधिकारिक अंगदान शपथ पंजीकरण (NOTTO ABDM)',
          org: 'राष्ट्रीय अंग एवं ऊतक प्रत्यारोपण संगठन / ABDM',
          desc: 'अंग और ऊतक दान की आधिकारिक शपथ दर्ज करने या शपथ कार्ड डाउनलोड करने के लिए भारत सरकार का पोर्टल।',
          url: NOTTO_PLEDGE_URL,
          cta: 'शपथ पोर्टल खोलें',
        },
        {
          title: 'NOTTO आधिकारिक सूचना वेबसाइट',
          org: 'स्वास्थ्य सेवा महानिदेशालय, भारत सरकार',
          desc: 'आधिकारिक दिशानिर्देश, THOTA कानूनी दस्तावेज, राज्य नेटवर्क (ROTTO/SOTTO) और सामान्य प्रश्न देखें।',
          url: NOTTO_INFO_URL,
          cta: 'NOTTO वेबसाइट देखें',
        },
        {
          title: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय (MoHFW)',
          org: 'भारत सरकार',
          desc: 'राष्ट्रीय जन स्वास्थ्य कार्यक्रम, नीतिगत जानकारी और अंग प्रत्यारोपण पहल।',
          url: MOHFW_URL,
          cta: 'MoHFW पोर्टल खोलें',
        },
      ],
      brochureTitle: 'प्रिंट एवं डाउनलोड करने योग्य जागरूकता विवरणिका',
      brochureDesc:
        'कक्षा प्रस्तुति, पारिवारिक चर्चा या सामुदायिक जागरूकता के लिए सरल सारांश शीट उपयोग करें।',
      printBtn: 'जागरूकता सारांश प्रिंट करें',
      downloadBtn: 'जागरूकता गाइड डाउनलोड करें (.html)',
      shareTitle: 'इस जागरूकता पोर्टल को साझा करें',
      shareDesc:
        'सही जानकारी फैलाने के लिए मित्रों और परिवार के साथ LIFE LINK साझा करें।',
      shareBtn: 'LIFE LINK साझा करें',
      copiedNotice: 'पोर्टल लिंक क्लिपबोर्ड पर कॉपी हो गया है।',
      glossaryTitle: 'प्रमुख अंगदान शब्दावली',
      glossarySubtitle: 'अक्सर उपयोग होने वाले चिकित्सीय और कानूनी शब्दों के सरल अर्थ।',
    },
    contact: {
      title: 'संपर्क एवं शैक्षिक सुझाव',
      subtitle:
        'इस जागरूकता पोर्टल से संबंधित अपने सुझाव या शैक्षिक प्रश्न साझा करें।',
      demoModeNotice:
        'स्थानीय डेमो मोड: आपके सुझाव केवल इस ब्राउज़र की लोकल स्टोरेज में सुरक्षित होते हैं। कोई भी डेटा अस्पताल या सरकारी सर्वर पर नहीं भेजा जाता।',
      privacyWarning:
        'कृपया आधार संख्या, व्यक्तिगत मेडिकल रिकॉर्ड, डोनर पंजीकरण संख्या या संवेदनशील स्वास्थ्य जानकारी दर्ज न करें।',
      nameLabel: 'आपका नाम (वैकल्पिक)',
      namePlaceholder: 'जैसे: अनन्या शर्मा',
      emailLabel: 'ईमेल पता (वैकल्पिक)',
      emailPlaceholder: 'जैसे: name@example.com',
      categoryLabel: 'सुझाव श्रेणी',
      categories: [
        'सामान्य सुझाव',
        'शैक्षिक सामग्री सुझाव',
        'सुगम्यता / अनुवाद टिप्पणी',
        'छात्र परियोजना पूछताछ',
      ],
      messageLabel: 'संदेश',
      messagePlaceholder: 'इस जागरूकता पोर्टल को और बेहतर बनाने के लिए अपने विचार लिखें...',
      submitBtn: 'सुझाव भेजें (डेमो)',
      successTitle: 'सुझाव स्थानीय रूप से दर्ज हुआ',
      successDesc:
        'आपके सुझाव के लिए धन्यवाद। इस डेमो मोड में आपकी प्रविष्टि इसी ब्राउज़र में सहेजी गई है।',
      sendAnotherBtn: 'एक और संदेश लिखें',
      recentDemoTitle: 'हालिया स्थानीय डेमो प्रविष्टियां (केवल इस ब्राउज़र में)',
      validationEmail: 'कृपया सही ईमेल पता लिखें या यह वैकल्पिक स्थान खाली छोड़ दें।',
      validationMessage: 'कृपया कम से कम 10 अक्षरों का संदेश लिखें।',
    },
    footer: {
      description:
        'स्पष्ट, चिकित्सीय रूप से सटीक अंग और ऊतक दान जागरूकता फैलाने तथा नागरिकों को आधिकारिक NOTTO संसाधनों से जोड़ने वाली एक शैक्षिक पहल।',
      quickLinksTitle: 'पोर्टल अनुभाग',
      officialResourcesTitle: 'आधिकारिक लिंक',
      feedbackLinkLabel: 'संपर्क और सुझाव',
      disclaimer:
        'LIFE LINK एक शैक्षिक जागरूकता परियोजना है। यह कोई चिकित्सा निदान, प्रत्यारोपण सेवा या आधिकारिक दाता पंजीकरण प्रदान नहीं करती। भारत में प्रमाणित जानकारी और अंगदान शपथ के लिए आधिकारिक NOTTO वेबसाइट पर जाएं।',
      copyright: '© 2026 LIFE LINK शैक्षिक जागरूकता पोर्टल। जन स्वास्थ्य शिक्षा हेतु निर्मित।',
    },
    backToTop: 'ऊपर जाएं',
  },
};
