"use client";
import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  IconButton,
} from "@mui/material";
import {
  Chat as ChatIcon,
  Favorite as FavoriteIcon,
  Language as LanguageIcon,
  Settings as SettingsIcon,
  Spa as SpaIcon,
  LocalDrink as LocalDrinkIcon,
  FitnessCenter as FitnessCenterIcon,
  Bedtime as BedtimeIcon,
  Person as PersonIcon,
  Notifications as NotificationsIcon,
  Lock as LockIcon,
  Nature as NatureIcon,
  SportsSoccer as SportsSoccerIcon,
} from "@mui/icons-material";

interface Message {
  sender: "user" | "sahay";
  text: string;
}

// Languages in native script
const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "kn", label: "ಕನ್ನಡ" },
];

// Emergency keywords
const emergencyKeywords: Record<string, string[]> = {
  en: [
    "severe chest pain","chest pain","cannot breathe","difficulty breathing",
    "shortness of breath","stroke","heart attack","seizure",
    "unconscious","severe bleeding","kill myself","suicide",
    "overdose","harm someone"
  ],
  hi: [
    "सीने में दर्द","तेज सीने में दर्द","सांस नहीं ले पा रहा",
    "सांस लेने में कठिनाई","स्ट्रोक","दिल का दौरा","दौरा",
    "बेहोश","बहुत खून बहना","आत्महत्या","खुद को मारना",
    "ओवरडोज","किसी को नुकसान"
  ],
  kn: [
    "ಎದೆ ನೋವು","ತೀವ್ರ ಎದೆ ನೋವು","ಉಸಿರಾಟ ಕಷ್ಟ",
    "ಉಸಿರಾಡಲು ಆಗುತ್ತಿಲ್ಲ","ಸ್ಟ್ರೋಕ್","ಹೃದಯಾಘಾತ",
    "ಅಚೇತನ","ಹೆಚ್ಚು ರಕ್ತಸ್ರಾವ","ಆತ್ಮಹತ್ಯೆ",
    "ನನ್ನನ್ನು ಕೊಲ್ಲಬೇಕು","ಓವರ್‌ಡೋಸ್","ಯಾರಿಗಾದರೂ ಹಾನಿ"
  ],
};

// Mental health keywords
const mentalHealthWords: Record<string, string[]> = {
  en: ["kill myself","suicide","overdose","harm someone","end my life","self harm"],
  hi: ["आत्महत्या","खुद को मारना","अपनी जान लेना","ओवरडोज","किसी को नुकसान","खुद को नुकसान"],
  kn: ["ಆತ್ಮಹತ್ಯೆ","ನನ್ನನ್ನು ಕೊಲ್ಲಬೇಕು","ಜೀವನ ಮುಗಿಸಬೇಕು","ಓವರ್‌ಡೋಸ್","ಯಾರಿಗಾದರೂ ಹಾನಿ","ನನ್ನಿಗೆ ಹಾನಿ ಮಾಡಬೇಕು"],
};

