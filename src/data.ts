/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  LiteratureCard,
  PlatformFeature,
  CultureAsset,
  RoadMapNode,
  ReferenceResource,
  PronunciationItem
} from "./types";

// Literature Cards content
export const SANGAM_LITERATURE: LiteratureCard[] = [
  {
    id: "tolkappiyam",
    title: "தொல்காப்பியம்",
    transliteration: "Tolkāppiyam",
    period: "கி.மு. 3-ஆம் நூற்றாண்டு",
    category: "இலக்கண நூல்",
    iconName: "auto_stories",
    author: "தொல்காப்பியர்",
    description: "தமிழின் மிகத் தொன்மையான எழுத்து, சொல், பொருள் இலக்கணங்களை மிக நேர்த்தியாகவும் அறிவியல் பூர்வமாகவும் விளக்கும் உலகப் புகழ்பெற்ற பேரிலக்கணப் படைப்பு.",
    samplePoem: "எழுத்தெனப் படுபவ\nஅகர முதல்\nனகர இறுவாய் முப்பது என்ப.",
    sampleMeaning: "அகரம் முதல் னகரம் ஈராக உள்ள முப்பதே எழுத்துக்கள் தமிழ் மொழியின் அடிப்படை என்பதாகும்."
  },
  {
    id: "ettutogai",
    title: "எட்டுத்தொகை",
    transliteration: "Eṭṭuttokai",
    period: "கி.மு. 3-ஆம் நூற்றாண்டு - கி.பி. 2-ஆம் நூற்றாண்டு",
    category: "சங்க இலக்கியத் தொகுப்பு",
    iconName: "collections_bookmark",
    author: "பல்வேறு சங்கப் புலவர்கள்",
    description: "அகம் மற்றும் புற வாழ்க்கை நெறிமுறைகளை விரித்துரைக்கும் குறுந்தொகை, நற்றிணை, புறநானூறு உள்ளிட்ட எட்டு உன்னத நூல்களைக் கொண்ட சங்கக் கவிதைத் தொகுதியாகும்.",
    samplePoem: "யாதும் ஊரே யாவரும் கேளிர்;\nதீதும் நன்றும் பிறர்தர வாரா.",
    sampleMeaning: "எல்லா ஊர்களும் எம் ஊரே; மக்கள் அனைவரும் எமது உறவினர்களே; நன்மையும் தீமையும் பிறரால் வருவதில்லை, நம் செயல்களாலேயே வருகின்றன."
  },
  {
    id: "pathupattu",
    title: "பத்துப்பாட்டு",
    transliteration: "Pattupāṭṭu",
    period: "கி.மு. 3-ஆம் நூற்றாண்டு - கி.பி. 2-ஆம் நூற்றாண்டு",
    category: "சங்க இலக்கியத் தொகுதி",
    iconName: "library_books",
    author: "சங்க காலப் புலவர்கள்",
    description: "நீளமான பத்து அகம்புறப் பாடல்களைக் கொண்டு, சங்க காலத் தமிழ் மக்களின் இயற்கை எழில், சமூகச் சூழல் மற்றும் கொடைத் தன்மைகளை நேர்த்தியாகப் படம் பிடித்துக் காட்டும் நூல்.",
    samplePoem: "முந்நீர் வழக்கம் மகடூஉவோடு இல்லை;\nநெறிநீர் வழக்கம் நெறிப்படத் தோன்றும்.",
    sampleMeaning: "கடல்வழிப் பிரயாணம் என்பது பெண்களுக்கு உரியது அல்ல என்று பண்டைத் தமிழர் கடல் கடந்து செல்வதற்கான மரபை விளக்குவது."
  },
  {
    id: "thirukkural",
    title: "திருக்குறள்",
    transliteration: "Tirukkuṟaḷ",
    period: "கி.மு. 31 (சுமார்)",
    category: "உலகப் பொதுமறை",
    iconName: "stars",
    author: "திருவள்ளுவர்",
    description: "அறம், பொருள், இன்பம் ஆகிய மூன்றையும் ஈரடி வெண்பாக்களில் கடந்து நின்ற உலகளாவிய வாழ்வியல் நீதிகளைப் போதிக்கும் உன்னதமான உலகத் திருமுறை நூல்.",
    samplePoem: "அகர முதல எழுத்தெல்லாம் ஆதி\nபகவன் முதற்றே உலகு.",
    sampleMeaning: "எழுத்துக்கள் எல்லாம் அகரத்தை முதலாகக் கொண்டுள்ளன; அதுபோல இந்த உலகம் இறைவனை முதலாகக் கொண்டுள்ளது."
  },
  {
    id: "silappathikaram",
    title: "சிலப்பதிகாரம்",
    transliteration: "Cilappatikāram",
    period: "கி.பி. 2-ஆம் நூற்றாண்டு",
    category: "முத்தமிழ்க் காப்பியம்",
    iconName: "music_note",
    author: "இளங்கோவடிகள்",
    description: "கண்ணகியின் கற்பின் பெருமையையும், கோவலனின் நிலையாமையையும் தமிழ் மூவேந்தர்களின் சிறப்புகளையும் பாடும் இசை, நாடகம், இயல் இணைந்த முதன்மைக் காப்பியமாகும்.",
    samplePoem: "திங்களைப் போற்றுதும் திங்களைப் போற்றுதும்\nஎங்கண் உலகளிக்கும் நீர்மை போல்.",
    sampleMeaning: "உலகினைக் காக்கும் குளிர்ந்த அருளுடைய சந்திரனைப் போல, சோழ மன்னனின் வெண்கொற்றக்குடை திகழ்வதால் திங்களைப் போற்றுவோம்."
  },
  {
    id: "manimegalai",
    title: "மணிமேகலை",
    transliteration: "Maṇimēkalai",
    period: "கி.பி. 2-ஆம் நூற்றாண்டு",
    category: "பௌத்தக் காப்பியம்",
    iconName: "volunteer_activism",
    author: "சீத்தலைச் சாத்தனார்",
    description: "அமுதசுரபி ஏந்தி ஏழை எளியோரின் பசித்துயர் போக்கிய மணிமேகலையின் துறவு வாழ்க்கையையும், அறநெறிக் கருத்துகளையும் அழகிய நடையில் விளக்கும் உன்னதக் காப்பியம்.",
    samplePoem: "உண்டி கொடுத்தோர் உயிர் கொடுத்தோரே\nஉண்டி முதற்றே உணவின் பிண்டம்.",
    sampleMeaning: "பசியால் வாடும் மனிதனுக்கு உணவு அளித்தவர், அவனுக்கு புதிய உயிரை அளித்தவருக்கு இணையானவர் ஆவர்."
  }
];

