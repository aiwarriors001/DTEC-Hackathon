/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LiteratureCard {
  id: string;
  title: string;          // Tamil title (e.g., "தொல்காப்பியம்")
  transliteration: string; // English phonetics for reference
  period: string;         // e.g., "கி.மு. 3ஆம் நூற்றாண்டு"
  category: string;       // Literature classification
  iconName: string;       // Material Icon Name
  author: string;         // e.g., "தொல்காப்பியர்"
  description: string;    // Brief historical summary in Tamil
  samplePoem: string;     // Short ancient verse / quote
  sampleMeaning: string;  // Simple Tamil explanation of the verse
}

export interface PlatformFeature {
  id: number;
  title: string;       // e.g. "செம்மொழி AI"
  description: string; // Evaluation description in Tamil
  iconName: string;    // Material Icon Name
  badge: string;       // e.g. "செயற்கை நுண்ணறிவு"
  glowColor: string;   // Tailwind glow styles
}

export interface CultureAsset {
  id: string;
  title: string;       // Tamil culture element name
  subtitle: string;    // Transliteration / connection
  description: string; // Brief cultural explanation in Tamil
  iconName: string;    // Material Icon Name
  badge: string;       // Category indicator
}

export interface RoadMapNode {
  id: number;
  title: string;       // Step title (e.g. "உயிரெழுத்துகள்")
  subtitle: string;    // Pronunciation focus (e.g. "12 எழுத்துகள்")
  description: string; // Skill level summary
  iconName: string;    // Node icon
  phase: string;       // Phase tag
}

export interface ReferenceResource {
  id: string;
  title: string;       // Reference source name
  category: string;    // e.g., "மின்-நூலகம்"
  description: string; // Description in Tamil
  linkName: string;    // Display link label
  iconName: string;    // Academic icon
}

export interface PronunciationItem {
  id: string;
  letter: string;           // Target character/word (e.g., "ழ", "தமிழ்")
  ipa: string;              // International Phonetic Alphabet / Sound clue
  engMeaning: string;       // e.g., "Deep retroflex sounds" / English description
  category: "உயிர்" | "மெய்" | "சிறப்பு" | "சொல்";  // Group
  transliteration: string;  // English phonetic spelling
  audioGuideText: string;   // Tip on how to position tongue in Tamil
}
