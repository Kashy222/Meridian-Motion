// Meridian Motion — Lightweight Contextual i18n (EN | मराठी | हिंदी)
// Step 1: Navbar, Footer, Homepage (index.html), and Contact (contact.html)

const STORAGE_KEY = "mm_lang";
const FONT_LINK_ID = "mm-devanagari-font";
const DEVANAGARI_FONT_URL =
  "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;500&display=swap";

const LANG_META = {
  en: { code: "EN", label: "English" },
  mr: { code: "मराठी", label: "मराठी" },
  hi: { code: "हिंदी", label: "हिंदी" },
};

// Exact curated text translations keyed by normalized English text
const DICT = {
  mr: {
    // Navbar & Services Mega-Menu
    "Home": "होम",
    "About": "आमची माहिती",
    "Services": "सेवा",
    "Reviews": "अभिप्राय",
    "Blog": "ब्लॉग",
    "FAQs": "नेहमीचे प्रश्न",
    "Menu": "मेनू",
    "Contact Us": "संपर्क करा",
    "All Services": "सर्व सेवा",
    "Overview & conditions": "संपूर्ण माहिती व आजार",
    "Musculoskeletal": "स्नायू व सांधे उपचार",
    "Back, neck & joint pain": "पाठ, मान व सांधेदुखी",
    "Sports & Manual": "क्रीडा इजा व मॅन्युअल थेरपी",
    "Sprains, tears & mobility": "मुरगळणे, स्नायू इजा व हालचाल",
    "Dry Needling": "ड्राय नीडलिंग (Dry Needling)",
    "CDNT & DTCM release": "स्नायूंचा ताण कमी करणे",
    "Post-Surgical Rehab": "शस्त्रक्रियेनंतरचे पुनर्वसन",
    "Strength & recovery": "ताकद व पूर्ण बरे होणे",
    "Home Visits": "घरी येऊन उपचार",
    "In-home physio care": "घरीच फिजिओथेरपी सेवा",
    "Skip to main content": "थेट मुख्य मजकुरावर जा",

    // Hero
    "Recover Better,": "वेदनेपासून मुक्ती,",
    "Move Without Limits": "पुन्हा सक्षम व्हा",
    "Move Without": "पुन्हा",
    "Limits": "सक्षम व्हा",
    "Hands-on physiotherapy, sports injury rehab, and dry needling — unhurried 40–60 minute sessions built around the root cause of your pain.":
      "प्रत्यक्ष हाताने केलेली फिजिओथेरपी, क्रीडा इजा पुनर्वसन आणि ड्राय नीडलिंग — तुमच्या वेदनेच्या मूळ कारणावर काम करणारे ४०–६० मिनिटांचे निवांत वैयक्तिक सत्र.",
    "Book an Appointment": "अपॉइंटमेंट बुक करा",
    "View treatments": "उपचार पहा",
    "Patients helped": "उपचार घेतलेले रुग्ण",
    "Now Open": "आता सुरू",
    "Kalyan West Clinic": "कल्याण पश्चिम क्लिनिक",
    "Feel better.": "चांगले वाटावे.",
    "Move better.": "सहज चालावे.",
    "Live better.": "आनंदाने जगावे.",
    "Scroll": "खाली पहा",

    // Trust Bar
    "Care in the comfort of home": "घराच्या आरामात उपचार",
    "1-on-1 Therapy": "वैयक्तिक थेरपी",
    "Diagnosis-led care": "अचूक निदानावर आधारित उपचार",
    "40–60 Min Sessions": "४०–६० मिनिटांचे सत्र",
    "Calm, unhurried rehab": "शांत व निवांत पुनर्वसन",
    "Certified Team": "प्रमाणित डॉक्टर",

    // About / Mission & Vision
    "About Us": "आमच्याबद्दल",
    "We’re Here to Support Your Recovery": "बरे होण्याच्या प्रत्येक टप्प्यावर आम्ही सोबत",
    "We’re Here to Support": "बरे होण्याच्या प्रत्येक टप्प्यावर",
    "Your Recovery": "आम्ही सोबत",
    "Read Our Story": "आमची कहाणी वाचा",
    "Mission": "ध्येय",
    "Vision": "दृष्टिकोन",
    "Holistic care from diagnosis to recovery": "निदानापासून पूर्ण बरे होईपर्यंत संपूर्ण काळजी",
    "Run by Dr. Rutuja Butala & Dr. Aaditya Shetye, we are a husband-and-wife team bringing together specializations in musculoskeletal and sports/manual therapy. We provide holistic care from clinical diagnosis to rehabilitation.":
      "डॉ. ऋतुजा बुटाळा आणि डॉ. आदित्य शेट्ये — आम्ही पती-पत्नींची जोडी स्नायू-सांधे (Musculoskeletal) आणि क्रीडा/मॅन्युअल थेरपीमधील तज्ज्ञ सेवा देतो. अचूक निदानापासून पूर्ण बरे होईपर्यंत प्रत्येक रुग्णाची काळजीपूर्वक देखभाल केली जाते.",
    "Musculoskeletal & Sports Rehab": "स्नायू-सांधे व क्रीडा पुनर्वसन",
    "One-on-One Sessions": "एकावेळी एकच रुग्ण",
    "Empowering active, pain-free lives": "वेदनामुक्त आणि सक्रिय आयुष्याची हमी",
    "To be the most trusted and effective physiotherapy and sports rehabilitation clinic in Kalyan, empowering our community to live active, pain-free lives.":
      "कल्याणमधील सर्वात विश्वासार्ह आणि परिणामकारक फिजिओथेरपी व क्रीडा पुनर्वसन क्लिनिक बनणे, जेणेकरून प्रत्येकजण वेदनामुक्त आणि सक्रिय आयुष्य जगू शकेल.",
    "Evidence-Based Care": "शास्त्रीय उपचार पद्धती",
    "Long-Term Prevention": "पुन्हा त्रास होऊ नये यासाठी काळजी",

    // Services
    "Our Services": "आमच्या सेवा",
    "How We Can Help You Feel Better": "तुमच्या वेदनेवर अचूक उपचार",
    "Our personalized treatment plans are designed to help you achieve optimal physical health.":
      "तुमच्या त्रासानुसार तयार केलेले वैयक्तिक उपचार, जे तुम्हाला पुन्हा सहज हालचाल करण्यास मदत करतात.",
    "See More": "अधिक पहा",
    "Musculoskeletal Physiotherapy": "मस्क्यूलोस्केलेटल फिजिओथेरपी",
    "Care aimed at treating the root cause of neck, back, and joint pain.":
      "मान, पाठ आणि सांधेदुखीच्या मूळ कारणावर अचूक उपचार.",
    "Sports Injury & Manual Therapy": "क्रीडा इजा व मॅन्युअल थेरपी",
    "Specialized rehab and hands-on mobilization to help athletes recover safely.":
      "खेळाडूंसाठी आणि सक्रिय लोकांसाठी सुरक्षित पुनर्वसन व हाताने केलेली थेरपी.",
    "Dry Needling / DTCM": "ड्राय नीडलिंग / DTCM",
    "Evidence-based trigger-point release for stubborn muscular tightness.":
      "जुन्या स्नायूंच्या ताणापासून सुटकेसाठी शास्त्रीय ड्राय नीडलिंग उपचार.",
    "Post-Surgical Rehab": "शस्त्रक्रियेनंतरचे पुनर्वसन",
    "Step-by-step recovery programs after fractures and joint replacements.":
      "फ्रॅक्चर आणि सांधे बदल शस्त्रक्रियेनंतर टप्प्याटप्प्याने सुरक्षित पुनर्वसन.",
    "Therapeutic Taping (CKTP)": "थेरप्युटिक टेपिंग (CKTP)",
    "Targeted kinesio taping to support healing joints and reduce strain.":
      "सांध्यांना आधार देण्यासाठी आणि ताण कमी करण्यासाठी किनेसिओ टेपिंग.",
    "Care at home after surgery, stroke, or mobility challenges.":
      "शस्त्रक्रिया, स्ट्रोक किंवा हालचालींच्या अडचणींनंतर घरीच तज्ज्ञ उपचार.",

    // Conditions
    "And we also help with all of these": "आणि या सर्व त्रासांवरही आम्ही उपचार करतो",
    "Also offering electrotherapy, geriatric physio, posture & women’s health":
      "सोबत इलेक्ट्रोथेरपी, ज्येष्ठ नागरिक फिजिओ, पोश्चर सुधारणा आणि महिला आरोग्य सेवाही उपलब्ध",
    "Back pain": "पाठदुखी",
    "Neck pain": "मानदुखी",
    "Knee pain": "गुडघेदुखी",
    "Shoulder pain": "खांदेदुखी",
    "Hip pain": "कंबर / खुबादुखी",
    "Sciatica": "सायटिका (Sciatica)",
    "Frozen shoulder": "फ्रोझन शोल्डर",
    "Tennis elbow": "टेनिस एल्बो",
    "Plantar fasciitis": "टाचदुखी",
    "Arthritis": "सांधेवात (Arthritis)",
    "Osteoporosis": "हाडांची झीज",
    "Sports injuries": "क्रीडा इजा",
    "Muscle tightness": "स्नायूंमधील ताण",
    "Tension headaches": "ताणाची डोकेदुखी",
    "Fracture recovery": "फ्रॅक्चरनंतरची काळजी",
    "Post-surgical rehab": "शस्त्रक्रियेनंतरची काळजी",

    // Why Choose Us
    "Why Choose Us?": "आम्हाला का निवडावे?",
    "You're not just a patient, you're someone we care about deeply.":
      "रुग्ण नाही, तर आपली माणसं म्हणून काळजी",
    "Our combined specializations mean you get comprehensive care tailored just for you.":
      "आमच्या एकत्रित अनुभवामुळे तुम्हाला तुमच्या गरजेनुसार संपूर्ण आणि वैयक्तिक उपचार मिळतात.",
    "One-to-one sessions": "वैयक्तिक सत्रे",
    "Your physiotherapist’s full attention, every visit — shaped around your pain and recovery pace.":
      "प्रत्येक भेटीत डॉक्टरांचे पूर्ण लक्ष — तुमच्या वेदना आणि गतीनुसार उपचार.",
    "Home visits available": "घरी येऊन उपचार उपलब्ध",
    "Expert care at home when travelling to the clinic is hard, plus guided home-exercise routines.":
      "क्लिनिकमध्ये येणे कठीण असल्यास घरीच तज्ज्ञ सेवा आणि व्यायामाचे मार्गदर्शन.",
    "Root-cause treatment": "मूळ कारणावर उपचार",
    "We fix what’s behind the pain, not just the symptom — combining manual therapy, rehab & taping.":
      "फक्त तात्पुरता आराम नाही, तर मॅन्युअल थेरपी, व्यायाम व टेपिंगद्वारे वेदनेचे मूळ कारण दूर करतो.",
    "Friendly and supportive": "आपुलकीची आणि समजूतदार काळजी",
    "Clear communication at every step so you always understand your recovery.":
      "प्रत्येक टप्प्यावर सोप्या भाषेत मार्गदर्शन, जेणेकरून तुम्हाला तुमच्या प्रगतीची स्पष्ट माहिती राहील.",

    // Team
    "Our Team": "आमची टीम",
    "Meet Our Caring Therapists, Ready to Help You Heal":
      "भेटा तुमच्या तज्ज्ञ फिजिओथेरपिस्टना",
    "Advanced training in dry needling. Treats the root cause of pain.":
      "ड्राय नीडलिंगचे प्रगत प्रशिक्षण. वेदनेच्या मूळ कारणावर अचूक उपचार.",
    "Dry needling and kinesio taping, with a compassionate, hands-on approach.":
      "ड्राय नीडलिंग आणि किनेसिओ टेपिंगमधील तज्ज्ञ, आपुलकीच्या व प्रत्यक्ष उपचारासह.",
    "Among Deemed University colleges of Mumbai. Felicitated by the Indian Association of Physiotherapists, Mumbai.":
      "मुंबईतील डीम्ड युनिव्हर्सिटी कॉलेजांमध्ये द्वितीय क्रमांक. इंडियन असोसिएशन ऑफ फिजिओथेरपिस्ट, मुंबई यांच्याकडून सन्मानित.",

    // Visit Us
    "Visit Us": "भेट द्या",
    "Start your recovery today.": "वेदनामुक्त आयुष्याची आजच सुरुवात करा",
    "Book your first consultation with our physiotherapists. Sessions last 40–60 minutes, with full one-to-one attention every visit.":
      "आमच्या फिजिओथेरपिस्टसोबत पहिली भेट बुक करा. प्रत्येक सत्र ४०–६० मिनिटांचे असून वैयक्तिक लक्ष दिले जाते.",
    "Hours": "वेळ",
    "Monday to Saturday": "सोमवार ते शनिवार",
    "Call / WhatsApp": "कॉल / व्हॉट्सॲप",
    "Instagram": "इन्स्टाग्राम",
    "Location": "पत्ता",
    "306, 3rd Floor, 9 Square Apartment, Sai Chowk, near Khadakpada Circle, Kalyan (W) 421301":
      "३०६, तिसरा मजला, ९ स्क्वेअर अपार्टमेंट, साई चौक, खडकपाडा सर्कलजवळ, कल्याण (प.) ४२१३०१",

    // Reviews
    "Patient Reviews": "रुग्णांचे अभिप्राय",
    "What our patients say": "आमचे रुग्ण काय म्हणतात",
    "All Reviews": "सर्व अभिप्राय",

    // Blog & Instagram
    "Guides & Instagram": "मार्गदर्शन व इन्स्टाग्राम",
    "Tips, guides & recovery reels": "आरोग्य टिप्स, लेख आणि रील्स",
    "All Guides": "सर्व लेख",
    "Back Pain": "पाठदुखी",
    "Sports Injuries": "क्रीडा इजा",
    "Exercises & Recovery": "व्यायाम व पुनर्वसन",
    "4 min read": "४ मिनिटे वाचन",
    "5 min read": "५ मिनिटे वाचन",
    "7 signs your back or neck pain needs physiotherapy":
      "पाठ किंवा मानदुखीसाठी फिजिओथेरपीची गरज असल्याचे ७ संकेत",
    "When rest stops helping and how an early movement check prevents chronic stiffness.":
      "आराम करूनही त्रास कमी न झाल्यास वेळेत तपासणी करून दीर्घकाळची दुखणी कशी टाळावीत.",
    "Returning safely after a sprain or muscle tear":
      "मुरगळणे किंवा स्नायूंच्या इजेनंतर सुरक्षितपणे पूर्ववत कसे व्हावे",
    "Why rebuilding strength and joint control matters before jumping back into sport.":
      "पुन्हा खेळायला सुरुवात करण्यापूर्वी ताकद आणि सांध्यांचे नियंत्रण का महत्त्वाचे आहे.",
    "Why simple daily exercises speed up recovery":
      "रोजचे सोपे व्यायाम बरे होण्याचा वेग का वाढवतात",
    "How guided home routines keep your progress moving between 40–60 minute clinic visits.":
      "क्लिनिकमधील सत्रांमधील काळात घरच्या व्यायामामुळे प्रगती कशी टिकून राहते.",
    "Reels, exercises & clinic updates": "रील्स, व्यायाम आणि क्लिनिक अपडेट्स",
    "Follow on Instagram": "इन्स्टाग्रामवर फॉलो करा",

    // Contact Page
    "Book Your Consultation": "तुमची अपॉइंटमेंट बुक करा",
    "Book Your": "अपॉइंटमेंट",
    "Consultation": "बुक करा",
    "Message us on WhatsApp, give us a call, or visit our clinic in Khadakpada, Kalyan (W). Sessions last 40–60 minutes with full one-to-one care.":
      "व्हॉट्सॲपवर मेसेज करा, कॉल करा किंवा खडकपाडा, कल्याण (प.) येथील क्लिनिकला भेट द्या. प्रत्येक सत्र ४०–६० मिनिटांचे वैयक्तिक असते.",
    "Request a Slot": "वेळ बुक करा",
    "Message us on WhatsApp": "व्हॉट्सॲपवर मेसेज करा",
    "Your name": "तुमचे नाव",
    "How can we help?": "आम्ही कशी मदत करू शकतो?",
    "Brief note (optional)": "थोडक्यात माहिती (ऐच्छिक)",
    "Send via WhatsApp": "व्हॉट्सॲपवर पाठवा",
    "Opens WhatsApp with your pre-filled message ready to send to":
      "यामुळे तुमचा तयार मेसेज थेट व्हॉट्सॲपवर उघडेल — पाठवण्यासाठी नंबर:",
    "Prefer to call or check timings before booking? Everything you need is right here.":
      "बुक करण्यापूर्वी कॉल करायचा आहे किंवा वेळा पाहायच्या आहेत? सर्व माहिती इथे दिली आहे.",
    "General consultation": "सामान्य सल्लामसलत",
    "Home Visit Physiotherapy": "घरी येऊन फिजिओथेरपी",

    // Footer
    "Physiotherapy Clinic": "फिजिओथेरपी क्लिनिक",
    "Clinic Hours": "क्लिनिकची वेळ",
    "Find Us": "पत्ता व संपर्क",
    "© 2026 Meridian Motion — All rights reserved": "© २०२६ मेरिडियन मोशन — सर्व हक्क राखीव",
    "Created by": "निर्मिती:",
  },

  hi: {
    // Navbar & Services Mega-Menu
    "Home": "होम",
    "About": "हमारे बारे में",
    "Services": "सेवाएँ",
    "Reviews": "समीक्षाएँ",
    "Blog": "ब्लॉग",
    "FAQs": "आम सवाल",
    "Menu": "मेनू",
    "Contact Us": "संपर्क करें",
    "All Services": "सभी सेवाएँ",
    "Overview & conditions": "पूरी जानकारी व समस्याएँ",
    "Musculoskeletal": "मांसपेशी व जोड़ उपचार",
    "Back, neck & joint pain": "कमर, गर्दन व जोड़ों का दर्द",
    "Sports & Manual": "स्पोर्ट्स इंजरी व मैनुअल थेरेपी",
    "Sprains, tears & mobility": "मोच, खिंचाव व मूवमेंट",
    "Dry Needling": "ड्राई नीडलिंग (Dry Needling)",
    "CDNT & DTCM release": "जकड़न व दर्द से राहत",
    "Post-Surgical Rehab": "सर्जरी के बाद रिहैब",
    "Strength & recovery": "ताकत व सुरक्षित रिकवरी",
    "Home Visits": "होम विज़िट सेवा",
    "In-home physio care": "घर पर ही फिजियोथेरेपी",
    "Skip to main content": "सीधे मुख्य सामग्री पर जाएँ",

    // Hero
    "Recover Better,": "दर्द से आज़ादी,",
    "Move Without Limits": "फिर से स्वस्थ बनें",
    "Move Without": "फिर से",
    "Limits": "स्वस्थ बनें",
    "Hands-on physiotherapy, sports injury rehab, and dry needling — unhurried 40–60 minute sessions built around the root cause of your pain.":
      "प्रत्यक्ष फिजियोथेरेपी, स्पोर्ट्स इंजरी रिहैब और ड्राई नीडलिंग — आपके दर्द की जड़ पर काम करने वाले ४०–६० मिनट के आरामदेह व्यक्तिगत सत्र।",
    "Book an Appointment": "अपॉइंटमेंट बुक करें",
    "View treatments": "उपचार देखें",
    "Patients helped": "मरीज़ों को राहत",
    "Now Open": "अब खुला है",
    "Kalyan West Clinic": "कल्याण पश्चिम क्लिनिक",
    "Feel better.": "बेहतर महसूस करें।",
    "Move better.": "आसानी से चलें।",
    "Live better.": "बेहतर जिएँ।",
    "Scroll": "नीचे देखें",

    // Trust Bar
    "Care in the comfort of home": "घर के आराम में उपचार",
    "1-on-1 Therapy": "व्यक्तिगत थेरेपी",
    "Diagnosis-led care": "सही जाँच पर आधारित इलाज",
    "40–60 Min Sessions": "४०–६० मिनट का सत्र",
    "Calm, unhurried rehab": "शांत और बिना जल्दबाज़ी के इलाज",
    "Certified Team": "प्रमाणित डॉक्टर",

    // About / Mission & Vision
    "About Us": "हमारे बारे में",
    "We’re Here to Support Your Recovery": "आपकी रिकवरी के हर कदम पर हम साथ हैं",
    "We’re Here to Support": "आपकी रिकवरी के लिए",
    "Your Recovery": "हम साथ हैं",
    "Read Our Story": "हमारी कहानी पढ़ें",
    "Mission": "मिशन",
    "Vision": "विज़न",
    "Holistic care from diagnosis to recovery": "सही जाँच से पूरी रिकवरी तक संपूर्ण देखभाल",
    "Run by Dr. Rutuja Butala & Dr. Aaditya Shetye, we are a husband-and-wife team bringing together specializations in musculoskeletal and sports/manual therapy. We provide holistic care from clinical diagnosis to rehabilitation.":
      "डॉ. ऋतुजा बुटाला और डॉ. आदित्य शेट्ये — हम पति-पत्नी की टीम मस्क्यूलोस्केलेटल और स्पोर्ट्स/मैनुअल थेरेपी में विशेषज्ञ सेवाएँ देते हैं। सटीक जाँच से लेकर पूरी रिकवरी तक हर मरीज़ का ध्यान रखा जाता है।",
    "Musculoskeletal & Sports Rehab": "मांसपेशी-जोड़ व स्पोर्ट्स रिहैब",
    "One-on-One Sessions": "एक समय में एक ही मरीज़",
    "Empowering active, pain-free lives": "दर्द-मुक्त और सक्रिय जीवन की दिशा",
    "To be the most trusted and effective physiotherapy and sports rehabilitation clinic in Kalyan, empowering our community to live active, pain-free lives.":
      "कल्याण का सबसे भरोसेमंद और असरदार फिजियोथेरेपी व स्पोर्ट्स रिहैब क्लिनिक बनना, ताकि हर कोई दर्द-मुक्त और सक्रिय जीवन जी सके।",
    "Evidence-Based Care": "वैज्ञानिक उपचार पद्धति",
    "Long-Term Prevention": "दोबारा दर्द न हो इसकी देखभाल",

    // Services
    "Our Services": "हमारी सेवाएँ",
    "How We Can Help You Feel Better": "आपके दर्द का सही और भरोसेमंद इलाज",
    "Our personalized treatment plans are designed to help you achieve optimal physical health.":
      "आपकी समस्या के अनुसार तैयार की गई उपचार योजनाएँ, जो आपको फिर से आराम से चलने-फिरने में मदद करती हैं।",
    "See More": "और देखें",
    "Musculoskeletal Physiotherapy": "मस्क्यूलोस्केलेटल फिजियोथेरेपी",
    "Care aimed at treating the root cause of neck, back, and joint pain.":
      "गर्दन, कमर और जोड़ों के दर्द की असली वजह का इलाज।",
    "Sports Injury & Manual Therapy": "स्पोर्ट्स इंजरी व मैनुअल थेरेपी",
    "Specialized rehab and hands-on mobilization to help athletes recover safely.":
      "खिलाड़ियों और सक्रिय लोगों के लिए सुरक्षित रिहैब और मैनुअल थेरेपी।",
    "Dry Needling / DTCM": "ड्राई नीडलिंग / DTCM",
    "Evidence-based trigger-point release for stubborn muscular tightness.":
      "पुरानी मांसपेशी जकड़न से राहत के लिए वैज्ञानिक ड्राई नीडलिंग उपचार।",
    "Post-Surgical Rehab": "सर्जरी के बाद रिहैब",
    "Step-by-step recovery programs after fractures and joint replacements.":
      "फ्रैक्चर और जॉइंट रिप्लेसमेंट सर्जरी के बाद चरणबद्ध सुरक्षित रिकवरी।",
    "Therapeutic Taping (CKTP)": "थेराप्यूटिक टेपिंग (CKTP)",
    "Targeted kinesio taping to support healing joints and reduce strain.":
      "जोड़ों को सहारा देने और खिंचाव कम करने के लिए किनेसियो टेपिंग।",
    "Care at home after surgery, stroke, or mobility challenges.":
      "सर्जरी, स्ट्रोक या चलने-फिरने में परेशानी होने पर घर पर ही इलाज।",

    // Conditions
    "And we also help with all of these": "और इन सभी तकलीफों में भी हम मदद करते हैं",
    "Also offering electrotherapy, geriatric physio, posture & women’s health":
      "साथ ही इलेक्ट्रोथेरेपी, बुजुर्गों के लिए फिजियो, पॉस्चर सुधार और महिला स्वास्थ्य सेवाएँ भी उपलब्ध",
    "Back pain": "कमर दर्द",
    "Neck pain": "गर्दन दर्द",
    "Knee pain": "घुटने का दर्द",
    "Shoulder pain": "कंधे का दर्द",
    "Hip pain": "कूल्हे का दर्द",
    "Sciatica": "साइटिका (Sciatica)",
    "Frozen shoulder": "फ्रोज़न शोल्डर",
    "Tennis elbow": "टेनिस एल्बो",
    "Plantar fasciitis": "एड़ी का दर्द",
    "Arthritis": "गठिया (Arthritis)",
    "Osteoporosis": "हड्डियों की कमज़ोरी",
    "Sports injuries": "स्पोर्ट्स इंजरी",
    "Muscle tightness": "मांसपेशी में जकड़न",
    "Tension headaches": "तनाव से सिरदर्द",
    "Fracture recovery": "फ्रैक्चर रिकवरी",
    "Post-surgical rehab": "सर्जरी के बाद रिहैब",

    // Why Choose Us
    "Why Choose Us?": "हमें क्यों चुनें?",
    "You're not just a patient, you're someone we care about deeply.":
      "सिर्फ इलाज नहीं, अपनों जैसी देखभाल",
    "Our combined specializations mean you get comprehensive care tailored just for you.":
      "हमारी संयुक्त विशेषज्ञता से आपको आपकी ज़रूरत के हिसाब से पूरा और व्यक्तिगत इलाज मिलता है।",
    "One-to-one sessions": "व्यक्तिगत सत्र",
    "Your physiotherapist’s full attention, every visit — shaped around your pain and recovery pace.":
      "हर विज़िट में डॉक्टर का पूरा ध्यान — आपके दर्द और रिकवरी की गति के अनुसार इलाज।",
    "Home visits available": "होम विज़िट उपलब्ध",
    "Expert care at home when travelling to the clinic is hard, plus guided home-exercise routines.":
      "क्लिनिक आना मुश्किल होने पर घर पर विशेषज्ञ इलाज और व्यायाम मार्गदर्शन।",
    "Root-cause treatment": "जड़ से इलाज",
    "We fix what’s behind the pain, not just the symptom — combining manual therapy, rehab & taping.":
      "सिर्फ अस्थायी आराम नहीं, बल्कि मैनुअल थेरेपी, रिहैब और टेपिंग से दर्द की जड़ ठीक करते हैं।",
    "Friendly and supportive": "सहयोगी और अपनापन भरा व्यवहार",
    "Clear communication at every step so you always understand your recovery.":
      "हर कदम पर आसान भाषा में जानकारी, ताकि आप अपनी रिकवरी को स्पष्ट समझ सकें।",

    // Team
    "Our Team": "हमारी टीम",
    "Meet Our Caring Therapists, Ready to Help You Heal":
      "मिलिए हमारे विशेषज्ञ फिजियोथेरेपिस्ट से",
    "Advanced training in dry needling. Treats the root cause of pain.":
      "ड्राई नीडलिंग में विशेष प्रशिक्षण। दर्द के असली कारण का इलाज करती हैं।",
    "Dry needling and kinesio taping, with a compassionate, hands-on approach.":
      "ड्राई नीडलिंग और किनेसियो टेपिंग में विशेषज्ञ, संवेदनशील और प्रत्यक्ष उपचार।",
    "Among Deemed University colleges of Mumbai. Felicitated by the Indian Association of Physiotherapists, Mumbai.":
      "मुंबई के डीम्ड यूनिवर्सिटी कॉलेजों में द्वितीय स्थान। इंडियन एसोसिएशन ऑफ फिजियोथेरेपिस्ट, मुंबई द्वारा सम्मानित।",

    // Visit Us
    "Visit Us": "क्लिनिक आएँ",
    "Start your recovery today.": "आज ही दर्द से राहत की ओर बढ़ें",
    "Book your first consultation with our physiotherapists. Sessions last 40–60 minutes, with full one-to-one attention every visit.":
      "हमारे फिजियोथेरेपिस्ट से पहली मुलाकात बुक करें। हर सत्र ४०–६० मिनट का होता है और पूरा व्यक्तिगत ध्यान दिया जाता है।",
    "Hours": "समय",
    "Monday to Saturday": "सोमवार से शनिवार",
    "Call / WhatsApp": "कॉल / व्हाट्सऐप",
    "Instagram": "इंस्टाग्राम",
    "Location": "पता",
    "306, 3rd Floor, 9 Square Apartment, Sai Chowk, near Khadakpada Circle, Kalyan (W) 421301":
      "306, तीसरी मंज़िल, 9 स्क्वायर अपार्टमेंट, साई चौक, खड़कपाड़ा सर्कल के पास, कल्याण (प.) 421301",

    // Reviews
    "Patient Reviews": "मरीज़ों के अनुभव",
    "What our patients say": "हमारे मरीज़ क्या कहते हैं",
    "All Reviews": "सभी समीक्षाएँ",

    // Blog & Instagram
    "Guides & Instagram": "गाइड और इंस्टाग्राम",
    "Tips, guides & recovery reels": "सेहत की सलाह, गाइड और रील्स",
    "All Guides": "सभी गाइड",
    "Back Pain": "कमर दर्द",
    "Sports Injuries": "स्पोर्ट्स इंजरी",
    "Exercises & Recovery": "व्यायाम व रिकवरी",
    "4 min read": "4 मिनट पढ़ें",
    "5 min read": "5 मिनट पढ़ें",
    "7 signs your back or neck pain needs physiotherapy":
      "7 संकेत कि आपकी कमर या गर्दन के दर्द को फिजियोथेरेपी की ज़रूरत है",
    "When rest stops helping and how an early movement check prevents chronic stiffness.":
      "आराम से भी राहत न मिले तो समय पर जाँच से पुरानी जकड़न कैसे रोकें।",
    "Returning safely after a sprain or muscle tear":
      "मोच या मांसपेशी खिंचाव के बाद सुरक्षित वापसी कैसे करें",
    "Why rebuilding strength and joint control matters before jumping back into sport.":
      "खेल में वापस लौटने से पहले ताकत और जोड़ों पर नियंत्रण क्यों ज़रूरी है।",
    "Why simple daily exercises speed up recovery":
      "रोज़ के आसान व्यायाम रिकवरी कैसे तेज़ करते हैं",
    "How guided home routines keep your progress moving between 40–60 minute clinic visits.":
      "क्लिनिक विज़िट के बीच घर के व्यायाम आपकी प्रगति को कैसे बनाए रखते हैं।",
    "Reels, exercises & clinic updates": "रील्स, व्यायाम और क्लिनिक अपडेट्स",
    "Follow on Instagram": "इंस्टाग्राम पर फॉलो करें",

    // Contact Page
    "Book Your Consultation": "अपॉइंटमेंट बुक करें",
    "Book Your": "अपॉइंटमेंट",
    "Consultation": "बुक करें",
    "Message us on WhatsApp, give us a call, or visit our clinic in Khadakpada, Kalyan (W). Sessions last 40–60 minutes with full one-to-one care.":
      "व्हाट्सऐप पर मैसेज करें, कॉल करें या खड़कपाड़ा, कल्याण (प.) स्थित हमारे क्लिनिक आएँ। हर सत्र 40–60 मिनट का व्यक्तिगत होता है।",
    "Request a Slot": "समय बुक करें",
    "Message us on WhatsApp": "व्हाट्सऐप पर मैसेज करें",
    "Your name": "आपका नाम",
    "How can we help?": "हम कैसे मदद कर सकते हैं?",
    "Brief note (optional)": "संक्षिप्त जानकारी (वैकल्पिक)",
    "Send via WhatsApp": "व्हाट्सऐप पर भेजें",
    "Opens WhatsApp with your pre-filled message ready to send to":
      "इससे आपका तैयार मैसेज सीधे व्हाट्सऐप पर खुल जाएगा — भेजने के लिए नंबर:",
    "Prefer to call or check timings before booking? Everything you need is right here.":
      "बुक करने से पहले कॉल करना या समय देखना चाहते हैं? पूरी जानकारी यहाँ है।",
    "General consultation": "सामान्य परामर्श",
    "Home Visit Physiotherapy": "होम विज़िट फिजियोथेरेपी",

    // Footer
    "Physiotherapy Clinic": "फिजियोथेरेपी क्लिनिक",
    "Clinic Hours": "क्लिनिक का समय",
    "Find Us": "पता और संपर्क",
    "© 2026 Meridian Motion — All rights reserved": "© 2026 मेरिडियन मोशन — सर्वाधिकार सुरक्षित",
    "Created by": "निर्माता:",
  },
};

