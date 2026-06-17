// avatarShop.js — 4 avatars ported from backend/seed.py

export const AVATARS = [
  {
    id: 1,
    name: "மாணவன்",
    asset_name: "student_boy",
    description: "அன்பான பள்ளி மாணவன்",
    cost_coins: 0,
    img: "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Boy/Default/3D/boy_3d_default.png",
  },
  {
    id: 2,
    name: "மாணவி",
    asset_name: "student_girl",
    description: "அன்பான பள்ளி மாணவி",
    cost_coins: 0,
    img: "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Girl/Default/3D/girl_3d_default.png",
  },
  {
    id: 3,
    name: "ஆராய்ச்சியாளர்",
    asset_name: "explorer",
    description: "தமிழ் மொழி ஆராய்ச்சியாளர்",
    cost_coins: 150,
    img: "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Detective/Default/3D/detective_3d_default.png",
  },
  {
    id: 4,
    name: "வீரர்",
    asset_name: "warrior",
    description: "கோட்டை ஒலி காப்பாளர்",
    cost_coins: 250,
    img: "https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets/Ninja/Default/3D/ninja_3d_default.png",
  },
];

export const BADGES = [
  { key: "first_word",         name: "முதல் வார்த்தை 🏆",           icon: "🥇", description: "முதல் வார்த்தையைச் சரியாக உச்சரித்துள்ளார்" },
  { key: "hundred_correct",    name: "100 சரியான உச்சரிப்புகள் 🏆", icon: "💯", description: "100 சொற்களைச் சரியாக உச்சரித்துள்ளார்" },
  { key: "seven_day_streak",   name: "7 நாள் தொடர் 🏆",             icon: "🔥", description: "தொடர்ந்து 7 நாட்கள் பயிற்சி செய்துள்ளார்" },
  { key: "tamil_researcher",   name: "தமிழ் ஆராய்ச்சியாளர் 🏆",    icon: "🔬", description: "அடிப்படை மற்றும் தினசரி சொற்கள் அனைத்தையும் முடித்துள்ளார்" },
  { key: "pronunciation_expert",name: "தமிழ் உச்சரிப்பு நிபுணர் 🏆",icon: "⭐", description: "சிறப்பு உச்சரிப்புப் பயிற்சிகள் அனைத்தையும் முடித்துள்ளார்" },
];

export const getAvatarImg = (assetName) => {
  const av = AVATARS.find(a => a.asset_name === assetName);
  return av ? av.img : AVATARS[0].img;
};
