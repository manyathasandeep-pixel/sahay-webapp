import { NextResponse } from "next/server";


  const emergencyKeywords: Record<string, string[]> = {
  en: [
    "severe chest pain",
    "chest pain",
    "cannot breathe",
    "difficulty breathing",
    "shortness of breath",
    "stroke",
    "heart attack",
    "seizure",
    "unconscious",
    "severe bleeding",
    "kill myself",
    "suicide",
    "overdose",
    "harm someone"
  ],

  hi: [
    "सीने में दर्द",
    "तेज सीने में दर्द",
    "सांस नहीं ले पा रहा",
    "सांस लेने में कठिनाई",
    "स्ट्रोक",
    "दिल का दौरा",
    "दौरा",
    "बेहोश",
    "बहुत खून बहना",
    "आत्महत्या",
    "खुद को मारना",
    "ओवरडोज",
    "किसी को नुकसान"
  ],

  kn: [
    "ಎದೆ ನೋವು",
    "ತೀವ್ರ ಎದೆ ನೋವು",
    "ಉಸಿರಾಟ ಕಷ್ಟ",
    "ಉಸಿರಾಡಲು ಆಗುತ್ತಿಲ್ಲ",
    "ಸ್ಟ್ರೋಕ್",
    "ಹೃದಯಾಘಾತ",
    "ಅಚೇತನ",
    "ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವ",
    "ಆತ್ಮಹತ್ಯೆ",
    "ನನ್ನನ್ನು ಕೊಲ್ಲಬೇಕು",
    "ಓವರ್‌ಡೋಸ್",
    "ಯಾರಿಗಾದರೂ ಹಾನಿ"
  ]
};


  const mentalHealthWords: Record<string, string[]> = {
  en: [
    "kill myself",
    "suicide",
    "overdose",
    "harm someone",
    "end my life",
    "self harm"
  ],

  hi: [
    "आत्महत्या",
    "खुद को मारना",
    "अपनी जान लेना",
    "ओवरडोज",
    "किसी को नुकसान",
    "खुद को नुकसान"
  ],

  kn: [
    "ಆತ್ಮಹತ್ಯೆ",
    "ನನ್ನನ್ನು ಕೊಲ್ಲಬೇಕು",
    "ಜೀವನ ಮುಗಿಸಬೇಕು",
    "ಓವರ್‌ಡೋಸ್",
    "ಯಾರಿಗಾದರೂ ಹಾನಿ",
    "ನನ್ನಿಗೆ ಹಾನಿ ಮಾಡಬೇಕು"
  ]
};
const translations: any = {
    en: {
      emergency: "🚨 EMERGENCY ALERT",
      ambulance: "Call 108 immediately or go to the nearest hospital.",
      mental: "You are not alone. Please call a trusted person or emergency helpline immediately (108).",
      sections: {
        overview: "Condition Overview",
        causes: "Common Causes",
        symptoms: "Common Symptoms",
        reduce: "How to Reduce",
        doctor: "When to See Doctor",
        warning: "Emergency Warning"
      }
    },
    hi: {
      emergency: "🚨 आपातकालीन चेतावनी",
      ambulance: "तुरंत 108 पर कॉल करें या नजदीकी अस्पताल जाएं।",
      mental: "आप अकेले नहीं हैं। तुरंत किसी भरोसेमंद व्यक्ति या 108 पर संपर्क करें।",
      sections: {
        overview: "स्थिति का विवरण",
        causes: "सामान्य कारण",
        symptoms: "सामान्य लक्षण",
        reduce: "कैसे कम करें",
        doctor: "डॉक्टर को कब दिखाएं",
        warning: "आपातकालीन चेतावनी"
      }
    },
    kn: {
      emergency: "🚨 ತುರ್ತು ಎಚ್ಚರಿಕೆ",
      ambulance: "ತಕ್ಷಣ 108ಕ್ಕೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಸಮೀಪದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ.",
      mental: "ನೀವು ಒಬ್ಬರಲ್ಲ. ತಕ್ಷಣ ವಿಶ್ವಾಸಾರ್ಹ ವ್ಯಕ್ತಿ ಅಥವಾ 108 ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      sections: {
        overview: "ರೋಗದ ವಿವರ",
        causes: "ಸಾಮಾನ್ಯ ಕಾರಣಗಳು",
        symptoms: "ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು",
        reduce: "ಹೇಗೆ ಕಡಿಮೆ ಮಾಡುವುದು",
        doctor: "ಡಾಕ್ಟರ್ ಅನ್ನು ಯಾವಾಗ ಭೇಟಿ ಮಾಡಬೇಕು",
        warning: "ತುರ್ತು ಎಚ್ಚರಿಕೆ"
      }
    }
  };