const PLACEHOLDERS = {
  mr: {
    "Full name": "पूर्ण नाव",
    "Pain area, preferred morning/evening slot, or any questions...":
      "वेदनेची जागा, सकाळ/संध्याकाळची सोयीस्कर वेळ किंवा काही प्रश्न...",
  },
  hi: {
    "Full name": "पूरा नाम",
    "Pain area, preferred morning/evening slot, or any questions...":
      "दर्द की जगह, सुबह/शाम का पसंदीदा समय या कोई सवाल...",
  },
};

const originalTextNodes = new WeakMap();
const originalPlaceholders = new WeakMap();

function ensureDevanagariFont() {
  if (document.getElementById(FONT_LINK_ID)) return;
  const link = document.createElement("link");
  link.id = FONT_LINK_ID;
  link.rel = "stylesheet";
  link.href = DEVANAGARI_FONT_URL;
  document.head.appendChild(link);
}

function getSavedLang() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "mr" || val === "hi" ? val : "en";
  } catch {
    return "en";
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore private mode restrictions
  }
}

function applyLanguage(lang) {
  const target = lang === "mr" || lang === "hi" ? lang : "en";
  if (target !== "en") ensureDevanagariFont();

  document.documentElement.lang = target;
  document.documentElement.setAttribute("data-lang", target);
  saveLang(target);

  const table = target === "en" ? null : DICT[target];
  const phTable = target === "en" ? null : PLACEHOLDERS[target];

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      const tag = parent.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "SVG") {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent.closest(".lang-switcher, .lang-mobile-row, [data-no-i18n], svg")) {
        return NodeFilter.FILTER_REJECT;
      }
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  let node;
  while ((node = walker.nextNode())) {
    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue);
    }
    const orig = originalTextNodes.get(node);
    if (!table) {
      node.nodeValue = orig;
      continue;
    }
    const normalized = orig.replace(/\s+/g, " ").trim();
    const translated = table[normalized];
    if (translated) {
      const lead = orig.match(/^\s*/)[0];
      const trail = orig.match(/\s*$/)[0];
      node.nodeValue = `${lead}${translated}${trail}`;
    } else {
      node.nodeValue = orig;
    }
  }

  document.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
    if (!originalPlaceholders.has(el)) {
      originalPlaceholders.set(el, el.getAttribute("placeholder") || "");
    }
    const orig = originalPlaceholders.get(el);
    el.setAttribute("placeholder", (phTable && phTable[orig]) || orig);
  });

  // Update switcher UI state
  document.querySelectorAll("[data-lang-label]").forEach((el) => {
    el.textContent = LANG_META[target].code;
  });
  document.querySelectorAll("[data-lang-option]").forEach((btn) => {
    const active = btn.getAttribute("data-lang-option") === target;
    btn.setAttribute("aria-pressed", String(active));
    btn.classList.toggle("is-active", active);
  });
}