// Translations
const translations: any = {
  en: {
    title: "Sahay – Your Companion",
    chatPlaceholder: "Type a message...",
    sendButton: "Send",
    wellbeingHeading: "Wellbeing Nudges",
    settingsHeading: "Settings",
    languagesHeading: "Select Language",
    meditation: "Meditation",
    drinkWater: "Drink Water",
    exercise: "Exercise",
    sleepWell: "Sleep Well",
    nature: "Nature Walk",
    sports: "Physical Activity",
    profile: "Profile",
    notifications: "Notifications",
    privacy: "Privacy",
    emergencyTitle: "🚨 Emergency Detected",
    emergencyMessage: "Your symptoms may indicate a life-threatening condition. Seek immediate help.",
    emergencyNumber: "Emergency number: 108",
    emergencyInstruction: "Do not delay. Ask someone nearby for assistance.",
    callEmergency: "Call Emergency Services",
    close: "Close",
    verified: "✔ Verified Health Information",
    disclaimer: "⚠ This is educational info only and does NOT replace professional advice.",
  },
  hi: {
    title: "सहाय – आपका साथी",
    chatPlaceholder: "संदेश टाइप करें...",
    sendButton: "भेजें",
    wellbeingHeading: "कल्याण सुझाव",
    settingsHeading: "सेटिंग्स",
    languagesHeading: "भाषा चुनें",
    meditation: "ध्यान",
    drinkWater: "पानी पिएं",
    exercise: "व्यायाम",
    sleepWell: "अच्छी नींद",
    nature: "प्रकृति में चलना",
    sports: "शारीरिक गतिविधि",
    profile: "प्रोफ़ाइल",
    notifications: "सूचनाएं",
    privacy: "गोपनीयता",
    emergencyTitle: "🚨 चिकित्सा आपातकाल",
    emergencyMessage: "आपके लक्षण जानलेवा स्थिति का संकेत दे सकते हैं। तुरंत मदद लें।",
    emergencyNumber: "आपातकालीन नंबर: 108",
    emergencyInstruction: "देरी न करें। पास के किसी से मदद लें।",
    callEmergency: "आपातकालीन सेवा कॉल करें",
    close: "बंद करें",
    verified: "✔ सत्यापित स्वास्थ्य जानकारी",
    disclaimer: "⚠ यह केवल शैक्षिक जानकारी है और पेशेवर सलाह का विकल्प नहीं है।",
  },
  kn: {
    title: "ಸಹಾಯ – ನಿಮ್ಮ ಸಂಗಾತಿ",
    chatPlaceholder: "ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ...",
    sendButton: "ಕಳುಹಿಸಿ",
    wellbeingHeading: "ಸಮಾಧಾನ ಸೂಚನೆಗಳು",
    settingsHeading: "ಸೆಟ್ಟಿಂಗ್ಸ್",
    languagesHeading: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    meditation: "ಧ್ಯಾನ",
    drinkWater: "ನೀರು ಕುಡಿ",
    exercise: "ವ್ಯಾಯಾಮ",
    sleepWell: "ಉತ್ತಮ ನಿದ್ರೆ",
    nature: "ಪ್ರಕೃತಿ ನಡೆ",
    sports: "ಶಾರೀರಿಕ ಚಟುವಟಿಕೆ",
    profile: "ಪ್ರೊಫೈಲ್",
    notifications: "ಸೂಚನೆಗಳು",
    privacy: "ಗೋಪ್ಯತೆ",
    emergencyTitle: "🚨 ವೈದ್ಯಕೀಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿ",
    emergencyMessage: "ನಿಮ್ಮ ಲಕ್ಷಣಗಳು ಜೀವಕ್ಕೆ ಅಪಾಯಕಾರಿಯ ಸ್ಥಿತಿಯನ್ನು ಸೂಚಿಸುತ್ತವೆ. ತಕ್ಷಣ ಸಹಾಯ ಪಡೆಯಿರಿ.",
    emergencyNumber: "ತುರ್ತು ಸಂಖ್ಯೆ: 108",
    emergencyInstruction: "ವಿಲಂಬಿಸಬೇಡಿ. ಬಳಿಯ ಯಾರಾದರೂ ಸಹಾಯ ಕೇಳಿ.",
    callEmergency: "ತುರ್ತು ಸೇವೆ ಕರೆಮಾಡಿ",
    close: "ಮುಚ್ಚಿ",
    verified: "✔ ನಿಖರ ಆರೋಗ್ಯ ಮಾಹಿತಿ",
    disclaimer: "⚠ ಇದು ಕೇವಲ ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ಮತ್ತು ವೈದ್ಯರ ಸಲಹೆಯನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ.",
  },
};