// Platform Features content
export const PLATFORM_FEATURES: PlatformFeature[] = [
  {
    id: 1,
    title: "செம்மொழி AI",
    badge: "செயற்கை நுண்ணறிவு",
    description: "அதிநவீன குரல் பகுப்பாய்வு தொழில்நுட்பம் மூலம் உங்களது தமிழ் உச்சரிப்பை மில்லி விநாடிகளில் துல்லியமாக ஒப்பிட்டு சரியான வழிகாட்டுதலை வழங்குகிறது.",
    iconName: "psychology",
    glowColor: "shadow-amber-200bg-amber-50"
  },
  {
    id: 2,
    title: "கற்றல் பயணம்",
    badge: "படிநிலை கல்வி",
    description: "ஆரம்பப் பயிற்சிகள் முதல் மேம்பட்ட செவ்வியல் இலக்கிய வாசிப்பு வரை நிலைகளாகப் பிரிக்கப்பட்ட முறைப்படியான கற்றல் கட்டமைப்பு.",
    iconName: "insights",
    glowColor: "shadow-blue-200bg-blue-50"
  },
  {
    id: 3,
    title: "உச்சரிப்பு சவால்கள்",
    badge: "தினசரிப் பயிற்சி",
    description: "ஒவ்வொரு நாளும் புதிய உச்சரிப்பு மற்றும் ஒலிப்பு சவால்களுடன் உங்களை நீங்களே சோதித்து, உங்கள் திறனை நாளுக்கு நாள் மேம்படுத்திக் கொள்ளலாம்.",
    iconName: "workspace_premium",
    glowColor: "shadow-emerald-200bg-emerald-50"
  },
  {
    id: 4,
    title: "வினாடி வினா",
    badge: "சுய மதிப்பீடு",
    description: "குரல் வழி மற்றும் எழுத்து வழி வினாக்கள் மூலம் உங்களது புரிதல் மற்றும் தமிழ் ஒலிப்புத் திறன்களை உடனுக்குடன் சோதித்தறியும் ஊடாடும் தேர்வுகள்.",
    iconName: "quiz",
    glowColor: "shadow-purple-200bg-purple-50"
  },
  {
    id: 5,
    title: "சாதனைப் பதக்கங்கள்",
    badge: "ஊக்கப் பரிசுகள்",
    description: "தொடர் பயிற்சிகளை மேற்கொண்டு அரிய தமிழ் மகுடங்களையும் சாதனைப் பதக்கங்களையும் வென்று, உங்களின் படைப்பாற்றலை வெளிக்கொணருங்கள்.",
    iconName: "emoji_events",
    glowColor: "shadow-orange-200bg-orange-50"
  },
  {
    id: 6,
    title: "முன்னணி பட்டியல்",
    badge: "சமூகப் போட்டி",
    description: "உலகளாவிய தமிழ் ஆர்வலர்களுடன் இணைந்து, நாளாந்தப் பயிற்சியின் மூலம் புள்ளிகளைச் சேர்த்து முதன்மைத் தரவரிசைகளில் இடம் பிடியுங்கள்.",
    iconName: "groups",
    glowColor: "shadow-cyan-200bg-cyan-50"
  }
];