function mountSwitchers() {
  const headerInner = document.querySelector(".header-inner");
  const headerCta = headerInner?.querySelector(".header-cta");
  const mobileMenu = document.querySelector("#site-menu");

  // Desktop switcher pill placed neatly left of Contact Us
  if (headerInner && headerCta && !headerInner.querySelector(".header-actions")) {
    const actions = document.createElement("div");
    actions.className = "header-actions";

    const switcher = document.createElement("div");
    switcher.className = "lang-switcher";
    switcher.setAttribute("data-no-i18n", "");
    switcher.innerHTML =
      '<button type="button" class="lang-trigger" aria-haspopup="listbox" aria-expanded="false" aria-label="Change language">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9" />' +
      '<path d="M3 12h18" />' +
      '<path d="M12 3a14 14 0 0 1 0 18" />' +
      '<path d="M12 3a14 14 0 0 0 0 18" />' +
      "</svg>" +
      '<span data-lang-label>EN</span>' +
      "</button>" +
      '<div class="lang-menu" role="listbox" aria-label="Language" hidden>' +
      '<button type="button" role="option" data-lang-option="en">English</button>' +
      '<button type="button" role="option" data-lang-option="mr">मराठी</button>' +
      '<button type="button" role="option" data-lang-option="hi">हिंदी</button>' +
      "</div>";

    headerCta.before(actions);
    actions.append(switcher, headerCta);

    const btn = switcher.querySelector(".lang-trigger");
    const menu = switcher.querySelector(".lang-menu");

    const closeMenu = () => {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    };

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!switcher.contains(e.target)) closeMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    switcher.querySelectorAll("[data-lang-option]").forEach((opt) => {
      opt.addEventListener("click", () => {
        applyLanguage(opt.getAttribute("data-lang-option"));
        closeMenu();
      });
    });
  }

  // Mobile segmented switcher inside #site-menu right above Contact Us
  const mobileCta = mobileMenu?.querySelector(".nav-cta-mobile");
  if (mobileMenu && mobileCta && !mobileMenu.querySelector(".lang-mobile-row")) {
    const li = document.createElement("li");
    li.className = "lang-mobile-row";
    li.setAttribute("data-no-i18n", "");
    li.innerHTML =
      '<div class="lang-segmented" role="group" aria-label="Language">' +
      '<button type="button" data-lang-option="en">EN</button>' +
      '<button type="button" data-lang-option="mr">मराठी</button>' +
      '<button type="button" data-lang-option="hi">हिंदी</button>' +
      "</div>";
    mobileCta.before(li);

    li.querySelectorAll("[data-lang-option]").forEach((opt) => {
      opt.addEventListener("click", () => {
        applyLanguage(opt.getAttribute("data-lang-option"));
      });
    });
  }
}

export function initI18n() {
  mountSwitchers();
  applyLanguage(getSavedLang());
}
