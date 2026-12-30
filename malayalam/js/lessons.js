(function (global) {
  const L = (ml, say, en, fa) => ({ ml, say, en, fa: fa || "" });

  const COURSE = {
    title: "Thatha Talk",
    subtitle: "A Malayalam speaking adventure",
    guide: { name: "Thatha", emoji: "🦜", blurb: "a chatty Kerala parrot" },
    friend: { name: "Appu", emoji: "🐘", blurb: "a kind baby elephant" },
    worlds: [
      { id: "village", title: "Coconut Village", emoji: "🌴", color: "#0f766e", blurb: "Greet, introduce yourself, talk with family", chapterIds: ["c01", "c02", "c03", "c04", "c05", "r01"] },
      { id: "backwater", title: "Backwater Boat", emoji: "🛶", color: "#0369a1", blurb: "Count, describe, ask for food, share feelings", chapterIds: ["c06", "c07", "c08", "c09", "c10", "r02"] },
      { id: "rainhouse", title: "Rainy House", emoji: "🏠", color: "#7c3aed", blurb: "Body, clothes, weather, and days", chapterIds: ["c11", "c12", "c13", "c14", "r03"] },
      { id: "schoolpath", title: "School Path", emoji: "🎒", color: "#c2410c", blurb: "Routine, school, play, and directions", chapterIds: ["c15", "c16", "c17", "c18", "r04"] },
      { id: "onamtown", title: "Town and Onam", emoji: "🌼", color: "#be123c", blurb: "Shop, ask for help, celebrate, full talks", chapterIds: ["c19", "c20", "c21", "c22", "r05"] },
    ],
    chapters: {},
  };

  function add(chapter) {
    COURSE.chapters[chapter.id] = chapter;
  }

  add({
    id: "c01", worldId: "village", kind: "story", title: "Say hello out loud", minutes: 4,
    sticker: { emoji: "👋", name: "Hello Leaf" },
    lines: [
      L("നമസ്കാരം!", "namaskaaram!", "Hello!", "سلام"),
      L("സുഖമാണോ?", "sukhamaano?", "How are you?", "حالت چطوره؟"),
      L("സുഖം, നന്ദി.", "sukham, nandi.", "I'm fine, thank you.", "خوبم، ممنون"),
      L("അപ്പൂ, വാ!", "Appu, vaa!", "Appu, come!", "اپو، بیا"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "Thatha lands on a palm. At home we don't talk like a textbook. We say namaskaram, then sukhamano?", ml: "നമസ്കാരം!", say: "namaskaaram" },
      { type: "repeat", ...L("നമസ്കാരം!", "namaskaaram!", "Hello!", "سلام") },
      { type: "ask", who: "thatha", prompt: L("സുഖമാണോ?", "sukhamaano?", "How are you?", "حالت چطوره؟"), reply: L("സുഖം, നന്ദി.", "sukham, nandi.", "I'm fine, thank you.", "خوبم، ممنون") },
      { type: "sayline", who: "appu", en: "Appu is waiting at the gate. Call him in the way family does.", line: L("അപ്പൂ, വാ!", "Appu, vaa!", "Appu, come!", "اپو، بیا") },
      { type: "roleplay", title: "Gate hello", turns: [
        { who: "thatha", hear: L("നമസ്കാരം! സുഖമാണോ?", "namaskaaram! sukhamaano?", "Hello! How are you?", "سلام! حالت چطوره؟"), sayBack: L("നമസ്കാരം! സുഖം.", "namaskaaram! sukham.", "Hello! I'm fine.", "سلام! خوبم") },
      ]},
    ],
  });

  add({
    id: "c02", worldId: "village", kind: "story", title: "Tell them your name", minutes: 4,
    sticker: { emoji: "🪪", name: "Name Badge" },
    lines: [
      L("നിന്റെ പേരെന്താ?", "ninte perenthaa?", "What's your name?", "اسمت چیه؟"),
      L("എന്റെ പേര് മായ.", "ente peru Maya.", "My name is Maya.", "اسم من مایا است"),
      L("ഞാൻ അപ്പുവാ.", "njaan Appuvaa.", "I'm Appu.", "من اپو هستم"),
      L("കണ്ടതിൽ സന്തോഷം.", "kandathil santhosham.", "Nice to meet you.", "از دیدنت خوشحالم"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "Appu wants to hear your name the way kids actually say it.", ml: "നിന്റെ പേരെന്താ?", say: "ninte perenthaa?" },
      { type: "repeat", ...L("എന്റെ പേര് മായ.", "ente peru Maya.", "My name is Maya.", "اسم من مایا است") },
      { type: "ask", who: "thatha", prompt: L("നിന്റെ പേരെന്താ?", "ninte perenthaa?", "What's your name?", "اسمت چیه؟"), reply: L("എന്റെ പേര് മായ.", "ente peru Maya.", "My name is Maya. Use your own name!", "اسم من ... است") },
      { type: "buildsay", en: "Build it, then say the whole sentence.", tiles: ["എന്റെ", "പേര്", "മായ", "ആന"], answer: ["എന്റെ", "പേര്", "മായ"], line: L("എന്റെ പേര് മായ.", "ente peru Maya.", "My name is Maya.", "اسم من مایا است") },
      { type: "sayline", who: "appu", en: "Appu says his name. Answer warmly.", line: L("കണ്ടതിൽ സന്തോഷം.", "kandathil santhosham.", "Nice to meet you.", "از دیدنت خوشحالم") },
    ],
  });

  add({
    id: "c03", worldId: "village", kind: "story", title: "Yes, please, thank you", minutes: 4,
    sticker: { emoji: "💛", name: "Kind Heart" },
    lines: [
      L("വേണം.", "venam.", "I want it.", "می‌خواهم"),
      L("മതി, നന്ദി.", "mathi, nandi.", "That's enough, thank you.", "کافی است، ممنون"),
      L("നന്ദി കേട്ടോ.", "nandi ketto.", "Thanks, okay?", "ممنون، باشه؟"),
      L("ക്ഷമിക്കണേ.", "kshamikkaney.", "Sorry.", "ببخشید"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "Appu holds out a mango. At home we say venam or mathi, not a stiff speech.", ml: "മാങ്ങ വേണോ?", say: "maanga veno?" },
      { type: "repeat", ...L("വേണം.", "venam.", "I want it.", "می‌خواهم") },
      { type: "ask", who: "appu", prompt: L("മാങ്ങ വേണോ?", "maanga veno?", "Want a mango?", "انبه می‌خواهی؟"), reply: L("വേണം.", "venam.", "I want it.", "می‌خواهم") },
      { type: "ask", who: "thatha", prompt: L("ഇനിയും വേണോ?", "iniyum veno?", "Want more?", "باز هم می‌خواهی؟"), reply: L("മതി, നന്ദി.", "mathi, nandi.", "That's enough, thank you.", "کافی است، ممنون") },
      { type: "sayline", who: "appu", en: "You bumped Appu's basket. Say sorry the soft way.", line: L("ക്ഷമിക്കണേ. നന്ദി കേട്ടോ.", "kshamikkaney. nandi ketto.", "Sorry. Thanks, okay?", "ببخشید. ممنون") },
    ],
  });

  add({
    id: "c04", worldId: "village", kind: "story", title: "Talk about family", minutes: 5,
    sticker: { emoji: "👨‍👩‍👧", name: "Family Lamp" },
    lines: [
      L("ഇത് എന്റെ അമ്മയാ.", "ithu ente ammayaa.", "This is my mom.", "این مامان منه"),
      L("ഇത് എന്റെ അച്ഛനാ.", "ithu ente achchanaa.", "This is my dad.", "این بابای منه"),
      L("എന്റെ വീട്ടുകാർ ഇവിടെയുണ്ട്.", "ente veettukaar ivideyundu.", "My family is here.", "خانواده من اینجاست"),
      L("അമ്മൂമ്മേ, നമസ്കാരം.", "ammumme, namaskaaram.", "Hello, Grandma.", "سلام مادربزرگ"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "The veranda is full of family. Point and say who is who, the home way.", ml: "ഇത് ആരാ?", say: "ithu aaraa?" },
      { type: "warmup", prompt: "Warm-up: tap Amma", speak: "അമ്മ", options: [
        { pic: "👩", label: "Amma", correct: true }, { pic: "👨", label: "Achchan", correct: false }, { pic: "👵", label: "Ammumma", correct: false },
      ]},
      { type: "repeat", ...L("ഇത് എന്റെ അമ്മയാ.", "ithu ente ammayaa.", "This is my mom.", "این مامان منه") },
      { type: "ask", who: "ammumma", prompt: L("ഇത് ആരാ?", "ithu aaraa?", "Who is this?", "این کیست؟"), reply: L("ഇത് എന്റെ അച്ഛനാ.", "ithu ente achchanaa.", "This is my dad.", "این بابای منه") },
      { type: "roleplay", title: "Grandma visit", turns: [
        { who: "ammumma", hear: L("മോളേ, വാ. കഴിച്ചോ?", "mole, vaa. kazhicho?", "Dear, come. Did you eat?", "عزیزم بیا. غذا خوردی؟"), sayBack: L("അമ്മൂമ്മേ, നമസ്കാരം. കഴിച്ചു.", "ammumme, namaskaaram. kazhichu.", "Hello Grandma. I ate.", "سلام مادربزرگ. خوردم") },
      ]},
      { type: "prompt", who: "thatha", en: "Tell Thatha one home sentence about your family.", model: L("എന്റെ വീട്ടുകാർ ഇവിടെയുണ്ട്.", "ente veettukaar ivideyundu.", "My family is here.", "خانواده من اینجاست") },
    ],
  });

  add({
    id: "c05", worldId: "village", kind: "story", title: "A first little talk", minutes: 5,
    sticker: { emoji: "💬", name: "Talk Bubble" },
    lines: [
      L("പതുക്കെ പറയാമോ?", "pathukke parayaamo?", "Can you say it slowly?", "می‌شود آهسته بگویی؟"),
      L("എനിക്ക് കുറച്ച് മലയാളം പറയാം.", "enikku kurachu malayaalam parayaam.", "I can speak a little Malayalam.", "کمی مالایالم می‌توانم حرف بزنم"),
      L("ശരി, പിന്നെ കാണാം.", "shari, pinne kaanaam.", "Okay, see you later.", "باشه، بعداً می‌بینمت"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "A neighbor talks fast. Ask for slow words, then try again.", ml: "എന്താ വിശേഷം?", say: "enthaa vishesham?" },
      { type: "repeat", ...L("പതുക്കെ പറയാമോ?", "pathukke parayaamo?", "Can you say it slowly?", "می‌شود آهسته بگویی؟") },
      { type: "ask", who: "thatha", prompt: L("മലയാളം പറയാമോ?", "malayaalam parayaamo?", "Can you speak Malayalam?", "می‌توانی مالایالم حرف بزنی؟"), reply: L("എനിക്ക് കുറച്ച് മലയാളം പറയാം.", "enikku kurachu malayaalam parayaam.", "I can speak a little Malayalam.", "کمی مالایالم می‌توانم حرف بزنم") },
      { type: "roleplay", title: "Neighbor chat", turns: [
        { who: "thatha", hear: L("നമസ്കാരം! നിന്റെ പേരെന്താ?", "namaskaaram! ninte perenthaa?", "Hello! What's your name?", "سلام! اسمت چیه؟"), sayBack: L("നമസ്കാരം! എന്റെ പേര് മായ.", "namaskaaram! ente peru Maya.", "Hello! My name is Maya.", "سلام! اسم من مایا است") },
        { who: "thatha", hear: L("കഴിച്ചോ?", "kazhicho?", "Did you eat?", "غذا خوردی؟"), sayBack: L("കഴിച്ചു. ശരി, പിന്നെ കാണാം.", "kazhichu. shari, pinne kaanaam.", "I ate. Okay, see you later.", "خوردم. باشه، بعداً می‌بینمت") },
      ]},
    ],
  });

  add({
    id: "r01", worldId: "village", kind: "review", title: "Village speaking echo", minutes: 4,
    sticker: { emoji: "🌴", name: "Village Star" }, reviewOf: ["c01", "c02", "c03", "c04", "c05"],
    scenes: [{ type: "story", who: "thatha", en: "Echo time. Listen once, then say the line the home way.", ml: "പറ.", say: "para" }],
  });

  add({
    id: "c06", worldId: "backwater", kind: "story", title: "Count and say the number", minutes: 5,
    sticker: { emoji: "🐟", name: "Counting Fish" },
    lines: [
      L("ഒന്ന്, രണ്ട്, മൂന്ന്.", "onnu, randu, moonnu.", "One, two, three.", "یک، دو، سه"),
      L("അഞ്ച് മീനുണ്ട്.", "anchu meenundu.", "There are five fish.", "پنج تا ماهی هست"),
      L("പത്ത് വരെ എണ്ണാം.", "pathu vare ennaam.", "Let's count to ten.", "تا ده بشماریم"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "Fish jump beside the boat. Count them out loud.", ml: "എണ്ണാം!", say: "ennaam!" },
      { type: "repeat", ...L("ഒന്ന്, രണ്ട്, മൂന്ന്.", "onnu, randu, moonnu.", "One, two, three.", "یک، دو، سه") },
      { type: "repeat", ...L("നാല്, അഞ്ച്, ആറ്.", "naalu, anchu, aaru.", "Four, five, six.", "چهار، پنج، شش") },
      { type: "ask", who: "appu", prompt: L("എത്ര മീനുണ്ട്?", "ethra meenundu?", "How many fish?", "چند تا ماهی هست؟"), reply: L("അഞ്ച് മീനുണ്ട്.", "anchu meenundu.", "There are five fish.", "پنج تا ماهی هست") },
      { type: "sayline", who: "thatha", en: "Thatha wants the whole count. Say it to ten.", line: L("ഏഴ്, എട്ട്, ഒമ്പത്, പത്ത്.", "ezhu, ettu, onpathu, pathu.", "Seven, eight, nine, ten.", "هفت، هشت، نه، ده") },
    ],
  });

  add({
    id: "c07", worldId: "backwater", kind: "story", title: "Say the boat colors", minutes: 4,
    sticker: { emoji: "🎨", name: "Rainbow Oar" },
    lines: [
      L("വള്ളം പച്ചയാ.", "vallam pachayaa.", "The boat is green.", "قایق سبز است"),
      L("വെള്ളം നീലയാ.", "vellam neelayaa.", "The water is blue.", "آب آبی است"),
      L("എനിക്ക് മഞ്ഞ ഇഷ്ടാ.", "enikku manja ishtaa.", "I like yellow.", "من زرد را دوست دارم"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "Paint with words. Say the color the way people talk.", ml: "ഏതാ നിറം?", say: "ethaa niram?" },
      { type: "warmup", prompt: "Warm-up: tap green", speak: "പച്ച", options: [
        { pic: "🟢", label: "Green", correct: true }, { pic: "🔴", label: "Red", correct: false }, { pic: "🔵", label: "Blue", correct: false },
      ]},
      { type: "repeat", ...L("വള്ളം പച്ചയാ.", "vallam pachayaa.", "The boat is green.", "قایق سبز است") },
      { type: "ask", who: "appu", prompt: L("വെള്ളം ഏത് നിറമാ?", "vellam ethu niramaa?", "What color is the water?", "آب چه رنگی است؟"), reply: L("വെള്ളം നീലയാ.", "vellam neelayaa.", "The water is blue.", "آب آبی است") },
      { type: "prompt", who: "thatha", en: "Tell Thatha a color you like.", model: L("എനിക്ക് മഞ്ഞ ഇഷ്ടാ.", "enikku manja ishtaa.", "I like yellow.", "من زرد را دوست دارم") },
    ],
  });

  add({
    id: "c08", worldId: "backwater", kind: "story", title: "Name the shore animals", minutes: 4,
    sticker: { emoji: "🦋", name: "Shore Friend" },
    lines: [
      L("ദേ, ഒരു ആന!", "de, oru aana!", "Look, an elephant!", "نگاه کن، یک فیل!"),
      L("അത് ഒരു പൂച്ചയാ.", "athu oru poochayaa.", "That's a cat.", "آن یک گربه است"),
      L("എനിക്ക് തത്തയെ ഇഷ്ടാ.", "enikku thathaye ishtaa.", "I like the parrot.", "من طوطی را دوست دارم"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "Animals peek from the shore. Call them out the home way.", ml: "നോക്ക്!", say: "nokku!" },
      { type: "repeat", ...L("ദേ, ഒരു ആന!", "de, oru aana!", "Look, an elephant!", "نگاه کن، یک فیل!") },
      { type: "ask", who: "thatha", prompt: L("അത് എന്താ?", "athu enthaa?", "What is that?", "آن چیست؟"), reply: L("അത് ഒരു പൂച്ചയാ.", "athu oru poochayaa.", "That's a cat.", "آن یک گربه است") },
      { type: "buildsay", en: "Build the sentence, then say it.", tiles: ["എനിക്ക്", "തത്തയെ", "ഇഷ്ടാ", "മീൻ"], answer: ["എനിക്ക്", "തത്തയെ", "ഇഷ്ടാ"], line: L("എനിക്ക് തത്തയെ ഇഷ്ടാ.", "enikku thathaye ishtaa.", "I like the parrot.", "من طوطی را دوست دارم") },
    ],
  });

  add({
    id: "c09", worldId: "backwater", kind: "story", title: "Ask for lunch", minutes: 4,
    sticker: { emoji: "🍌", name: "Lunch Leaf" },
    lines: [
      L("എനിക്ക് വിശക്കുന്നു.", "enikku vishakkunnu.", "I'm hungry.", "گرسنه‌ام"),
      L("എനിക്ക് വെള്ളം വേണം.", "enikku vellam venam.", "I want water.", "آب می‌خواهم"),
      L("നല്ല രുചിയാ.", "nalla ruchiyaa.", "It's really tasty.", "خیلی خوشمزه است"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "Picnic time. Ask for what you want, then say how it tastes.", ml: "എന്ത് വേണം?", say: "enthu venam?" },
      { type: "repeat", ...L("എനിക്ക് വിശക്കുന്നു.", "enikku vishakkunnu.", "I'm hungry.", "گرسنه‌ام") },
      { type: "ask", who: "appu", prompt: L("എന്ത് വേണം?", "enthu venam?", "What do you want?", "چه می‌خواهی؟"), reply: L("എനിക്ക് വെള്ളം വേണം.", "enikku vellam venam.", "I want water.", "آب می‌خواهم") },
      { type: "prompt", who: "appu", en: "Tell Appu what you ate today. You can use the model, or your real food.", model: L("ഞാൻ പഴം കഴിച്ചു.", "njaan pazham kazhichu.", "I ate a banana.", "من موز خوردم") },
      { type: "sayline", who: "thatha", en: "After the bite, tell Thatha it tastes good.", line: L("നല്ല രുചിയാ. നന്ദി.", "nalla ruchiyaa. nandi.", "It's really tasty. Thanks.", "خیلی خوشمزه است. ممنون") },
    ],
  });

  add({
    id: "c10", worldId: "backwater", kind: "story", title: "Say how you feel", minutes: 4,
    sticker: { emoji: "💖", name: "Feeling Flower" },
    lines: [
      L("എനിക്ക് സന്തോഷായി.", "enikku santhoshaayi.", "I feel happy.", "خوشحال شدم"),
      L("എനിക്ക് ക്ഷീണമുണ്ട്.", "enikku ksheenamundu.", "I'm tired.", "خسته‌ام"),
      L("പേടിക്കണ്ട.", "pedikkanda.", "Don't be scared.", "نترس"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "The boat bumps a log. Say the feeling, don't just point to a face.", ml: "എന്താ പറ്റിയേ?", say: "enthaa pattiye?" },
      { type: "repeat", ...L("എനിക്ക് സന്തോഷായി.", "enikku santhoshaayi.", "I feel happy.", "خوشحال شدم") },
      { type: "ask", who: "thatha", prompt: L("സന്തോഷായോ?", "santhoshaayo?", "Are you happy?", "خوشحالی؟"), reply: L("അതെ, എനിക്ക് സന്തോഷായി.", "athe, enikku santhoshaayi.", "Yes, I feel happy.", "بله، خوشحال شدم") },
      { type: "sayline", who: "appu", en: "Appu looks nervous. Comfort him the home way.", line: L("പേടിക്കണ്ട, അപ്പൂ.", "pedikkanda, Appu.", "Don't be scared, Appu.", "نترس اپو") },
    ],
  });

  add({
    id: "r02", worldId: "backwater", kind: "review", title: "Backwater speak-back", minutes: 4,
    sticker: { emoji: "🛶", name: "Boat Star" }, reviewOf: ["c06", "c07", "c08", "c09", "c10"],
    scenes: [{ type: "story", who: "appu", en: "Speak-back race. Hear the line, then say it.", ml: "പറ.", say: "para" }],
  });

  add({
    id: "c11", worldId: "rainhouse", kind: "story", title: "Say the body song", minutes: 4,
    sticker: { emoji: "🦶", name: "Wiggle Toes" },
    lines: [
      L("ഇത് എന്റെ തലയാ.", "ithu ente thalayaa.", "This is my head.", "این سر منه"),
      L("കൈ പൊക്കാം.", "kai pokkaam.", "Let's raise a hand.", "دست را بالا ببریم"),
      L("വയറ് വേദനിക്കുന്നു.", "vayaru vedanikkunnu.", "My tummy hurts.", "دلم درد می‌کند"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "Rain song inside. Touch and say the body sentence.", ml: "തല തൊട്!", say: "thala thodu!" },
      { type: "repeat", ...L("ഇത് എന്റെ തലയാ.", "ithu ente thalayaa.", "This is my head.", "این سر منه") },
      { type: "ask", who: "appu", prompt: L("ഇത് എന്താ?", "ithu enthaa?", "What is this?", "این چیست؟"), reply: L("ഇത് എന്റെ കൈയാ.", "ithu ente kaiyaa.", "This is my hand.", "این دست منه") },
      { type: "sayline", who: "thatha", en: "If your tummy feels funny, say it clearly.", line: L("വയറ് വേദനിക്കുന്നു.", "vayaru vedanikkunnu.", "My tummy hurts.", "دلم درد می‌کند") },
    ],
  });

  add({
    id: "c12", worldId: "rainhouse", kind: "story", title: "Ask for rain clothes", minutes: 4,
    sticker: { emoji: "👗", name: "Rain Dress" },
    lines: [
      L("എനിക്ക് കുട വേണം.", "enikku kuda venam.", "I need an umbrella.", "چتر می‌خواهم"),
      L("എന്റെ ഉടുപ്പ് നനഞ്ഞു.", "ente uduppu nananju.", "My dress got wet.", "لباسم خیس شد"),
      L("ചെരുപ്പ് ഇടാം.", "cheruppu idaam.", "Let's put on sandals.", "دمپایی بپوشیم"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "Puddle weather. Ask for what you need to go outside.", ml: "പുറത്ത് പോകാമോ?", say: "purathu pokaamo?" },
      { type: "repeat", ...L("എനിക്ക് കുട വേണം.", "enikku kuda venam.", "I need an umbrella.", "چتر می‌خواهم") },
      { type: "ask", who: "thatha", prompt: L("എന്ത് വേണം?", "enthu venam?", "What do you need?", "چه لازم داری؟"), reply: L("എനിക്ക് കുട വേണം.", "enikku kuda venam.", "I need an umbrella.", "چتر می‌خواهم") },
      { type: "buildsay", en: "Build it, then say it.", tiles: ["ചെരുപ്പ്", "ഇടാം", "കുട"], answer: ["ചെരുപ്പ്", "ഇടാം"], line: L("ചെരുപ്പ് ഇടാം.", "cheruppu idaam.", "Let's put on sandals.", "دمپایی بپوشیم") },
    ],
  });

  add({
    id: "c13", worldId: "rainhouse", kind: "story", title: "Talk about the weather", minutes: 4,
    sticker: { emoji: "🌦️", name: "Weather Window" },
    lines: [
      L("മഴ പെയ്യുവാ.", "mazha peyyuvaa.", "It's raining.", "باران می‌بارد"),
      L("ഇന്ന് നല്ല ചൂടാ.", "innu nalla choodaa.", "It's really hot today.", "امروز خیلی گرم است"),
      L("കുട എടുക്ക്.", "kuda edukku.", "Take an umbrella.", "چتر بردار"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "Open the window and say what the sky is doing.", ml: "പുറത്ത് എന്തുണ്ട്?", say: "purathu enthundu?" },
      { type: "repeat", ...L("മഴ പെയ്യുവാ.", "mazha peyyuvaa.", "It's raining.", "باران می‌بارد") },
      { type: "ask", who: "appu", prompt: L("പുറത്ത് എന്തുണ്ട്?", "purathu enthundu?", "What's happening outside?", "بیرون چه خبر است؟"), reply: L("മഴ പെയ്യുവാ.", "mazha peyyuvaa.", "It's raining.", "باران می‌بارد") },
      { type: "sayline", who: "thatha", en: "Tell Appu what to grab before you go out.", line: L("കുട എടുക്ക്.", "kuda edukku.", "Take an umbrella.", "چتر بردار") },
    ],
  });

  add({
    id: "c14", worldId: "rainhouse", kind: "story", title: "Say the day", minutes: 4,
    sticker: { emoji: "📅", name: "Week Wheel" },
    lines: [
      L("ഇന്ന് ഞായറാഴ്ചയാ.", "innu njaayaraazhchayaa.", "Today is Sunday.", "امروز یکشنبه است"),
      L("നാളെ തിങ്കളാഴ്ചയാ.", "naale thinkalaazhchayaa.", "Tomorrow is Monday.", "فردا دوشنبه است"),
      L("ഇന്ന് എന്താ ദിവസം?", "innu enthaa divasam?", "What day is today?", "امروز چه روزی است؟"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "Ammumma's week wheel is spinning. Answer with the day.", ml: "ഇന്ന് എന്താ ദിവസം?", say: "innu enthaa divasam?" },
      { type: "repeat", ...L("ഇന്ന് ഞായറാഴ്ചയാ.", "innu njaayaraazhchayaa.", "Today is Sunday.", "امروز یکشنبه است") },
      { type: "ask", who: "thatha", prompt: L("ഇന്ന് എന്താ ദിവസം?", "innu enthaa divasam?", "What day is today?", "امروز چه روزی است؟"), reply: L("ഇന്ന് ഞായറാഴ്ചയാ.", "innu njaayaraazhchayaa.", "Today is Sunday. Or say the real day!", "امروز یکشنبه است") },
      { type: "sayline", who: "appu", en: "Tell Appu what tomorrow is.", line: L("നാളെ തിങ്കളാഴ്ചയാ.", "naale thinkalaazhchayaa.", "Tomorrow is Monday.", "فردا دوشنبه است") },
    ],
  });

  add({
    id: "r03", worldId: "rainhouse", kind: "review", title: "Rainy house say-along", minutes: 4,
    sticker: { emoji: "🏠", name: "House Star" }, reviewOf: ["c11", "c12", "c13", "c14"],
    scenes: [{ type: "story", who: "thatha", en: "Say-along. The rain keeps the beat. You say the sentence.", ml: "പറ.", say: "para" }],
  });

  add({
    id: "c15", worldId: "schoolpath", kind: "story", title: "Say your morning", minutes: 4,
    sticker: { emoji: "⏰", name: "Morning Clock" },
    lines: [
      L("ഞാൻ രാവിലെ എഴുന്നേറ്റു.", "njaan raavile ezhunnettu.", "I got up in the morning.", "من صبح بیدار شدم"),
      L("ഞാൻ പ്രാതൽ കഴിച്ചു.", "njaan praathal kazhichu.", "I ate breakfast.", "من صبحانه خوردم"),
      L("ഇപ്പോ ഉറങ്ങാൻ നേരായി.", "ippo urangaan neraayi.", "It's time to sleep now.", "حالا وقت خواب است"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "Tell the morning the way family asks.", ml: "രാവിലെ എന്താ ചെയ്തേ?", say: "raavile enthaa cheythe?" },
      { type: "repeat", ...L("ഞാൻ രാവിലെ എഴുന്നേറ്റു.", "njaan raavile ezhunnettu.", "I got up in the morning.", "من صبح بیدار شدم") },
      { type: "ask", who: "thatha", prompt: L("പ്രാതൽ കഴിച്ചോ?", "praathal kazhicho?", "Did you eat breakfast?", "صبحانه خوردی؟"), reply: L("കഴിച്ചു.", "kazhichu.", "I ate.", "خوردم") },
      { type: "prompt", who: "appu", en: "Tell Appu one thing you did this morning.", model: L("ഞാൻ രാവിലെ എഴുന്നേറ്റു.", "njaan raavile ezhunnettu.", "I got up in the morning.", "من صبح بیدار شدم") },
    ],
  });

  add({
    id: "c16", worldId: "schoolpath", kind: "story", title: "Speak at school", minutes: 4,
    sticker: { emoji: "📚", name: "School Badge" },
    lines: [
      L("ഇത് എന്റെ പുസ്തകമാ.", "ithu ente pusthakamaa.", "This is my book.", "این کتاب منه"),
      L("അധ്യാപികേ, ഒന്ന് സഹായിക്കാമോ?", "adhyaapikey, onnu sahaayikkaamo?", "Teacher, can you help me?", "معلم، می‌شود کمک کنید؟"),
      L("എനിക്ക് പള്ളിക്കൂടം ഇഷ്ടാ.", "enikku pallikkoodam ishtaa.", "I like school.", "من مدرسه را دوست دارم"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "School path. Practice the sentences you would actually say.", ml: "പള്ളിക്കൂടത്തിലേക്ക് പോകാം.", say: "pallikkoodathilekku pokaam" },
      { type: "repeat", ...L("ഇത് എന്റെ പുസ്തകമാ.", "ithu ente pusthakamaa.", "This is my book.", "این کتاب منه") },
      { type: "ask", who: "thatha", prompt: L("ഇത് ആരുടെ പുസ്തകമാ?", "ithu aarude pusthakamaa?", "Whose book is this?", "این کتاب کیست؟"), reply: L("ഇത് എന്റെ പുസ്തകമാ.", "ithu ente pusthakamaa.", "This is my book.", "این کتاب منه") },
      { type: "roleplay", title: "Ask the teacher", turns: [
        { who: "thatha", hear: L("എന്താ വേണ്ടത്?", "enthaa vendathu?", "What do you need?", "چه لازم داری؟"), sayBack: L("അധ്യാപികേ, ഒന്ന് സഹായിക്കാമോ?", "adhyaapikey, onnu sahaayikkaamo?", "Teacher, can you help me?", "معلم، می‌شود کمک کنید؟") },
      ]},
    ],
  });

  add({
    id: "c17", worldId: "schoolpath", kind: "story", title: "Invite someone to play", minutes: 4,
    sticker: { emoji: "⚽", name: "Play Ball" },
    lines: [
      L("നമുക്ക് കളിക്കാം.", "namukku kalikkaam.", "Let's play.", "بیا بازی کنیم"),
      L("പന്ത് തരാമോ?", "panthu tharaamo?", "Can you give me the ball?", "می‌شود توپ را بدهی؟"),
      L("വാ, ഒരുമിച്ച് ഓടാം.", "vaa, orumichu odaam.", "Come, let's run together.", "بیا با هم بدویم"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "Play bell! Invite a friend the way kids do.", ml: "കളിക്കാമോ?", say: "kalikkaamo?" },
      { type: "repeat", ...L("നമുക്ക് കളിക്കാം.", "namukku kalikkaam.", "Let's play.", "بیا بازی کنیم") },
      { type: "ask", who: "appu", prompt: L("കളിക്കാമോ?", "kalikkaamo?", "Shall we play?", "بازی کنیم؟"), reply: L("അതെ, നമുക്ക് കളിക്കാം.", "athe, namukku kalikkaam.", "Yes, let's play.", "بله، بیا بازی کنیم") },
      { type: "sayline", who: "thatha", en: "Call a friend over to run.", line: L("വാ, ഒരുമിച്ച് ഓടാം.", "vaa, orumichu odaam.", "Come, let's run together.", "بیا با هم بدویم") },
    ],
  });

  add({
    id: "c18", worldId: "schoolpath", kind: "story", title: "Ask the way", minutes: 4,
    sticker: { emoji: "🧭", name: "Path Compass" },
    lines: [
      L("പള്ളിക്കൂടം എവിടെയാ?", "pallikkoodam evideyaa?", "Where's the school?", "مدرسه کجاست؟"),
      L("ഇടത്തോട്ട് പോ.", "idathottu po.", "Go left.", "به چپ برو"),
      L("നേരെ പോയാൽ മതി.", "nere poyaal mathi.", "Just go straight.", "فقط مستقیم برو"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "The path twists. Ask, then tell someone the way.", ml: "എങ്ങോട്ടാ പോണ്ടേ?", say: "engottaa ponde?" },
      { type: "repeat", ...L("പള്ളിക്കൂടം എവിടെയാ?", "pallikkoodam evideyaa?", "Where's the school?", "مدرسه کجاست؟") },
      { type: "ask", who: "appu", prompt: L("എങ്ങോട്ടാ പോണ്ടേ?", "engottaa ponde?", "Which way should I go?", "از کدام طرف بروم؟"), reply: L("ഇടത്തോട്ട് പോ.", "idathottu po.", "Go left.", "به چپ برو") },
      { type: "roleplay", title: "Help a friend", turns: [
        { who: "appu", hear: L("പള്ളിക്കൂടം എവിടെയാ?", "pallikkoodam evideyaa?", "Where's the school?", "مدرسه کجاست؟"), sayBack: L("നേരെ പോയാൽ മതി.", "nere poyaal mathi.", "Just go straight.", "فقط مستقیم برو") },
      ]},
    ],
  });

  add({
    id: "r04", worldId: "schoolpath", kind: "review", title: "School path speak race", minutes: 4,
    sticker: { emoji: "🎒", name: "Path Star" }, reviewOf: ["c15", "c16", "c17", "c18"],
    scenes: [{ type: "story", who: "appu", en: "Speak race. Hear it, say it, keep moving.", ml: "പറ.", say: "para" }],
  });

  add({
    id: "c19", worldId: "onamtown", kind: "story", title: "Talk at the market", minutes: 5,
    sticker: { emoji: "🛍️", name: "Market Bag" },
    lines: [
      L("ഇത് എത്രയാ?", "ithu ethrayaa?", "How much is this?", "این چند است؟"),
      L("എനിക്ക് ഇത് വേണം.", "enikku ithu venam.", "I want this.", "این را می‌خواهم"),
      L("വേണ്ട, നന്ദി.", "venda, nandi.", "No thanks.", "نمی‌خواهم، ممنون"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "The market is loud. Speak the shop sentences clearly.", ml: "എന്ത് വേണം?", say: "enthu venam?" },
      { type: "repeat", ...L("ഇത് എത്രയാ?", "ithu ethrayaa?", "How much is this?", "این چند است؟") },
      { type: "roleplay", title: "Mango stall", turns: [
        { who: "thatha", hear: L("എന്ത് വേണം?", "enthu venam?", "What do you want?", "چه می‌خواهی؟"), sayBack: L("എനിക്ക് ഇത് വേണം.", "enikku ithu venam.", "I want this.", "این را می‌خواهم") },
        { who: "thatha", hear: L("ഇനിയും വേണോ?", "iniyum veno?", "Want more?", "باز هم می‌خواهی؟"), sayBack: L("വേണ്ട, നന്ദി.", "venda, nandi.", "No thanks.", "نمی‌خواهم، ممنون") },
      ]},
      { type: "ask", who: "appu", prompt: L("വില അറിയണോ?", "vila ariyano?", "Want to know the price?", "می‌خواهی قیمت را بدانی؟"), reply: L("ഇത് എത്രയാ?", "ithu ethrayaa?", "How much is this?", "این چند است؟") },
    ],
  });

  add({
    id: "c20", worldId: "onamtown", kind: "story", title: "Tell the doctor", minutes: 4,
    sticker: { emoji: "🩺", name: "Brave Bandage" },
    lines: [
      L("എനിക്ക് സുഖമില്ല.", "enikku sukhamilla.", "I'm not well.", "حالم خوب نیست"),
      L("തല വേദനിക്കുന്നു.", "thala vedanikkunnu.", "My head hurts.", "سرم درد می‌کند"),
      L("എനിക്ക് മരുന്ന് വേണം.", "enikku marunnu venam.", "I need medicine.", "دارو لازم دارم"),
    ],
    scenes: [
      { type: "story", who: "appu", en: "Appu's tummy feels odd. Practice the sentences you would say.", ml: "എന്താ പറ്റിയേ?", say: "enthaa pattiye?" },
      { type: "repeat", ...L("എനിക്ക് സുഖമില്ല.", "enikku sukhamilla.", "I'm not well.", "حالم خوب نیست") },
      { type: "ask", who: "thatha", prompt: L("എവിടെയാ വേദന?", "evideyaa vedana?", "Where does it hurt?", "کجا درد می‌کند؟"), reply: L("തല വേദനിക്കുന്നു.", "thala vedanikkunnu.", "My head hurts.", "سرم درد می‌کند") },
      { type: "sayline", who: "appu", en: "Ask for medicine in a full sentence.", line: L("എനിക്ക് മരുന്ന് വേണം.", "enikku marunnu venam.", "I need medicine.", "دارو لازم دارم") },
    ],
  });

  add({
    id: "c21", worldId: "onamtown", kind: "story", title: "Speak at Onam", minutes: 5,
    sticker: { emoji: "🌼", name: "Onam Bloom" },
    lines: [
      L("ഓണാശംസകൾ!", "Onashamsakal!", "Happy Onam!", "اونام مبارک"),
      L("പൂക്കളം നല്ല ഭംഗിയാ.", "pookkalam nalla bhangiyaa.", "The flower carpet looks lovely.", "فرش گل قشنگ است"),
      L("എനിക്ക് പായസം വേണം.", "enikku paayasam venam.", "I want payasam.", "پایاسم می‌خواهم"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "Onam morning. Greet people, praise the flowers, ask for the sweet.", ml: "ഓണം ആയല്ലോ!", say: "Onam aayallo!" },
      { type: "repeat", ...L("ഓണാശംസകൾ!", "Onashamsakal!", "Happy Onam!", "اونام مبارک") },
      { type: "ask", who: "ammumma", prompt: L("പൂക്കളം എങ്ങനെയുണ്ട്?", "pookkalam enganeyundu?", "How's the flower carpet?", "فرش گل چطور است؟"), reply: L("പൂക്കളം നല്ല ഭംഗിയാ.", "pookkalam nalla bhangiyaa.", "The flower carpet looks lovely.", "فرش گل قشنگ است") },
      { type: "prompt", who: "appu", en: "Tell Appu which Onam treat you want.", model: L("എനിക്ക് പായസം വേണം.", "enikku paayasam venam.", "I want payasam.", "پایاسم می‌خواهم") },
    ],
  });

  add({
    id: "c22", worldId: "onamtown", kind: "story", title: "Hold a whole conversation", minutes: 5,
    sticker: { emoji: "🎤", name: "Brave Mic" },
    lines: [
      L("നമസ്കാരം, സുഖമാണോ?", "namaskaaram, sukhamaano?", "Hello, how are you?", "سلام، حالت چطوره؟"),
      L("എനിക്ക് സന്തോഷായി.", "enikku santhoshaayi.", "I feel happy.", "خوشحال شدم"),
      L("നന്ദി. പിന്നെ കാണാം.", "nandi. pinne kaanaam.", "Thanks. See you later.", "ممنون. بعداً می‌بینمت"),
    ],
    scenes: [
      { type: "story", who: "thatha", en: "Today you lead the talk. Greet, answer, and say see you later.", ml: "നീ പറ.", say: "nee para" },
      { type: "roleplay", title: "Festival friend", turns: [
        { who: "thatha", hear: L("നമസ്കാരം, സുഖമാണോ?", "namaskaaram, sukhamaano?", "Hello, how are you?", "سلام، حالت چطوره؟"), sayBack: L("സുഖം. നിനക്കോ?", "sukham. ninakko?", "I'm fine. And you?", "خوبم. تو چطور؟") },
        { who: "appu", hear: L("ഓണം ഇഷ്ടായോ?", "Onam ishtaayo?", "Did you like Onam?", "اونام را دوست داشتی؟"), sayBack: L("അതെ, എനിക്ക് സന്തോഷായി.", "athe, enikku santhoshaayi.", "Yes, I feel happy.", "بله، خوشحال شدم") },
        { who: "thatha", hear: L("ശരി, പിന്നെ കാണാം.", "shari, pinne kaanaam.", "Okay, see you later.", "باشه، بعداً می‌بینمت"), sayBack: L("നന്ദി. പിന്നെ കാണാം.", "nandi. pinne kaanaam.", "Thanks. See you later.", "ممنون. بعداً می‌بینمت") },
      ]},
      { type: "prompt", who: "appu", en: "Tell Appu one happy thing from the adventure.", model: L("എനിക്ക് സന്തോഷായി.", "enikku santhoshaayi.", "I feel happy.", "خوشحال شدم") },
    ],
  });

  add({
    id: "r05", worldId: "onamtown", kind: "review", title: "Onam speaking finale", minutes: 5,
    sticker: { emoji: "🏆", name: "Festival Trophy" }, reviewOf: ["c19", "c20", "c21", "c22", "c01", "c09"],
    scenes: [{ type: "story", who: "thatha", en: "Finale. Say the lines as if the whole family is listening.", ml: "പറ.", say: "para" }],
  });

  COURSE.order = COURSE.worlds.flatMap((world) => world.chapterIds);
  COURSE.storyCount = COURSE.order.filter((id) => COURSE.chapters[id].kind === "story").length;
  global.MALAYALAM_COURSE = COURSE;
})(window);