// Roadmap nodes
export const ROADMAP_STEPS: RoadMapNode[] = [
  {
    id: 1,
    title: "உயிரெழுத்துகள்",
    subtitle: "12 எழுத்துகள்",
    description: "அ முதல் ஔ வரையான அடிப்படை உயிரொலிகளின் பிறப்பிடத்தையும், அவற்றின் குறில்-நெடில் பேதங்களையும் கற்றல்.",
    iconName: "text_fields",
    phase: "படிமை 1"
  },
  {
    id: 2,
    title: "மெய்யெழுத்துகள்",
    subtitle: "18 எழுத்துகள்",
    description: "வல்லினம், மெல்லினம், இடையினம் ஆகியவற்றின் ஒலிப்பு முறைகளை வேறுபடுத்தித் துல்லியமாக உச்சரிக்கப் பழகுதல்.",
    iconName: "keyboard_alt",
    phase: "படிமை 2"
  },
  {
    id: 3,
    title: "உயிர்மெய்யெழுத்துகள்",
    subtitle: "216 எழுத்துகள்",
    description: "உயிரும் மெய்யும் கூடிப் பிறக்கும் ஒலிச்சேர்க்கைகளைச் சிதைவின்றி சரளமாக இணைத்து உச்சரிக்கும் நுட்பங்கள்.",
    iconName: "font_download",
    phase: "படிமை 3"
  },
  {
    id: 4,
    title: "சொற்கள்",
    subtitle: "சரள உச்சரிப்பு",
    description: "அன்றாடப் பயன்பாட்டு சொற்கள் மற்றும் கடினமான தமிழ் சொற்களைத் தயக்கமின்றி முழுமையாக ஒலிக்கப் பழகுதல்.",
    iconName: "spellcheck",
    phase: "படிமை 4"
  },
  {
    id: 5,
    title: "வாக்கியங்கள்",
    subtitle: "வெளிப்பாட்டுத் திறன்",
    description: "இயல்பு மாறாத ஏற்ற இறக்கங்களுடன் (சங்க இலக்கியம் மற்றும் உரைநடை) தெளிவான வாக்கியங்களை வாசித்தல்.",
    iconName: "chat_bubble",
    phase: "படிமை 5"
  },
  {
    id: 6,
    title: "தமிழ் நிபுணர்",
    subtitle: "முழுமையான ஆளுமை",
    description: "மிகத் தூய தமிழ் உச்சரிப்பு மற்றும் சங்க இலக்கியச் செய்யுள்களை ராகத்துடன் நயம்பட உரைக்கும் உயர் மரபு நிலை அடைதல்.",
    iconName: "gavel",
    phase: "வெற்றி மகுடம்"
  }
];

