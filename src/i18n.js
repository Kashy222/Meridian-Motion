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
    "Run by Dr. Rutuja Butala & Dr. Aaditya Shetye, we are a husband-wife team bringing together specializations in musculoskeletal and sports/manual therapy. We provide holistic care from clinical diagnosis to rehabilitation.":
      "डॉ. ऋतुजा आणि डॉ. आदित्य — आम्ही पती-पत्नी स्नायू-सांधे आणि क्रीडा/मॅन्युअल थेरपीमधील तज्ज्ञ सेवा देतो. निदानापासून पूर्ण बरे होईपर्यंत काळजीपूर्वक उपचार दिले जातात.",
    "Run by Dr. Rutuja Butala & Dr. Aaditya Shetye, we are a husband-and-wife team bringing together specializations in musculoskeletal and sports/manual therapy. We provide holistic care from clinical diagnosis to rehabilitation.":
      "डॉ. ऋतुजा आणि डॉ. आदित्य — आम्ही पती-पत्नी स्नायू-सांधे आणि क्रीडा/मॅन्युअल थेरपीमधील तज्ज्ञ सेवा देतो. निदानापासून पूर्ण बरे होईपर्यंत काळजीपूर्वक उपचार दिले जातात.",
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
    "Structured care to restore mobility, strength, and daily independence.":
      "हालचाल, ताकद आणि दैनंदिन स्वावलंबन परत मिळवण्यासाठी टप्प्याटप्प्याने उपचार.",
    "Therapeutic Taping (CKTP)": "थेरप्युटिक टेपिंग (CKTP)",
    "Targeted kinesio taping to support healing joints and reduce strain.":
      "सांध्यांना आधार देण्यासाठी आणि ताण कमी करण्यासाठी किनेसिओ टेपिंग.",
    "Joint support and taping techniques to reduce strain and assist healing.":
      "सांध्यांना आधार देण्यासाठी आणि ताण कमी करून जलद बरे होण्यासाठी टेपिंग उपचार.",
    "In-home care after surgery or stroke, plus geriatric balance & recovery.":
      "शस्त्रक्रिया किंवा स्ट्रोकनंतर घरीच काळजी, तसेच ज्येष्ठ नागरिकांसाठी संतुलन व पुनर्वसन उपचार.",
    "Care at home after surgery, stroke, or mobility challenges.":
      "शस्त्रक्रिया, स्ट्रोक किंवा हालचालींच्या अडचणींनंतर घरीच तज्ज्ञ उपचार.",

    // Conditions
    "Conditions we treat every day": "आम्ही रोज उपचार करत असलेले त्रास",
    "Plus electrotherapy, geriatric physio, posture & ergonomics, and women’s health care.":
      "सोबत इलेक्ट्रोथेरपी, ज्येष्ठ नागरिक फिजिओ, पोश्चर सुधारणा आणि महिला आरोग्य सेवाही उपलब्ध.",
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
    "2nd Rank · MPT (Musculoskeletal),": "द्वितीय क्रमांक · MPT (Musculoskeletal),",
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
    "Call Now": "आता कॉल करा",
    "Kalyan": "कल्याण",
    "Khadakpada": "खडकपाडा",
    "Dombivli": "डोंबिवली",
    "Kalyan West": "कल्याण पश्चिम",
    "Instagram": "इन्स्टाग्राम",
    "Location": "पत्ता",
    "306, 3rd Floor, 9 Square Apartment, Sai Chowk, near Khadakpada Circle, Kalyan (W) 421301":
      "३०६, तिसरा मजला, ९ स्क्वेअर अपार्टमेंट, साई चौक, खडकपाडा सर्कलजवळ, कल्याण (प.) ४२१३०१",

    // Reviews
    "Patient Reviews": "रुग्णांचे अभिप्राय",
    "What our patients say": "विश्वासाचे काही अनुभव",
    "Real feedback shared by patients treated at Meridian Motion.":
      "मेरिडियन मोशनमध्ये उपचार घेतलेल्या रुग्णांचे खरे अनुभव.",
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
    "Home Visit Physiotherapy": "होम व्हिजिट फिजिओथेरपी",

    // Footer
    "Physiotherapy Clinic": "फिजिओथेरपी क्लिनिक",
    "Clinic Hours": "क्लिनिकची वेळ",
    "Morning · 9:00 AM – 1:30 PM": "सकाळ · ९:०० – १:३०",
    "Evening · 3:00 PM – 8:00 PM": "संध्याकाळ · ३:०० – ८:००",
    "Find Us": "पत्ता व संपर्क",
    "© 2026 Meridian Motion — All rights reserved": "© २०२६ मेरिडियन मोशन — सर्व हक्क राखीव",
    "Created by": "निर्मिती:",

    // Inner Pages (Full Site Coverage)
    "We’re Here to Support Your": "बरे होण्याच्या प्रत्येक टप्प्यावर",
    "Recovery": "आम्ही सोबत आहोत",
    "A husband-and-wife physiotherapy team in Khadakpada, Kalyan (W) — offering calm, one-on-one sessions focused on the root cause of pain so progress lasts.": "खडकपाडा, कल्याण (प.) येथील आम्ही पती-पत्नी फिजिओथेरपिस्ट — वेदनेच्या मूळ कारणावर काम करणारे शांत, वैयक्तिक सत्रे देतो जेणेकरून आराम कायम राहील.",
    "Musculoskeletal Rehab": "स्नायू व सांधे पुनर्वसन",
    "Sports & Manual Therapy": "क्रीडा व मॅन्युअल थेरपी",
    "Dry Needling & Taping": "ड्राय नीडलिंग व टेपिंग",
    "Home-Visit Care": "होम व्हिजिट सेवा",
    "Patients helped across our combined experience": "आमच्या एकत्रित अनुभवात उपचार घेतलेले रुग्ण",
    "40–60 min": "४०–६० मिनिटे",
    "Dedicated one-to-one therapy sessions": "प्रत्येक रुग्णासाठी स्वतंत्र वैयक्तिक सत्र",
    "Mon–Sat": "सोम–शनि",
    "Morning & evening clinic hours": "सकाळ व संध्याकाळच्या वेळा",
    "Certified specialist physiotherapists": "प्रमाणित तज्ज्ञ फिजिओथेरपिस्ट",
    "Our Purpose": "आमचा उद्देश",
    "Mission & Vision": "ध्येय आणि दृष्टिकोन",
    "To provide evidence-based, compassionate care combining musculoskeletal and sports physiotherapy with advanced techniques like dry needling and Kinesio taping — guiding patients from accurate clinical diagnosis through active rehabilitation.": "ड्राय नीडलिंग आणि किनेसिओ टेपिंगसारख्या प्रगत पद्धतींसह शास्त्रीय व आपुलकीची सेवा देऊन, अचूक निदानापासून सक्रिय पुनर्वसनापर्यंत प्रत्येक रुग्णाला मार्गदर्शन करणे.",
    "What Makes Us Different": "आमचे वेगळेपण",
    "More than therapy — trust, clarity, and real recovery": "फक्त उपचार नाहीत — विश्वास, स्पष्टता आणि खरे बरे होणे",
    "Certified Specialists": "प्रमाणित तज्ज्ञ डॉक्टर",
    "Qualified clinicians holding MPT (Musculoskeletal), CDNT, CKTP, and DTCM credentials with hands-on clinical training.": "MPT (Musculoskeletal), CDNT, CKTP आणि DTCM पदवी व प्रत्यक्ष क्लिनिकल प्रशिक्षण असलेले अनुभवी डॉक्टर.",
    "Personalized Protocols": "वैयक्तिक उपचार योजना",
    "Individualized assessments, progressive rehab milestones, and treatment plans matched to your daily lifestyle and goals.": "प्रत्येक रुग्णाची स्वतंत्र तपासणी, टप्प्याटप्प्याने प्रगती आणि तुमच्या जीवनशैलीनुसार तयार केलेली उपचार योजना.",
    "In-Clinic & Home Care": "क्लिनिक व होम व्हिजिट सेवा",
    "Full clinic sessions at Khadakpada plus home-visit physiotherapy when travelling after surgery or injury isn’t easy.": "खडकपाडा क्लिनिकमधील संपूर्ण सत्रांसोबतच शस्त्रक्रिया किंवा इजेनंतर प्रवास कठीण असल्यास होम व्हिजिट फिजिओथेरपी.",
    "Reach out anytime.": "आता संपर्क साधा.",
    "Schedule your initial 40–60 minute consultation and take the first step toward moving pain-free.": "तुमचे पहिले ४०–६० मिनिटांचे सत्र बुक करा आणि वेदनामुक्त हालचालीकडे पहिले पाऊल टाका.",
    "How We Can Help You": "तुमच्या वेदनेवर",
    "Feel Better": "अचूक उपचार",
    "Evidence-based treatments delivered in calm 40–60 minute one-on-one sessions — tailored to your diagnosis, recovery pace, and daily goals.": "तुमचे निदान, गती आणि दैनंदिन गरजांनुसार शांत ४०–६० मिनिटांच्या वैयक्तिक सत्रांमध्ये दिलेले शास्त्रीय उपचार.",
    "Home Visit Care": "होम व्हिजिट सेवा",
    "Core Specialty": "मुख्य विशेष सेवा",
    "Comprehensive clinical assessment and hands-on treatment aimed at the root cause of neck pain, lower back pain, sciatica, arthritis, and joint stiffness — helping you move comfortably again without relying on quick fixes.": "मानदुखी, कंबरदुखी, सायटिका, सांधेवात आणि सांधे आखडणे यांच्या मूळ कारणावर सखोल तपासणी व हाताने केलेले उपचार — तात्पुरत्या उपायांऐवजी कायमचा आराम.",
    "Back & neck pain": "पाठ व मानदुखी",
    "Joint stiffness": "सांधे आखडणे",
    "Return to Play": "खेळात सुरक्षित पुनरागमन",
    "Targeted soft-tissue mobilization, joint techniques, and progressive strength work for sprains, muscle tears, tendon pain, and overuse injuries so athletes and active adults recover safely and prevent re-injury.": "मुरगळणे, स्नायू इजा आणि ताण यासाठी अचूक सॉफ्ट-टिश्यू व स्ट्रेंथ थेरपी, जेणेकरून खेळाडू पुन्हा सुरक्षितपणे खेळू शकतील.",
    "Sprains & tears": "मुरगळणे व स्नायू इजा",
    "Knee injuries": "गुडघ्याच्या इजा",
    "Mobility training": "हालचाल सुधारणा",
    "Certified CDNT & DTCM": "प्रमाणित CDNT व DTCM",
    "Dry Needling & Trigger-Point Release": "ड्राय नीडलिंग व ट्रिगर-पॉइंट रिलीज",
    "Evidence-based dry needling paired with manual release to deactivate stubborn muscular trigger points, reduce deep tightness, improve local circulation, and restore smoother movement.": "जुन्या स्नायूंच्या गाठी व ताण कमी करण्यासाठी, रक्ताभिसरण सुधारण्यासाठी आणि हालचाल सहज करण्यासाठी शास्त्रीय ड्राय नीडलिंग उपचार.",
    "Chronic knots": "जुन्या स्नायूंच्या गाठी",
    "Structured Recovery": "टप्प्याटप्प्याने पुनर्वसन",
    "Post-Surgical Rehabilitation": "शस्त्रक्रियेनंतरचे पुनर्वसन",
    "Step-by-step post-operative protocols after ligament repairs, joint replacements, or fracture fixation — rebuilding range of motion, muscle strength, balance, and everyday confidence at a safe pace.": "लिगामेंट दुरुस्ती, सांधे बदल किंवा फ्रॅक्चरनंतर सुरक्षित गतीने हालचाल, ताकद आणि आत्मविश्वास परत मिळवून देणारे उपचार.",
    "Post-op rehab": "शस्त्रक्रियेनंतरची काळजी",
    "Strength rebuilding": "ताकद वाढवणे",
    "Certified CKTP": "प्रमाणित CKTP",
    "Therapeutic Kinesio Taping": "थेरप्युटिक किनेसिओ टेपिंग",
    "Clinical taping applications designed to gently support healing joints, reduce excess strain during movement, calm swelling, and reinforce better posture between therapy visits.": "बऱ्या होणाऱ्या सांध्यांना आधार देण्यासाठी, सूज व ताण कमी करण्यासाठी आणि पोश्चर सुधारण्यासाठी क्लिनिकल टेपिंग.",
    "Joint support": "सांध्यांना आधार",
    "Swelling relief": "सूज कमी करणे",
    "Athletic taping": "ॲथलेटिक टेपिंग",
    "Prevention & Wellness": "प्रतिबंध व आरोग्य काळजी",
    "Posture, Ergonomics & Specialized Care": "पोश्चर, एर्गोनॉमिक्स व विशेष सेवा",
    "Practical desk-setup guidance, posture correction drills, electrotherapy support, geriatric balance training, and women’s health physiotherapy designed around how you live and work.": "डेस्क-वर्क मार्गदर्शन, पोश्चर सुधारणा, इलेक्ट्रोथेरपी, ज्येष्ठ नागरिक संतुलन प्रशिक्षण आणि महिला आरोग्य फिजिओथेरपी.",
    "Ergonomics": "एर्गोनॉमिक्स",
    "Electrotherapy": "इलेक्ट्रोथेरपी",
    "Geriatric physio": "ज्येष्ठ नागरिक फिजिओ",
    "Women’s health": "महिला आरोग्य",
    "Conditions": "आजार व त्रास",
    "How It Works": "उपचार प्रक्रिया",
    "Simple steps to start your recovery": "बरे होण्याची सुरुवात — सोप्या ४ पायऱ्या",
    "Reach Out": "संपर्क साधा",
    "Call or message us on WhatsApp to pick a convenient morning or evening slot.": "कॉल किंवा व्हॉट्सॲपवर मेसेज करून सकाळ किंवा संध्याकाळची सोयीची वेळ निवडा.",
    "Full Assessment": "संपूर्ण तपासणी",
    "We review your history, movement patterns, and pinpoint the root cause of pain.": "तुमचा इतिहास आणि हालचाली तपासून वेदनेचे मूळ कारण अचूक शोधले जाते.",
    "Hands-On Session": "प्रत्यक्ष उपचार सत्र",
    "Unhurried 40–60 minute treatment combining manual care, dry needling, or taping.": "मॅन्युअल थेरपी, ड्राय नीडलिंग किंवा टेपिंगसह ४०–६० मिनिटांचे निवांत सत्र.",
    "Lasting Mobility": "कायमची आरामदायी हालचाल",
    "Simple home exercises and progress checks that build strength and prevent flare-ups.": "सोपे घरचे व्यायाम आणि प्रगती तपासणी, जेणेकरून पुन्हा त्रास होणार नाही.",
    "Not sure which session fits you?": "कोणते उपचार योग्य असतील हे सुचत नाही का?",
    "Tell us about your pain or injury — we’ll guide you toward the right assessment plan.": "तुमच्या वेदना किंवा इजेबद्दल आम्हाला सांगा — आम्ही योग्य तपासणी व उपचार सुचवू.",
    "Services · Home Visits": "सेवा · होम व्हिजिट",
    "Home Visit": "होम व्हिजिट",
    "Physiotherapy": "फिजिओथेरपी",
    "Dedicated one-on-one rehabilitation delivered in the comfort of your home when travelling to the clinic isn’t practical after surgery, stroke, or acute injury.": "शस्त्रक्रिया, स्ट्रोक किंवा तीव्र इजेनंतर क्लिनिकला येणे शक्य नसल्यास तुमच्या घरीच वैयक्तिक फिजिओथेरपी सेवा.",
    "Post-surgical recovery (knee, hip, spine, or fracture)": "शस्त्रक्रियेनंतरचे पुनर्वसन (गुडघा, खुबा, मणका किंवा फ्रॅक्चर)",
    "Geriatric balance, strength, and fall-prevention care": "ज्येष्ठ नागरिकांसाठी संतुलन, ताकद आणि पडणे टाळण्याचे प्रशिक्षण",
    "Stroke & neurological mobility support": "स्ट्रोक व न्यूरोलॉजिकल हालचालीसाठी विशेष आधार",
    "Guided daily home-exercise programs for family caregivers": "घरच्यांच्या सोयीसाठी दैनंदिन व्यायामाचे स्पष्ट मार्गदर्शन",
    "Request a Home Visit": "होम व्हिजिट बुक करा",
    "Simple steps to book home care": "होम व्हिजिट बुक करण्याची सोपी पद्धत",
    "Share Your Needs": "गरज सांगा",
    "Call or message us with your diagnosis, location in Kalyan, and preferred time slot.": "तुमचा त्रास, कल्याणमधील पत्ता आणि सोयीची वेळ कॉल किंवा व्हॉट्सॲपवर कळवा.",
    "Schedule a Visit": "वेळ निश्चित करा",
    "We confirm availability and bring portable assessment and exercise essentials to you.": "आम्ही वेळ निश्चित करून आवश्यक तपासणी व व्यायाम साहित्य घेऊन घरी येतो.",
    "One-on-One Therapy": "वैयक्तिक थेरपी",
    "Focused home session combining gentle mobility, pain relief, and strength drills.": "वेदना आराम, हालचाल आणि ताकदीसाठी घरीच काळजीपूर्वक घेतलेले सत्र.",
    "Track Progress": "प्रगतीची नोंद",
    "Clear milestone reviews and transition to clinic sessions once travelling feels comfortable.": "प्रगतीचा आढावा आणि प्रवास सोपा झाल्यावर क्लिनिक सत्रांमध्ये सुरक्षित संक्रमण.",
    "Quick Answers": "झटपट उत्तरे",
    "Home visit FAQs": "होम व्हिजिट प्रश्न",
    "What to expect when our physiotherapists visit you at home in Kalyan (W).": "कल्याण (प.) मध्ये आमचे डॉक्टर घरी येतात तेव्हा काय अपेक्षा करावी.",
    "All FAQs": "सर्व प्रश्न",
    "Which areas do you cover for home visits?": "होम व्हिजिट कोणत्या भागात उपलब्ध आहे?",
    "Home visits are available in Khadakpada and nearby areas of Kalyan (W). Share your location on WhatsApp or call": "खडकपाडा आणि कल्याण (प.) च्या जवळच्या भागात होम व्हिजिट उपलब्ध आहे. तुमचा पत्ता व्हॉट्सॲप करा किंवा कॉल करा",
    "so we can confirm scheduling.": "जेणेकरून आम्ही वेळ निश्चित करू शकू.",
    "How long is a typical home visit session?": "होम व्हिजिट सत्र किती वेळ चालते?",
    "Like our clinic sessions, home visits last around 40–60 minutes depending on your fatigue level, mobility stage, and treatment goals.": "क्लिनिकप्रमाणेच होम व्हिजिट सत्र साधारण ४०–६० मिनिटांचे असते, रुग्णाच्या क्षमतेनुसार.",
    "Should I choose home visits or in-clinic sessions?": "होम व्हिजिट निवडावी की क्लिनिकला यावे?",
    "If travelling is painful or unsafe (right after surgery, stroke, or in frail older adults), start at home. Once you can travel comfortably, clinic sessions give access to our full rehab space and modalities.": "प्रवास त्रासदायक किंवा असुरक्षित असल्यास घरीच सुरू करा. प्रवास सोपा झाल्यावर क्लिनिकमधील संपूर्ण उपकरणांचा लाभ घेता येतो.",
    "Need physiotherapy at home?": "घरी फिजिओथेरपीची गरज आहे का?",
    "Call or message us to check slot availability around Khadakpada & Kalyan (W).": "खडकपाडा व कल्याण (प.) मध्ये वेळ उपलब्धता तपासण्यासाठी कॉल किंवा मेसेज करा.",
    "Stories of Recovery from": "आमच्या रुग्णांचे",
    "Our Patients": "खरे अनुभव",
    "Real feedback shared by patients treated at Meridian Motion — no placeholder names, no inflated numbers.": "मेरिडियन मोशनमध्ये उपचार घेतलेल्या रुग्णांचे खरे अनुभव — कोणतीही खोटी नावे किंवा आकडे नाहीत.",
    "Before Your Visit": "भेटीपूर्वी",
    "Common patient questions": "रुग्णांचे नेहमीचे प्रश्न",
    "Quick answers before you book your first 40–60 minute assessment.": "तुमचे पहिले ४०–६० मिनिटांचे सत्र बुक करण्यापूर्वी उपयुक्त उत्तरे.",
    "What should I expect on my first visit?": "पहिल्या भेटीत काय होते?",
    "Your first visit includes a full physical assessment, a calm conversation about your medical history and daily routine, and a clear treatment plan tailored to the root cause of your pain.": "पहिल्या भेटीत संपूर्ण तपासणी, तुमच्या त्रासाची शांतपणे माहिती आणि वेदनेच्या मूळ कारणावर आधारित स्पष्ट उपचार योजना दिली जाते.",
    "How many sessions will I need?": "मला किती सत्रांची गरज लागेल?",
    "It depends on your specific condition, how long the pain has been present, and how your body responds. After your initial assessment, we share an honest estimate — never unnecessary packages.": "तुमचा त्रास आणि शरीर कसा प्रतिसाद देते यावर सत्र संख्या ठरते. पहिल्या तपासणीनंतर आम्ही प्रामाणिक अंदाज देतो — विनाकारण पॅकेज नाही.",
    "Do I need a doctor’s referral to book?": "बुक करण्यासाठी डॉक्टरांचे रेफरल लागते का?",
    "No, you can consult our physiotherapists directly without a referral. If you have recent X-rays, MRIs, or surgical notes, bringing them along helps us plan faster.": "नाही, तुम्ही थेट आमच्याकडे तपासणी करू शकता. जुने एक्स-रे, एमआरआय किंवा रिपोर्ट असल्यास सोबत आणा.",
    "Ready to start your recovery?": "बरे होण्याची सुरुवात करायची का?",
    "Book a calm 40–60 minute one-on-one assessment at our Khadakpada clinic.": "आमच्या खडकपाडा क्लिनिकमध्ये शांत ४०–६० मिनिटांचे वैयक्तिक तपासणी सत्र बुक करा.",
    "Blog & Guides": "ब्लॉग व मार्गदर्शन",
    "Practical Advice on Pain,": "वेदना, इजा व रिकवरीवर",
    "Injuries & Recovery": "सोपे मार्गदर्शन",
    "Short, clear guides written to help you understand what your body is telling you and when guided physiotherapy makes the difference.": "तुमचे शरीर काय सांगते हे समजून घेण्यासाठी आणि योग्य वेळी फिजिओथेरपी कधी घ्यावी यासाठी सोपे, स्पष्ट लेख.",
    "Mild soreness after a long day often settles with gentle movement and rest. When pain lingers or alters how you move, early assessment prevents a simple mechanical issue from becoming chronic stiffness.": "दिवसभराचा हलका थकवा विश्रांतीने कमी होतो. पण वेदना कायम राहिल्यास वेळेत तपासणी केल्याने दीर्घकाळची दुखणी टळतात.",
    "Pain lasts longer than 7–10 days or keeps returning every week.": "वेदना ७–१० दिवसांपेक्षा जास्त राहणे किंवा दर आठवड्याला परत येणे.",
    "Morning stiffness makes bending, turning your head, or standing straight harder.": "सकाळी वाकताना, मान फिरवताना किंवा सरळ उभे राहताना आखडलेपण जाणवणे.",
    "Tingling, numbness, or radiating discomfort travels into your arm or leg.": "हातात किंवा पायात मुंग्या येणे, बधिरपणा किंवा वेदना पसरणे.",
    "Pain interrupts sleep, desk work, driving, or daily household tasks.": "झोप, ऑफिसचे काम, गाडी चालवणे किंवा घरकामात वेदनेमुळे अडथळा येणे.",
    "You rely on painkillers just to get through normal routines.": "नेहमीची कामे करण्यासाठी सतत वेदनाशामक गोळ्या घ्याव्या लागणे.",
    "A previous strain never fully regained strength or confidence.": "जुन्या इजेनंतर पूर्ण ताकद आणि आत्मविश्वास परत न येणे.",
    "You want a clear diagnosis instead of guessing stretches online.": "ऑनलाइन व्यायाम शोधण्याऐवजी अचूक निदान हवे असणे.",
    "One of the biggest reasons sports injuries repeat is returning the moment pain fades — before joint stability, tendon tolerance, and strength catch up.": "वेदना थांबताच ताकद आणि स्थिरता परत येण्याआधीच खेळायला सुरुवात करणे हे इजा पुन्हा होण्याचे मुख्य कारण आहे.",
    "Calm early swelling while maintaining gentle pain-free range of motion.": "सुरुवातीची सूज कमी करत हळूहळू वेदनामुक्त हालचाल सुरू ठेवणे.",
    "Rebuild single-leg or single-arm control before adding speed or load.": "वेग किंवा वजन वाढवण्याआधी सांध्यांचे नियंत्रण पुन्हा मजबूत करणे.",
    "Pair manual therapy or Kinesio taping with active strength work.": "मॅन्युअल थेरपी किंवा टेपिंगसोबत सक्रिय ताकदीचे व्यायाम जोडणे.",
    "Gradually test cutting, jumping, or overhead reach with zero next-morning flare-ups.": "त्रासाशिवाय टप्प्याटप्प्याने धावणे, उडी मारणे किंवा खेळण्याचा सराव करणे.",
    "Hands-on care relieves tension during your 40–60 minute visit — what locks that progress in is the 10 minutes of targeted movement you repeat between sessions.": "क्लिनिकमध्ये ताण कमी होतो, पण दोन सत्रांमधील १० मिनिटांचा नियमित व्यायाम ही प्रगती कायम टिकवून ठेवतो.",
    "Small, frequent inputs teach your nervous system that pain-free motion is safe.": "रोजच्या छोट्या हालचालींमुळे वेदनामुक्त हालचाल सुरक्षित असल्याचा आत्मविश्वास निर्माण होतो.",
    "3–4 well-chosen exercises beat an overwhelming list you skip after two days.": "लांबलचक यादीपेक्षा अचूक निवडलेले ३–४ नियमित व्यायाम जास्त परिणामकारक ठरतात.",
    "Tracking symptom response lets us progress your rehab faster and more accurately.": "व्यायामानंतरच्या अनुभवाची नोंद ठेवल्याने उपचार अधिक अचूक करता येतात.",
    "Dealing with persistent pain?": "सततच्या वेदनेचा त्रास होतो आहे का?",
    "Get a clear one-on-one assessment instead of guessing which stretch to try next.": "अंदाजाने व्यायाम करण्याऐवजी एकदा स्पष्ट वैयक्तिक तपासणी करून घ्या.",
    "Read FAQs": "नेहमीचे प्रश्न वाचा",
    "FAQs · Patient Guide": "नेहमीचे प्रश्न · रुग्ण मार्गदर्शन",
    "Frequently Asked": "नेहमी विचारले",
    "Questions": "जाणारे प्रश्न",
    "Clear, honest answers on referrals, session counts, home visits, and receipts. Still unsure? Give us a quick call.": "रेफरल, सत्र संख्या, होम व्हिजिट आणि पावत्यांबद्दल स्पष्ट उत्तरे. काही शंका असल्यास थेट कॉल करा.",
    "Do I need a doctor’s referral for physiotherapy?": "फिजिओथेरपीसाठी डॉक्टरांचे रेफरल लागते का?",
    "The number of sessions depends on your specific condition, severity, and how your body responds to treatment. We share a realistic, personalized plan right after your initial assessment.":
      "किती सत्रे लागतील हे तुमचा त्रास, तीव्रता आणि शरीर उपचारांना कसा प्रतिसाद देते यावर अवलंबून असते. पहिल्या तपासणीनंतर आम्ही स्पष्ट आणि वैयक्तिक योजना सांगतो.",
    "No, you do not need a doctor’s referral to see a physiotherapist. However, some insurance providers may ask for one for reimbursement purposes, and bringing any recent scans or reports is always helpful.": "नाही, डॉक्टरांच्या रेफरलची गरज नाही. काही विमा कंपन्यांना क्लेमसाठी रेफरल लागू शकते; जुने रिपोर्ट सोबत आणल्यास तपासणी सोपी होते.",
    "How long does it take to recover?": "बरे व्हायला किती वेळ लागतो?",
    "Recovery time varies by injury, overall health, and consistency with home exercises. We prioritize safe, lasting recovery over quick temporary relief.": "इजेचे स्वरूप, आरोग्य आणि घरच्या व्यायामातील सातत्यानुसार वेळ बदलतो. तात्पुरत्या आरामापेक्षा कायम बरे होण्यावर आम्ही भर देतो.",
    "Can I get physiotherapy at home?": "घरी फिजिओथेरपी सेवा मिळते का?",
    "Yes — we offer home visit physiotherapy in Khadakpada and nearby areas of Kalyan (W), especially for post-surgical, stroke, or geriatric patients who cannot travel easily. Call": "होय — खडकपाडा आणि कल्याण (प.) च्या आसपास होम व्हिजिट फिजिओथेरपी उपलब्ध आहे. उपलब्धतेसाठी कॉल करा",
    "to discuss availability.": "वेळेची चौकशी करण्यासाठी.",
    "What conditions do you treat?": "तुम्ही कोणत्या त्रासांवर उपचार करता?",
    "We treat back and neck pain, sciatica, knee and shoulder pain, frozen shoulder, arthritis, tennis elbow, plantar fasciitis, sports injuries, tension headaches, fracture recovery, post-surgical rehab, and posture or ergonomic concerns.": "पाठ व मानदुखी, सायटिका, गुडघा व खांदेदुखी, फ्रोझन शोल्डर, सांधेवात, टेनिस एल्बो, टाचदुखी, क्रीडा इजा, ताणाची डोकेदुखी, फ्रॅक्चर व शस्त्रक्रियेनंतरचे पुनर्वसन आणि पोश्चर सुधारणा.",
    "Your first 40–60 minute visit covers a thorough physical assessment, discussion of your medical history and daily activity goals, initial hands-on pain relief where appropriate, and a clear recovery plan.": "पहिल्या ४०–६० मिनिटांच्या भेटीत सखोल तपासणी, इतिहास व उद्दिष्टांची चर्चा, आवश्यक प्राथमिक उपचार आणि स्पष्ट योजना दिली जाते.",
    "Is treatment painful or uncomfortable?": "उपचार वेदनादायक असतात का?",
    "Therapy should feel manageable and purposeful. Manual release or dry needling can create brief mild soreness or a muscle twitch, and we always check in and adjust pressure to your comfort level.": "उपचार सहन करण्याजोगे असतात. ड्राय नीडलिंग किंवा मॅन्युअल थेरपीमुळे क्षणिक हलका त्रास वाटू शकतो; आम्ही नेहमी तुमच्या सोयीनुसार दाब बदलतो.",
    "Do you provide receipts for insurance claims?": "विमा क्लेमसाठी पावती मिळते का?",
    "Yes, itemized session receipts and treatment summaries can be provided upon request. Please confirm exact reimbursement requirements with your insurer in advance.": "होय, विनंतीनुसार सत्रांच्या पावत्या आणि उपचाराचा सारांश दिला जातो. कृपया तुमच्या विमा कंपनीच्या अटी आधी तपासून घ्या.",
    "9:00 AM – 1:30 PM & 3:00 PM – 8:00 PM": "सकाळ ९:००–१:३० व संध्याकाळ ३:००–८:००",
    "Khadakpada": "खडकपाडा",
    "Kalyan (W) clinic & home visits": "कल्याण (प.) क्लिनिक व होम व्हिजिट",
    "Still have a question?": "अजून काही प्रश्न आहे का?",
    "Call or message us on WhatsApp and we’ll be glad to guide you.": "कॉल किंवा व्हॉट्सॲपवर मेसेज करा — आम्ही आनंदाने मदत करू.",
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
    "Run by Dr. Rutuja Butala & Dr. Aaditya Shetye, we are a husband-wife team bringing together specializations in musculoskeletal and sports/manual therapy. We provide holistic care from clinical diagnosis to rehabilitation.":
      "डॉ. ऋतुजा और डॉ. आदित्य — हम पति-पत्नी मांसपेशी-जोड़ और स्पोर्ट्स/मैनुअल थेरेपी में विशेषज्ञ सेवा देते हैं। जाँच से पूरी रिकवरी तक देखभाल की जाती है।",
    "Run by Dr. Rutuja Butala & Dr. Aaditya Shetye, we are a husband-and-wife team bringing together specializations in musculoskeletal and sports/manual therapy. We provide holistic care from clinical diagnosis to rehabilitation.":
      "डॉ. ऋतुजा और डॉ. आदित्य — हम पति-पत्नी मांसपेशी-जोड़ और स्पोर्ट्स/मैनुअल थेरेपी में विशेषज्ञ सेवा देते हैं। जाँच से पूरी रिकवरी तक देखभाल की जाती है।",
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
    "Structured care to restore mobility, strength, and daily independence.":
      "मूवमेंट, ताकत और रोज़मर्रा की आत्मनिर्भरता वापस पाने के लिए चरणबद्ध उपचार।",
    "Therapeutic Taping (CKTP)": "थेराप्यूटिक टेपिंग (CKTP)",
    "Targeted kinesio taping to support healing joints and reduce strain.":
      "जोड़ों को सहारा देने और खिंचाव कम करने के लिए किनेसियो टेपिंग।",
    "Joint support and taping techniques to reduce strain and assist healing.":
      "जोड़ों को सहारा देने और खिंचाव कम कर तेज़ रिकवरी के लिए टेपिंग तकनीक।",
    "In-home care after surgery or stroke, plus geriatric balance & recovery.":
      "सर्जरी या स्ट्रोक के बाद घर पर देखभाल, साथ ही बुज़ुर्गों के लिए संतुलन और रिकवरी।",
    "Care at home after surgery, stroke, or mobility challenges.":
      "सर्जरी, स्ट्रोक या चलने-फिरने में परेशानी होने पर घर पर ही इलाज।",

    // Conditions
    "Conditions we treat every day": "जिन तकलीफों का हम रोज़ इलाज करते हैं",
    "Plus electrotherapy, geriatric physio, posture & ergonomics, and women’s health care.":
      "साथ ही इलेक्ट्रोथेरेपी, बुज़ुर्गों के लिए फिजियो, पॉस्चर सुधार और महिला स्वास्थ्य सेवाएँ भी उपलब्ध।",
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
    "2nd Rank · MPT (Musculoskeletal),": "द्वितीय स्थान · MPT (Musculoskeletal),",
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
    "Call Now": "अभी कॉल करें",
    "Kalyan": "कल्याण",
    "Khadakpada": "खड़कपाड़ा",
    "Dombivli": "डोंबिवली",
    "Kalyan West": "कल्याण पश्चिम",
    "Instagram": "इंस्टाग्राम",
    "Location": "पता",
    "306, 3rd Floor, 9 Square Apartment, Sai Chowk, near Khadakpada Circle, Kalyan (W) 421301":
      "306, तीसरी मंज़िल, 9 स्क्वायर अपार्टमेंट, साई चौक, खड़कपाड़ा सर्कल के पास, कल्याण (प.) 421301",

    // Reviews
    "Patient Reviews": "मरीज़ों के अनुभव",
    "What our patients say": "हमारे मरीज़ क्या कहते हैं",
    "Real feedback shared by patients treated at Meridian Motion.":
      "मेरिडियन मोशन में इलाज करा चुके मरीज़ों के असली अनुभव।",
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
    "Morning · 9:00 AM – 1:30 PM": "सुबह · 9:00 – 1:30",
    "Evening · 3:00 PM – 8:00 PM": "शाम · 3:00 – 8:00",
    "Find Us": "पता और संपर्क",
    "© 2026 Meridian Motion — All rights reserved": "© 2026 मेरिडियन मोशन — सर्वाधिकार सुरक्षित",
    "Created by": "निर्माता:",

    // Inner Pages (Full Site Coverage)
    "We’re Here to Support Your": "आपकी रिकवरी के",
    "Recovery": "हर कदम पर हम साथ हैं",
    "A husband-and-wife physiotherapy team in Khadakpada, Kalyan (W) — offering calm, one-on-one sessions focused on the root cause of pain so progress lasts.": "खड़कपाड़ा, कल्याण (प.) स्थित हमारी पति-पत्नी फिजियोथेरेपिस्ट टीम — दर्द की जड़ पर काम करने वाले शांत और व्यक्तिगत सत्र देती है।",
    "Musculoskeletal Rehab": "मांसपेशी व जोड़ रिहैब",
    "Sports & Manual Therapy": "स्पोर्ट्स व मैनुअल थेरेपी",
    "Dry Needling & Taping": "ड्राई नीडलिंग व टेपिंग",
    "Home-Visit Care": "होम विज़िट सेवा",
    "Patients helped across our combined experience": "हमारे संयुक्त अनुभव में लाभान्वित मरीज़",
    "40–60 min": "40–60 मिनट",
    "Dedicated one-to-one therapy sessions": "प्रत्येक मरीज़ के लिए स्वतंत्र व्यक्तिगत सत्र",
    "Mon–Sat": "सोम–शनि",
    "Morning & evening clinic hours": "सुबह व शाम के क्लिनिक समय",
    "Certified specialist physiotherapists": "प्रमाणित विशेषज्ञ फिजियोथेरेपिस्ट",
    "Our Purpose": "हमारा उद्देश्य",
    "Mission & Vision": "मिशन और विज़न",
    "To provide evidence-based, compassionate care combining musculoskeletal and sports physiotherapy with advanced techniques like dry needling and Kinesio taping — guiding patients from accurate clinical diagnosis through active rehabilitation.": "ड्राई नीडलिंग और किनेसियो टेपिंग जैसी आधुनिक तकनीकों के साथ वैज्ञानिक और अपनापन भरी सेवा देकर सही जाँच से सक्रिय रिहैब तक मार्गदर्शन करना।",
    "What Makes Us Different": "हमें क्या खास बनाता है",
    "More than therapy — trust, clarity, and real recovery": "सिर्फ थेरेपी नहीं — भरोसा, स्पष्टता और असली रिकवरी",
    "Certified Specialists": "प्रमाणित विशेषज्ञ",
    "Qualified clinicians holding MPT (Musculoskeletal), CDNT, CKTP, and DTCM credentials with hands-on clinical training.": "MPT (Musculoskeletal), CDNT, CKTP और DTCM डिग्री व प्रत्यक्ष क्लिनिकल अनुभव वाले चिकित्सक।",
    "Personalized Protocols": "व्यक्तिगत उपचार योजना",
    "Individualized assessments, progressive rehab milestones, and treatment plans matched to your daily lifestyle and goals.": "हर मरीज़ की अलग जाँच, चरणबद्ध लक्ष्य और आपकी दिनचर्या के अनुरूप उपचार योजना।",
    "In-Clinic & Home Care": "क्लिनिक व होम विज़िट सेवा",
    "Full clinic sessions at Khadakpada plus home-visit physiotherapy when travelling after surgery or injury isn’t easy.": "खड़कपाड़ा क्लिनिक में सत्रों के साथ-साथ सर्जरी या चोट के बाद घर पर होम विज़िट फिजियोथेरेपी।",
    "Reach out anytime.": "आज ही संपर्क करें।",
    "Schedule your initial 40–60 minute consultation and take the first step toward moving pain-free.": "अपना पहला 40–60 मिनट का सत्र बुक करें और दर्द-मुक्त जीवन की ओर पहला कदम बढ़ाएँ।",
    "How We Can Help You": "आपके दर्द का",
    "Feel Better": "सही और भरोसेमंद इलाज",
    "Evidence-based treatments delivered in calm 40–60 minute one-on-one sessions — tailored to your diagnosis, recovery pace, and daily goals.": "आपकी जाँच, गति और लक्ष्यों के अनुसार शांत 40–60 मिनट के व्यक्तिगत सत्रों में वैज्ञानिक उपचार।",
    "Home Visit Care": "होम विज़िट सेवा",
    "Core Specialty": "मुख्य विशेषज्ञ सेवा",
    "Comprehensive clinical assessment and hands-on treatment aimed at the root cause of neck pain, lower back pain, sciatica, arthritis, and joint stiffness — helping you move comfortably again without relying on quick fixes.": "गर्दन दर्द, कमर दर्द, साइटिका, गठिया और जोड़ों की जकड़न की असली वजह का सटीक इलाज — अस्थायी राहत नहीं, स्थायी सुधार।",
    "Back & neck pain": "कमर व गर्दन दर्द",
    "Joint stiffness": "जोड़ों में जकड़न",
    "Return to Play": "खेल में सुरक्षित वापसी",
    "Targeted soft-tissue mobilization, joint techniques, and progressive strength work for sprains, muscle tears, tendon pain, and overuse injuries so athletes and active adults recover safely and prevent re-injury.": "मोच, मांसपेशी खिंचाव और खिंचाव-जनित चोटों के लिए सुरक्षित रिहैब और स्ट्रेंथ ट्रेनिंग।",
    "Sprains & tears": "मोच व खिंचाव",
    "Knee injuries": "घुटने की चोट",
    "Mobility training": "मोबिलिटी ट्रेनिंग",
    "Certified CDNT & DTCM": "प्रमाणित CDNT व DTCM",
    "Dry Needling & Trigger-Point Release": "ड्राई नीडलिंग व ट्रिगर-पॉइंट रिलीज़",
    "Evidence-based dry needling paired with manual release to deactivate stubborn muscular trigger points, reduce deep tightness, improve local circulation, and restore smoother movement.": "पुरानी मांसपेशी जकड़न और गाँठों को दूर करने, रक्त संचार बढ़ाने और मूवमेंट आसान करने के लिए वैज्ञानिक ड्राई नीडलिंग।",
    "Chronic knots": "पुरानी मांसपेशी गाँठें",
    "Structured Recovery": "चरणबद्ध रिकवरी",
    "Post-Surgical Rehabilitation": "सर्जरी के बाद रिहैब",
    "Step-by-step post-operative protocols after ligament repairs, joint replacements, or fracture fixation — rebuilding range of motion, muscle strength, balance, and everyday confidence at a safe pace.": "लिगामेंट सर्जरी, जॉइंट रिप्लेसमेंट या फ्रैक्चर के बाद सुरक्षित गति से ताकत और आत्मविश्वास वापस लाने वाला रिहैब।",
    "Post-op rehab": "सर्जरी के बाद देखभाल",
    "Strength rebuilding": "ताकत बढ़ाना",
    "Certified CKTP": "प्रमाणित CKTP",
    "Therapeutic Kinesio Taping": "थेराप्यूटिक किनेसियो टेपिंग",
    "Clinical taping applications designed to gently support healing joints, reduce excess strain during movement, calm swelling, and reinforce better posture between therapy visits.": "जोड़ों को सहारा देने, सूजन व खिंचाव कम करने और बेहतर पॉस्चर बनाए रखने के लिए क्लिनिकल टेपिंग।",
    "Joint support": "जोड़ों को सहारा",
    "Swelling relief": "सूजन में राहत",
    "Athletic taping": "एथलेटिक टेपिंग",
    "Prevention & Wellness": "रोकथाम व स्वास्थ्य",
    "Posture, Ergonomics & Specialized Care": "पॉस्चर, एर्गोनॉमिक्स व विशेष सेवाएँ",
    "Practical desk-setup guidance, posture correction drills, electrotherapy support, geriatric balance training, and women’s health physiotherapy designed around how you live and work.": "डेस्क-सेटअप मार्गदर्शन, पॉस्चर सुधार, इलेक्ट्रोथेरेपी, बुज़ुर्गों के लिए संतुलन प्रशिक्षण और महिला स्वास्थ्य फिजियोथेरेपी।",
    "Ergonomics": "एर्गोनॉमिक्स",
    "Electrotherapy": "इलेक्ट्रोथेरेपी",
    "Geriatric physio": "बुज़ुर्गों की फिजियो",
    "Women’s health": "महिला स्वास्थ्य",
    "Conditions": "समस्याएँ",
    "How It Works": "यह कैसे काम करता है",
    "Simple steps to start your recovery": "रिकवरी की शुरुआत — 4 आसान कदम",
    "Reach Out": "संपर्क करें",
    "Call or message us on WhatsApp to pick a convenient morning or evening slot.": "कॉल या व्हाट्सऐप पर मैसेज कर सुबह या शाम का सुविधाजनक समय चुनें।",
    "Full Assessment": "पूरी जाँच",
    "We review your history, movement patterns, and pinpoint the root cause of pain.": "आपके इतिहास और मूवमेंट की जाँच कर दर्द की असली वजह पहचानी जाती है।",
    "Hands-On Session": "प्रत्यक्ष उपचार सत्र",
    "Unhurried 40–60 minute treatment combining manual care, dry needling, or taping.": "मैनुअल थेरेपी, ड्राई नीडलिंग या टेपिंग के साथ 40–60 मिनट का आरामदेह सत्र।",
    "Lasting Mobility": "स्थायी राहत व गतिशीलता",
    "Simple home exercises and progress checks that build strength and prevent flare-ups.": "आसान घरेलू व्यायाम और प्रगति समीक्षा, ताकि दर्द दोबारा न लौटे।",
    "Not sure which session fits you?": "पता नहीं कौन-सा सत्र सही रहेगा?",
    "Tell us about your pain or injury — we’ll guide you toward the right assessment plan.": "अपने दर्द या चोट के बारे में बताएँ — हम सही जाँच और उपचार योजना सुझाएँगे।",
    "Services · Home Visits": "सेवाएँ · होम विज़िट",
    "Home Visit": "होम विज़िट",
    "Physiotherapy": "फिजियोथेरेपी",
    "Dedicated one-on-one rehabilitation delivered in the comfort of your home when travelling to the clinic isn’t practical after surgery, stroke, or acute injury.": "सर्जरी, स्ट्रोक या चोट के बाद क्लिनिक आना संभव न होने पर घर पर ही व्यक्तिगत फिजियोथेरेपी सेवा।",
    "Post-surgical recovery (knee, hip, spine, or fracture)": "सर्जरी के बाद रिकवरी (घुटना, कूल्हा, रीढ़ या फ्रैक्चर)",
    "Geriatric balance, strength, and fall-prevention care": "बुज़ुर्गों के लिए संतुलन, ताकत और गिरने से बचाव प्रशिक्षण",
    "Stroke & neurological mobility support": "स्ट्रोक व न्यूरोलॉजिकल मूवमेंट सहायता",
    "Guided daily home-exercise programs for family caregivers": "परिवार के सदस्यों के लिए दैनिक व्यायाम का सरल मार्गदर्शन",
    "Request a Home Visit": "होम विज़िट बुक करें",
    "Simple steps to book home care": "होम विज़िट बुक करने के आसान कदम",
    "Share Your Needs": "अपनी ज़रूरत बताएँ",
    "Call or message us with your diagnosis, location in Kalyan, and preferred time slot.": "अपनी समस्या, कल्याण में पता और पसंदीदा समय कॉल या व्हाट्सऐप पर बताएँ।",
    "Schedule a Visit": "समय तय करें",
    "We confirm availability and bring portable assessment and exercise essentials to you.": "हम समय तय कर आवश्यक जाँच और व्यायाम उपकरण लेकर आपके घर आते हैं।",
    "One-on-One Therapy": "व्यक्तिगत थेरेपी",
    "Focused home session combining gentle mobility, pain relief, and strength drills.": "दर्द राहत, मूवमेंट और ताकत के लिए घर पर ही केंद्रित सत्र।",
    "Track Progress": "प्रगति पर नज़र",
    "Clear milestone reviews and transition to clinic sessions once travelling feels comfortable.": "प्रगति की समीक्षा और सफ़र आसान होने पर क्लिनिक सत्रों में सुरक्षित बदलाव।",
    "Quick Answers": "तुरंत जवाब",
    "Home visit FAQs": "होम विज़िट सवाल-जवाब",
    "What to expect when our physiotherapists visit you at home in Kalyan (W).": "कल्याण (प.) में घर पर विज़िट के दौरान क्या उम्मीद रखें।",
    "All FAQs": "सभी सवाल",
    "Which areas do you cover for home visits?": "होम विज़िट किन इलाकों में उपलब्ध है?",
    "Home visits are available in Khadakpada and nearby areas of Kalyan (W). Share your location on WhatsApp or call": "खड़कपाड़ा और कल्याण (प.) के नज़दीकी इलाकों में होम विज़िट उपलब्ध है। लोकेशन व्हाट्सऐप करें या कॉल करें",
    "so we can confirm scheduling.": "ताकि हम समय तय कर सकें।",
    "How long is a typical home visit session?": "होम विज़िट सत्र कितना लंबा होता है?",
    "Like our clinic sessions, home visits last around 40–60 minutes depending on your fatigue level, mobility stage, and treatment goals.": "क्लिनिक सत्र की तरह होम विज़िट लगभग 40–60 मिनट की होती है।",
    "Should I choose home visits or in-clinic sessions?": "होम विज़िट चुनें या क्लिनिक आएँ?",
    "If travelling is painful or unsafe (right after surgery, stroke, or in frail older adults), start at home. Once you can travel comfortably, clinic sessions give access to our full rehab space and modalities.": "सफ़र दर्दनाक या असुरक्षित हो तो घर से शुरू करें। आराम से आने-जाने पर क्लिनिक की सभी सुविधाओं का लाभ लें।",
    "Need physiotherapy at home?": "घर पर फिजियोथेरेपी चाहिए?",
    "Call or message us to check slot availability around Khadakpada & Kalyan (W).": "खड़कपाड़ा और कल्याण (प.) में समय जानने के लिए कॉल या मैसेज करें।",
    "Stories of Recovery from": "हमारे मरीज़ों के",
    "Our Patients": "सच्चे अनुभव",
    "Real feedback shared by patients treated at Meridian Motion — no placeholder names, no inflated numbers.": "मेरिडियन मोशन में इलाज करा चुके मरीज़ों के असली अनुभव — कोई नकली नाम या बढ़ा-चढ़ाकर आँकड़े नहीं।",
    "Before Your Visit": "विज़िट से पहले",
    "Common patient questions": "मरीज़ों के आम सवाल",
    "Quick answers before you book your first 40–60 minute assessment.": "अपना पहला 40–60 मिनट का सत्र बुक करने से पहले उपयोगी जवाब।",
    "What should I expect on my first visit?": "पहली विज़िट में क्या होता है?",
    "Your first visit includes a full physical assessment, a calm conversation about your medical history and daily routine, and a clear treatment plan tailored to the root cause of your pain.": "पहली विज़िट में पूरी शारीरिक जाँच, आपके इतिहास व दिनचर्या पर बातचीत और दर्द की जड़ पर आधारित स्पष्ट योजना मिलती है।",
    "How many sessions will I need?": "मुझे कितने सत्रों की ज़रूरत होगी?",
    "It depends on your specific condition, how long the pain has been present, and how your body responds. After your initial assessment, we share an honest estimate — never unnecessary packages.": "यह आपकी स्थिति और शरीर की प्रतिक्रिया पर निर्भर करता है। पहली जाँच के बाद हम ईमानदार अनुमान देते हैं — कोई अनावश्यक पैकेज नहीं।",
    "Do I need a doctor’s referral to book?": "बुकिंग के लिए डॉक्टर का रेफरल चाहिए?",
    "No, you can consult our physiotherapists directly without a referral. If you have recent X-rays, MRIs, or surgical notes, bringing them along helps us plan faster.": "नहीं, आप सीधे परामर्श ले सकते हैं। हालिया एक्स-रे, एमआरआई या रिपोर्ट हों तो साथ ले आएँ।",
    "Ready to start your recovery?": "रिकवरी शुरू करने के लिए तैयार हैं?",
    "Book a calm 40–60 minute one-on-one assessment at our Khadakpada clinic.": "हमारे खड़कपाड़ा क्लिनिक में शांत 40–60 मिनट की व्यक्तिगत जाँच बुक करें।",
    "Blog & Guides": "ब्लॉग व गाइड",
    "Practical Advice on Pain,": "दर्द, चोट व रिकवरी पर",
    "Injuries & Recovery": "आसान मार्गदर्शन",
    "Short, clear guides written to help you understand what your body is telling you and when guided physiotherapy makes the difference.": "आपका शरीर क्या संकेत दे रहा है और कब फिजियोथेरेपी ज़रूरी है — यह समझने के लिए छोटे व स्पष्ट लेख।",
    "Mild soreness after a long day often settles with gentle movement and rest. When pain lingers or alters how you move, early assessment prevents a simple mechanical issue from becoming chronic stiffness.": "दिनभर की हल्की थकान आराम से ठीक हो जाती है। पर दर्द लंबे समय तक रहे तो समय पर जाँच से पुरानी जकड़न बचती है।",
    "Pain lasts longer than 7–10 days or keeps returning every week.": "दर्द 7–10 दिन से ज़्यादा रहे या हर हफ्ते लौटकर आए।",
    "Morning stiffness makes bending, turning your head, or standing straight harder.": "सुबह झुकने, गर्दन मोड़ने या सीधा खड़े होने में जकड़न लगे।",
    "Tingling, numbness, or radiating discomfort travels into your arm or leg.": "हाथ या पैर में झुनझुनी, सुन्नपन या दर्द फैले।",
    "Pain interrupts sleep, desk work, driving, or daily household tasks.": "दर्द से नींद, ऑफिस काम, ड्राइविंग या घर के काम प्रभावित हों।",
    "You rely on painkillers just to get through normal routines.": "आम कामों के लिए बार-बार पेनकिलर लेनी पड़ें।",
    "A previous strain never fully regained strength or confidence.": "पुरानी चोट के बाद ताकत और भरोसा पूरी तरह न लौटे।",
    "You want a clear diagnosis instead of guessing stretches online.": "ऑनलाइन स्ट्रेच आज़माने के बजाय सही निदान चाहिए हो।",
    "One of the biggest reasons sports injuries repeat is returning the moment pain fades — before joint stability, tendon tolerance, and strength catch up.": "दर्द थमते ही ताकत और स्थिरता आने से पहले खेल में लौट जाना चोट दोहराने की सबसे बड़ी वजह है।",
    "Calm early swelling while maintaining gentle pain-free range of motion.": "शुरुआती सूजन कम करते हुए हल्की दर्द-मुक्त हलचल जारी रखें।",
    "Rebuild single-leg or single-arm control before adding speed or load.": "स्पीड या वज़न बढ़ाने से पहले जोड़ों का नियंत्रण मजबूत करें।",
    "Pair manual therapy or Kinesio taping with active strength work.": "मैनुअल थेरेपी या टेपिंग के साथ ताकत वाले व्यायाम जोड़ें।",
    "Gradually test cutting, jumping, or overhead reach with zero next-morning flare-ups.": "बिना दर्द के धीरे-धीरे दौड़ने, कूदने या खेल का अभ्यास करें।",
    "Hands-on care relieves tension during your 40–60 minute visit — what locks that progress in is the 10 minutes of targeted movement you repeat between sessions.": "क्लिनिक सत्र में जकड़न कम होती है, पर दो सत्रों के बीच 10 मिनट का नियमित व्यायाम ही प्रगति को स्थायी बनाता है।",
    "Small, frequent inputs teach your nervous system that pain-free motion is safe.": "रोज़ के छोटे व्यायाम शरीर को दर्द-मुक्त गति का आत्मविश्वास देते हैं।",
    "3–4 well-chosen exercises beat an overwhelming list you skip after two days.": "लंबी सूची से बेहतर हैं सही चुने हुए 3–4 नियमित व्यायाम।",
    "Tracking symptom response lets us progress your rehab faster and more accurately.": "व्यायाम के बाद के असर पर नज़र रखने से रिकवरी तेज़ और सटीक होती है।",
    "Dealing with persistent pain?": "लगातार दर्द से परेशान हैं?",
    "Get a clear one-on-one assessment instead of guessing which stretch to try next.": "अंदाज़े से स्ट्रेच करने के बजाय सही व्यक्तिगत जाँच कराएँ।",
    "Read FAQs": "आम सवाल पढ़ें",
    "FAQs · Patient Guide": "आम सवाल · मरीज़ मार्गदर्शिका",
    "Frequently Asked": "अक्सर पूछे",
    "Questions": "जाने वाले सवाल",
    "Clear, honest answers on referrals, session counts, home visits, and receipts. Still unsure? Give us a quick call.": "रेफरल, सत्र संख्या, होम विज़िट और रसीदों से जुड़े स्पष्ट जवाब। कोई और सवाल हो तो कॉल करें।",
    "Do I need a doctor’s referral for physiotherapy?": "क्या फिजियोथेरेपी के लिए डॉक्टर का रेफरल ज़रूरी है?",
    "The number of sessions depends on your specific condition, severity, and how your body responds to treatment. We share a realistic, personalized plan right after your initial assessment.":
      "कितने सत्र लगेंगे यह आपकी स्थिति, गंभीरता और शरीर की प्रतिक्रिया पर निर्भर करता है। पहली जाँच के बाद हम स्पष्ट और व्यक्तिगत योजना बताते हैं।",
    "No, you do not need a doctor’s referral to see a physiotherapist. However, some insurance providers may ask for one for reimbursement purposes, and bringing any recent scans or reports is always helpful.": "नहीं, डॉक्टर के रेफरल की ज़रूरत नहीं है। कुछ बीमा कंपनियाँ क्लेम के लिए रेफरल माँग सकती हैं; पुरानी रिपोर्ट साथ लाना मददगार होता है।",
    "How long does it take to recover?": "ठीक होने में कितना समय लगता है?",
    "Recovery time varies by injury, overall health, and consistency with home exercises. We prioritize safe, lasting recovery over quick temporary relief.": "चोट के प्रकार, सेहत और घरेलू व्यायाम की नियमितता पर समय निर्भर करता है। हम अस्थायी आराम नहीं, सुरक्षित और स्थायी रिकवरी को प्राथमिकता देते हैं।",
    "Can I get physiotherapy at home?": "क्या घर पर फिजियोथेरेपी मिल सकती है?",
    "Yes — we offer home visit physiotherapy in Khadakpada and nearby areas of Kalyan (W), especially for post-surgical, stroke, or geriatric patients who cannot travel easily. Call": "हाँ — खड़कपाड़ा और कल्याण (प.) के आसपास होम विज़िट उपलब्ध है। समय जानने के लिए कॉल करें",
    "to discuss availability.": "उपलब्धता जानने के लिए।",
    "What conditions do you treat?": "आप किन समस्याओं का इलाज करते हैं?",
    "We treat back and neck pain, sciatica, knee and shoulder pain, frozen shoulder, arthritis, tennis elbow, plantar fasciitis, sports injuries, tension headaches, fracture recovery, post-surgical rehab, and posture or ergonomic concerns.": "कमर व गर्दन दर्द, साइटिका, घुटने व कंधे का दर्द, फ्रोज़न शोल्डर, गठिया, टेनिस एल्बो, एड़ी का दर्द, स्पोर्ट्स इंजरी, तनाव सिरदर्द, फ्रैक्चर व सर्जरी रिहैब और पॉस्चर सुधार।",
    "Your first 40–60 minute visit covers a thorough physical assessment, discussion of your medical history and daily activity goals, initial hands-on pain relief where appropriate, and a clear recovery plan.": "पहली 40–60 मिनट की विज़िट में पूरी जाँच, इतिहास व लक्ष्यों पर चर्चा, आवश्यक प्राथमिक उपचार और स्पष्ट रिकवरी योजना शामिल होती है।",
    "Is treatment painful or uncomfortable?": "क्या इलाज में दर्द होता है?",
    "Therapy should feel manageable and purposeful. Manual release or dry needling can create brief mild soreness or a muscle twitch, and we always check in and adjust pressure to your comfort level.": "थेरेपी सहन करने योग्य होती है। ड्राई नीडलिंग या मैनुअल थेरेपी में हल्का खिंचाव महसूस हो सकता है; हम हमेशा आपके आराम के अनुसार दबाव रखते हैं।",
    "Do you provide receipts for insurance claims?": "क्या बीमा क्लेम के लिए रसीद मिलती है?",
    "Yes, itemized session receipts and treatment summaries can be provided upon request. Please confirm exact reimbursement requirements with your insurer in advance.": "हाँ, अनुरोध पर हर सत्र की रसीद और उपचार सारांश दिया जाता है। कृपया अपनी बीमा कंपनी से पहले शर्तें जाँच लें।",
    "9:00 AM – 1:30 PM & 3:00 PM – 8:00 PM": "सुबह 9:00–1:30 व शाम 3:00–8:00",
    "Khadakpada": "खड़कपाड़ा",
    "Kalyan (W) clinic & home visits": "कल्याण (प.) क्लिनिक व होम विज़िट",
    "Still have a question?": "अभी भी कोई सवाल है?",
    "Call or message us on WhatsApp and we’ll be glad to guide you.": "कॉल या व्हाट्सऐप पर मैसेज करें — हम खुशी से मार्गदर्शन करेंगे।",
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
  document.querySelectorAll("[data-lang-heading]").forEach((el) => {
    el.textContent = target === "en" ? "Language" : "भाषा";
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
      '<svg class="lang-icon" viewBox="0 0 28 24" fill="none" aria-hidden="true">' +
      '<path d="M14.5 9.2h9.2A2.3 2.3 0 0 1 26 11.5v5.6a2.3 2.3 0 0 1-2.3 2.3h-.8V22l-2.6-2.6h-5.8a2.3 2.3 0 0 1-2.3-2.3v-5.6a2.3 2.3 0 0 1 2.3-2.3Z" fill="#233819" />' +
      '<text x="20.4" y="16.9" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="8.2" font-weight="700">A</text>' +
      '<path d="M4.3 2.4h10.2a2.5 2.5 0 0 1 2.5 2.5v6.4a2.5 2.5 0 0 1-2.5 2.5H8.3L5 16.9v-3.1h-.7a2.5 2.5 0 0 1-2.5-2.5V4.9a2.5 2.5 0 0 1 2.5-2.5Z" fill="#5b822d" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" />' +
      '<text x="9.4" y="11" text-anchor="middle" fill="#ffffff" font-family="Noto Sans Devanagari, sans-serif" font-size="8.4" font-weight="700">अ</text>' +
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
      '<div class="lang-mobile-head">' +
      '<svg class="lang-icon" viewBox="0 0 28 24" fill="none" aria-hidden="true">' +
      '<path d="M14.5 9.2h9.2A2.3 2.3 0 0 1 26 11.5v5.6a2.3 2.3 0 0 1-2.3 2.3h-.8V22l-2.6-2.6h-5.8a2.3 2.3 0 0 1-2.3-2.3v-5.6a2.3 2.3 0 0 1 2.3-2.3Z" fill="#233819" />' +
      '<text x="20.4" y="16.9" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="8.2" font-weight="700">A</text>' +
      '<path d="M4.3 2.4h10.2a2.5 2.5 0 0 1 2.5 2.5v6.4a2.5 2.5 0 0 1-2.5 2.5H8.3L5 16.9v-3.1h-.7a2.5 2.5 0 0 1-2.5-2.5V4.9a2.5 2.5 0 0 1 2.5-2.5Z" fill="#5b822d" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" />' +
      '<text x="9.4" y="11" text-anchor="middle" fill="#ffffff" font-family="Noto Sans Devanagari, sans-serif" font-size="8.4" font-weight="700">अ</text>' +
      "</svg>" +
      '<span data-lang-heading>Language</span>' +
      "</div>" +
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