const symptomKeywords: Record<
  string,
  Record<string, string[]>
> = {
  fever: {
    en: ["fever", "high temperature"],
    hi: ["बुखार", "तेज बुखार"],
    kn: ["ಜ್ವರ"]
  },

  headache: {
    en: ["headache", "head pain"],
    hi: ["सिरदर्द"],
    kn: ["ತಲೆನೋವು"]
  },

  cough: {
    en: ["cough"],
    hi: ["खांसी"],
    kn: ["ಕೆಮ್ಮು"]
  },

  cold: {
    en: ["cold", "runny nose"],
    hi: ["जुकाम"],
    kn: ["ಜಲಜ್ವರ"]
  },

  stomachpain: {
    en: ["stomach pain", "abdominal pain"],
    hi: ["पेट दर्द"],
    kn: ["ಹೊಟ್ಟೆ ನೋವು"]
  },

  vomiting: {
    en: ["vomiting", "vomit"],
    hi: ["उल्टी"],
    kn: ["ವಾಂತಿ"]
  },

  diarrhea: {
    en: ["diarrhea", "loose motion"],
    hi: ["दस्त"],
    kn: ["ಜಲದೋಷ"]
  },

  sorethroat: {
    en: ["sore throat", "throat pain"],
    hi: ["गले में दर्द"],
    kn: ["ಗಂಟಲು ನೋವು"]
  },

  chestpain: {
    en: ["chest pain"],
    hi: ["सीने में दर्द"],
    kn: ["ಎದೆ ನೋವು"]
  }
};


  const symptoms: any = {
    fever: {
      en: {
        overview: "Fever is a temporary rise in body temperature due to infection.",
        causes: "Viral infection, bacterial infection, inflammation.",
        symptoms: "High temperature, chills, sweating, body pain.",
        reduce: "Drink fluids, rest, light clothes, paracetamol if needed.",
        doctor: "If above 102°F or lasts more than 3 days.",
        warning: "If fever with seizure or unconsciousness, call 108."
      },
      hi: {
        overview: "बुखार शरीर का तापमान बढ़ना है जो संक्रमण के कारण होता है।",
        causes: "वायरल या बैक्टीरियल संक्रमण।",
        symptoms: "उच्च तापमान, ठंड लगना, शरीर दर्द।",
        reduce: "पानी पिएं, आराम करें।",
        doctor: "3 दिन से अधिक रहे तो डॉक्टर दिखाएं।",
        warning: "दौरे के साथ बुखार हो तो 108 पर कॉल करें।"
      },
      kn: {
        overview: "ಜ್ವರವು ದೇಹದ ಉಷ್ಣತೆಯ ಹೆಚ್ಚಳವಾಗಿದೆ.",
        causes: "ವೈರಲ್ ಅಥವಾ ಬ್ಯಾಕ್ಟೀರಿಯಲ್ ಸೋಂಕು.",
        symptoms: "ಉಷ್ಣತೆ, ನಡುಕ, ದೇಹ ನೋವು.",
        reduce: "ದ್ರವ ಸೇವನೆ ಮತ್ತು ವಿಶ್ರಾಂತಿ.",
        doctor: "3 ದಿನಕ್ಕಿಂತ ಹೆಚ್ಚು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        warning: "ಅಪಸ್ಮಾರ ಇದ್ದರೆ 108 ಕರೆ ಮಾಡಿ."
      }
    },

    earpain: {
      en: {
        overview: "Ear pain may be due to infection or pressure.",
        causes: "Ear infection, sinus infection, wax buildup.",
        symptoms: "Sharp pain, hearing difficulty.",
        reduce: "Warm compress, pain relief medicine.",
        doctor: "If pus discharge or severe pain.",
        warning: "If swelling spreads, seek urgent care."
      },
      hi: {
        overview: "कान का दर्द संक्रमण के कारण हो सकता है।",
        causes: "कान का संक्रमण।",
        symptoms: "तेज दर्द।",
        reduce: "गर्म सेक।",
        doctor: "यदि मवाद निकले तो डॉक्टर दिखाएं।",
        warning: "सूजन बढ़े तो तुरंत अस्पताल जाएं।"
      },
      kn: {
        overview: "ಕಿವಿ ನೋವು ಸೋಂಕಿನಿಂದ ಉಂಟಾಗಬಹುದು.",
        causes: "ಕಿವಿ ಸೋಂಕು.",
        symptoms: "ತೀವ್ರ ನೋವು.",
        reduce: "ಬಿಸಿ ಸೆಕೆ.",
        doctor: "ಪುಸ್ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        warning: "ಊತ ಹೆಚ್ಚಾದರೆ ತುರ್ತು ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ."
      }
    },
      cough: {
      en: {
        overview: "Cough is a reflex to clear the airways.",
        causes: "Cold, flu, infection, allergy.",
        symptoms: "Dry or wet cough, throat irritation.",
        reduce: "Warm fluids, steam inhalation, rest.",
        doctor: "If lasts more than 2 weeks.",
        warning: "If coughing blood or severe breathlessness, call 108."
      },
      hi: {
        overview: "खांसी वायुमार्ग साफ करने की प्रतिक्रिया है।",
        causes: "जुकाम, संक्रमण।",
        symptoms: "सूखी या बलगम वाली खांसी।",
        reduce: "गर्म पानी, भाप लें।",
        doctor: "2 सप्ताह से अधिक रहे तो डॉक्टर दिखाएं।",
        warning: "खून आए तो 108 पर कॉल करें।"
      },
      kn: {
        overview: "ಖಾಸಿ ವಾಯುಮಾರ್ಗವನ್ನು ಶುದ್ಧಗೊಳಿಸುವ ಪ್ರತಿಕ್ರಿಯೆ.",
        causes: "ಜ್ವರ, ಸೋಂಕು.",
        symptoms: "ಒಣ ಅಥವಾ ಕಫ ಖಾಸಿ.",
        reduce: "ಬಿಸಿ ನೀರು, ಆವಿಶ್ವಾಸ.",
        doctor: "2 ವಾರಗಳಿಗಿಂತ ಹೆಚ್ಚು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        warning: "ರಕ್ತ ಖಾಸಿ ಇದ್ದರೆ 108 ಕರೆ ಮಾಡಿ."
      }
    },

    cold: {
      en: {
        overview: "Common cold is a viral infection of nose and throat.",
        causes: "Viral infection.",
        symptoms: "Runny nose, sneezing, mild fever.",
        reduce: "Rest, fluids, steam.",
        doctor: "If severe sinus pain.",
        warning: "If breathing difficulty, call 108."
      },
      hi: {
        overview: "सामान्य जुकाम वायरल संक्रमण है।",
        causes: "वायरस।",
        symptoms: "नाक बहना, छींक।",
        reduce: "आराम, तरल पदार्थ।",
        doctor: "गंभीर दर्द हो तो दिखाएं।",
        warning: "सांस लेने में परेशानी हो तो 108 कॉल करें।"
      },
      kn: {
        overview: "ಸಾಮಾನ್ಯ ಜ್ವರ ವೈರಲ್ ಸೋಂಕು.",
        causes: "ವೈರಸ್.",
        symptoms: "ಮೂಗು ಹರಿವು, ತಿಮಿರ.",
        reduce: "ವಿಶ್ರಾಂತಿ.",
        doctor: "ತೀವ್ರ ನೋವು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        warning: "ಉಸಿರಾಟ ತೊಂದರೆ ಇದ್ದರೆ 108 ಕರೆ ಮಾಡಿ."
      }
    },

    stomachpain: {
      en: {
        overview: "Stomach pain can be due to digestion problems.",
        causes: "Gas, infection, food poisoning.",
        symptoms: "Cramps, bloating.",
        reduce: "Light food, fluids, rest.",
        doctor: "If severe or persistent pain.",
        warning: "If sharp pain with vomiting blood, call 108."
      },
      hi: {
        overview: "पेट दर्द पाचन समस्या से हो सकता है।",
        causes: "गैस, संक्रमण।",
        symptoms: "ऐंठन।",
        reduce: "हल्का भोजन।",
        doctor: "तेज दर्द हो तो डॉक्टर दिखाएं।",
        warning: "खून की उल्टी हो तो 108 कॉल करें।"
      },
      kn: {
        overview: "ಹೊಟ್ಟೆ ನೋವು ಜೀರ್ಣ ಸಮಸ್ಯೆಯಿಂದ ಉಂಟಾಗಬಹುದು.",
        causes: "ಗ್ಯಾಸು, ಸೋಂಕು.",
        symptoms: "ಮುರಿಯುವ ನೋವು.",
        reduce: "ಹಗುರ ಆಹಾರ.",
        doctor: "ತೀವ್ರ ನೋವು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        warning: "ರಕ್ತ ವಾಂತಿ ಇದ್ದರೆ 108 ಕರೆ ಮಾಡಿ."
      }
    },

    vomiting: {
      en: {
        overview: "Vomiting is expelling stomach contents.",
        causes: "Food poisoning, infection.",
        symptoms: "Nausea, dehydration.",
        reduce: "ORS, fluids, rest.",
        doctor: "If vomiting lasts more than 1 day.",
        warning: "If blood present, call 108."
      },
      hi: {
        overview: "उल्टी पेट की सामग्री बाहर आना है।",
        causes: "फूड पॉइजनिंग।",
        symptoms: "मतली।",
        reduce: "ORS लें।",
        doctor: "1 दिन से अधिक रहे तो दिखाएं।",
        warning: "खून आए तो 108 कॉल करें।"
      },
      kn: {
        overview: "ವಾಂತಿ ಹೊಟ್ಟೆಯ ಅಂಶ ಹೊರಬರುವುದು.",
        causes: "ಆಹಾರ ವಿಷಬಾಧೆ.",
        symptoms: "ಮಲಬಾಧೆ.",
        reduce: "ORS ಸೇವನೆ.",
        doctor: "1 ದಿನಕ್ಕಿಂತ ಹೆಚ್ಚು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        warning: "ರಕ್ತ ಇದ್ದರೆ 108 ಕರೆ ಮಾಡಿ."
      }
    },

    diarrhea: {
      en: {
        overview: "Diarrhea is frequent loose stools.",
        causes: "Infection, contaminated food.",
        symptoms: "Loose motion, dehydration.",
        reduce: "ORS, fluids.",
        doctor: "If lasts more than 2 days.",
        warning: "If severe dehydration, call 108."
      },
      hi: {
        overview: "दस्त बार-बार पतला मल आना है।",
        causes: "संक्रमण।",
        symptoms: "पतला मल।",
        reduce: "ORS लें।",
        doctor: "2 दिन से अधिक रहे तो दिखाएं।",
        warning: "गंभीर निर्जलीकरण हो तो 108 कॉल करें।"
      },
      kn: {
        overview: "ಅತಿಸಾರ ಎಂದರೆ ದ್ರವ ಮಲ.",
        causes: "ಸೋಂಕು.",
        symptoms: "ದ್ರವ ಮಲ.",
        reduce: "ORS ಸೇವನೆ.",
        doctor: "2 ದಿನಕ್ಕಿಂತ ಹೆಚ್ಚು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        warning: "ನೀರಿಳಿವು ಇದ್ದರೆ 108 ಕರೆ ಮಾಡಿ."
      }
    },

    headache: {
      en: {
        overview: "Headache is pain in the head region.",
        causes: "Stress, dehydration, migraine.",
        symptoms: "Throbbing pain.",
        reduce: "Rest, hydration.",
        doctor: "If severe sudden headache.",
        warning: "If with stroke symptoms, call 108."
      },
      hi: {
        overview: "सिरदर्द सिर में दर्द है।",
        causes: "तनाव।",
        symptoms: "धड़कता दर्द।",
        reduce: "आराम करें।",
        doctor: "अचानक तेज दर्द हो तो दिखाएं।",
        warning: "स्ट्रोक लक्षण हों तो 108 कॉल करें।"
      },
      kn: {
        overview: "ತಲೆನೋವು ತಲೆಯ ನೋವು.",
        causes: "ಒತ್ತಡ.",
        symptoms: "ಧಡಕುವ ನೋವು.",
        reduce: "ವಿಶ್ರಾಂತಿ.",
        doctor: "ಅचानक ತೀವ್ರ ನೋವು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        warning: "ಸ್ಟ್ರೋಕ್ ಲಕ್ಷಣ ಇದ್ದರೆ 108 ಕರೆ ಮಾಡಿ."
      }
    },

    anxiety: {
      en: {
        overview: "Anxiety is excessive worry or fear.",
        causes: "Stress, trauma.",
        symptoms: "Restlessness, fast heartbeat.",
        reduce: "Deep breathing, relaxation.",
        doctor: "If affects daily life.",
        warning: "If thoughts of self-harm, call 108 immediately."
      },
      hi: {
        overview: "चिंता अत्यधिक डर या घबराहट है।",
        causes: "तनाव।",
        symptoms: "बेचैनी।",
        reduce: "गहरी सांस लें।",
        doctor: "दैनिक जीवन प्रभावित हो तो दिखाएं।",
        warning: "आत्महत्या विचार हों तो 108 कॉल करें।"
      },
      kn: {
        overview: "ಆತಂಕ ಅತಿಯಾದ ಚಿಂತೆ.",
        causes: "ಒತ್ತಡ.",
        symptoms: "ಅಶಾಂತಿ.",
        reduce: "ಆಳವಾದ ಉಸಿರಾಟ.",
        doctor: "ದೈನಂದಿನ ಜೀವನಕ್ಕೆ ಅಡ್ಡಿಯಾದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ.",
        warning: "ಆತ್ಮಹತ್ಯೆ ಯೋಚನೆ ಇದ್ದರೆ 108 ಕರೆ ಮಾಡಿ."
      }
    }

  };

  export async function POST(req: Request) {
  const { message, lang = "en" } = await req.json();

  const userMessage = message || "";
  const lowerMessage = userMessage.toLowerCase();

  const mentalHealthFlag =
    mentalHealthWords[lang]?.some(word =>
      lowerMessage.includes(word.toLowerCase())
    ) ?? false;

  const emergencyFlag =
    emergencyKeywords[lang]?.some(word =>
      lowerMessage.includes(word.toLowerCase())
    ) ?? false;

  const isEmergency = mentalHealthFlag || emergencyFlag;

  // 🚨 EMERGENCY OVERRIDE
  if (isEmergency) {
    return NextResponse.json({
      reply: `
${translations[lang].emergency}

${mentalHealthFlag ? translations[lang].mental : translations[lang].ambulance}
      `
    });
  }

  const matchedKeys: string[] = [];

  Object.keys(symptomKeywords).forEach(symptomKey => {
    const keywords = symptomKeywords[symptomKey][lang] || [];

    const found = keywords.some(keyword =>
      lowerMessage.includes(keyword.toLowerCase())
    );

    if (found) matchedKeys.push(symptomKey);
  });

  if (matchedKeys.length === 0) {
    return NextResponse.json({
      reply:
        "Symptom not recognized. Please describe your condition clearly (e.g., headache, fever, cough)."
    });
  }

  // Build response for all matched symptoms
  let replyText = "";
  matchedKeys.forEach(symptom => {
    if (symptoms[symptom] && symptoms[symptom][lang]) {
      const data = symptoms[symptom][lang];
      replyText += `
${translations[lang].sections.overview} (${symptom}): ${data.overview}

${translations[lang].sections.causes}: ${data.causes}

${translations[lang].sections.symptoms}: ${data.symptoms}

${translations[lang].sections.reduce}: ${data.reduce}

${translations[lang].sections.doctor}: ${data.doctor}

${translations[lang].sections.warning}: ${data.warning}

-----------------------------
      `;
    }
  });

  return NextResponse.json({ reply: replyText.trim() });
}