// Cultural Cards content
export const CULTURE_ASSETS: CultureAsset[] = [
  {
    id: "temples",
    title: "பாரம்பரிய கோவில்கள்",
    subtitle: "கட்டடக்கலையின் உச்சம்",
    description: "தஞ்சைப் பெரிய கோவில் முதல் மதுரை மீனாட்சி அம்மன் கோவில் வரை வான்முட்டும் கோபுரங்களும், தமிழரின் வான் சாஸ்திரப் பொறியியல் மேன்மையும்.",
    iconName: "temple_hindu",
    badge: "கட்டடக்கலை"
  },
  {
    id: "sangam_era",
    title: "சங்க காலம்",
    subtitle: "நாகரிகத்தின் விடிவெள்ளி",
    description: "கீழடி அகழ்வாராய்ச்சி காட்டும் வைகை நதி நாகரிகத்தின் தொன்மை, எழுத்தறிவு பெற்ற உன்னதச் சமூகம் மற்றும் தமிழரின் நகரக் கட்டமைப்பு.",
    iconName: "history_edu",
    badge: "வரலாறு"
  },
  {
    id: "arts",
    title: "பாரம்பரிய கலைகள்",
    subtitle: "பரதநாட்டியம் & சிலம்பம்",
    description: "உடலையும் மனதையும் ஒருங்கிணைக்கும் பரதநாட்டியம் மற்றும் எதிரிகளை வியக்க வைக்கும் வீர விளையாட்டான தற்காப்புக் கலை சிலம்பாட்டம்.",
    iconName: "cruelty_free",
    badge: "கலைகள்"
  },
  {
    id: "festivals",
    title: "தமிழர் விழாக்கள்",
    subtitle: "தைப்பொங்கல் உழவர் திருநாள்",
    description: "இயற்கைக்கும் கால்நடைகளுக்கும் நன்றி செலுத்தும் வீர தமிழர்களின் ஜல்லிக்கட்டு மாண்பினைப் போற்றி மகிழும் பண்பாட்டுத் திருவிழா.",
    iconName: "workspace_premium",
    badge: "திருவிழா"
  },
  {
    id: "music",
    title: "பாரம்பரிய இசை",
    subtitle: "தமிழ் பண்கள் & பறை",
    description: "உலக மூத்த இசை வடிவமான பழந்தமிழ் யாழ் மற்றும் உணர்ச்சிகளை அதிர வைக்கும் ஆதி முரசான பறை இசையின் அதிர்வுகள்.",
    iconName: "music_note",
    badge: "இசை"
  },
  {
    id: "education",
    title: "தமிழ் கல்வி மரபு",
    subtitle: "ஓலைச்சுவடிகள் முதல் திண்ணை வரை",
    description: "அறநெறிக் கல்வியை எளிய உலகளாவிய பாடல்களாய் தந்த ஒளவையின் ஆத்திசூடி முதல் தற்கால மின்-முறைக் கல்வி வரையுள்ள நீண்ட கல்வி மரபு.",
    iconName: "school",
    badge: "முன்னோடி"
  }
];

