// curriculum.js — All 25 levels ported from backend/seed.py
// Content is identical, just JavaScript format

export const CURRICULUM = [
  // ═══ WORLD 1: Vowel Mountain ═══
  {
    id: 1, name: "உயிரெழுத்துக்கள் - பகுதி 1", description: "அடிப்படை உயிர் ஒலிகள் பயிற்சி",
    difficulty: "Beginner", world_number: 1,
    words: [
      { id: 101, level_id: 1, tamil_word: "அம்மா", meaning_en: "Mother", phonetic_hint: "அ - ம் - மா (Short 'A' sound)" },
      { id: 102, level_id: 1, tamil_word: "ஆடு", meaning_en: "Goat", phonetic_hint: "ஆ - டு (Long 'Aa' sound)" },
      { id: 103, level_id: 1, tamil_word: "இலை", meaning_en: "Leaf", phonetic_hint: "இ - லை (Short 'I' sound)" },
      { id: 104, level_id: 1, tamil_word: "ஈ", meaning_en: "Housefly", phonetic_hint: "ஈ (Long 'Ee' sound)" },
      { id: 105, level_id: 1, tamil_word: "உரல்", meaning_en: "Mortar", phonetic_hint: "உ - ர - ல் (Short 'U' sound)" },
      { id: 106, level_id: 1, tamil_word: "ஊசி", meaning_en: "Needle", phonetic_hint: "ஊ - சி (Long 'Oo' sound)" },
    ]
  },
  {
    id: 2, name: "உயிரெழுத்துக்கள் - பகுதி 2", description: "நெடில் மற்றும் பிற உயிர் ஒலிகள்",
    difficulty: "Beginner", world_number: 1,
    words: [
      { id: 201, level_id: 2, tamil_word: "எலி", meaning_en: "Rat", phonetic_hint: "எ - லி (Short 'E' sound)" },
      { id: 202, level_id: 2, tamil_word: "ஏணி", meaning_en: "Ladder", phonetic_hint: "ஏ - ணி (Long 'Ae' sound with retroflex 'Nn')" },
      { id: 203, level_id: 2, tamil_word: "ஐந்து", meaning_en: "Five", phonetic_hint: "ஐ - ந் - து (Diphthong 'Ai' sound)" },
      { id: 204, level_id: 2, tamil_word: "ஒட்டகம்", meaning_en: "Camel", phonetic_hint: "ஒ - ட்ட - க - ம் (Short 'O' sound)" },
      { id: 205, level_id: 2, tamil_word: "ஓடம்", meaning_en: "Boat", phonetic_hint: "ஓ - ட - ம் (Long 'Oh' sound)" },
      { id: 206, level_id: 2, tamil_word: "ஔவை", meaning_en: "Poetess Avvai", phonetic_hint: "ஔ - வை (Diphthong 'Au' sound)" },
    ]
  },
  {
    id: 3, name: "குடும்ப உறவுகள்", description: "குடும்ப உறுப்பினர்களின் பெயர்கள்",
    difficulty: "Beginner", world_number: 1,
    words: [
      { id: 301, level_id: 3, tamil_word: "அப்பா", meaning_en: "Father", phonetic_hint: "அ - ப் - பா" },
      { id: 302, level_id: 3, tamil_word: "அண்ணன்", meaning_en: "Elder Brother", phonetic_hint: "அ - ண் - ண - ன் (Focus on double ண்)" },
      { id: 303, level_id: 3, tamil_word: "அக்கா", meaning_en: "Elder Sister", phonetic_hint: "அ - க் - கா" },
      { id: 304, level_id: 3, tamil_word: "தம்பி", meaning_en: "Younger Brother", phonetic_hint: "த - ம் - பி" },
      { id: 305, level_id: 3, tamil_word: "தங்கை", meaning_en: "Younger Sister", phonetic_hint: "த - ங் - கை" },
    ]
  },
  {
    id: 4, name: "தினசரி உரையாடல்", description: "அடிப்படை நாகரீக வாழ்த்துக்கள்",
    difficulty: "Beginner", world_number: 1,
    words: [
      { id: 401, level_id: 4, tamil_word: "வணக்கம்", meaning_en: "Hello / Greetings", phonetic_hint: "வ - ண - க் - க - ம் (Focus on retroflex 'Nn' in ண)" },
      { id: 402, level_id: 4, tamil_word: "நன்றி", meaning_en: "Thank you", phonetic_hint: "ந - ன் - றி (Focus on alveolar 'R' in றி)" },
      { id: 403, level_id: 4, tamil_word: "வரவேற்கிறேன்", meaning_en: "Welcome", phonetic_hint: "வ - ர - வே - ற் - கி - றே - ன்" },
      { id: 404, level_id: 4, tamil_word: "மகிழ்ச்சி", meaning_en: "Happy / Pleasure", phonetic_hint: "ம - கி - ழ் - ச் - சி (Focus on special 'Zh' in ழ்)" },
    ]
  },
  {
    id: 5, name: "உயிர் மலை பாஸ் சவால்", description: "முதலாவது பாஸ் சவால் - மலை காப்பாளர்",
    difficulty: "Boss", world_number: 1,
    words: [
      { id: 501, level_id: 5, tamil_word: "அணில்", meaning_en: "Squirrel", phonetic_hint: "அ - ணி - ல் (Focus on retroflex 'Nn' in ணி)" },
      { id: 502, level_id: 5, tamil_word: "ஆலமரம்", meaning_en: "Banyan Tree", phonetic_hint: "ஆ - ல - ம - ர - ம்" },
      { id: 503, level_id: 5, tamil_word: "இளநீர்", meaning_en: "Tender Coconut", phonetic_hint: "இ - ள - நீ - ர் (Focus on retroflex 'Ll' in ள)" },
      { id: 504, level_id: 5, tamil_word: "ஊஞ்சல்", meaning_en: "Swing", phonetic_hint: "ஊ - ஞ் - ச - ல்" },
    ]
  },
  // ═══ WORLD 2: Wilds of Nature ═══
  {
    id: 6, name: "விலங்குகள்", description: "வீட்டு மற்றும் காட்டு விலங்குகள்",
    difficulty: "Intermediate", world_number: 2,
    words: [
      { id: 601, level_id: 6, tamil_word: "நாய்", meaning_en: "Dog", phonetic_hint: "நா - ய்" },
      { id: 602, level_id: 6, tamil_word: "பூனை", meaning_en: "Cat", phonetic_hint: "பூ - னை" },
      { id: 603, level_id: 6, tamil_word: "சிங்கம்", meaning_en: "Lion", phonetic_hint: "சி - ங் - க - ம்" },
      { id: 604, level_id: 6, tamil_word: "புலி", meaning_en: "Tiger", phonetic_hint: "பு - லி" },
      { id: 605, level_id: 6, tamil_word: "யானை", meaning_en: "Elephant", phonetic_hint: "யா - னை" },
    ]
  },
  {
    id: 7, name: "பறவைகள்", description: "அழகிய பறவைகளின் பெயர்கள்",
    difficulty: "Intermediate", world_number: 2,
    words: [
      { id: 701, level_id: 7, tamil_word: "கிளி", meaning_en: "Parrot", phonetic_hint: "கி - ளி (Retroflex 'Ll' in ளி)" },
      { id: 702, level_id: 7, tamil_word: "காகம்", meaning_en: "Crow", phonetic_hint: "கா - க - ம்" },
      { id: 703, level_id: 7, tamil_word: "மயில்", meaning_en: "Peacock", phonetic_hint: "ம - யி - ல்" },
      { id: 704, level_id: 7, tamil_word: "குயில்", meaning_en: "Cuckoo", phonetic_hint: "கு - யி - ல்" },
    ]
  },
  {
    id: 8, name: "பழங்கள்", description: "சுவையான பழங்களின் பெயர்கள்",
    difficulty: "Intermediate", world_number: 2,
    words: [
      { id: 801, level_id: 8, tamil_word: "மாம்பழம்", meaning_en: "Mango", phonetic_hint: "மா - ம் - ப - ழ - ம் (Retroflex liquid 'Zh' in ழ)" },
      { id: 802, level_id: 8, tamil_word: "ஆப்பிள்", meaning_en: "Apple", phonetic_hint: "ஆ - ப் - பி - ள் (Focus on retroflex 'Lll' in ள்)" },
      { id: 803, level_id: 8, tamil_word: "வாழைப்பழம்", meaning_en: "Banana", phonetic_hint: "வா - ழை - ப் - ப - ழ - ம் (Double special 'Zh' and 'Lll' sounds)" },
    ]
  },
  {
    id: 9, name: "காய்கறிகள்", description: "தினசரி காய்கறி வகைகள்",
    difficulty: "Intermediate", world_number: 2,
    words: [
      { id: 901, level_id: 9, tamil_word: "கத்தரிக்காய்", meaning_en: "Eggplant", phonetic_hint: "க - த்த - ரி - க் - கா - ய்" },
      { id: 902, level_id: 9, tamil_word: "வெண்டைக்காய்", meaning_en: "Okra", phonetic_hint: "வெ - ண் - டை - க் - கா - ய்" },
      { id: 903, level_id: 9, tamil_word: "தக்காளி", meaning_en: "Tomato", phonetic_hint: "த - க் - கா - ளி (Retroflex 'Ll' in ளி)" },
      { id: 904, level_id: 9, tamil_word: "உருளைக்கிழங்கு", meaning_en: "Potato", phonetic_hint: "உ - ரு - ளை - க் - கி - ழ - ங் - கு" },
    ]
  },
  {
    id: 10, name: "இயற்கை காடு சவால்", description: "இரண்டாவது பாஸ் சவால் - காட்டு பாதுகாவலன்",
    difficulty: "Boss", world_number: 2,
    words: [
      { id: 1001, level_id: 10, tamil_word: "மழை", meaning_en: "Rain", phonetic_hint: "ம - ழை (Focus on retroflex liquid 'Zh' in ழை)" },
      { id: 1002, level_id: 10, tamil_word: "மேகம்", meaning_en: "Cloud", phonetic_hint: "மே - க - ம்" },
      { id: 1003, level_id: 10, tamil_word: "காற்று", meaning_en: "Wind / Air", phonetic_hint: "கா - ற் - று (Alveolar double trill 'Rr' sound)" },
      { id: 1004, level_id: 10, tamil_word: "காடு", meaning_en: "Forest", phonetic_hint: "கா - டு" },
    ]
  },
  // ═══ WORLD 3: City of Knowledge ═══
  {
    id: 11, name: "இயற்கை சூழல்", description: "விண்ணும் மண்ணும் சார்ந்த சொற்கள்",
    difficulty: "Intermediate", world_number: 3,
    words: [
      { id: 1101, level_id: 11, tamil_word: "சூரியன்", meaning_en: "Sun", phonetic_hint: "சூ - ரி - ய - ன்" },
      { id: 1102, level_id: 11, tamil_word: "நிலா", meaning_en: "Moon", phonetic_hint: "நி - லா" },
      { id: 1103, level_id: 11, tamil_word: "நட்சத்திரம்", meaning_en: "Star", phonetic_hint: "ந - ச் - ச - த் - தி - ர - ம்" },
      { id: 1104, level_id: 11, tamil_word: "கடல்", meaning_en: "Sea / Ocean", phonetic_hint: "க - ட - ல்" },
      { id: 1105, level_id: 11, tamil_word: "மலை", meaning_en: "Mountain / Hill", phonetic_hint: "ம - லை" },
    ]
  },
  {
    id: 12, name: "பள்ளி மற்றும் கல்வி", description: "கற்றல் உபகரணங்கள் மற்றும் நிலைகள்",
    difficulty: "Intermediate", world_number: 3,
    words: [
      { id: 1201, level_id: 12, tamil_word: "புத்தகம்", meaning_en: "Book", phonetic_hint: "பு - த்த - க - ம்" },
      { id: 1202, level_id: 12, tamil_word: "பேனா", meaning_en: "Pen", phonetic_hint: "பே - னா" },
      { id: 1203, level_id: 12, tamil_word: "பள்ளி", meaning_en: "School", phonetic_hint: "ப - ள் - ளி (Retroflex 'Ll' in ளி)" },
      { id: 1204, level_id: 12, tamil_word: "ஆசிரியர்", meaning_en: "Teacher", phonetic_hint: "ஆ - சி - ரி - ய - ர்" },
      { id: 1205, level_id: 12, tamil_word: "மாணவன்", meaning_en: "Student (Boy)", phonetic_hint: "மா - ண - வ - ன்" },
    ]
  },
  {
    id: 13, name: "வீட்டுப் பொருட்கள்", description: "வீட்டில் பயன்படுத்தும் முக்கிய பொருட்கள்",
    difficulty: "Intermediate", world_number: 3,
    words: [
      { id: 1301, level_id: 13, tamil_word: "கதவு", meaning_en: "Door", phonetic_hint: "க - த - வு" },
      { id: 1302, level_id: 13, tamil_word: "ஜன்னல்", meaning_en: "Window", phonetic_hint: "ஜ - ன் - ன - ல்" },
      { id: 1303, level_id: 13, tamil_word: "நாற்காலி", meaning_en: "Chair", phonetic_hint: "நா - ற் - கா - லி" },
      { id: 1304, level_id: 13, tamil_word: "மேஜை", meaning_en: "Table", phonetic_hint: "மே - ஜை" },
      { id: 1305, level_id: 13, tamil_word: "விளக்கு", meaning_en: "Lamp", phonetic_hint: "வி - ள - க் - கு" },
    ]
  },
  {
    id: 14, name: "போக்குவரத்து", description: "வாகனங்கள் மற்றும் பயண முறைகள்",
    difficulty: "Intermediate", world_number: 3,
    words: [
      { id: 1401, level_id: 14, tamil_word: "மிதிவண்டி", meaning_en: "Bicycle", phonetic_hint: "மி - தி - வ - ண் - டி" },
      { id: 1402, level_id: 14, tamil_word: "பேருந்து", meaning_en: "Bus", phonetic_hint: "பே - ரு - ந் - து" },
      { id: 1403, level_id: 14, tamil_word: "தொடர்வண்டி", meaning_en: "Train", phonetic_hint: "தொ - ட - ர் - வ - ண் - டி" },
      { id: 1404, level_id: 14, tamil_word: "விமானம்", meaning_en: "Aeroplane", phonetic_hint: "வி - மா - ன - ம்" },
    ]
  },
  {
    id: 15, name: "அறிவு நகர சவால்", description: "மூன்றாவது பாஸ் சவால் - நகர காவலாளி",
    difficulty: "Boss", world_number: 3,
    words: [
      { id: 1501, level_id: 15, tamil_word: "நண்பன்", meaning_en: "Friend", phonetic_hint: "ந - ண் - ப - ன்" },
      { id: 1502, level_id: 15, tamil_word: "உதவி", meaning_en: "Help", phonetic_hint: "உ - த - வி" },
      { id: 1503, level_id: 15, tamil_word: "அன்பு", meaning_en: "Love", phonetic_hint: "அ - ன் - பு" },
      { id: 1504, level_id: 15, tamil_word: "அறிவு", meaning_en: "Wisdom / Knowledge", phonetic_hint: "அ - றி - வு (Retroflex trill R in றி)" },
    ]
  },
  // ═══ WORLD 4: Fortress of Special Sounds ═══
  {
    id: 16, name: "ல, ள, ழ ஒலி வேறுபாடுகள்", description: "மிகவும் சவாலான லகர, ளகர, ழகர ஒலிகள்",
    difficulty: "Advanced", world_number: 4,
    words: [
      { id: 1601, level_id: 16, tamil_word: "வாழை", meaning_en: "Plantain", phonetic_hint: "வா - ழை (Retroflex 'Zh' in ழை)" },
      { id: 1602, level_id: 16, tamil_word: "வளையல்", meaning_en: "Bangle", phonetic_hint: "வ - ளை - ய - ல் (Retroflex 'Ll' in ளை)" },
      { id: 1603, level_id: 16, tamil_word: "வாள்", meaning_en: "Sword", phonetic_hint: "வா - ள் (Retroflex 'Lll' in ள்)" },
      { id: 1604, level_id: 16, tamil_word: "தமிழ்", meaning_en: "Tamil Language", phonetic_hint: "த - மி - ழ் (Focus on special 'Zh' in ழ்)" },
      { id: 1605, level_id: 16, tamil_word: "புகழ்", meaning_en: "Fame / Glory", phonetic_hint: "பு - க - ழ் (Focus on special 'Zh' in ழ்)" },
    ]
  },
  {
    id: 17, name: "ர, ற ஒலி வேறுபாடுகள்", description: "இடையின ரகர, வல்லின றகர வேறுபாடு",
    difficulty: "Advanced", world_number: 4,
    words: [
      { id: 1701, level_id: 17, tamil_word: "மரம்", meaning_en: "Tree", phonetic_hint: "ம - ர - ம் (Alveolar soft R)" },
      { id: 1702, level_id: 17, tamil_word: "அறம்", meaning_en: "Virtue / Righteousness", phonetic_hint: "அ - ற - ம் (Alveolar strong R in ற)" },
      { id: 1703, level_id: 17, tamil_word: "ஏரி", meaning_en: "Lake", phonetic_hint: "ஏ - ரி (Soft R in ரி)" },
      { id: 1704, level_id: 17, tamil_word: "ஏற்று", meaning_en: "Upload / Accept", phonetic_hint: "ஏ - ற் - று (Strong R in ற்)" },
      { id: 1705, level_id: 17, tamil_word: "பறவை", meaning_en: "Bird", phonetic_hint: "ப - ற - வை (Strong trill R in ற)" },
    ]
  },
  {
    id: 18, name: "ந, ண, ன வேறுபாடுகள்", description: "மூன்று நகர ஒலிகளின் தனித்துவப் பயிற்சி",
    difficulty: "Advanced", world_number: 4,
    words: [
      { id: 1801, level_id: 18, tamil_word: "நண்டு", meaning_en: "Crab", phonetic_hint: "ந - ண் - டு (Dental ந and retroflex ண்)" },
      { id: 1802, level_id: 18, tamil_word: "பணம்", meaning_en: "Money", phonetic_hint: "ப - ண - ம் (Retroflex ண)" },
      { id: 1803, level_id: 18, tamil_word: "மான்", meaning_en: "Deer", phonetic_hint: "மா - ன் (Alveolar ன்)" },
      { id: 1804, level_id: 18, tamil_word: "வண்ணம்", meaning_en: "Color", phonetic_hint: "வ - ண் - ண - ம் (Double retroflex ண்)" },
      { id: 1805, level_id: 18, tamil_word: "கண்", meaning_en: "Eye", phonetic_hint: "க - ண் (Focus on retroflex 'Nn' in ண்)" },
    ]
  },
  {
    id: 19, name: "வாக்கியம் வாசித்தல்", description: "முழுமையான சொற்றொடர்களை வாசித்தல்",
    difficulty: "Advanced", world_number: 4,
    words: [
      { id: 1901, level_id: 19, tamil_word: "தமிழ் எங்கள் மொழி", meaning_en: "Tamil is our language", phonetic_hint: "த-மி-ழ் எ-ங்-க-ள் மொ-ழி" },
      { id: 1902, level_id: 19, tamil_word: "யானை பெரிய விலங்கு", meaning_en: "Elephant is a big animal", phonetic_hint: "யா-னை பெ-ரி-ய வி-ல-ங்-கு" },
    ]
  },
  {
    id: 20, name: "கோட்டை ஒலி சவால்", description: "நான்காவது பாஸ் சவால் - கோட்டைத் தலைவன்",
    difficulty: "Boss", world_number: 4,
    words: [
      { id: 2001, level_id: 20, tamil_word: "தமிழ்நாடு", meaning_en: "Tamil Nadu", phonetic_hint: "த-மி-ழ்-நா-டு" },
      { id: 2002, level_id: 20, tamil_word: "வழிகாட்டி", meaning_en: "Guide", phonetic_hint: "வ-ழி-கா-ட்டி (Focus on 'Zh' in ழி)" },
      { id: 2003, level_id: 20, tamil_word: "வெற்றிக்கனி", meaning_en: "Fruit of Success", phonetic_hint: "வெ-ற்-றி-க்-க-னி" },
    ]
  },
  // ═══ WORLD 5: Summit of Mastery ═══
  {
    id: 21, name: "கேட்டுச் சொல்லுதல்", description: "ஒலியைக் கேட்டு அப்படியே திருப்பிச் சொல்லுதல்",
    difficulty: "Advanced", world_number: 5,
    words: [
      { id: 2101, level_id: 21, tamil_word: "அன்பே சிவம்", meaning_en: "Love is God", phonetic_hint: "அ-ன்-பே சி-வ-ம்" },
      { id: 2102, level_id: 21, tamil_word: "வாய்மையே வெல்லும்", meaning_en: "Truth alone triumphs", phonetic_hint: "வா-ய்-மை-யே வெ-ல்-லு-ம்" },
    ]
  },
  {
    id: 22, name: "விரைவு உச்சரிப்பு சவால்", description: "நாநெகிழ் பயிற்சிகள் (Tongue Twisters)",
    difficulty: "Advanced", world_number: 5,
    words: [
      { id: 2201, level_id: 22, tamil_word: "ஒரு நரி கிழ நரி", meaning_en: "One fox is an old fox", phonetic_hint: "ஒ-ரு ந-ரி கி-ழ ந-ரி (Tongue Twister practice)" },
      { id: 2202, level_id: 22, tamil_word: "அலை உருளுது", meaning_en: "Waves are rolling", phonetic_hint: "அ-லை உ-ரு-ளு-து (Rolling tongue practice)" },
    ]
  },
  {
    id: 23, name: "உரையாடல் பயிற்சி", description: "நண்பர்களுக்குள் உரையாடுதல்",
    difficulty: "Advanced", world_number: 5,
    words: [
      { id: 2301, level_id: 23, tamil_word: "நலம் நலமறிய ஆவல்", meaning_en: "I am fine, eager to know your wellness", phonetic_hint: "ந-ல-ம் ந-ல-ம-றி-ய ஆ-வ-ல்" },
      { id: 2302, level_id: 23, tamil_word: "நாளை பள்ளிக்கு வா", meaning_en: "Come to school tomorrow", phonetic_hint: "நா-ளை ப-ள்-ளி-க்-கு வா" },
    ]
  },
  {
    id: 24, name: "இலக்கிய வார்த்தைகள்", description: "சங்க இலக்கிய மற்றும் தூய தமிழ்ச் சொற்கள்",
    difficulty: "Advanced", world_number: 5,
    words: [
      { id: 2401, level_id: 24, tamil_word: "ஞாயிறு", meaning_en: "Sun", phonetic_hint: "ஞா-யி-று (Focus on nasalised 'Nya' in ஞா)" },
      { id: 2402, level_id: 24, tamil_word: "திங்கள்", meaning_en: "Moon / Monday", phonetic_hint: "தி-ங்-க-ள்" },
      { id: 2403, level_id: 24, tamil_word: "ஒளிர்கிறது", meaning_en: "Shining", phonetic_hint: "ஒ-ளி-ர்-கி-ற-து" },
    ]
  },
  {
    id: 25, name: "தமிழ் உச்சரிப்பு நாயகன் சவால்", description: "இறுதி மதிப்பீடு மற்றும் மாஸ்டர் சவால்",
    difficulty: "Boss", world_number: 5,
    words: [
      { id: 2501, level_id: 25, tamil_word: "வாழ்க தமிழ்மொழி", meaning_en: "Long live the Tamil language", phonetic_hint: "வா-ழ்-க த-மி-ழ்-மொ-ழி (Master assessment)" },
    ]
  },
];