export default function Page() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [currentTab, setCurrentTab] = useState("chat");
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("en");

  const wellbeingNudges = [
    { label: "meditation", icon: <SpaIcon /> },
    { label: "drinkWater", icon: <LocalDrinkIcon /> },
    { label: "exercise", icon: <FitnessCenterIcon /> },
    { label: "sleepWell", icon: <BedtimeIcon /> },
    { label: "nature", icon: <NatureIcon /> },
    { label: "sports", icon: <SportsSoccerIcon /> },
  ];

  const settingsButtons = [
    { label: "profile", icon: <PersonIcon /> },
    { label: "notifications", icon: <NotificationsIcon /> },
    { label: "privacy", icon: <LockIcon /> },
    { label: "settings", icon: <SettingsIcon /> },
  ];

  const handleSend = async () => {
    if (!input.trim()) return;
    const lower = input.toLowerCase();

    const mentalFlag = mentalHealthWords[currentLanguage]?.some(word =>
      lower.includes(word.toLowerCase())
    );
    const emergencyFlag = emergencyKeywords[currentLanguage]?.some(word =>
      lower.includes(word.toLowerCase())
    );

    const isEmergency = mentalFlag || emergencyFlag;

    setMessages(prev => [...prev, { sender: "user", text: input }]);
    setInput("");

    if (isEmergency) {
      setEmergencyOpen(true);
      return;
    }

    try {
      const res = await fetch("/api/sahay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, lang: currentLanguage }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { sender: "sahay", text: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { sender: "sahay", text: "Error getting response." }]);
    }
  };

  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", backgroundColor: "#e5ddd5" }}>
      <Box sx={{ p: 2, backgroundColor: "#075e54", color: "white", textAlign: "center", fontWeight: "bold", fontSize: 18 }}>
        {translations[currentLanguage].title}
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", p: 2 }}>
        {currentTab === "chat" &&
          messages.map((msg, idx) => (
            <Box key={idx} sx={{ display: "flex", justifyContent: msg.sender === "user" ? "flex-end" : "flex-start", mb: 1 }}>
              <Box sx={{
                backgroundColor: msg.sender === "user" ? "#25D366" : "#ECE5DD",
                color: msg.sender === "user" ? "white" : "black",
                borderRadius: 18, px: 2, py: 1, maxWidth: "70%", whiteSpace: "pre-line"
              }}>
                {msg.text}
                {msg.sender === "sahay" && (
                  <>
                    <Typography sx={{ mt: 1, fontSize: 12, color: "green" }}>
                      {translations[currentLanguage].verified}
                    </Typography>
                    <Typography sx={{ mt: 1, fontSize: 10, color: "gray" }}>
                      {translations[currentLanguage].disclaimer}
                    </Typography>
                  </>
                )}
              </Box>
            </Box>
          ))}

        {currentTab === "wellbeing" && (
          <Box>
            <Typography variant="h6">{translations[currentLanguage].wellbeingHeading}</Typography>
            {wellbeingNudges.map(item => (
              <Button key={item.label} startIcon={item.icon} variant="outlined" sx={{ display: "block", m: 1 }}>
                {translations[currentLanguage][item.label]}
              </Button>
            ))}
          </Box>
        )}

        {currentTab === "settings" && (
          <Box>
            <Typography variant="h6">{translations[currentLanguage].settingsHeading}</Typography>
            {settingsButtons.map(item => (
              <Button key={item.label} startIcon={item.icon} variant="outlined" sx={{ display: "block", m: 1 }}>
                {translations[currentLanguage][item.label]}
              </Button>
            ))}
          </Box>
        )}

        {currentTab === "language" && (
          <Box>
            <Typography variant="h6">{translations[currentLanguage].languagesHeading}</Typography>
            {languages.map(lang => (
              <Button key={lang.code} variant={currentLanguage === lang.code ? "contained" : "outlined"} sx={{ display: "block", m: 1 }} onClick={() => setCurrentLanguage(lang.code)}>
                {lang.label}
              </Button>
            ))}
          </Box>
        )}
      </Box>

      {currentTab === "chat" && (
        <Box sx={{ display: "flex", p: 1, backgroundColor: "#f0f0f0" }}>
          <TextField fullWidth variant="outlined" placeholder={translations[currentLanguage].chatPlaceholder} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()} />
          <Button variant="contained" onClick={handleSend} sx={{ ml: 1 }}>
            {translations[currentLanguage].sendButton}
          </Button>
        </Box>
      )}

      <Box sx={{ display: "flex", justifyContent: "space-around", backgroundColor: "#075e54", color: "white", p: 1 }}>
        <IconButton color="inherit" onClick={() => setCurrentTab("chat")}><ChatIcon /></IconButton>
        <IconButton color="inherit" onClick={() => setCurrentTab("wellbeing")}><FavoriteIcon /></IconButton>
        <IconButton color="inherit" onClick={() => setCurrentTab("language")}><LanguageIcon /></IconButton>
        <IconButton color="inherit" onClick={() => setCurrentTab("settings")}><SettingsIcon /></IconButton>
      </Box>

      <Dialog open={emergencyOpen} onClose={() => setEmergencyOpen(false)}>
        <DialogTitle>{translations[currentLanguage].emergencyTitle}</DialogTitle>
        <DialogContent>
          <Typography>{translations[currentLanguage].emergencyMessage}</Typography>
          <Typography sx={{ mt: 1 }}>{translations[currentLanguage].emergencyNumber}</Typography>
          <Typography sx={{ mt: 1 }}>{translations[currentLanguage].emergencyInstruction}</Typography>
        </DialogContent>
        <DialogActions>
          <Button variant="contained" color="error" onClick={() => window.open("tel:108")}>
            {translations[currentLanguage].callEmergency}
          </Button>
          <Button onClick={() => setEmergencyOpen(false)}>{translations[currentLanguage].close}</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