// Reference resources
export const REFERENCE_RESOURCES: ReferenceResource[] = [
  {
    id: "project_madurai",
    title: "மதுரைத் திட்டம் (Project Madurai)",
    category: "மின்-இலக்கிய நூலகம்",
    description: "சங்க இலக்கியங்கள் முதல் தற்கால நூல்கள் வரை அனைத்து தமிழ் இலக்கிய ஓலைச்சுவடிகளையும் டிஜிட்டல் வடிவாக்கி இலவசமாக வழங்கும் தன்னார்வ அமைப்பு.",
    linkName: "இணையதளம் செல்ல",
    iconName: "import_contacts"
  },
  {
    id: "tamil_virtual_board",
    title: "தமிழ் இணையக் கல்விக் கழகம்",
    category: "அரசு கல்வி நிறுவனம்",
    description: "உலகளாவிய தமிழ் மொழிக் கல்வி, நூல்கள் மற்றும் அகராதி வளங்களை இணையம் வழி வழங்குவதற்கான தமிழ்நாடு அரசின் முதன்மைத் தளம்.",
    linkName: "வளங்களை ஆராய",
    iconName: "account_balance"
  },
  {
    id: "tamil_wiktionary",
    title: "தமிழ் சொற்பிறப்பியல் அகராதி",
    category: "சொல்வளத் தளம்",
    description: "விக்சனரி வாயிலாக லட்சக்கணக்கான தமிழ் சொற்களின் நேரடிப் பொருள், ஒலிப்பு முறை மற்றும் வேர்ச் சொற்களைக் கண்டறியும் திறந்தவெளி அகராதி.",
    linkName: "சொல்லகராதி காண்க",
    iconName: "translate"
  },
  {
    id: "tamil_digital_library",
    title: "தமிழ் மின்னூலகம்",
    category: "அரிய வரலாற்று ஆவணங்கள்",
    description: "பண்டைய ஓலைச்சுவடிகள், செய்திப் பத்திரிகைகள், அரிய புகைப்படங்கள் மற்றும் பழமையான புத்தகங்களை டிஜிட்டல் முறையில் பாதுகாக்கும் நூலகம்.",
    linkName: "வரலாறு தேட",
    iconName: "auto_stories"
  },
  {
    id: "tamil_university",
    title: "தஞ்சாவூர் தமிழ்ப் பல்கலைக்கழகம்",
    category: "உயர்கல்வி ஆராய்ச்சி",
    description: "தமிழ் மொழி, கலை, கட்டடம் மற்றும் சுவடியியல் ஆராய்ச்சிகளுக்காகத் தஞ்சையில் பிரத்யேகமாக இயங்கும் உலகளாவிய ஆய்வுப் பல்கலைக்கழகம்.",
    linkName: "ஆராய்ச்சிகள் காண்க",
    iconName: "school"
  },
  {
    id: "tn_textbooks",
    title: "தமிழ்நாடு பாடநூல் நிறுவனம்",
    category: "அரசு கல்வி வெளியீடுகள்",
    description: "தேசியத் தரத்திலான மிகச் சிறந்த தமிழ் பள்ளிக் கல்விப் பாடப் புத்தகங்கள் மற்றும் உரை நூல்களை மின்னணு வடிவில் வழங்கும் அதிகாரப்பூர்வத் தளம்.",
    linkName: "பாடநூல்களைப் பெற",
    iconName: "library_add"
  }
];