// Adaptive drills — words for each special sound
export const DRILLS = {
  'ழ': [
    { id: 8001, level_id: 8, tamil_word: "மாம்பழம்", meaning_en: "Mango", phonetic_hint: "மா - ம் - ப - ழ - ம் (ழ sound)" },
    { id: 8002, level_id: 8, tamil_word: "வாழைப்பழம்", meaning_en: "Banana", phonetic_hint: "வா - ழை - ப் - ப - ழ - ம்" },
    { id: 8003, level_id: 16, tamil_word: "தமிழ்", meaning_en: "Tamil Language", phonetic_hint: "த - மி - ழ்" },
    { id: 8004, level_id: 16, tamil_word: "வாழை", meaning_en: "Plantain", phonetic_hint: "வா - ழை" },
    { id: 8005, level_id: 4, tamil_word: "மகிழ்ச்சி", meaning_en: "Happiness", phonetic_hint: "ம - கி - ழ் - ச் - சி" },
  ],
  'ள': [
    { id: 8011, level_id: 7, tamil_word: "கிளி", meaning_en: "Parrot", phonetic_hint: "கி - ளி (Retroflex Ll)" },
    { id: 8012, level_id: 9, tamil_word: "தக்காளி", meaning_en: "Tomato", phonetic_hint: "த - க் - கா - ளி" },
    { id: 8013, level_id: 8, tamil_word: "ஆப்பிள்", meaning_en: "Apple", phonetic_hint: "ஆ - ப் - பி - ள்" },
    { id: 8014, level_id: 5, tamil_word: "இளநீர்", meaning_en: "Tender Coconut", phonetic_hint: "இ - ள - நீ - ர்" },
    { id: 8015, level_id: 16, tamil_word: "வளையல்", meaning_en: "Bangle", phonetic_hint: "வ - ளை - ய - ல்" },
  ],
  'ற': [
    { id: 8021, level_id: 4, tamil_word: "நன்றி", meaning_en: "Thank you", phonetic_hint: "ந - ன் - றி" },
    { id: 8022, level_id: 17, tamil_word: "அறம்", meaning_en: "Virtue", phonetic_hint: "அ - ற - ம்" },
    { id: 8023, level_id: 17, tamil_word: "ஏற்று", meaning_en: "Accept", phonetic_hint: "ஏ - ற் - று" },
    { id: 8024, level_id: 17, tamil_word: "பறவை", meaning_en: "Bird", phonetic_hint: "ப - ற - வை" },
    { id: 8025, level_id: 10, tamil_word: "காற்று", meaning_en: "Wind", phonetic_hint: "கா - ற் - று" },
  ],
};
