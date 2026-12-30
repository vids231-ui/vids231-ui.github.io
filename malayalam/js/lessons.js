(function (global) {
  const W = (ml, say, en, pic, fa) => ({ ml, say, en, pic, fa: fa || "" });

  const COURSE = {
    title: "Thatha Talk",
    subtitle: "A Malayalam speaking adventure",
    guide: { name: "Thatha", emoji: "🦜", blurb: "a chatty Kerala parrot" },
    friend: { name: "Appu", emoji: "🐘", blurb: "a kind baby elephant" },
    worlds: [
      {
        id: "village",
        title: "Coconut Village",
        emoji: "🌴",
        color: "#0f766e",
        blurb: "Hello, names, family, and first talks",
        chapterIds: ["c01", "c02", "c03", "c04", "c05", "r01"],
      },
      {
        id: "backwater",
        title: "Backwater Boat",
        emoji: "🛶",
        color: "#0369a1",
        blurb: "Numbers, colors, animals, food, feelings",
        chapterIds: ["c06", "c07", "c08", "c09", "c10", "r02"],
      },
      {
        id: "rainhouse",
        title: "Rainy House",
        emoji: "🏠",
        color: "#7c3aed",
        blurb: "Body, clothes, weather, and days",
        chapterIds: ["c11", "c12", "c13", "c14", "r03"],
      },
      {
        id: "schoolpath",
        title: "School Path",
        emoji: "🎒",
        color: "#c2410c",
        blurb: "Time, school, play, and directions",
        chapterIds: ["c15", "c16", "c17", "c18", "r04"],
      },
      {
        id: "onamtown",
        title: "Town and Onam",
        emoji: "🌼",
        color: "#be123c",
        blurb: "Market, doctor, festival, big talks",
        chapterIds: ["c19", "c20", "c21", "c22", "r05"],
      },
    ],
    chapters: {},
  };

  function add(chapter) {
    COURSE.chapters[chapter.id] = chapter;
  }

  add({
    id: "c01",
    worldId: "village",
    kind: "story",
    title: "Hello, Thatha!",
    minutes: 4,
    sticker: { emoji: "👋", name: "Hello Leaf" },
    words: [
      W("നമസ്കാരം", "namaskaaram", "Hello", "🙏", "سلام"),
      W("സുഖമാണോ?", "sukhamaano?", "How are you?", "😊", "حالت چطوره؟"),
      W("സുഖം", "sukham", "I'm fine", "😄", "خوبم"),
      W("സ്വാഗതം", "swaagatham", "Welcome", "🏡", "خوش آمدی"),
    ],
    story: [
      { who: "thatha", en: "A green parrot lands on a coconut palm. Squawk! I am Thatha. Welcome to our Kerala village!", ml: "സ്വാഗതം!", say: "swaagatham" },
      { who: "appu", en: "Appu the elephant waves his trunk. In our village we greet friends with a warm namaskaaram.", ml: "നമസ്കാരം!", say: "namaskaaram" },
    ],
    choice: {
      prompt: "How do you want to greet Thatha?",
      options: [
        { emoji: "🙏", label: "Namaskaaram!", reply: "Thatha flaps happily. Perfect hello!" },
        { emoji: "😄", label: "A big smile and hello", reply: "Thatha giggles. Smiles work in every language!" },
      ],
    },
    phrase: { tiles: ["നമസ്കാരം", "നന്ദി", "ഇല്ല"], answer: ["നമസ്കാരം"], say: "namaskaaram", en: "Hello" },
    speak: { ml: "നമസ്കാരം", say: "namaskaaram", en: "Hello" },
  });

  add({
    id: "c02",
    worldId: "village",
    kind: "story",
    title: "My name is…",
    minutes: 4,
    sticker: { emoji: "🪪", name: "Name Badge" },
    words: [
      W("എന്റെ പേര്", "ente peru", "My name is", "🧒", "اسم من"),
      W("നിന്റെ പേര് എന്താ?", "ninte peru enthaa?", "What's your name?", "❓", "اسمت چیه؟"),
      W("ഞാൻ", "njaan", "I / me", "🙋", "من"),
      W("ശരി", "shari", "Okay", "👍", "باشه"),
    ],
    story: [
      { who: "thatha", en: "Thatha tilts her head. Friends share names. Listen: ente peru Thatha!", ml: "എന്റെ പേര് തത്ത!", say: "ente peru Thatha" },
      { who: "appu", en: "Appu trumpets softly. Njaan Appu! Now it is your turn to say your name.", ml: "ഞാൻ അപ്പു!", say: "njaan Appu" },
    ],
    choice: {
      prompt: "Thatha asks your name. What do you do?",
      options: [
        { emoji: "🗣️", label: "Say Ente peru…", reply: "Thatha repeats your name like a song." },
        { emoji: "🐘", label: "Ask Appu first", reply: "Appu says Njaan Appu, then waits for you." },
      ],
    },
    phrase: { tiles: ["എന്റെ", "പേര്"], answer: ["എന്റെ", "പേര്"], say: "ente peru", en: "My name is" },
    speak: { ml: "എന്റെ പേര്", say: "ente peru", en: "My name is" },
  });

  add({
    id: "c03",
    worldId: "village",
    kind: "story",
    title: "Yes, please, thanks!",
    minutes: 4,
    sticker: { emoji: "💛", name: "Kind Heart" },
    words: [
      W("അതെ", "athe", "Yes", "✅", "بله"),
      W("ഇല്ല", "illa", "No", "🚫", "نه"),
      W("ദയവായി", "dayavaayi", "Please", "🤲", "لطفاً"),
      W("നന്ദി", "nandi", "Thank you", "💐", "ممنون"),
      W("ക്ഷമിക്കണം", "kshamikkanam", "Sorry", "💛", "ببخشید"),
    ],
    story: [
      { who: "appu", en: "Appu finds a mango high in a tree. He asks, Can I help? You can say athe for yes or illa for no.", ml: "അതെ? ഇല്ല?", say: "athe? illa?" },
      { who: "thatha", en: "When someone helps, we say nandi. If we bump a basket, we say kshamikkanam.", ml: "നന്ദി!", say: "nandi" },
    ],
    choice: {
      prompt: "Appu offers you a mango. What feels right?",
      options: [
        { emoji: "🥭", label: "Athe, dayavaayi!", reply: "Appu grins. Please and yes — lovely manners!" },
        { emoji: "🙅", label: "Illa, nandi", reply: "Appu nods. No is okay when you say thank you." },
      ],
    },
    phrase: { tiles: ["ദയവായി", "നന്ദി"], answer: ["ദയവായി"], say: "dayavaayi", en: "Please" },
    speak: { ml: "നന്ദി", say: "nandi", en: "Thank you" },
  });

  add({
    id: "c04",
    worldId: "village",
    kind: "story",
    title: "Family on the veranda",
    minutes: 5,
    sticker: { emoji: "👨‍👩‍👧", name: "Family Lamp" },
    words: [
      W("അമ്മ", "amma", "Mother", "👩", "مادر"),
      W("അച്ഛൻ", "achchan", "Father", "👨", "پدر"),
      W("ചേച്ചി", "chechi", "Elder sister", "👧", "خواهر بزرگ"),
      W("ചേട്ടൻ", "chettan", "Elder brother", "👦", "برادر بزرگ"),
      W("അമ്മൂമ്മ", "ammumma", "Grandmother", "👵", "مادربزرگ"),
      W("അപ്പൂപ്പൻ", "appooppan", "Grandfather", "👴", "پدربزرگ"),
      W("കുടുംബം", "kudumbam", "Family", "🏡", "خانواده"),
    ],
    story: [
      { who: "thatha", en: "The veranda is full of smiles. Amma brings tea. Achchan mends a fishing net. This is kudumbam — family.", ml: "കുടുംബം", say: "kudumbam" },
      { who: "appu", en: "Ammumma tells stories. Appooppan laughs. Chechi and chettan wave from the steps.", ml: "അമ്മൂമ്മ!", say: "ammumma" },
    ],
    choice: {
      prompt: "Who do you want to sit with first?",
      options: [
        { emoji: "👵", label: "Ammumma", reply: "Ammumma pats the mat. Come, kutti!" },
        { emoji: "👴", label: "Appooppan", reply: "Appooppan shows you a tiny wooden boat." },
      ],
    },
    phrase: { tiles: ["എന്റെ", "അമ്മ"], answer: ["എന്റെ", "അമ്മ"], say: "ente amma", en: "My mother" },
    speak: { ml: "അമ്മ", say: "amma", en: "Mother" },
  });

  add({
    id: "c05",
    worldId: "village",
    kind: "story",
    title: "First little talk",
    minutes: 5,
    sticker: { emoji: "💬", name: "Talk Bubble" },
    words: [
      W("പിന്നെ കാണാം", "pinne kaanaam", "See you later", "👋", "بعداً می‌بینمت"),
      W("മനസ്സിലായില്ല", "manassilaayilla", "I didn't understand", "🤔", "نفهمیدم"),
      W("പതുക്കെ പറയാമോ?", "pathukke parayaamo?", "Can you say it slowly?", "🐢", "می‌شود آهسته بگویی؟"),
      W("എനിക്ക് കുറച്ച് മലയാളം അറിയാം", "enikku kurachu malayaalam ariyaam", "I know a little Malayalam", "🌟", "کمی مالایالم بلدم"),
    ],
    story: [
      { who: "thatha", en: "Now we put the words together. Namaskaaram! Sukhamaano? Ente peru… Nandi!", ml: "സുഖമാണോ?", say: "sukhamaano?" },
      { who: "appu", en: "If a word zooms by too fast, say pathukke parayaamo? Then try again. Brave speakers ask!", ml: "പതുക്കെ പറയാമോ?", say: "pathukke parayaamo?" },
    ],
    choice: {
      prompt: "A neighbor talks quickly. What do you say?",
      options: [
        { emoji: "🐢", label: "Pathukke parayaamo?", reply: "The neighbor smiles and speaks slowly." },
        { emoji: "🌟", label: "I know a little Malayalam", reply: "The neighbor claps. Wonderful start!" },
      ],
    },
    talk: [
      { prompt: "Someone says Namaskaaram! You say…", speak: "നമസ്കാരം", options: [
        { label: "നമസ്കാരം", say: "namaskaaram", correct: true },
        { label: "ഇല്ല", say: "illa", correct: false },
        { label: "പഴം", say: "pazham", correct: false },
      ]},
      { prompt: "Someone asks Sukhamaano? You say…", speak: "സുഖമാണോ?", options: [
        { label: "സുഖം", say: "sukham", correct: true },
        { label: "മഴ", say: "mazha", correct: false },
        { label: "ആന", say: "aana", correct: false },
      ]},
    ],
    phrase: { tiles: ["പിന്നെ", "കാണാം"], answer: ["പിന്നെ", "കാണാം"], say: "pinne kaanaam", en: "See you later" },
    speak: { ml: "പിന്നെ കാണാം", say: "pinne kaanaam", en: "See you later" },
  });

  add({
    id: "r01",
    worldId: "village",
    kind: "review",
    title: "Village Echo Game",
    minutes: 4,
    sticker: { emoji: "🌴", name: "Village Star" },
    reviewOf: ["c01", "c02", "c03", "c04", "c05"],
    story: [
      { who: "thatha", en: "Echo time! The village well repeats every word. Listen, tap, and win the Village Star.", ml: "ശരി!", say: "shari" },
    ],
  });

  add({
    id: "c06",
    worldId: "backwater",
    kind: "story",
    title: "Count the jumping fish",
    minutes: 5,
    sticker: { emoji: "🐟", name: "Counting Fish" },
    words: [
      W("ഒന്ന്", "onnu", "One", "1️⃣", "یک"),
      W("രണ്ട്", "randu", "Two", "2️⃣", "دو"),
      W("മൂന്ന്", "moonnu", "Three", "3️⃣", "سه"),
      W("നാല്", "naalu", "Four", "4️⃣", "چهار"),
      W("അഞ്ച്", "anchu", "Five", "5️⃣", "پنج"),
      W("ആറ്", "aaru", "Six", "6️⃣", "شش"),
      W("ഏഴ്", "ezhu", "Seven", "7️⃣", "هفت"),
      W("എട്ട്", "ettu", "Eight", "8️⃣", "هشت"),
      W("ഒമ്പത്", "onpathu", "Nine", "9️⃣", "نه"),
      W("പത്ത്", "pathu", "Ten", "🔟", "ده"),
    ],
    story: [
      { who: "appu", en: "The canoe rocks on the backwaters. Fish jump — plip, plip! Count with Appu.", ml: "ഒന്ന്!", say: "onnu" },
      { who: "thatha", en: "Onnu, randu, moonnu… Malayalam numbers bounce like fish.", ml: "പത്ത്!", say: "pathu" },
    ],
    choice: {
      prompt: "How do you want to count?",
      options: [
        { emoji: "🐟", label: "Count jumping fish", reply: "One fish, two fish — onnu, randu!" },
        { emoji: "🛶", label: "Count paddle splashes", reply: "Splash, splash — moonnu, naalu!" },
      ],
    },
    phrase: { tiles: ["ഒന്ന്", "രണ്ട്", "മൂന്ന്"], answer: ["ഒന്ന്", "രണ്ട്", "മൂന്ന്"], say: "onnu randu moonnu", en: "One two three" },
    speak: { ml: "അഞ്ച്", say: "anchu", en: "Five" },
  });

  add({
    id: "c07",
    worldId: "backwater",
    kind: "story",
    title: "Paint the boat",
    minutes: 4,
    sticker: { emoji: "🎨", name: "Rainbow Oar" },
    words: [
      W("ചുവപ്പ്", "chuvappu", "Red", "🔴", "قرمز"),
      W("നീല", "neela", "Blue", "🔵", "آبی"),
      W("പച്ച", "pacha", "Green", "🟢", "سبز"),
      W("മഞ്ഞ", "manja", "Yellow", "🟡", "زرد"),
      W("കറുപ്പ്", "karuppu", "Black", "⚫", "سیاه"),
      W("വെളുപ്പ്", "veluppu", "White", "⚪", "سفید"),
    ],
    story: [
      { who: "thatha", en: "The old boat looks sleepy. Let's paint it with Kerala colors!", ml: "പച്ച!", say: "pacha" },
      { who: "appu", en: "The water is neela. The palms are pacha. The sun is manja.", ml: "നീല വെള്ളം", say: "neela vellam" },
    ],
    choice: {
      prompt: "Which color should the boat be?",
      options: [
        { emoji: "🟢", label: "Pacha green", reply: "The boat hides among the palms. Fun!" },
        { emoji: "🟡", label: "Manja yellow", reply: "The boat shines like a mango." },
      ],
    },
    phrase: { tiles: ["പച്ച", "വള്ളം"], answer: ["പച്ച"], say: "pacha", en: "Green" },
    speak: { ml: "ചുവപ്പ്", say: "chuvappu", en: "Red" },
  });

  add({
    id: "c08",
    worldId: "backwater",
    kind: "story",
    title: "Who lives on the shore?",
    minutes: 4,
    sticker: { emoji: "🦋", name: "Shore Friend" },
    words: [
      W("ആന", "aana", "Elephant", "🐘", "فیل"),
      W("തത്ത", "thatha", "Parrot", "🦜", "طوطی"),
      W("പട്ടി", "patti", "Dog", "🐶", "سگ"),
      W("പൂച്ച", "poocha", "Cat", "🐱", "گربه"),
      W("പശു", "pashu", "Cow", "🐮", "گاو"),
      W("മീൻ", "meen", "Fish", "🐟", "ماهی"),
      W("കുരങ്ങ്", "kurangu", "Monkey", "🐵", "میمون"),
      W("പൂമ്പാറ്റ", "poombaatta", "Butterfly", "🦋", "پروانه"),
    ],
    story: [
      { who: "appu", en: "Look at the shore! A patti naps. A poocha watches. A pashu chews grass.", ml: "പശു!", say: "pashu" },
      { who: "thatha", en: "Kurangu swings. Poombaatta dances. And meen flash under the boat.", ml: "മീൻ!", say: "meen" },
    ],
    choice: {
      prompt: "Which animal should ride with you?",
      options: [
        { emoji: "🐶", label: "Patti the dog", reply: "Patti wags and sits by your feet." },
        { emoji: "🦋", label: "Poombaatta", reply: "The butterfly lands on the paddle." },
      ],
    },
    phrase: { tiles: ["ഒരു", "ആന"], answer: ["ഒരു", "ആന"], say: "oru aana", en: "An elephant" },
    speak: { ml: "ആന", say: "aana", en: "Elephant" },
  });

  add({
    id: "c09",
    worldId: "backwater",
    kind: "story",
    title: "Banana leaf lunch",
    minutes: 4,
    sticker: { emoji: "🍌", name: "Lunch Leaf" },
    words: [
      W("വെള്ളം", "vellam", "Water", "💧", "آب"),
      W("ചോറ്", "choru", "Rice", "🍚", "برنج"),
      W("പഴം", "pazham", "Banana / fruit", "🍌", "موز"),
      W("ചായ", "chaaya", "Tea", "🍵", "چای"),
      W("പാൽ", "paal", "Milk", "🥛", "شیر"),
      W("ദോശ", "dosha", "Dosa", "🥞", "دوسا"),
      W("എനിക്ക് വിശക്കുന്നു", "enikku vishakkunnu", "I am hungry", "😋", "گرسنه‌ام"),
      W("രുചി", "ruchi", "Tasty", "😋", "خوشمزه"),
    ],
    story: [
      { who: "thatha", en: "Picnic time on a banana leaf! Amma packed choru, pazham, and cool vellam.", ml: "പഴം!", say: "pazham" },
      { who: "appu", en: "Appu whispers, Enikku vishakkunnu. Then he tastes dosa and says Ruchi!", ml: "രുചി!", say: "ruchi" },
    ],
    choice: {
      prompt: "What do you want first?",
      options: [
        { emoji: "🍌", label: "Pazham", reply: "Sweet banana — ruchi!" },
        { emoji: "💧", label: "Vellam", reply: "Cool water after the sunny boat ride." },
      ],
    },
    phrase: { tiles: ["എനിക്ക്", "വെള്ളം", "വേണം"], answer: ["എനിക്ക്", "വെള്ളം", "വേണം"], say: "enikku vellam venam", en: "I want water" },
    speak: { ml: "എനിക്ക് വിശക്കുന്നു", say: "enikku vishakkunnu", en: "I am hungry" },
  });

  add({
    id: "c10",
    worldId: "backwater",
    kind: "story",
    title: "How do you feel?",
    minutes: 4,
    sticker: { emoji: "💖", name: "Feeling Flower" },
    words: [
      W("സന്തോഷം", "santhosham", "Happy", "😄", "خوشحال"),
      W("സങ്കടം", "sankadam", "Sad", "😢", "غمگین"),
      W("ദേഷ്യം", "deshyam", "Angry", "😠", "عصبانی"),
      W("പേടി", "pedi", "Scared", "😨", "ترسیده"),
      W("ക്ഷീണം", "ksheenam", "Tired", "😴", "خسته"),
      W("എനിക്ക് സന്തോഷം", "enikku santhosham", "I am happy", "💖", "من خوشحالم"),
    ],
    story: [
      { who: "appu", en: "The boat bumps a log. Appu feels pedi for a second, then laughs.", ml: "പേടി?", say: "pedi" },
      { who: "thatha", en: "Feelings have names. Enikku santhosham means I am happy.", ml: "എനിക്ക് സന്തോഷം", say: "enikku santhosham" },
    ],
    choice: {
      prompt: "How do you feel on the boat right now?",
      options: [
        { emoji: "😄", label: "Santhosham!", reply: "Thatha twirls in the air. Happy looks good on you." },
        { emoji: "😴", label: "Ksheenam…", reply: "Appu offers a shady seat. Rest is okay." },
      ],
    },
    phrase: { tiles: ["എനിക്ക്", "സന്തോഷം"], answer: ["എനിക്ക്", "സന്തോഷം"], say: "enikku santhosham", en: "I am happy" },
    speak: { ml: "സന്തോഷം", say: "santhosham", en: "Happy" },
  });

  add({
    id: "r02",
    worldId: "backwater",
    kind: "review",
    title: "Backwater Splash Quiz",
    minutes: 4,
    sticker: { emoji: "🛶", name: "Boat Star" },
    reviewOf: ["c06", "c07", "c08", "c09", "c10"],
    story: [
      { who: "appu", en: "Splash quiz! Fish, colors, snacks, and feelings all mix in the water. Catch the right word!", ml: "കളിക്കാം!", say: "kalikkaam" },
    ],
  });

  add({
    id: "c11",
    worldId: "rainhouse",
    kind: "story",
    title: "Head, shoulders, toes",
    minutes: 4,
    sticker: { emoji: "🦶", name: "Wiggle Toes" },
    words: [
      W("തല", "thala", "Head", "🗣️", "سر"),
      W("കണ്ണ്", "kannu", "Eye", "👁️", "چشم"),
      W("മൂക്ക്", "mookku", "Nose", "👃", "بینی"),
      W("വായ", "vaaya", "Mouth", "👄", "دهان"),
      W("ചെവി", "chevi", "Ear", "👂", "گوش"),
      W("കൈ", "kai", "Hand", "✋", "دست"),
      W("കാൽ", "kaal", "Leg / foot", "🦶", "پا"),
      W("വയർ", "vayar", "Stomach", "🤰", "شکم"),
    ],
    story: [
      { who: "thatha", en: "Rain drums on the roof. Inside, we play a body song. Touch thala! Touch kai!", ml: "തല!", say: "thala" },
      { who: "appu", en: "Appu cannot touch his chevi with his trunk, so he wiggles his kaal instead.", ml: "കാൽ!", say: "kaal" },
    ],
    choice: {
      prompt: "Which body part should the song start with?",
      options: [
        { emoji: "🗣️", label: "Thala — head", reply: "Everyone nods their heads to the rain beat." },
        { emoji: "✋", label: "Kai — hands", reply: "Clap, clap! The house fills with rhythm." },
      ],
    },
    phrase: { tiles: ["എന്റെ", "കൈ"], answer: ["എന്റെ", "കൈ"], say: "ente kai", en: "My hand" },
    speak: { ml: "കണ്ണ്", say: "kannu", en: "Eye" },
  });

  add({
    id: "c12",
    worldId: "rainhouse",
    kind: "story",
    title: "Dress for the rain",
    minutes: 4,
    sticker: { emoji: "👗", name: "Rain Dress" },
    words: [
      W("ഉടുപ്പ്", "uduppu", "Dress / clothes", "👗", "لباس"),
      W("പാവാട", "pavada", "Skirt", "👚", "دامن"),
      W("ഷൂസ്", "shoes", "Shoes", "👟", "کفش"),
      W("ചെരുപ്പ്", "cheruppu", "Sandals", "🩴", "دمپایی"),
      W("തൊപ്പി", "thoppi", "Hat", "🧢", "کلاه"),
      W("കുട", "kuda", "Umbrella", "☂️", "چتر"),
    ],
    story: [
      { who: "thatha", en: "Puddle weather! Grab a kuda, pull on cheruppu, and pick a bright uduppu.", ml: "കുട!", say: "kuda" },
      { who: "appu", en: "Appu tries a thoppi. It sits on one ear. Everyone laughs.", ml: "തൊപ്പി!", say: "thoppi" },
    ],
    choice: {
      prompt: "What do you wear for puddles?",
      options: [
        { emoji: "☂️", label: "Kuda", reply: "The rain taps a song on your umbrella." },
        { emoji: "🩴", label: "Cheruppu", reply: "Splash! Sandals are made for puddles." },
      ],
    },
    phrase: { tiles: ["എന്റെ", "കുട"], answer: ["എന്റെ", "കുട"], say: "ente kuda", en: "My umbrella" },
    speak: { ml: "കുട", say: "kuda", en: "Umbrella" },
  });

  add({
    id: "c13",
    worldId: "rainhouse",
    kind: "story",
    title: "Look out the window",
    minutes: 4,
    sticker: { emoji: "🌦️", name: "Weather Window" },
    words: [
      W("മഴ", "mazha", "Rain", "🌧️", "باران"),
      W("വെയിൽ", "veyil", "Sunshine", "☀️", "آفتاب"),
      W("ചൂട്", "choodu", "Hot", "🥵", "گرم"),
      W("തണുപ്പ്", "thanuppu", "Cold", "🥶", "سرد"),
      W("കാറ്റ്", "kaattu", "Wind", "💨", "باد"),
      W("മഴ പെയ്യുന്നു", "mazha peyyunnu", "It is raining", "☔", "باران می‌بارد"),
    ],
    story: [
      { who: "appu", en: "Open the window. Mazha peyyunnu! Then kaattu whooshes the curtain.", ml: "മഴ പെയ്യുന്നു", say: "mazha peyyunnu" },
      { who: "thatha", en: "Later veyil returns. Kerala weather loves to change its clothes.", ml: "വെയിൽ!", say: "veyil" },
    ],
    choice: {
      prompt: "The sky rumbles. What do you say?",
      options: [
        { emoji: "🌧️", label: "Mazha peyyunnu!", reply: "Thatha nods. Yes — rain is dancing." },
        { emoji: "💨", label: "Nalla kaattu!", reply: "The wind whooshes. Good noticing!" },
      ],
    },
    phrase: { tiles: ["മഴ", "പെയ്യുന്നു"], answer: ["മഴ", "പെയ്യുന്നു"], say: "mazha peyyunnu", en: "It is raining" },
    speak: { ml: "മഴ", say: "mazha", en: "Rain" },
  });

  add({
    id: "c14",
    worldId: "rainhouse",
    kind: "story",
    title: "Seven sunny days",
    minutes: 5,
    sticker: { emoji: "📅", name: "Week Wheel" },
    words: [
      W("ഞായർ", "njaayar", "Sunday", "🌞", "یکشنبه"),
      W("തിങ്കൾ", "thinkal", "Monday", "🌙", "دوشنبه"),
      W("ചൊവ്വ", "chovva", "Tuesday", "🔥", "سه‌شنبه"),
      W("ബുധൻ", "budhan", "Wednesday", "🌿", "چهارشنبه"),
      W("വ്യാഴം", "vyazham", "Thursday", "⭐", "پنجشنبه"),
      W("വെള്ളി", "velli", "Friday", "💛", "جمعه"),
      W("ശനി", "shani", "Saturday", "🪐", "شنبه"),
      W("ഇന്ന്", "innu", "Today", "📌", "امروز"),
      W("നാളെ", "naale", "Tomorrow", "⏭️", "فردا"),
    ],
    story: [
      { who: "thatha", en: "Ammumma has a week wheel. Each day has a Malayalam name, like Thinkal and Velli.", ml: "ഇന്ന്!", say: "innu" },
      { who: "appu", en: "Innu is today. Naale is tomorrow. Spin the wheel and shout the day!", ml: "നാളെ!", say: "naale" },
    ],
    choice: {
      prompt: "Which day sounds most fun to shout?",
      options: [
        { emoji: "💛", label: "Velli!", reply: "Friday sparkles. Velli!" },
        { emoji: "🌞", label: "Njaayar!", reply: "Sunday sunshine. Njaayar!" },
      ],
    },
    phrase: { tiles: ["ഇന്ന്", "ഞായർ"], answer: ["ഇന്ന്"], say: "innu", en: "Today" },
    speak: { ml: "നാളെ", say: "naale", en: "Tomorrow" },
  });

  add({
    id: "r03",
    worldId: "rainhouse",
    kind: "review",
    title: "Rainy House Remix",
    minutes: 4,
    sticker: { emoji: "🏠", name: "House Star" },
    reviewOf: ["c11", "c12", "c13", "c14"],
    story: [
      { who: "thatha", en: "Remix time! Body, clothes, weather, and days whirl like rain on banana leaves.", ml: "കളിക്കാം!", say: "kalikkaam" },
    ],
  });

  add({
    id: "c15",
    worldId: "schoolpath",
    kind: "story",
    title: "Tick-tock morning",
    minutes: 4,
    sticker: { emoji: "⏰", name: "Morning Clock" },
    words: [
      W("രാവിലെ", "raavile", "Morning", "🌅", "صبح"),
      W("ഉച്ചയ്ക്ക്", "uchaykku", "Noon", "🌞", "ظهر"),
      W("വൈകുന്നേരം", "vaikunneram", "Evening", "🌇", "عصر"),
      W("രാത്രി", "raathri", "Night", "🌙", "شب"),
      W("എഴുന്നേൽക്കൂ", "ezhunnelkkoo", "Wake up", "⏰", "بیدار شو"),
      W("കഴിക്കൂ", "kazhikkoo", "Eat", "🍽️", "بخور"),
      W("ഉറങ്ങൂ", "urangoo", "Sleep", "😴", "بخواب"),
    ],
    story: [
      { who: "appu", en: "Raavile! Amma says ezhunnelkkoo. Then kazhikkoo — breakfast time.", ml: "രാവിലെ!", say: "raavile" },
      { who: "thatha", en: "Uchaykku is lunch. Vaikunneram is play light. Raathri is urangoo.", ml: "രാത്രി", say: "raathri" },
    ],
    choice: {
      prompt: "The rooster crows. What happens first?",
      options: [
        { emoji: "⏰", label: "Ezhunnelkkoo", reply: "You stretch like a cat. Morning begins!" },
        { emoji: "🍽️", label: "Kazhikkoo", reply: "Breakfast dosa waits on the leaf." },
      ],
    },
    phrase: { tiles: ["രാവിലെ", "എഴുന്നേൽക്കൂ"], answer: ["രാവിലെ"], say: "raavile", en: "Morning" },
    speak: { ml: "രാത്രി", say: "raathri", en: "Night" },
  });

  add({
    id: "c16",
    worldId: "schoolpath",
    kind: "story",
    title: "School bag adventure",
    minutes: 4,
    sticker: { emoji: "📚", name: "School Badge" },
    words: [
      W("സ്കൂൾ", "school", "School", "🏫", "مدرسه"),
      W("പുസ്തകം", "pusthakam", "Book", "📘", "کتاب"),
      W("പേന", "pena", "Pen", "🖊️", "خودکار"),
      W("ടീച്ചർ", "teacher", "Teacher", "👩‍🏫", "معلم"),
      W("കൂട്ടുകാരി", "koottukaari", "Friend (girl)", "👧", "دوست"),
      W("ക്ലാസ്", "class", "Class", "🧑‍🏫", "کلاس"),
    ],
    story: [
      { who: "thatha", en: "The school path smells like rain and ink. Pack your pusthakam and pena.", ml: "പുസ്തകം!", say: "pusthakam" },
      { who: "appu", en: "Teacher smiles. A koottukaari saves you a seat. Ready for class?", ml: "സ്കൂൾ!", say: "school" },
    ],
    choice: {
      prompt: "What goes in the bag first?",
      options: [
        { emoji: "📘", label: "Pusthakam", reply: "The book slides in with a happy thump." },
        { emoji: "🖊️", label: "Pena", reply: "Click! The pen is ready for class." },
      ],
    },
    phrase: { tiles: ["എന്റെ", "പുസ്തകം"], answer: ["എന്റെ", "പുസ്തകം"], say: "ente pusthakam", en: "My book" },
    speak: { ml: "സ്കൂൾ", say: "school", en: "School" },
  });

  add({
    id: "c17",
    worldId: "schoolpath",
    kind: "story",
    title: "Let's play!",
    minutes: 4,
    sticker: { emoji: "⚽", name: "Play Ball" },
    words: [
      W("കളി", "kali", "Play / game", "🎲", "بازی"),
      W("കളിക്കാം", "kalikkaam", "Let's play", "🤸", "بیا بازی کنیم"),
      W("പന്ത്", "panthu", "Ball", "⚽", "توپ"),
      W("ഓടാം", "odaam", "Let's run", "🏃", "بیا بدویم"),
      W("ചാടാം", "chaadaam", "Let's jump", "🦘", "بیا بپریم"),
      W("വരൂ", "varoo", "Come", "👋", "بیا"),
    ],
    story: [
      { who: "appu", en: "The bell rings for play. Appu shouts Kalikkaam! Panthu rolls across the yard.", ml: "കളിക്കാം!", say: "kalikkaam" },
      { who: "thatha", en: "Odaam! Chaadaam! Varoo — come join the game.", ml: "വരൂ!", say: "varoo" },
    ],
    choice: {
      prompt: "Which game first?",
      options: [
        { emoji: "⚽", label: "Panthu kick", reply: "The ball zooms. Goal!" },
        { emoji: "🦘", label: "Chaadaam jump", reply: "Jump, jump, jump — higher than a puddle!" },
      ],
    },
    phrase: { tiles: ["കളിക്കാം", "ഉറങ്ങൂ", "പന്ത്"], answer: ["കളിക്കാം"], say: "kalikkaam", en: "Let's play" },
    speak: { ml: "കളിക്കാം", say: "kalikkaam", en: "Let's play" },
  });

  add({
    id: "c18",
    worldId: "schoolpath",
    kind: "story",
    title: "Which way to class?",
    minutes: 4,
    sticker: { emoji: "🧭", name: "Path Compass" },
    words: [
      W("ഇടത്", "idathu", "Left", "⬅️", "چپ"),
      W("വലത്", "valathu", "Right", "➡️", "راست"),
      W("നേരെ", "nere", "Straight", "⬆️", "مستقیم"),
      W("ഇവിടെ", "ivide", "Here", "📍", "اینجا"),
      W("അവിടെ", "avide", "There", "👉", "آنجا"),
      W("എവിടെ?", "evide?", "Where?", "❓", "کجا؟"),
      W("അടുത്ത്", "aduthu", "Near", "🫶", "نزدیک"),
    ],
    story: [
      { who: "thatha", en: "The school has twisty paths. Nere! Then idathu. Class is aduthu.", ml: "നേരെ!", say: "nere" },
      { who: "appu", en: "If you feel lost, ask Evide? Friends will point: ivide or avide.", ml: "എവിടെ?", say: "evide?" },
    ],
    choice: {
      prompt: "The map shows class on the left. You go…",
      options: [
        { emoji: "⬅️", label: "Idathu", reply: "Left path, mango tree, classroom door!" },
        { emoji: "❓", label: "Ask Evide?", reply: "A friend points left. Asking is smart." },
      ],
    },
    phrase: { tiles: ["സ്കൂൾ", "എവിടെ"], answer: ["സ്കൂൾ", "എവിടെ"], say: "school evide", en: "Where is school?" },
    speak: { ml: "ഇടത്", say: "idathu", en: "Left" },
  });

  add({
    id: "r04",
    worldId: "schoolpath",
    kind: "review",
    title: "School Path Race",
    minutes: 4,
    sticker: { emoji: "🎒", name: "Path Star" },
    reviewOf: ["c15", "c16", "c17", "c18"],
    story: [
      { who: "appu", en: "Race the school path! Clocks, books, balls, and directions zoom past. Catch the right word!", ml: "ഓടാം!", say: "odaam" },
    ],
  });

  add({
    id: "c19",
    worldId: "onamtown",
    kind: "story",
    title: "Market treasure hunt",
    minutes: 5,
    sticker: { emoji: "🛍️", name: "Market Bag" },
    words: [
      W("ചന്ത", "chantha", "Market", "🏪", "بازار"),
      W("കട", "kada", "Shop", "🏬", "مغازه"),
      W("ഇത് എത്ര?", "ithu ethra?", "How much is this?", "💰", "این چند است؟"),
      W("ഇത് വേണം", "ithu venam", "I want this", "🙋", "این را می‌خواهم"),
      W("വേണ്ട", "venda", "Don't want", "🙅", "نمی‌خواهم"),
      W("സഞ്ചി", "sanchi", "Bag", "👜", "کیف"),
    ],
    story: [
      { who: "thatha", en: "The chantha is loud and bright. Bananas, flowers, bangles! Point and ask Ithu ethra?", ml: "ഇത് എത്ര?", say: "ithu ethra?" },
      { who: "appu", en: "If you like it, Ithu venam. If not, Venda, nandi. Pop it in the sanchi.", ml: "ഇത് വേണം", say: "ithu venam" },
    ],
    choice: {
      prompt: "A shopkeeper holds up mangoes. You say…",
      options: [
        { emoji: "🥭", label: "Ithu venam!", reply: "Two mangoes hop into your bag." },
        { emoji: "💰", label: "Ithu ethra?", reply: "The shopkeeper smiles and tells the price." },
      ],
    },
    phrase: { tiles: ["ഇത്", "എത്ര"], answer: ["ഇത്", "എത്ര"], say: "ithu ethra", en: "How much is this?" },
    speak: { ml: "ഇത് വേണം", say: "ithu venam", en: "I want this" },
  });

  add({
    id: "c20",
    worldId: "onamtown",
    kind: "story",
    title: "Doctor elephant",
    minutes: 4,
    sticker: { emoji: "🩺", name: "Brave Bandage" },
    words: [
      W("ഡോക്ടർ", "doctor", "Doctor", "🩺", "دکتر"),
      W("എനിക്ക് സുഖമില്ല", "enikku sukhamilla", "I am not well", "🤒", "حالم خوب نیست"),
      W("തലവേദന", "thalavedana", "Headache", "🤕", "سردرد"),
      W("പനി", "pani", "Fever", "🌡️", "تب"),
      W("വയറുവേദന", "vayarvedana", "Stomach ache", "😣", "دل‌درد"),
      W("മരുന്ന്", "marunnu", "Medicine", "💊", "دارو"),
      W("വേദന", "vedana", "Pain", "💢", "درد"),
    ],
    story: [
      { who: "appu", en: "Appu's tummy rumbles in a sad way. He tells the doctor, Enikku sukhamilla. Vayarvedana.", ml: "എനിക്ക് സുഖമില്ല", say: "enikku sukhamilla" },
      { who: "thatha", en: "The doctor is kind. She checks for pani and gives marunnu. Brave talking helps.", ml: "മരുന്ന്", say: "marunnu" },
    ],
    choice: {
      prompt: "The doctor asks where it hurts. Appu says…",
      options: [
        { emoji: "😣", label: "Vayarvedana", reply: "The doctor nods and listens kindly." },
        { emoji: "🤒", label: "Enikku sukhamilla", reply: "Good clear words. The doctor understands." },
      ],
    },
    phrase: { tiles: ["എനിക്ക്", "സുഖമില്ല"], answer: ["എനിക്ക്", "സുഖമില്ല"], say: "enikku sukhamilla", en: "I am not well" },
    speak: { ml: "തലവേദന", say: "thalavedana", en: "Headache" },
  });

  add({
    id: "c21",
    worldId: "onamtown",
    kind: "story",
    title: "Onam flowers",
    minutes: 5,
    sticker: { emoji: "🌼", name: "Onam Bloom" },
    words: [
      W("ഓണം", "Onam", "Onam festival", "🌼", "جشن اونام"),
      W("പൂക്കളം", "pookkalam", "Flower carpet", "🌸", "فرش گل"),
      W("പൂവ്", "poovu", "Flower", "🌺", "گل"),
      W("ഓണസദ്യ", "Onasadya", "Onam feast", "🍛", "ضیافت اونام"),
      W("പായസം", "paayasam", "Payasam sweet", "🍮", "شیرینی پایاسم"),
      W("ഓണാശംസകൾ", "Onashamsakal", "Happy Onam", "🎉", "اونام مبارک"),
      W("പുത്തൻ ഉടുപ്പ്", "puthan uduppu", "New clothes", "👗", "لباس نو"),
    ],
    story: [
      { who: "thatha", en: "Onam is here! Families make a pookkalam with bright poovu. Children wear puthan uduppu.", ml: "ഓണം!", say: "Onam" },
      { who: "appu", en: "Then Onasadya on banana leaves, and sweet paayasam. We say Onashamsakal!", ml: "ഓണാശംസകൾ!", say: "Onashamsakal" },
    ],
    choice: {
      prompt: "What do you add to the pookkalam?",
      options: [
        { emoji: "🌼", label: "Yellow poovu", reply: "The flower carpet glows like sunshine." },
        { emoji: "🌺", label: "Pink poovu", reply: "Pink petals make a happy ring." },
      ],
    },
    phrase: { tiles: ["ഓണാശംസകൾ", "പൂവ്", "ചന്ത"], answer: ["ഓണാശംസകൾ"], say: "Onashamsakal", en: "Happy Onam" },
    speak: { ml: "ഓണാശംസകൾ", say: "Onashamsakal", en: "Happy Onam" },
  });

  add({
    id: "c22",
    worldId: "onamtown",
    kind: "story",
    title: "Festival conversations",
    minutes: 5,
    sticker: { emoji: "🎤", name: "Brave Mic" },
    words: [
      W("നമസ്കാരം, സുഖമാണോ?", "namaskaaram, sukhamaano?", "Hello, how are you?", "🙏", "سلام، حالت چطوره؟"),
      W("എനിക്ക് സന്തോഷം", "enikku santhosham", "I am happy", "😄", "من خوشحالم"),
      W("ഇത് എത്ര?", "ithu ethra?", "How much is this?", "💰", "این چند است؟"),
      W("എനിക്ക് സുഖമില്ല", "enikku sukhamilla", "I am not well", "🤒", "حالم خوب نیست"),
      W("നന്ദി, പിന്നെ കാണാം", "nandi, pinne kaanaam", "Thanks, see you later", "👋", "ممنون، بعداً می‌بینمت"),
    ],
    story: [
      { who: "thatha", en: "Today you are the speaker. Greet, shop, share a feeling, and say goodbye — all in Malayalam.", ml: "നമസ്കാരം!", say: "namaskaaram" },
      { who: "appu", en: "Whole talks are just small phrases holding hands. You already know them!", ml: "ശരി!", say: "shari" },
    ],
    choice: {
      prompt: "The festival is ending. Your last line is…",
      options: [
        { emoji: "👋", label: "Nandi, pinne kaanaam", reply: "Thatha and Appu wave. What a speaker you are!" },
        { emoji: "🎉", label: "Onashamsakal!", reply: "Flowers seem to clap. Happy Onam!" },
      ],
    },
    talk: [
      { prompt: "Greet a friend at Onam.", speak: "നമസ്കാരം", options: [
        { label: "നമസ്കാരം, സുഖമാണോ?", say: "namaskaaram, sukhamaano?", correct: true },
        { label: "പന്ത്", say: "panthu", correct: false },
        { label: "കറുപ്പ്", say: "karuppu", correct: false },
      ]},
      { prompt: "You feel glad. Say it.", speak: "എനിക്ക് സന്തോഷം", options: [
        { label: "എനിക്ക് സന്തോഷം", say: "enikku santhosham", correct: true },
        { label: "ഇടത്", say: "idathu", correct: false },
        { label: "ശനി", say: "shani", correct: false },
      ]},
      { prompt: "Leave kindly.", speak: "പിന്നെ കാണാം", options: [
        { label: "നന്ദി, പിന്നെ കാണാം", say: "nandi, pinne kaanaam", correct: true },
        { label: "പനി", say: "pani", correct: false },
        { label: "മൂന്ന്", say: "moonnu", correct: false },
      ]},
    ],
    phrase: { tiles: ["നന്ദി", "പിന്നെ", "കാണാം"], answer: ["നന്ദി", "പിന്നെ", "കാണാം"], say: "nandi pinne kaanaam", en: "Thanks, see you later" },
    speak: { ml: "നന്ദി, പിന്നെ കാണാം", say: "nandi, pinne kaanaam", en: "Thanks, see you later" },
  });

  add({
    id: "r05",
    worldId: "onamtown",
    kind: "review",
    title: "Onam Grand Finale",
    minutes: 5,
    sticker: { emoji: "🏆", name: "Festival Trophy" },
    reviewOf: ["c19", "c20", "c21", "c22", "c01", "c09"],
    story: [
      { who: "thatha", en: "Grand finale! Market, doctor, Onam, and old favorites dance together. You can do this!", ml: "ഓണാശംസകൾ!", say: "Onashamsakal" },
    ],
  });

  COURSE.order = COURSE.worlds.flatMap((world) => world.chapterIds);
  COURSE.storyCount = COURSE.order.filter((id) => COURSE.chapters[id].kind === "story").length;

  global.MALAYALAM_COURSE = COURSE;
})(window);