// Letters dictionary for the interactive widget
export const PRONUNCIATION_DICTIONARY: PronunciationItem[] = [
  {
    id: "zha",
    letter: "ழ",
    ipa: "ɻ (Retroflex Approximant)",
    engMeaning: "Exclusive Tamil retroflex sound. Curved tongue touches the roof-palate.",
    category: "சிறப்பு",
    transliteration: "Ḻa",
    audioGuideText: "நாக்கின் அடியைச் சுருட்டி மேல் அன்னத்தின் நடுப்பகுதியைத் தொட்டு ஒலியெழுப்ப வேண்டும்."
  },
  {
    id: "a",
    letter: "அ",
    ipa: "ʌ (Short central vowel)",
    engMeaning: "Initial natural open vowel corresponding to English 'u' in 'up'.",
    category: "உயிர்",
    transliteration: "A",
    audioGuideText: "வாயைத் திறப்பதன் மூலம் எளிமையாக வெளியேற்றப்படும் குறுகிய உயிர் ஒலி."
  },
  {
    id: "aa",
    letter: "ஆ",
    ipa: "ɑː (Long open back vowel)",
    engMeaning: "Elongated vowel sound like the deep 'a' in English 'father'.",
    category: "உயிர்",
    transliteration: "Ā",
    audioGuideText: "வாயைத் திறந்து, நாக்கின் பின் பகுதியைத் தாழ்த்தி நீண்டதாக ஒலிக்க வேண்டும்."
  },
  {
    id: "la",
    letter: "ள",
    ipa: "ɭ (Retroflex Lateral)",
    engMeaning: "Strong lateral retroflex 'La'. Tongue curves backwards.",
    category: "மெய்",
    transliteration: "Ḷa",
    audioGuideText: "நாக்கின் நுனியை நன்கு மடக்கி மேல் நாக்கின் பின்புறத்தை வருடி ஒலிக்க வேண்டும்."
  },
  {
    id: "ra",
    letter: "ற",
    ipa: "r (Alveolar Trill / Plosive)",
    engMeaning: "Strong trill sound produced behind the upper teeth ridge.",
    category: "மெய்",
    transliteration: "ṟa/Ra",
    audioGuideText: "நாக்கின் நுனியால் மேல்வாணத்தின் முன்பகுதியை வேகமாகத் தட்டி உரசி எழுப்பப்படும் ஒலி."
  },
  {
    id: "tamil_word",
    letter: "தமிழ்",
    ipa: "t̪ɐmɨɻ (Classical Name)",
    engMeaning: "Combines dental 'Ta', short central 'mi' and unique retroflex 'zha'.",
    category: "சொல்",
    transliteration: "Tamizh",
    audioGuideText: "த - பல் இதழ்களின் அணைவு, மி - உதட்டுச் சேர்க்கை, ழ் - அண்ண நாக்கு வளைவு."
  },
  {
    id: "vanakkam",
    letter: "வணக்கம்",
    ipa: "ʋɐɳɐkkɐm (Greeting)",
    engMeaning: "The beautiful Tamil greeting, meaning 'Salutation/Respect'.",
    category: "சொல்",
    transliteration: "Vaṇakkam",
    audioGuideText: "வ - கீழ் உதடு பல்லிணைவு, ண - மூன்று சூழற் சுருக்கம், கம் - இதழ் குவிப்பு."
  },
  {
    id: "semmozhi",
    letter: "செம்மொழி",
    ipa: "s̪emːoɻi (Classical)",
    engMeaning: "Classical language - literal meaning is 'Perfected Language'.",
    category: "சொல்",
    transliteration: "Semmozhi",
    audioGuideText: "செம் - செம்மையான சீரிய வடிவம், மொழி - பேசுவதற்குரிய சிறந்த ஒலி வடிவம்."
  }
];

// Particle floating letters for background (to serve as coordinates or characters)
export const BACKGROUND_FLOATING_LETTERS = [
  { char: "அ", initialX: 5, initialY: 12, size: 48, speed: 8 },
  { char: "ஆ", initialX: 85, initialY: 18, size: 64, speed: 12 },
  { char: "இ", initialX: 72, initialY: 65, size: 52, speed: 10 },
  { char: "ஈ", initialX: 12, initialY: 48, size: 56, speed: 14 },
  { char: "உ", initialX: 42, initialY: 82, size: 40, speed: 9 },
  { char: "ஊ", initialX: 88, initialY: 42, size: 48, speed: 11 },
  { char: "ழ", initialX: 25, initialY: 76, size: 72, speed: 7 },
  { char: "ள", initialX: 62, initialY: 28, size: 60, speed: 13 },
  { char: "ற", initialX: 48, initialY: 55, size: 50, speed: 15 }
];
