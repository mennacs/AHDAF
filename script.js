(function () {
  "use strict";

  var STORAGE_KEY = "ahdaf-exploration-profile";

  var ICONS = {
    compass:
      '<circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>',
    menu: '<line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line>',
    x: '<line x1="6" y1="6" x2="18" y2="18"></line><line x1="18" y1="6" x2="6" y2="18"></line>',
    clock:
      '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
    "map-pin":
      '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle>',
    users:
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
    "shield-check":
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path><path d="m9 12 2 2 4-4"></path>',
    shield:
      '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>',
    bookmark:
      '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>',
    "bookmark-check":
      '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path><path d="m9 10 2 2 4-4"></path>',
    ban: '<circle cx="12" cy="12" r="10"></circle><path d="m4.9 4.9 14.2 14.2"></path>',
    "arrow-left": '<path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path>',
    "arrow-right": '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>',
    "arrow-down": '<path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path>',
    shuffle:
      '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.8-1.1 2-1.7 3.3-1.7H22"></path><path d="m18 2 4 4-4 4"></path><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"></path><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"></path><path d="m18 14 4 4-4 4"></path>',
    sparkles:
      '<path d="m12 3 1.9 5.8L20 10.7l-5.8 1.9L12 18.4l-2.2-5.8L4 10.7l6.1-1.9L12 3z"></path>',
    heart:
      '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .7-4.5 2.1C10.5 3.7 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"></path>',
    "rotate-ccw":
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path>',
    refresh:
      '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path>',
    hand: '<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"></path><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"></path><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"></path><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-5.7-2.2L3 16"></path>',
    "message-circle":
      '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle>',
    "hand-heart":
      '<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"></path><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"></path><path d="m2 15 6 6"></path>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',
    "file-check":
      '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="m9 15 2 2 4-4"></path>',
    calendar:
      '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line>',
    history:
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path>',
    "check-circle":
      '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path>',
  };

  function icon(name, size) {
    size = size || 24;
    return (
      '<svg viewBox="0 0 24 24" width="' +
      size +
      '" height="' +
      size +
      '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || "") +
      "</svg>"
    );
  }

  var CATEGORY_EMOJI = {
    Technology: "🤖",
    Science: "🧪",
    Art: "🎨",
    Design: "✏️",
    Music: "🎵",
    Sports: "⚽",
    Media: "📷",
    Nature: "🌿",
    Cooking: "🍕",
    Business: "💡",
    Crafts: "🧶",
  };

  var ACTIVITY_GRADIENTS = {
    "mini-robot": "linear-gradient(to bottom right, #28356B, #4f46e5, #2FA7A0)",
    "watercolor-sky": "linear-gradient(to bottom right, #F47C6C, #f472b6, #fcd34d)",
    "volcano-lab": "linear-gradient(to bottom right, #2FA7A0, #10b981, #a3e635)",
    "podcast-intro": "linear-gradient(to bottom right, #c026d3, #a855f7, #28356B)",
    "basketball-basics": "linear-gradient(to bottom right, #22c55e, #14b8a6, #28356B)",
    "origami-garden": "linear-gradient(to bottom right, #fbbf24, #facc15, #bef264)",
    "beat-making": "linear-gradient(to bottom right, #7c3aed, #a855f7, #F47C6C)",
    "nature-walk-journal": "linear-gradient(to bottom right, #84cc16, #22c55e, #2FA7A0)",
    "pizza-from-scratch": "linear-gradient(to bottom right, #f97316, #f87171, #fbbf24)",
    "logo-design": "linear-gradient(to bottom right, #6366f1, #8b5cf6, #F47C6C)",
    "lemonade-stand": "linear-gradient(to bottom right, #facc15, #f59e0b, #f97316)",
    "stop-motion": "linear-gradient(to bottom right, #ec4899, #fb7185, #28356B)",
    "coding-puzzle": "linear-gradient(to bottom right, #06b6d4, #2563eb, #28356B)",
    "capoeira-trial": "linear-gradient(to bottom right, #059669, #14b8a6, #facc15)",
  };

  var categories = [
    { id: "Technology", label: "Technology", description: "Build, code, and create with tech", icon: "💻" },
    { id: "Science", label: "Science", description: "Experiment and ask why", icon: "🔬" },
    { id: "Art", label: "Art", description: "Express yourself creatively", icon: "🎨" },
    { id: "Design", label: "Design", description: "Shape ideas into something real", icon: "✏️" },
    { id: "Music", label: "Music", description: "Make sounds and rhythms", icon: "🎵" },
    { id: "Sports", label: "Sports", description: "Move, play, and compete", icon: "⚽" },
    { id: "Media", label: "Media", description: "Tell stories through film and photos", icon: "📷" },
    { id: "Nature", label: "Nature", description: "Explore the world outside", icon: "🌿" },
    { id: "Cooking", label: "Cooking", description: "Mix, taste, and create in the kitchen", icon: "👨‍🍳" },
    { id: "Business", label: "Business", description: "Try ideas and solve real problems", icon: "💡" },
    { id: "Crafts", label: "Crafts", description: "Make things with your hands", icon: "🧶" },
  ];

  var activities = [
    {
      id: "mini-robot",
      title: "Build Your First Mini Robot",
      description:
        "Assemble a small robot kit, learn how motors work, and watch your creation come to life. No experience needed — just curiosity!",
      shortDescription: "Build and test a small robot from a beginner kit.",
      category: "Technology",
      ageMin: 10,
      ageMax: 13,
      duration: 60,
      difficulty: "Beginner",
      location: "Tech Hub Studio, Downtown",
      locationType: "In-person",
      price: 25,
      priceType: "Paid",
      provider: "SparkLab Workshops",
      verified: true,
      steps: [
        "Unbox your robot kit and learn what each part does",
        "Follow simple steps to assemble the body and wheels",
        "Connect the motor and test if it moves",
        "Fix anything that wobbles — then try again!",
      ],
      discoveries: ["Problem solving", "Patience", "Creativity", "How things work"],
      safetyInfo: "All tools are child-safe. Adult mentor present at all times.",
    },
    {
      id: "watercolor-sky",
      title: "Paint a Watercolor Sky",
      description:
        "Learn basic watercolor techniques and create your own sky scene — sunsets, clouds, or whatever you imagine.",
      shortDescription: "Create a beautiful sky painting with watercolors.",
      category: "Art",
      ageMin: 9,
      ageMax: 14,
      duration: 45,
      difficulty: "Beginner",
      location: "Creative Corner Studio",
      locationType: "In-person",
      price: 15,
      priceType: "Paid",
      provider: "Palette & Play",
      verified: true,
      steps: [
        "Pick your colors and wet your brush",
        "Practice blending on a test sheet",
        "Paint your sky layer by layer",
        "Add details — clouds, birds, or stars",
      ],
      discoveries: ["Creativity", "Focus", "Self-expression"],
      safetyInfo: "Non-toxic materials. Aprons provided.",
    },
    {
      id: "volcano-lab",
      title: "Kitchen Volcano Experiment",
      description:
        "Make a safe erupting volcano using everyday ingredients. Learn what happens when acids and bases mix.",
      shortDescription: "A hands-on science experiment you can do at home.",
      category: "Science",
      ageMin: 9,
      ageMax: 12,
      duration: 30,
      difficulty: "Beginner",
      location: "Online — join from home",
      locationType: "Online",
      price: null,
      priceType: "Free",
      provider: "Curious Minds Lab",
      verified: true,
      steps: [
        "Gather simple ingredients from your kitchen",
        "Build your volcano shape with clay or cardboard",
        "Mix the ingredients and predict what will happen",
        "Watch the eruption and note what surprised you",
      ],
      discoveries: ["Curiosity", "Observation", "Cause and effect"],
      safetyInfo: "Parent supervision recommended. All materials are household-safe.",
    },
    {
      id: "podcast-intro",
      title: "Record Your First Podcast Clip",
      description:
        "Learn how to use a microphone, plan a short topic, and record a 2-minute audio clip about something you care about.",
      shortDescription: "Plan, record, and listen back to your own audio clip.",
      category: "Media",
      ageMin: 11,
      ageMax: 15,
      duration: 75,
      difficulty: "Intermediate",
      location: "Media Lab, City Center",
      locationType: "In-person",
      price: 20,
      priceType: "Paid",
      provider: "VoiceBox Media",
      verified: true,
      steps: [
        "Pick a topic you want to talk about for 2 minutes",
        "Write a few bullet points — no script needed",
        "Learn microphone basics and do a test recording",
        "Record your clip and listen back together",
      ],
      discoveries: ["Communication", "Confidence", "Storytelling"],
      safetyInfo: "Supervised recording environment. Content reviewed before sharing.",
    },
    {
      id: "basketball-basics",
      title: "Try Basketball for the First Time",
      description:
        "Learn dribbling, passing, and shooting in a friendly, no-pressure session. All skill levels welcome.",
      shortDescription: "A welcoming intro to basketball — no experience needed.",
      category: "Sports",
      ageMin: 10,
      ageMax: 14,
      duration: 90,
      difficulty: "Beginner",
      location: "Community Sports Center",
      locationType: "In-person",
      price: 10,
      priceType: "Paid",
      provider: "Active Youth Club",
      verified: true,
      steps: [
        "Warm up with fun movement games",
        "Practice dribbling at your own pace",
        "Try passing with a partner",
        "Take a few shots — no scorekeeping!",
      ],
      discoveries: ["Teamwork", "Coordination", "Persistence"],
      safetyInfo: "Certified coach. First-aid kit on site.",
    },
    {
      id: "origami-garden",
      title: "Fold an Origami Garden",
      description: "Create flowers, leaves, and butterflies from paper using simple folding techniques.",
      shortDescription: "Make a mini paper garden with origami folding.",
      category: "Crafts",
      ageMin: 9,
      ageMax: 13,
      duration: 40,
      difficulty: "Beginner",
      location: "Online — live workshop",
      locationType: "Online",
      price: null,
      priceType: "Free",
      provider: "Paper Dreams Studio",
      verified: true,
      steps: [
        "Learn the basic fold techniques",
        "Fold your first simple flower",
        "Try a butterfly or leaf design",
        "Arrange your creations into a mini garden",
      ],
      discoveries: ["Patience", "Fine motor skills", "Creativity"],
      safetyInfo: "Child-safe scissors only when needed. Virtual supervision.",
    },
    {
      id: "beat-making",
      title: "Make Your First Beat",
      description:
        "Use a simple digital tool to layer sounds and create a short music loop. No music theory required.",
      shortDescription: "Layer sounds and create a short beat — no experience needed.",
      category: "Music",
      ageMin: 10,
      ageMax: 15,
      duration: 50,
      difficulty: "Beginner",
      location: "Sound Studio, West Side",
      locationType: "In-person",
      price: 18,
      priceType: "Paid",
      provider: "Rhythm Room",
      verified: true,
      steps: [
        "Explore the beat-making app interface",
        "Pick a drum pattern that feels good",
        "Add a melody or bass line",
        "Play your beat and tweak what you like",
      ],
      discoveries: ["Rhythm", "Creativity", "Experimentation"],
      safetyInfo: "Headphones provided. Volume-limited equipment.",
    },
    {
      id: "nature-walk-journal",
      title: "Nature Walk & Discovery Journal",
      description:
        "Take a guided walk outdoors, collect observations, and sketch or write about what you find.",
      shortDescription: "Explore outdoors and record what you discover.",
      category: "Nature",
      ageMin: 9,
      ageMax: 14,
      duration: 60,
      difficulty: "Beginner",
      location: "Riverside Park",
      locationType: "In-person",
      price: null,
      priceType: "Free",
      provider: "Green Explorers",
      verified: true,
      steps: [
        "Meet your guide and get your journal",
        "Walk slowly and notice plants, insects, and sounds",
        "Sketch or describe three things that caught your eye",
        "Share one surprise with the group",
      ],
      discoveries: ["Observation", "Mindfulness", "Curiosity about nature"],
      safetyInfo: "Trained guide. Group stays on marked paths.",
    },
    {
      id: "pizza-from-scratch",
      title: "Make Pizza From Scratch",
      description: "Mix dough, choose toppings, and bake your own personal pizza. Taste your creation!",
      shortDescription: "Mix, top, and bake your own personal pizza.",
      category: "Cooking",
      ageMin: 10,
      ageMax: 14,
      duration: 90,
      difficulty: "Intermediate",
      location: "Kitchen Classroom, Food District",
      locationType: "In-person",
      price: 22,
      priceType: "Paid",
      provider: "Little Chefs Academy",
      verified: true,
      steps: [
        "Mix and knead your pizza dough",
        "Roll it out and add sauce",
        "Choose and arrange your toppings",
        "Bake, slice, and taste your creation",
      ],
      discoveries: ["Following steps", "Creativity", "Patience"],
      safetyInfo: "Food-safe kitchen. Adult supervision for oven use.",
    },
    {
      id: "logo-design",
      title: "Design a Logo for an Imaginary Team",
      description:
        "Create a logo for a made-up sports team, band, or club using simple design principles.",
      shortDescription: "Design a logo for an imaginary team or club.",
      category: "Design",
      ageMin: 11,
      ageMax: 15,
      duration: 55,
      difficulty: "Beginner",
      location: "Online — design workshop",
      locationType: "Online",
      price: null,
      priceType: "Free",
      provider: "Design Playground",
      verified: true,
      steps: [
        "Invent a team or club name and personality",
        "Sketch 3 rough logo ideas on paper",
        "Pick your favorite and refine it digitally",
        "Share your logo and explain your choices",
      ],
      discoveries: ["Visual thinking", "Creativity", "Decision making"],
      safetyInfo: "Online session with verified mentor. No personal data shared.",
    },
    {
      id: "lemonade-stand",
      title: "Plan a Mini Lemonade Stand",
      description:
        "Work through the basics of planning a small project — costs, pricing, and talking to customers — with a fun lemonade stand simulation.",
      shortDescription: "Plan and simulate running a mini lemonade stand.",
      category: "Business",
      ageMin: 10,
      ageMax: 14,
      duration: 70,
      difficulty: "Intermediate",
      location: "Youth Innovation Hub",
      locationType: "In-person",
      price: 12,
      priceType: "Paid",
      provider: "Young Makers Collective",
      verified: true,
      unexpected: true,
      steps: [
        "Figure out what you need and what it costs",
        "Set a price and practice explaining your stand",
        "Run a short simulation with pretend customers",
        "Reflect on what was fun and what was tricky",
      ],
      discoveries: ["Planning", "Communication", "Problem solving"],
      safetyInfo: "Simulation only — no real money handling required.",
    },
    {
      id: "stop-motion",
      title: "Create a Stop-Motion Animation",
      description: "Use your phone or tablet to make a short stop-motion clip with everyday objects.",
      shortDescription: "Make a short animation using stop-motion techniques.",
      category: "Media",
      ageMin: 9,
      ageMax: 13,
      duration: 65,
      difficulty: "Intermediate",
      location: "Online — from home",
      locationType: "Online",
      price: null,
      priceType: "Free",
      provider: "Frame by Frame Kids",
      verified: true,
      unexpected: true,
      steps: [
        "Set up a simple scene with objects or drawings",
        "Take photos, moving things a tiny bit each time",
        "Play back your animation and adjust",
        "Add a title or sound if you want",
      ],
      discoveries: ["Patience", "Storytelling", "Attention to detail"],
      safetyInfo: "Uses your own device. Parent consent for camera use.",
    },
    {
      id: "coding-puzzle",
      title: "Solve a Coding Puzzle",
      description: "Try visual block coding to guide a character through a maze. No typing required.",
      shortDescription: "Guide a character through a maze using block coding.",
      category: "Technology",
      ageMin: 9,
      ageMax: 12,
      duration: 35,
      difficulty: "Beginner",
      location: "Online — self-paced",
      locationType: "Online",
      price: null,
      priceType: "Free",
      provider: "CodeQuest Kids",
      verified: true,
      steps: [
        "Learn how blocks represent actions",
        "Plan your path through the maze",
        "Run your code and see what happens",
        "Debug and try a different approach",
      ],
      discoveries: ["Logical thinking", "Problem solving", "Persistence"],
      safetyInfo: "Ad-free platform. No account required for trial.",
    },
    {
      id: "capoeira-trial",
      title: "Try Capoeira for a Day",
      description:
        "Experience this unique blend of movement, rhythm, and play from Brazil. Completely beginner-friendly.",
      shortDescription: "Try capoeira — movement, rhythm, and play combined.",
      category: "Sports",
      ageMin: 10,
      ageMax: 15,
      duration: 60,
      difficulty: "Beginner",
      location: "Movement Studio, East End",
      locationType: "In-person",
      price: 8,
      priceType: "Paid",
      provider: "Capoeira Roots",
      verified: true,
      unexpected: true,
      steps: [
        "Learn basic movements at your own pace",
        "Practice rhythm with simple clapping games",
        "Try partner movements in a safe, playful way",
        "Cool down and share how it felt",
      ],
      discoveries: ["Body awareness", "Rhythm", "Cultural exploration"],
      safetyInfo: "Certified instructor. Modified for all fitness levels.",
    },
  ];

  var testimonials = [
    {
      id: "parent-1",
      quote:
        "[Placeholder] My daughter tried robotics and watercolor in the same month. She didn't love everything — and that was the point. She's learning what she enjoys without anyone telling her what to become.",
      author: "Sarah M.",
      role: "Parent",
      avatar: "linear-gradient(to bottom right, #2FA7A0, #28356B)",
    },
    {
      id: "child-1",
      quote:
        "[Placeholder] I thought I'd be bad at coding, but the puzzle was actually fun. I didn't finish it the first time and that was okay. I want to try the robot thing next!",
      author: "Alex, 12",
      role: "Child",
      avatar: "linear-gradient(to bottom right, #F6C453, #F47C6C)",
    },
    {
      id: "provider-1",
      quote:
        "[Placeholder] We love hosting curious kids who just want to try something new. There's no pressure to be perfect — just explore and see what happens.",
      author: "Jamie K.",
      role: "Provider",
      avatar: "linear-gradient(to bottom right, #EEEAFE, #818cf8)",
    },
  ];

  var defaultProfile = {
    triedActivities: ["volcano-lab", "watercolor-sky"],
    savedActivities: ["mini-robot", "beat-making"],
    notNowActivities: ["basketball-basics"],
    reflections: [
      {
        activityId: "volcano-lab",
        enjoyed: true,
        difficulty: "easy",
        wouldTryAgain: true,
        likedMost: "Watching the eruption!",
        wantToTryNext: "Something with robots",
        completedAt: "2026-02-10",
      },
      {
        activityId: "watercolor-sky",
        enjoyed: true,
        difficulty: "medium",
        wouldTryAgain: true,
        likedMost: "Mixing colors for the sunset",
        wantToTryNext: "Maybe animation",
        completedAt: "2026-02-15",
      },
    ],
    discoveries: [
      "I enjoy creating things with my hands.",
      "I like watching cause-and-effect in science.",
      "I prefer activities where I can see results quickly.",
    ],
  };

  var defaultFilters = {
    age: "",
    category: "All",
    location: "",
    duration: "",
    difficulty: "All",
    locationType: "All",
    priceType: "All",
  };

  var state = {
    profile: loadProfile(),
    filters: Object.assign({}, defaultFilters),
    unexpectedIndex: 0,
    unexpectedAnimating: false,
    reflection: { enjoyed: undefined, difficulty: undefined, wouldTryAgain: undefined, likedMost: "", wantToTryNext: "" },
    signupRole: "parent",
    showCelebration: false,
    reflectOpen: false,
    currentActivityId: null,
  };

  function loadProfile() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return JSON.parse(JSON.stringify(defaultProfile));
  }

  function persistProfile() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.profile));
  }

  function getActivityById(id) {
    return activities.filter(function (a) {
      return a.id === id;
    })[0];
  }

  function unexpectedPool() {
    return activities.filter(function (a) {
      return a.unexpected;
    });
  }

  function categoriesExplored() {
    var ids = {};
    state.profile.triedActivities.forEach(function (id) {
      ids[id] = true;
    });
    var cats = [];
    activities.forEach(function (a) {
      if (ids[a.id] && cats.indexOf(a.category) === -1) cats.push(a.category);
    });
    return cats;
  }

  function enjoyedActivities() {
    return state.profile.reflections
      .filter(function (r) {
        return r.enjoyed;
      })
      .map(function (r) {
        return r.activityId;
      });
  }

  function isSaved(id) {
    return state.profile.savedActivities.indexOf(id) !== -1;
  }
  function isNotNow(id) {
    return state.profile.notNowActivities.indexOf(id) !== -1;
  }
  function isTried(id) {
    return state.profile.triedActivities.indexOf(id) !== -1;
  }

  function saveActivity(id) {
    if (!isSaved(id)) state.profile.savedActivities.push(id);
    state.profile.notNowActivities = state.profile.notNowActivities.filter(function (x) {
      return x !== id;
    });
    persistProfile();
  }

  function unsaveActivity(id) {
    state.profile.savedActivities = state.profile.savedActivities.filter(function (x) {
      return x !== id;
    });
    persistProfile();
  }

  function markNotNow(id) {
    if (!isNotNow(id)) state.profile.notNowActivities.push(id);
    state.profile.savedActivities = state.profile.savedActivities.filter(function (x) {
      return x !== id;
    });
    persistProfile();
  }

  function removeNotNow(id) {
    state.profile.notNowActivities = state.profile.notNowActivities.filter(function (x) {
      return x !== id;
    });
    persistProfile();
  }

  function completeActivity(reflection) {
    if (state.profile.triedActivities.indexOf(reflection.activityId) === -1) {
      state.profile.triedActivities.push(reflection.activityId);
    }
    state.profile.reflections = state.profile.reflections.filter(function (r) {
      return r.activityId !== reflection.activityId;
    });
    state.profile.reflections.push(reflection);
    var activity = getActivityById(reflection.activityId);
    if (reflection.enjoyed && activity) {
      activity.discoveries.forEach(function (d) {
        var phrase = "I might enjoy activities involving " + d.toLowerCase() + ".";
        if (state.profile.discoveries.indexOf(phrase) === -1) state.profile.discoveries.push(phrase);
      });
      state.profile.discoveries = state.profile.discoveries.slice(0, 8);
    }
    state.profile.notNowActivities = state.profile.notNowActivities.filter(function (x) {
      return x !== reflection.activityId;
    });
    persistProfile();
    state.showCelebration = true;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function btn(href, label, variant, size, extraClass, attrs) {
    var cls = "btn btn-" + (variant || "primary") + " btn-" + (size || "md") + (extraClass ? " " + extraClass : "");
    if (href) return '<a href="' + href + '" class="' + cls + '"' + (attrs || "") + ">" + label + "</a>";
    return '<button type="button" class="' + cls + '"' + (attrs || "") + ">" + label + "</button>";
  }

  function badge(text, variant) {
    return '<span class="badge badge-' + (variant || "default") + '">' + text + "</span>";
  }

  function sectionHeader(opts) {
    return (
      '<div class="section-header ' +
      (opts.align === "left" ? "" : "center") +
      '">' +
      (opts.eyebrow ? '<p class="eyebrow">' + opts.eyebrow + "</p>" : "") +
      "<h2>" +
      opts.title +
      "</h2>" +
      (opts.description ? '<p class="lede">' + opts.description + "</p>" : "") +
      "</div>"
    );
  }

  function safeExploration() {
    return (
      '<div class="safe-box">' +
      '<h3 class="text-xl font-bold navy mb-2">Safe Exploration</h3>' +
      '<p class="muted mb-6">You\'re allowed to try, fail, stop, retry, change your mind, or try something completely different. No grades. No rankings. No pass or fail.</p>' +
      '<div class="chip-row">' +
      '<span class="chip chip-yellow">' +
      icon("sparkles", 16) +
      " Try</span>" +
      '<span class="chip chip-teal">' +
      icon("refresh", 16) +
      " Learn</span>" +
      '<span class="chip chip-coral">' +
      icon("rotate-ccw", 16) +
      " Change</span>" +
      '<span class="chip chip-lavender">' +
      icon("arrow-right", 16) +
      " Explore</span>" +
      "</div></div>"
    );
  }

  function activityCard(a, compact) {
    var emoji = CATEGORY_EMOJI[a.category] || "✨";
    var grad = ACTIVITY_GRADIENTS[a.id] || "linear-gradient(to bottom right, #28356B, #2FA7A0)";
    var price = a.priceType === "Free" ? badge("Free", "yellow") : badge("$" + a.price);
    return (
      '<article class="card card-hover activity-card">' +
      '<div class="activity-cover' +
      (compact ? " compact" : "") +
      '" style="background:' +
      grad +
      '" role="img" aria-label="' +
      escapeHtml(a.title) +
      ' activity visual">' +
      '<div class="activity-emoji">' +
      emoji +
      "</div>" +
      (a.verified
        ? '<div style="position:absolute;right:0.75rem;top:0.75rem">' +
          badge(icon("shield-check", 12) + " Verified", "verified") +
          "</div>"
        : "") +
      "</div>" +
      '<div class="activity-body">' +
      badge(a.category, "lavender") +
      '<h3 class="text-xl font-bold navy mb-2 line-clamp-2" style="font-size:1.125rem;margin-top:0.75rem">' +
      escapeHtml(a.title) +
      "</h3>" +
      '<p class="muted text-sm line-clamp-2" style="flex:1;margin-bottom:1rem">' +
      escapeHtml(a.shortDescription) +
      "</p>" +
      '<div class="meta-row">' +
      "<span>" +
      icon("users", 14) +
      " Ages " +
      a.ageMin +
      "–" +
      a.ageMax +
      "</span>" +
      "<span>" +
      icon("clock", 14) +
      " " +
      a.duration +
      " min</span>" +
      "<span>" +
      icon("map-pin", 14) +
      " " +
      a.locationType +
      "</span>" +
      "</div>" +
      '<div class="card-footer">' +
      '<div class="flex gap-2">' +
      badge(a.difficulty, "teal") +
      price +
      "</div>" +
      btn("#/activities/" + a.id, "Explore Activity", "secondary", "sm") +
      "</div></div></article>"
    );
  }

  function filterActivities(list, filters) {
    return list.filter(function (a) {
      if (filters.age && (a.ageMin > Number(filters.age) || a.ageMax < Number(filters.age))) return false;
      if (filters.category !== "All" && a.category !== filters.category) return false;
      if (filters.duration && a.duration > Number(filters.duration)) return false;
      if (filters.difficulty !== "All" && a.difficulty !== filters.difficulty) return false;
      if (filters.locationType !== "All" && a.locationType !== filters.locationType) return false;
      if (filters.priceType !== "All" && a.priceType !== filters.priceType) return false;
      if (filters.location && a.location.toLowerCase().indexOf(filters.location.toLowerCase()) === -1) return false;
      return true;
    });
  }

  function optionList(options, selected) {
    return options
      .map(function (o) {
        return (
          '<option value="' +
          escapeHtml(o.value) +
          '"' +
          (String(selected) === String(o.value) ? " selected" : "") +
          ">" +
          escapeHtml(o.label) +
          "</option>"
        );
      })
      .join("");
  }

  function renderFilters() {
    var f = state.filters;
    var ages = [{ value: "", label: "Any age" }];
    for (var i = 9; i <= 15; i++) ages.push({ value: String(i), label: i + " years" });
    var cats = [{ value: "All", label: "All categories" }].concat(
      categories.map(function (c) {
        return { value: c.id, label: c.label };
      })
    );
    return (
      '<div class="filters">' +
      '<div class="filters-grid">' +
      '<div class="field"><label for="f-age">Age</label><select id="f-age" data-filter="age">' +
      optionList(ages, f.age) +
      "</select></div>" +
      '<div class="field"><label for="f-cat">Category</label><select id="f-cat" data-filter="category">' +
      optionList(cats, f.category) +
      "</select></div>" +
      '<div class="field"><label for="f-dur">Duration</label><select id="f-dur" data-filter="duration">' +
      optionList(
        [
          { value: "", label: "Any duration" },
          { value: "30", label: "Up to 30 min" },
          { value: "60", label: "Up to 60 min" },
          { value: "90", label: "Up to 90 min" },
        ],
        f.duration
      ) +
      "</select></div>" +
      '<div class="field"><label for="f-diff">Difficulty</label><select id="f-diff" data-filter="difficulty">' +
      optionList(
        [
          { value: "All", label: "Any level" },
          { value: "Beginner", label: "Beginner" },
          { value: "Intermediate", label: "Intermediate" },
          { value: "Advanced", label: "Advanced" },
        ],
        f.difficulty
      ) +
      "</select></div>" +
      '<div class="field"><label for="f-fmt">Format</label><select id="f-fmt" data-filter="locationType">' +
      optionList(
        [
          { value: "All", label: "Any format" },
          { value: "Online", label: "Online" },
          { value: "In-person", label: "In-person" },
          { value: "Hybrid", label: "Hybrid" },
        ],
        f.locationType
      ) +
      "</select></div>" +
      '<div class="field"><label for="f-price">Price</label><select id="f-price" data-filter="priceType">' +
      optionList(
        [
          { value: "All", label: "Any price" },
          { value: "Free", label: "Free" },
          { value: "Paid", label: "Paid" },
        ],
        f.priceType
      ) +
      "</select></div>" +
      '<div class="field"><label for="f-loc">Location</label><input id="f-loc" data-filter="location" type="text" placeholder="City or area..." value="' +
      escapeHtml(f.location) +
      '"></div>' +
      "</div>" +
      '<div class="filters-actions">' +
      btn("", "Clear filters", "ghost", "sm", "", ' data-action="clear-filters"') +
      btn("", icon("shuffle", 16) + " Try Something Unexpected", "outline", "sm", "", ' data-action="shuffle"') +
      "</div></div>"
    );
  }

  function unexpectedBanner() {
    var pool = unexpectedPool();
    var activity = pool[state.unexpectedIndex] || pool[0];
    if (!activity) return "";
    return (
      '<div class="unexpected">' +
      '<div class="unexpected-inner">' +
      "<div>" +
      '<p class="eyebrow" style="color:var(--yellow);display:flex;align-items:center;gap:0.5rem">' +
      icon("sparkles", 16) +
      " Try Something Unexpected</p>" +
      '<h3 class="text-2xl font-bold" style="transition:transform .3s' +
      (state.unexpectedAnimating ? ";transform:scale(.95);opacity:.7" : "") +
      '">' +
      escapeHtml(activity.title) +
      "</h3>" +
      '<p class="mt-2" style="color:rgba(255,255,255,.8)">' +
      escapeHtml(activity.shortDescription) +
      "</p></div>" +
      '<div class="flex gap-3 flex-wrap">' +
      btn("#/activities/" + activity.id, "Explore Activity", "primary") +
      btn("", icon("shuffle", 16) + " Shuffle", "outline-light", "md", "", ' data-action="shuffle"') +
      "</div></div></div>"
    );
  }

  function constellation() {
    var cats = categoriesExplored();
    if (!cats.length) {
      return (
        '<div class="constellation empty">' +
        '<div class="center">' +
        '<div style="margin:0 auto 1rem;display:flex;height:5rem;width:5rem;align-items:center;justify-content:center;border-radius:999px;background:#fff;box-shadow:var(--shadow-soft)"><span class="animate-pulse-soft" style="font-size:1.875rem">✨</span></div>' +
        '<p class="font-bold navy">Your constellation is waiting</p>' +
        '<p class="muted text-sm mt-2">Try an activity to start mapping your interests</p>' +
        "</div></div>"
      );
    }
    var stars = "";
    for (var i = 0; i < 30; i++) {
      stars +=
        '<div class="dot animate-pulse-soft" style="left:' +
        ((i * 17 + 5) % 95) +
        "%;top:" +
        ((i * 23 + 10) % 90) +
        "%;animation-delay:" +
        i * 0.2 +
        's"></div>';
    }
    var groups = cats
      .map(function (cat, i) {
        var tried = activities.filter(function (a) {
          return a.category === cat && isTried(a.id);
        });
        var items = tried
          .map(function (a) {
            return '<li class="muted" style="color:rgba(255,255,255,.8);font-size:.875rem">↳ ' + escapeHtml(a.title) + "</li>";
          })
          .join("");
        return (
          '<div class="constellation-group animate-float" style="animation-delay:' +
          i * 0.5 +
          's"><div class="flex items-center gap-2 mb-3"><span style="height:.75rem;width:.75rem;border-radius:999px;background:var(--yellow);box-shadow:0 0 12px #F6C453"></span><span class="font-bold" style="color:var(--yellow)">' +
          cat +
          "</span></div><ul style=\"border-left:2px solid rgba(47,167,160,.5);padding-left:1rem\">" +
          items +
          "</ul></div>"
        );
      })
      .join("");
    return (
      '<div class="constellation"><div style="position:absolute;inset:0;opacity:.3">' +
      stars +
      '</div><h3 class="font-bold" style="position:relative;color:#fff;margin-bottom:1.5rem">Interest Constellation</h3><div class="grid-cards" style="position:relative">' +
      groups +
      "</div></div>"
    );
  }

  function parentDashboardContent() {
    var enjoyed = enjoyedActivities();
    var enjoyedList = activities.filter(function (a) {
      return enjoyed.indexOf(a.id) !== -1;
    });
    var notEnjoyed = state.profile.reflections
      .filter(function (r) {
        return !r.enjoyed;
      })
      .map(function (r) {
        return getActivityById(r.activityId);
      })
      .filter(Boolean);
    var savedList = activities.filter(function (a) {
      return isSaved(a.id);
    });
    var cats = categoriesExplored();
    var supportTips = [
      { title: "Ask open questions", text: '"What was the most surprising part?" works better than "Did you like it?"' },
      { title: "Let them choose", text: "Offer options, but let your child pick what to try next." },
      { title: "Encourage trying again", text: 'A "not now" today might become a "yes!" next year.' },
      { title: "Don't compare", text: "Every child's exploration journey is different — and that's the point." },
      { title: "Changing interests is normal", text: "Loving art in September and robotics in March is perfectly fine." },
    ];
    return (
      '<div class="stat-grid mb-10">' +
      [
        { ic: "compass", label: "Activities tried", value: state.profile.triedActivities.length },
        { ic: "heart", label: "Categories explored", value: cats.length },
        { ic: "heart", label: "Activities enjoyed", value: enjoyed.length },
        { ic: "bookmark", label: "Saved activities", value: state.profile.savedActivities.length },
      ]
        .map(function (s) {
          return (
            '<div class="card card-pad-md"><div style="color:var(--teal);margin-bottom:.5rem">' +
            icon(s.ic, 24) +
            '</div><p class="text-2xl font-bold navy">' +
            s.value +
            '</p><p class="text-sm muted">' +
            s.label +
            "</p></div>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="grid-2 mb-10" style="gap:2rem">' +
      "<section><h2 class=\"flex items-center gap-2 text-xl font-bold navy mb-4\">" +
      icon("heart", 20) +
      " Activities your child enjoyed</h2>" +
      (enjoyedList.length
        ? "<ul class=\"space-y\">" +
          enjoyedList
            .map(function (a) {
              return (
                '<li><div class="card card-pad-md flex items-center justify-between"><div><p class="font-bold navy">' +
                escapeHtml(a.title) +
                '</p><p class="text-sm muted">' +
                a.category +
                "</p></div>" +
                badge("Enjoyed", "teal") +
                "</div></li>"
              );
            })
            .join("") +
          "</ul>"
        : '<div class="card card-pad-md muted">No enjoyed activities recorded yet.</div>') +
      "</section>" +
      "<section><h2 class=\"flex items-center gap-2 text-xl font-bold navy mb-4\">" +
      icon("message-circle", 20) +
      ' Useful discoveries (including "not for me")</h2>' +
      (notEnjoyed.length
        ? "<ul class=\"space-y\">" +
          notEnjoyed
            .map(function (a) {
              return (
                '<li><div class="card card-pad-md"><p class="font-bold navy">' +
                escapeHtml(a.title) +
                '</p><p class="text-sm muted">Your child explored this — that\'s valuable learning too.</p></div></li>'
              );
            })
            .join("") +
          "</ul>"
        : '<div class="card card-pad-md muted">Every "not really" is still a useful discovery.</div>') +
      "</section></div>" +
      "<section class=\"mb-10\"><h2 class=\"flex items-center gap-2 text-xl font-bold navy mb-4\">" +
      icon("history", 20) +
      " Exploration history</h2>" +
      (state.profile.reflections.length
        ? '<div class="space-y">' +
          state.profile.reflections
            .map(function (r) {
              var a = getActivityById(r.activityId);
              if (!a) return "";
              return (
                '<div class="card card-pad-md" style="display:flex;flex-direction:column;gap:.5rem"><div><p class="font-bold navy">' +
                escapeHtml(a.title) +
                '</p><p class="text-sm muted">' +
                (r.enjoyed ? "Showed interest in" : "Explored") +
                " · " +
                escapeHtml(r.completedAt) +
                "</p>" +
                (r.likedMost ? '<p class="text-sm mt-2">Liked: "' + escapeHtml(r.likedMost) + '"</p>' : "") +
                '</div><div class="flex gap-2">' +
                (r.enjoyed ? badge("Enjoyed", "yellow") : "") +
                (r.wouldTryAgain ? badge("Would try again", "teal") : "") +
                "</div></div>"
              );
            })
            .join("") +
          "</div>"
        : '<div class="card card-pad-md muted">No reflections yet.</div>') +
      "</section>" +
      "<section class=\"mb-10\"><h2 class=\"flex items-center gap-2 text-xl font-bold navy mb-4\">" +
      icon("bookmark", 20) +
      " Saved & upcoming</h2>" +
      (savedList.length
        ? '<div class="grid-2">' +
          savedList
            .map(function (a) {
              return (
                '<div class="card card-pad-md flex items-center justify-between"><div><p class="font-bold navy">' +
                escapeHtml(a.title) +
                '</p><p class="text-sm muted">' +
                icon("calendar", 12) +
                " " +
                a.duration +
                " min · " +
                a.locationType +
                "</p></div>" +
                btn("#/activities/" + a.id, "View", "primary", "sm") +
                "</div>"
              );
            })
            .join("") +
          "</div>"
        : '<div class="card card-pad-md muted">No saved activities yet.</div>') +
      "</section>" +
      (cats.length
        ? '<section class="mb-10"><h2 class="text-xl font-bold navy mb-4">Categories explored</h2><div class="flex flex-wrap gap-2">' +
          cats
            .map(function (c) {
              return badge("Your child explored " + c, "lavender");
            })
            .join("") +
          "</div></section>"
        : "") +
      '<section class="card card-pad-lg mb-10"><div class="section-header" style="margin-bottom:2rem;text-align:left"><p class="eyebrow">Guidance</p><h2 style="font-size:1.875rem">How to support your child</h2></div><div class="grid-3">' +
      supportTips
        .map(function (tip) {
          return (
            '<div class="card card-pad-sm" style="background:var(--cream)"><h3 class="font-bold navy mb-2">' +
            escapeHtml(tip.title) +
            '</h3><p class="text-sm muted">' +
            escapeHtml(tip.text) +
            "</p></div>"
          );
        })
        .join("") +
      '</div></section><div class="center" style="border-radius:var(--radius-card);border:1px solid rgba(47,167,160,.2);background:rgba(47,167,160,.05);padding:1.5rem"><p class="text-xl font-bold navy">We never tell you what your child "should become."</p><p class="muted mt-2">We simply help you see what they\'ve explored, enjoyed, and discovered — so you can support their curiosity.</p>' +
      btn("#/safety", "Learn About Safety", "secondary", "md", "mt-6") +
      "</div>"
    );
  }

  function renderHome() {
    var homeCats = categories.filter(function (c) {
      return ["Technology", "Science", "Art", "Music", "Sports", "Design", "Media", "Nature"].indexOf(c.id) !== -1;
    });
    var bubbles = [
      { emoji: "🤖", label: "Robotics", x: "10%", y: "15%", delay: "0s", size: "1.5rem" },
      { emoji: "🎨", label: "Art", x: "65%", y: "8%", delay: "0.5s", size: "1.25rem" },
      { emoji: "🧪", label: "Science", x: "75%", y: "45%", delay: "1s", size: "1.5rem" },
      { emoji: "🎵", label: "Music", x: "5%", y: "55%", delay: "1.5s", size: "1.25rem" },
      { emoji: "⚽", label: "Sports", x: "40%", y: "70%", delay: "0.8s", size: "1.125rem" },
      { emoji: "📷", label: "Media", x: "55%", y: "25%", delay: "1.2s", size: "1.125rem" },
      { emoji: "🌿", label: "Nature", x: "25%", y: "35%", delay: "0.3s", size: "1.25rem" },
    ];
    var steps = [
      { num: "01", ic: "compass", title: "Discover", desc: "Find something you've never tried before.", cls: "grad-navy" },
      { num: "02", ic: "hand", title: "Try", desc: "Experience it through a simple hands-on activity.", cls: "grad-teal" },
      { num: "03", ic: "message-circle", title: "Reflect", desc: "Tell us what you enjoyed and how the experience felt.", cls: "grad-coral" },
      { num: "04", ic: "refresh", title: "Explore Again", desc: "Use what you discovered to choose your next adventure.", cls: "grad-yellow" },
    ];
    var stars = "";
    for (var i = 0; i < 20; i++) {
      stars +=
        '<div class="star" style="left:' +
        ((i * 23 + 5) % 100) +
        "%;top:" +
        ((i * 17 + 10) % 100) +
        '%"></div>';
    }
    return (
      '<section class="hero"><div class="hero-blob hero-blob-a"></div><div class="hero-blob hero-blob-b"></div>' +
      '<div class="hero-grid">' +
      "<div><p class=\"pill\">For curious explorers aged 9–15</p>" +
      '<h1 class="text-balance">Let Curiosity Lead the Way.</h1>' +
      '<p class="hero-copy">Explore new activities, try something different, and discover more about yourself — one experience at a time.</p>' +
      '<div class="hero-actions">' +
      btn("#/explore", "Start Exploring", "primary", "lg") +
      btn("#/how-it-works", "How It Works", "outline", "lg") +
      "</div></div>" +
      '<div class="hero-visual" aria-hidden="true"><div class="hero-ring"></div><div class="hero-center"><div class="animate-float"><div class="hero-compass">🧭</div><p class="font-bold navy text-sm">Explore everything!</p></div></div>' +
      bubbles
        .map(function (b) {
          return (
            '<div class="bubble animate-float" style="left:' +
            b.x +
            ";top:" +
            b.y +
            ";animation-delay:" +
            b.delay +
            ";font-size:" +
            b.size +
            '"><span role="img" aria-label="' +
            b.label +
            '">' +
            b.emoji +
            "</span></div>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="bg-white section-pad"><div class="wrap"><div class="grid-2" style="align-items:center;gap:3rem">' +
      sectionHeader({
        align: "left",
        eyebrow: "The opportunity",
        title: "Sometimes, you just haven't found your thing yet.",
        description:
          "Many children only get exposed to a handful of activities — school subjects, one sport, maybe an art class. Without the chance to try something unfamiliar, how would you ever know what you actually enjoy?",
      }) +
      '<div class="problem-panel"><div class="problem-list">' +
      [
        { emoji: "🏫", text: "Limited exposure at school" },
        { emoji: "🔄", text: "Same activities, year after year" },
        { emoji: "❓", text: "Never tried robotics, pottery, or podcasting" },
        { emoji: "✨", text: "Hidden interests waiting to be discovered" },
      ]
        .map(function (item) {
          return (
            '<div class="problem-item"><span style="font-size:1.5rem" aria-hidden="true">' +
            item.emoji +
            '</span><p class="font-bold navy">' +
            item.text +
            "</p></div>"
          );
        })
        .join("") +
      "</div></div></div></div></section>" +
      '<section class="bg-cream section-pad"><div class="wrap">' +
      sectionHeader({
        eyebrow: "Simple process",
        title: "How it works",
        description: "No tests. No career paths. Just a loop of discovery that never has to end.",
      }) +
      '<div class="grid-4">' +
      steps
        .map(function (s) {
          return (
            '<div class="step-card"><div class="icon-box ' +
            s.cls +
            '">' +
            icon(s.ic, 28) +
            '</div><span class="text-sm muted" style="font-weight:700;letter-spacing:.06em;text-transform:uppercase">Step ' +
            s.num +
            '</span><h3 class="text-xl font-bold navy mt-2 mb-2">' +
            s.title +
            '</h3><p class="muted">' +
            s.desc +
            "</p></div>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="bg-white section-pad"><div class="wrap">' +
      sectionHeader({
        eyebrow: "Many worlds to explore",
        title: "Explore different worlds",
        description: "From building robots to painting skies — every category is a door to something new.",
      }) +
      '<div class="grid-4">' +
      homeCats
        .map(function (c) {
          return (
            '<a class="category-card grad-' +
            c.id.toLowerCase() +
            '" href="#/explore?category=' +
            encodeURIComponent(c.id) +
            '"><span class="bg-icon">' +
            c.icon +
            '</span><span style="display:block;font-size:1.875rem;margin-bottom:.75rem" aria-hidden="true">' +
            c.icon +
            '</span><h3 class="text-xl font-bold mb-2">' +
            c.label +
            '</h3><p class="text-sm" style="color:rgba(255,255,255,.8)">' +
            c.description +
            "</p></a>"
          );
        })
        .join("") +
      '</div><div class="center mt-10">' +
      btn("#/explore", "Explore All Activities", "primary", "lg") +
      "</div></div></section>" +
      '<section class="path-panel section-pad"><div class="wrap">' +
      sectionHeader({
        eyebrow: "No pressure",
        title: "There's no wrong turn here.",
        description: "Didn't like it? That's useful. Loved it? Explore further. Changed your mind? That's okay too.",
      }) +
      '<div class="path-card"><svg viewBox="0 0 100 100" style="margin:0 auto;height:12rem;width:100%;max-width:28rem" aria-hidden="true"><path d="M 50 90 Q 20 75 20 65 Q 10 50 35 35 Q 50 20 50 10" fill="none" stroke="#2FA7A0" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.5"/><path d="M 50 90 Q 80 75 80 65 Q 90 50 65 35 Q 50 20 50 10" fill="none" stroke="#F6C453" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.5"/>' +
      [
        { x: 50, y: 90, label: "Start", active: true },
        { x: 20, y: 65, label: "Art", active: false },
        { x: 80, y: 65, label: "Tech", active: false },
        { x: 35, y: 35, label: "Music", active: false },
        { x: 65, y: 35, label: "Science", active: false },
        { x: 50, y: 10, label: "???", active: true },
      ]
        .map(function (n) {
          return (
            '<g><circle cx="' +
            n.x +
            '" cy="' +
            n.y +
            '" r="' +
            (n.active ? 5 : 4) +
            '" fill="' +
            (n.active ? "#F6C453" : "#28356B") +
            '" opacity="' +
            (n.active ? 1 : 0.6) +
            '"/><text x="' +
            n.x +
            '" y="' +
            (n.y - 8) +
            '" text-anchor="middle" font-size="5" fill="#28356B" font-weight="600">' +
            n.label +
            "</text></g>"
          );
        })
        .join("") +
      '</svg><div class="grid-3 mt-8">' +
      [
        { emoji: "🤷", text: "Didn't love it? That's a discovery." },
        { emoji: "❤️", text: "Loved it? Go deeper." },
        { emoji: "🔄", text: "Changed your mind? Totally normal." },
      ]
        .map(function (item) {
          return (
            '<div class="center" style="border-radius:.75rem;background:var(--cream);padding:1rem"><span style="display:block;font-size:1.5rem;margin-bottom:.5rem" aria-hidden="true">' +
            item.emoji +
            '</span><p class="text-sm font-bold navy">' +
            item.text +
            "</p></div>"
          );
        })
        .join("") +
      "</div></div></div></section>" +
      '<section class="bg-cream section-pad"><div class="wrap-lg">' +
      safeExploration() +
      "</div></section>" +
      '<section class="bg-white section-pad"><div class="wrap"><div class="grid-2" style="align-items:center;gap:3rem">' +
      '<div class="lg-order-1" style="order:2"><div class="parents-quote"><p>"I don\'t need to know what my child will become. I just want them to have the chance to discover what they enjoy."</p><ul>' +
      [
        { ic: "eye", text: "Follow your child's exploration journey" },
        { ic: "heart", text: "See what activities they enjoyed" },
        { ic: "hand-heart", text: "Support without forcing a direction" },
      ]
        .map(function (f) {
          return (
            '<li class="feature-row"><div class="feature-icon">' +
            icon(f.ic, 20) +
            "</div><span>" +
            f.text +
            "</span></li>"
          );
        })
        .join("") +
      "</ul></div></div>" +
      '<div class="lg-order-2" style="order:1">' +
      sectionHeader({
        align: "left",
        eyebrow: "For parents",
        title: "Support their curiosity, don't choose for them.",
        description:
          "Parents can follow their child's exploration journey, understand what activities they enjoyed, and support future exploration — without forcing a specific direction.",
      }) +
      btn("#/for-parents", "See How It Works for Parents", "secondary") +
      "</div></div></div></section>" +
      '<section class="bg-cream section-pad"><div class="wrap">' +
      sectionHeader({
        eyebrow: "Safety first",
        title: "Safe exploration, every step",
        description: "We take trust seriously — for children, parents, and activity providers alike.",
      }) +
      '<div class="grid-4">' +
      [
        { ic: "shield", title: "Verified providers", desc: "Every activity partner is reviewed" },
        { ic: "users", title: "Age-appropriate", desc: "Experiences matched to age ranges" },
        { ic: "map-pin", title: "Clear locations", desc: "Know exactly where activities happen" },
        { ic: "eye", title: "Parent visibility", desc: "Follow your child's journey safely" },
      ]
        .map(function (item) {
          return (
            '<div class="safety-tile"><div class="safety-icon">' +
            icon(item.ic, 28) +
            '</div><h3 class="font-bold navy mb-2">' +
            item.title +
            '</h3><p class="text-sm muted">' +
            item.desc +
            "</p></div>"
          );
        })
        .join("") +
      '</div><div class="center mt-10">' +
      btn("#/safety", "Learn About Safety", "outline") +
      "</div></div></section>" +
      '<section class="bg-white section-pad"><div class="wrap">' +
      sectionHeader({
        eyebrow: "Stories from our community",
        title: "Real explorers, real discoveries",
        description: "Placeholder testimonials — replace with real stories as your community grows.",
      }) +
      '<div class="grid-3">' +
      testimonials
        .map(function (t) {
          return (
            '<div class="card card-pad-md card-hover" style="display:flex;flex-direction:column;height:100%"><div class="flex items-center gap-3 mb-4"><div style="display:flex;height:3rem;width:3rem;align-items:center;justify-content:center;border-radius:999px;background:' +
            t.avatar +
            ';color:#fff;font-weight:700" aria-hidden="true">' +
            escapeHtml(t.author.charAt(0)) +
            '</div><div><p class="font-bold navy">' +
            escapeHtml(t.author) +
            '</p><p class="text-sm muted">' +
            t.role +
            "</p></div></div><blockquote class=\"muted\" style=\"flex:1;line-height:1.7\">\"" +
            escapeHtml(t.quote) +
            '"</blockquote></div>'
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="cta-final"><div style="position:absolute;inset:0;opacity:.2">' +
      stars +
      '</div><div class="wrap-sm" style="position:relative"><h2 class="text-balance text-3xl font-bold" style="color:#fff">Ready to discover something new?</h2><p class="mt-4" style="color:rgba(255,255,255,.8);font-size:1.125rem">You don\'t have to know yet. You just have to start exploring.</p><div class="hero-actions" style="justify-content:center">' +
      btn("#/explore", "Start Exploring", "primary", "lg") +
      btn("#/how-it-works", "How It Works", "outline-light", "lg") +
      "</div></div></section>"
    );
  }

  function renderExplore() {
    var filtered = filterActivities(activities, state.filters);
    var cards =
      filtered.length === 0
        ? '<div class="card card-pad-lg center"><p class="text-xl font-bold navy">No activities match your filters</p><p class="muted mt-2">Try adjusting your filters or explore something unexpected!</p></div>'
        : '<div class="grid-cards">' +
          filtered
            .map(function (a) {
              return activityCard(a);
            })
            .join("") +
          "</div>";
    return (
      '<div class="bg-cream section-pad"><div class="wrap"><div class="center mb-10"><h1 class="page-title text-balance text-3xl">Where will curiosity take you?</h1><p class="lede">Browse activities and discover possibilities — no pressure to choose a path.</p></div><div class="mb-8">' +
      unexpectedBanner() +
      '</div><div class="mb-8">' +
      renderFilters() +
      '</div><p class="muted text-sm mb-6">Showing ' +
      filtered.length +
      " " +
      (filtered.length === 1 ? "activity" : "activities") +
      "</p>" +
      cards +
      "</div></div>"
    );
  }

  function renderActivity(id) {
    var a = getActivityById(id);
    if (!a) {
      return (
        '<div class="wrap-sm center section-pad"><h1 class="text-2xl font-bold navy">Activity not found</h1>' +
        btn("#/explore", "Back to Explore", "primary", "md", "mt-6") +
        "</div>"
      );
    }
    state.currentActivityId = id;
    var saved = isSaved(a.id);
    var notNow = isNotNow(a.id);
    var tried = isTried(a.id);
    var grad = ACTIVITY_GRADIENTS[a.id];
    return (
      '<div class="bg-cream"><div class="detail-hero" style="background:' +
      grad +
      '" role="img" aria-label="' +
      escapeHtml(a.title) +
      '"><div class="emoji">' +
      (CATEGORY_EMOJI[a.category] || "✨") +
      '</div><div class="shade"></div><div class="content"><a class="back-link" href="#/explore">' +
      icon("arrow-left", 16) +
      " Back to Explore</a><h1 class=\"text-3xl font-bold\" style=\"color:#fff\">" +
      escapeHtml(a.title) +
      "</h1></div></div>" +
      '<div class="wrap-lg" style="padding:2rem 1rem">' +
      '<p class="muted mb-6" style="font-size:1.125rem">' +
      escapeHtml(a.description) +
      '</p><div class="flex flex-wrap gap-2 mb-8">' +
      badge(a.category, "lavender") +
      badge(icon("users", 12) + " Ages " + a.ageMin + "–" + a.ageMax) +
      badge(icon("clock", 12) + " " + a.duration + " min") +
      badge(a.difficulty, "teal") +
      badge(icon("map-pin", 12) + " " + a.locationType) +
      (a.priceType === "Free" ? badge("Free", "yellow") : badge("$" + a.price)) +
      (a.verified ? badge(icon("shield-check", 12) + " Verified", "verified") : "") +
      '</div><div class="grid-2 mb-8">' +
      '<div class="card card-pad-md"><h3 class="text-sm muted mb-2" style="font-weight:600;text-transform:uppercase">Provider</h3><p class="font-bold navy">' +
      escapeHtml(a.provider) +
      "</p></div>" +
      '<div class="card card-pad-md"><h3 class="text-sm muted mb-2" style="font-weight:600;text-transform:uppercase">Location</h3><p class="font-bold navy">' +
      escapeHtml(a.location) +
      "</p></div></div>" +
      '<div class="card card-pad-md mb-8" style="border:1px solid rgba(47,167,160,.2);background:rgba(47,167,160,.05)"><h3 class="font-bold navy mb-2 flex items-center gap-2">' +
      icon("shield-check", 18) +
      " Safety Information</h3><p class=\"muted\">" +
      escapeHtml(a.safetyInfo) +
      "</p></div>" +
      '<section class="mb-10"><h2 class="text-2xl font-bold navy mb-6">What will you do?</h2>' +
      a.steps
        .map(function (step, i) {
          return (
            '<div class="step-row"><span class="step-num">' +
            String(i + 1).padStart(2, "0") +
            '</span><p style="padding-top:.5rem">' +
            escapeHtml(step) +
            "</p></div>"
          );
        })
        .join("") +
      '</section><section class="mb-10"><h2 class="text-2xl font-bold navy mb-4">What might you discover?</h2><p class="text-sm muted mb-4">These are observations about the experience — not career predictions.</p><div class="flex flex-wrap gap-2">' +
      a.discoveries
        .map(function (d) {
          return badge(d, "teal");
        })
        .join("") +
      '</div></section><div class="card card-pad-md mb-10" style="background:rgba(238,234,254,.3)"><h2 class="text-xl font-bold navy mb-2">What if I don\'t like it?</h2><p class="muted">That\'s okay. Every experience teaches you something — even when it\'s "I\'m not into this right now." You can always try something else.</p></div>' +
      '<div class="flex-actions">' +
      btn("", tried ? "Reflect Again" : "Try This Activity", "primary", "lg", "", ' data-action="open-reflect"') +
      btn(
        "",
        saved ? icon("bookmark-check", 18) + " Saved" : icon("bookmark", 18) + " Save for Later",
        saved ? "secondary" : "outline",
        "lg",
        "",
        ' data-action="toggle-save"'
      ) +
      (notNow
        ? '<span class="badge badge-coral" style="align-self:center;padding:.5rem 1rem;font-size:.875rem">On your "Not Now" list</span>'
        : btn("", icon("ban", 18) + " Not Now", "ghost", "lg", "", ' data-action="not-now"')) +
      "</div></div></div>"
    );
  }

  function renderDiscovery() {
    var triedList = activities.filter(function (a) {
      return isTried(a.id);
    });
    var savedList = activities.filter(function (a) {
      return isSaved(a.id);
    });
    var notNowList = activities.filter(function (a) {
      return isNotNow(a.id);
    });
    var wantToTry = savedList.filter(function (a) {
      return !isTried(a.id);
    });
    var stats = [
      { label: "Activities Tried", value: state.profile.triedActivities.length, ic: "compass" },
      { label: "Categories Explored", value: categoriesExplored().length, ic: "sparkles" },
      { label: "Things Enjoyed", value: enjoyedActivities().length, ic: "heart" },
      { label: "Saved for Later", value: state.profile.savedActivities.length, ic: "bookmark" },
    ];
    return (
      '<div class="bg-cream section-pad"><div class="wrap"><div class="mb-10"><h1 class="page-title text-3xl">My Discovery</h1><p class="lede">Your personal exploration map — patterns, not predictions.</p></div>' +
      '<div class="stat-grid mb-10">' +
      stats
        .map(function (s) {
          return (
            '<div class="card card-pad-md center"><div style="color:var(--teal);margin-bottom:.5rem">' +
            icon(s.ic, 28) +
            '</div><p class="text-3xl font-bold navy">' +
            s.value +
            '</p><p class="text-sm muted">' +
            s.label +
            "</p></div>"
          );
        })
        .join("") +
      '</div><div class="mb-10">' +
      constellation() +
      "</div>" +
      (state.profile.discoveries.length
        ? '<section class="mb-10"><h2 class="text-2xl font-bold navy mb-4">Things I discovered about myself</h2><div class="grid-2">' +
          state.profile.discoveries
            .map(function (d) {
              return (
                '<div class="card card-pad-md flex" style="align-items:flex-start;gap:.75rem;background:rgba(238,234,254,.3)"><span style="font-size:1.25rem" aria-hidden="true">💡</span><p class="font-bold navy">' +
                escapeHtml(d) +
                "</p></div>"
              );
            })
            .join("") +
          "</div></section>"
        : "") +
      '<div class="mb-10">' +
      safeExploration() +
      '</div><section class="mb-10"><h2 class="text-2xl font-bold navy mb-4">Activities I Tried</h2>' +
      (triedList.length
        ? '<div class="grid-cards">' +
          triedList
            .map(function (a) {
              return activityCard(a, true);
            })
            .join("") +
          "</div>"
        : '<div class="empty-state"><div style="margin-bottom:1rem;display:flex;height:4rem;width:4rem;align-items:center;justify-content:center;border-radius:999px;background:#fff;color:var(--teal);box-shadow:var(--shadow-soft)">' +
          icon("compass", 32) +
          '</div><h3 class="text-xl font-bold navy mb-2">No activities yet</h3><p class="muted mb-6">Your first adventure is waiting. Pick something that looks interesting!</p>' +
          btn("#/explore", "Start Exploring") +
          "</div>") +
      "</section>" +
      (wantToTry.length
        ? '<section class="mb-10"><h2 class="text-2xl font-bold navy mb-4">Things I Want to Try</h2><div class="grid-cards">' +
          wantToTry
            .map(function (a) {
              return activityCard(a, true);
            })
            .join("") +
          "</div></section>"
        : "") +
      (notNowList.length
        ? '<section class="mb-10"><h2 class="flex items-center gap-2 text-2xl font-bold navy mb-2">' +
          icon("rotate-ccw", 24) +
          ' My "Not Now" List</h2><p class="muted mb-4">Interests change — you can revisit these anytime.</p><div class="space-y">' +
          notNowList
            .map(function (a) {
              return (
                '<div class="card card-pad-md"><div style="display:flex;flex-direction:column;gap:.75rem"><div>' +
                badge(a.category, "lavender") +
                '<h3 class="font-bold navy mt-2">' +
                escapeHtml(a.title) +
                '</h3><p class="text-sm muted">' +
                escapeHtml(a.shortDescription) +
                '</p></div><div class="flex gap-2">' +
                btn("", "Revisit", "outline", "sm", "", ' data-action="revisit" data-id="' + a.id + '"') +
                btn("#/activities/" + a.id, "View", "primary", "sm") +
                "</div></div></div>"
              );
            })
            .join("") +
          "</div></section>"
        : "") +
      '<div class="center" style="border-radius:var(--radius-card);background:linear-gradient(to right,var(--navy),#3730a3);padding:2rem;color:#fff"><h2 class="text-2xl font-bold">Want to discover something new?</h2><p class="mt-2" style="color:rgba(255,255,255,.8)">Your next adventure is waiting.</p>' +
      btn("#/explore", "Explore Activities", "primary", "md", "mt-6") +
      "</div></div></div>"
    );
  }

  function renderForParents() {
    return (
      "<div><section class=\"page-hero-navy\"><div class=\"wrap-sm\">" +
      badge("For Parents", "verified") +
      '<h1 class="text-3xl font-bold mt-4" style="color:#fff">Support their curiosity, don\'t choose for them.</h1><p class="mt-4" style="color:rgba(255,255,255,.8);font-size:1.125rem">Ahdaf gives your child safe opportunities to explore — and gives you visibility without pressure or career predictions.</p></div></section>' +
      '<section class="section-pad"><div class="wrap grid-3">' +
      [
        { title: "Safe exploration", desc: "Verified providers, age-appropriate activities, and clear safety information." },
        { title: "Full visibility", desc: "See what your child tried, enjoyed, and saved — without judgment." },
        { title: "No career pressure", desc: 'We show patterns and interests, never "your child should become X."' },
      ]
        .map(function (item) {
          return (
            '<div class="card card-pad-md card-hover"><h3 class="text-xl font-bold navy mb-2">' +
            item.title +
            '</h3><p class="muted">' +
            item.desc +
            "</p></div>"
          );
        })
        .join("") +
      '</div></section><section class="bg-cream section-pad"><div class="wrap"><h2 class="text-2xl font-bold navy mb-8">Preview: Parent Dashboard</h2>' +
      parentDashboardContent() +
      "</div></section></div>"
    );
  }

  function renderParentDashboard() {
    return (
      '<div class="bg-cream section-pad"><div class="wrap"><div class="mb-10" style="display:flex;flex-direction:column;gap:1rem"><div>' +
      badge("Parent Dashboard", "teal") +
      '<h1 class="page-title text-3xl mt-4">Your child\'s exploration journey</h1><p class="muted mt-2">Neutral insights to help you support — not steer — their discovery.</p></div>' +
      btn("#/safety", icon("shield", 16) + " Safety & Trust", "outline") +
      "</div>" +
      parentDashboardContent() +
      "</div></div>"
    );
  }

  function renderHowItWorks() {
    var steps = [
      { ic: "compass", title: "Discover", desc: "Browse activities and find something you've never tried. No quiz, no test — just curiosity.", cls: "grad-navy" },
      { ic: "hand", title: "Try", desc: "Join a hands-on experience — online or in person. Make mistakes. Ask questions. Have fun.", cls: "grad-teal" },
      { ic: "message-circle", title: "Reflect", desc: "Share how it felt with simple questions. Did you enjoy it? What surprised you?", cls: "grad-coral" },
      { ic: "refresh", title: "Explore Again", desc: "Use what you learned to pick your next adventure. There is no finish line.", cls: "grad-yellow" },
    ];
    return (
      '<div class="bg-cream"><section class="section-pad"><div class="wrap">' +
      sectionHeader({
        eyebrow: "The journey",
        title: "How Ahdaf works",
        description: "A simple loop of discovery — never a path to a single destination.",
      }) +
      '<div class="grid-2">' +
      steps
        .map(function (s, i) {
          return (
            '<div class="card card-pad-lg" style="position:relative;overflow:hidden"><span style="position:absolute;right:-1rem;top:-1rem;font-size:6rem;font-weight:800;color:rgba(40,53,107,.05)">' +
            String(i + 1).padStart(2, "0") +
            '</span><div class="icon-box ' +
            s.cls +
            '">' +
            icon(s.ic, 28) +
            '</div><h3 class="text-2xl font-bold navy mb-2">' +
            s.title +
            '</h3><p class="muted">' +
            s.desc +
            "</p></div>"
          );
        })
        .join("") +
      '</div></div></section><section class="bg-white section-pad"><div class="wrap-lg">' +
      safeExploration() +
      '</div></section><section class="section-pad"><div class="wrap-sm center"><h2 class="text-2xl font-bold navy mb-4">What Ahdaf is not</h2><div class="grid-2">' +
      ["Not a career test", "Not a personality quiz", "Not school or homework", "Not a ranking system"]
        .map(function (item) {
          return '<div class="not-item">✗ ' + item + "</div>";
        })
        .join("") +
      "</div>" +
      btn("#/explore", "Start Exploring", "primary", "lg", "mt-10") +
      "</div></section></div>"
    );
  }

  function renderSafety() {
    var sections = [
      { ic: "shield", title: "Why safety matters", content: "Children deserve spaces where they can explore freely — and parents deserve confidence that those spaces are safe, supervised, and age-appropriate. Safety is not an afterthought; it is foundational to everything we do." },
      { ic: "file-check", title: "How providers are verified", content: "Every activity provider goes through a verification process including background checks, facility review, activity plan assessment, and reference validation. Providers must meet our safety standards before listing any experience." },
      { ic: "users", title: "Age-appropriate activities", content: "Each activity includes a clear age range, difficulty level, and description of what children will do. We review content to ensure it matches the stated age group and developmental stage." },
      { ic: "users", title: "Mentor & provider verification", content: "Instructors and mentors working with children are verified individually. We require training in child safety and clear conduct guidelines for all provider staff." },
      { ic: "lock", title: "Parent consent & privacy", content: "Parental consent is required for children under 13. We collect only the data needed to support exploration and never sell personal information. Children's data is protected under strict privacy policies." },
      { ic: "map-pin", title: "Activity location information", content: "Every in-person activity includes a verified address, meeting point, and accessibility information. Parents receive full location details before booking or participation." },
      { ic: "phone", title: "Emergency & contact information", content: "Providers must supply emergency contact protocols. Parents have access to provider contact information and can reach our support team at any time during an activity." },
    ];
    return (
      '<div class="bg-cream"><section class="bg-white section-pad" style="border-bottom:1px solid rgba(40,53,107,.05)"><div class="wrap-sm center"><div class="safety-icon" style="margin-bottom:1.5rem">' +
      icon("shield", 32) +
      '</div><h1 class="page-title text-3xl">Safety & Trust</h1><p class="lede">A calm, professional commitment to keeping every explorer safe.</p></div></section>' +
      '<section class="section-pad"><div class="wrap-lg space-y">' +
      sections
        .map(function (s) {
          return (
            '<div class="card card-pad-md flex" style="gap:1.25rem"><div style="display:flex;height:3rem;width:3rem;flex-shrink:0;align-items:center;justify-content:center;border-radius:.75rem;background:rgba(40,53,107,.05);color:var(--navy)">' +
            icon(s.ic, 24) +
            '</div><div><h2 class="text-xl font-bold navy mb-2">' +
            s.title +
            '</h2><p class="muted">' +
            s.content +
            "</p></div></div>"
          );
        })
        .join("") +
      '</div></section><section style="background:var(--navy);color:#fff" class="section-pad"><div class="wrap-sm center"><h2 class="text-3xl font-bold" style="color:#fff">Questions about safety?</h2><p class="mt-4" style="color:rgba(255,255,255,.7);font-size:1.125rem">Our team is here to help parents feel confident about every exploration.</p>' +
      btn("", "Contact Safety Team", "primary", "md", "mt-4", ' data-action="contact-safety"') +
      "</div></section></div>"
    );
  }

  function renderAbout() {
    return (
      '<div class="bg-cream section-pad"><div class="wrap-sm">' +
      sectionHeader({
        align: "left",
        eyebrow: "About Ahdaf",
        title: "Exploration, not prediction.",
        description:
          "We believe children aged 9–15 need meaningful opportunities to explore unfamiliar activities — because limited exposure can restrict their ability to discover what they enjoy, what they are good at, and what they want to pursue further.",
      }) +
      '<div class="muted space-y" style="line-height:1.7"><div><h2 class="text-xl font-bold navy mb-3">Our point of view</h2><p>Children don\'t need to know what they want yet. They need the chance to try, reflect, and discover — without being told who they should become. Ahdaf creates an environment where children feel comfortable trying, failing, and trying something else.</p></div><div><h2 class="text-xl font-bold navy mb-3">What we build</h2><p>A platform that connects curious children with verified activity providers — from robotics workshops to nature walks, from beat-making to origami. Every experience is designed to be low-pressure, hands-on, and reflective.</p></div><div><h2 class="text-xl font-bold navy mb-3">Who we serve</h2><p>Children are the explorers. Parents are the trusted supporters. Activity providers, schools, and youth organizations are the partners who make discovery possible.</p></div><div class="card card-pad-md" style="background:rgba(238,234,254,.4)"><p class="text-xl font-bold navy">"You don\'t have to know yet. You just have to start exploring."</p></div></div>' +
      '<div class="flex-actions mt-10">' +
      btn("#/explore", "Start Exploring") +
      btn("#/for-partners", "Partner With Us", "outline") +
      "</div></div></div>"
    );
  }

  function renderPartners() {
    var process = [
      { step: "Apply", desc: "Tell us about your organization and the experiences you offer." },
      { step: "Verification", desc: "We review your credentials, safety practices, and facilities." },
      { step: "Create Activity", desc: "List beginner-friendly experiences designed for discovery." },
      { step: "Children Discover", desc: "Curious explorers find and try your activities." },
      { step: "Receive Bookings", desc: "Manage participation and grow your community impact." },
    ];
    return (
      '<div class="bg-cream"><section class="partner-hero"><div class="wrap-sm"><h1 class="text-3xl font-bold">Give children a chance to discover what you do.</h1><p class="mt-4" style="color:rgba(255,255,255,.8);font-size:1.125rem">Partner with Ahdaf to offer low-pressure, discovery-focused experiences that help children explore — not choose a career.</p>' +
      btn("", "Become a Partner", "primary", "lg", "mt-8", ' data-action="become-partner"') +
      '</div></section><section class="section-pad"><div class="wrap">' +
      sectionHeader({
        title: "Who can partner?",
        description: "If you offer hands-on experiences for children, we'd love to hear from you.",
      }) +
      '<div class="chip-row">' +
      ["Activity centers", "Mentors & professionals", "Workshops & studios", "Schools", "Clubs & youth organizations"]
        .map(function (t) {
          return '<span class="card card-pad-sm" style="border-radius:999px;font-size:.875rem;font-weight:600;color:var(--navy)">' + t + "</span>";
        })
        .join("") +
      '</div></div></section><section class="bg-white section-pad"><div class="wrap-sm">' +
      sectionHeader({ title: "How partnering works" }) +
      process
        .map(function (item, i) {
          return (
            "<div>" +
            '<div class="card card-pad-md flex items-center gap-3"><div style="display:flex;height:3rem;width:3rem;flex-shrink:0;align-items:center;justify-content:center;border-radius:999px;background:var(--teal);color:#fff;font-weight:700;font-size:1.125rem">' +
            (i + 1) +
            '</div><div><h3 class="font-bold navy">' +
            item.step +
            '</h3><p class="text-sm muted">' +
            item.desc +
            "</p></div></div>" +
            (i < process.length - 1
              ? '<div class="center" style="padding:.5rem 0;color:var(--muted)">' + icon("arrow-down", 20) + "</div>"
              : "") +
            "</div>"
          );
        })
        .join("") +
      '</div></section><section class="section-pad"><div class="wrap-lg">' +
      sectionHeader({ title: "Why partner with Ahdaf?" }) +
      '<div class="grid-2">' +
      [
        "Reach curious children actively looking to explore",
        "Verified partner badge builds parent trust",
        "Simple activity listing and booking tools",
        "Focus on discovery, not competition or rankings",
      ]
        .map(function (b) {
          return (
            '<div class="card card-pad-md flex" style="align-items:flex-start;gap:.75rem"><span style="color:var(--teal);flex-shrink:0">' +
            icon("check-circle", 22) +
            '</span><p class="navy">' +
            b +
            "</p></div>"
          );
        })
        .join("") +
      '</div><div class="center mt-10">' +
      btn("", "Become a Partner", "primary", "lg", "", ' data-action="become-partner"') +
      "</div></div></section></div>"
    );
  }

  function renderLogin() {
    return (
      '<div class="auth-wrap"><div class="card card-pad-md" style="width:100%;max-width:28rem"><h1 class="text-2xl font-bold navy mb-2">Welcome back</h1><p class="muted mb-8">Log in to continue your exploration journey.</p>' +
      '<form data-form="login" class="space-y"><div class="field"><label for="login-email">Email</label><input id="login-email" type="email" placeholder="you@example.com" required></div><div class="field"><label for="login-pass">Password</label><input id="login-pass" type="password" placeholder="••••••••" required></div><button class="btn btn-primary btn-md w-full" type="submit">Log In</button></form>' +
      '<p class="center text-sm muted mt-6">Don\'t have an account? <a href="#/signup" style="font-weight:600;color:var(--teal)">Sign up</a></p></div></div>'
    );
  }

  function renderSignup() {
    var role = state.signupRole;
    return (
      '<div class="auth-wrap"><div class="card card-pad-md" style="width:100%;max-width:28rem"><h1 class="text-2xl font-bold navy mb-2">Start exploring</h1><p class="muted mb-8">Create an account to begin your discovery journey.</p>' +
      '<div class="role-toggle"><button type="button" class="' +
      (role === "parent" ? "active" : "") +
      '" data-action="role" data-role="parent">I\'m a parent</button><button type="button" class="' +
      (role === "child" ? "active" : "") +
      '" data-action="role" data-role="child">I\'m a child</button></div>' +
      '<form data-form="signup" class="space-y"><div class="field"><label for="su-name">Name</label><input id="su-name" type="text" placeholder="Your name" required></div><div class="field"><label for="su-email">Email</label><input id="su-email" type="email" placeholder="you@example.com" required></div><div class="field"><label for="su-pass">Password</label><input id="su-pass" type="password" placeholder="••••••••" required></div>' +
      (role === "child"
        ? '<div class="field"><label for="su-parent">Parent email (for consent)</label><input id="su-parent" type="email" placeholder="parent@example.com" required></div>'
        : "") +
      '<button class="btn btn-primary btn-md w-full" type="submit">Create Account</button></form>' +
      '<p class="center text-sm muted mt-6">Already have an account? <a href="#/login" style="font-weight:600;color:var(--teal)">Log in</a></p></div></div>'
    );
  }

  function renderModals() {
    var root = document.getElementById("modal-root");
    var html = "";
    if (state.reflectOpen) {
      var r = state.reflection;
      html +=
        '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-scrim" data-action="close-reflect"></div><div class="modal-panel modal-lg"><div class="flex items-center justify-between mb-6"><h2 id="modal-title" class="text-xl font-bold navy">How was it?</h2><button class="btn btn-ghost btn-sm" data-action="close-reflect" aria-label="Close dialog">' +
        icon("x", 20) +
        "</button></div>" +
        '<form data-form="reflect" class="space-y"><fieldset><legend class="font-bold navy mb-3">Did you enjoy it?</legend><div class="flex gap-3">' +
        '<button type="button" class="choice-btn' +
        (r.enjoyed === true ? " active-teal" : "") +
        '" data-action="reflect-enjoyed" data-value="true">Yes!</button>' +
        '<button type="button" class="choice-btn' +
        (r.enjoyed === false ? " active-teal" : "") +
        '" data-action="reflect-enjoyed" data-value="false">Not really</button></div></fieldset>' +
        '<fieldset><legend class="font-bold navy mb-3">Was it easy or difficult?</legend><div class="flex flex-wrap gap-3">' +
        ["easy", "medium", "hard"]
          .map(function (d) {
            return (
              '<button type="button" class="choice-btn' +
              (r.difficulty === d ? " active-navy" : "") +
              '" data-action="reflect-diff" data-value="' +
              d +
              '">' +
              d +
              "</button>"
            );
          })
          .join("") +
        "</div></fieldset>" +
        '<fieldset><legend class="font-bold navy mb-3">Would you try it again?</legend><div class="flex gap-3">' +
        '<button type="button" class="choice-btn' +
        (r.wouldTryAgain === true ? " active-yellow" : "") +
        '" data-action="reflect-again" data-value="true">Maybe!</button>' +
        '<button type="button" class="choice-btn' +
        (r.wouldTryAgain === false ? " active-yellow" : "") +
        '" data-action="reflect-again" data-value="false">Not now</button></div></fieldset>' +
        '<div class="field"><label>What part did you like most?</label><input type="text" id="liked-most" placeholder="Tell us what stood out..." value="' +
        escapeHtml(r.likedMost || "") +
        '"></div>' +
        '<div class="field"><label>What would you like to try next?</label><input type="text" id="try-next" placeholder="Anything curious you?" value="' +
        escapeHtml(r.wantToTryNext || "") +
        '"></div>' +
        '<div class="flex-actions" style="padding-top:.5rem"><button class="btn btn-primary btn-md" type="submit" style="flex:1">Save My Reflection</button>' +
        btn("#/explore", "Explore Something Else", "ghost") +
        "</div></form></div></div>";
    }
    if (state.showCelebration) {
      html +=
        '<div class="modal-backdrop" role="dialog" aria-modal="true"><div class="modal-scrim" data-action="close-celebrate"></div><div class="modal-panel modal-md"><div class="flex items-center justify-between mb-6"><h2 class="text-xl font-bold navy">You discovered something new! 🎉</h2><button class="btn btn-ghost btn-sm" data-action="close-celebrate" aria-label="Close dialog">' +
        icon("x", 20) +
        '</button></div><div class="animate-celebrate center"><div style="margin:0 auto 1.5rem;display:flex;height:6rem;width:6rem;align-items:center;justify-content:center;border-radius:999px;background:linear-gradient(to bottom right,var(--yellow),var(--coral));font-size:2.25rem">✨</div><p class="mb-2" style="font-size:1.125rem">Every try teaches you something — even when it doesn\'t go perfectly.</p><p class="muted mb-8">Your exploration profile has been updated. Want to discover something else?</p><div class="flex-actions" style="justify-content:center">' +
        btn("#/explore", "Explore More", "primary", "md", "", ' data-action="close-celebrate"') +
        btn("#/my-discovery", "View My Discovery", "outline", "md", "", ' data-action="close-celebrate"') +
        "</div></div></div></div>";
    }
    root.innerHTML = html;
  }

  function parseRoute() {
    var raw = (location.hash || "#/").replace(/^#/, "");
    if (!raw || raw === "/") return { path: "/", params: {}, parts: [] };
    var qIndex = raw.indexOf("?");
    var path = qIndex === -1 ? raw : raw.slice(0, qIndex);
    var query = qIndex === -1 ? "" : raw.slice(qIndex + 1);
    var params = {};
    query.split("&").forEach(function (pair) {
      if (!pair) return;
      var parts = pair.split("=");
      params[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1] || "");
    });
    var parts = path.replace(/^\/+|\/+$/g, "").split("/");
    return { path: "/" + parts.join("/"), params: params, parts: parts };
  }

  function render() {
    var route = parseRoute();
    var main = document.getElementById("main");
    var html = "";
    if (route.path === "/") html = renderHome();
    else if (route.path === "/explore") {
      if (route.params.category) state.filters.category = route.params.category;
      html = renderExplore();
    } else if (route.parts[0] === "activities") html = renderActivity(route.parts[1]);
    else if (route.path === "/my-discovery") html = renderDiscovery();
    else if (route.path === "/for-parents") html = renderForParents();
    else if (route.path === "/for-parents/dashboard") html = renderParentDashboard();
    else if (route.path === "/how-it-works") html = renderHowItWorks();
    else if (route.path === "/safety") html = renderSafety();
    else if (route.path === "/about") html = renderAbout();
    else if (route.path === "/for-partners") html = renderPartners();
    else if (route.path === "/login") html = renderLogin();
    else if (route.path === "/signup") html = renderSignup();
    else
      html =
        '<div class="wrap-sm center section-pad"><h1 class="text-2xl font-bold navy">Page not found</h1>' +
        btn("#/", "Back home", "primary", "md", "mt-6") +
        "</div>";
    main.innerHTML = html;
    renderModals();
    window.scrollTo(0, 0);
    closeMenu();
  }

  function closeMenu() {
    var menu = document.getElementById("mobile-menu");
    var toggle = document.getElementById("menu-toggle");
    var iconMenu = document.getElementById("icon-menu");
    var iconClose = document.getElementById("icon-close");
    if (!menu) return;
    menu.hidden = true;
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    if (iconMenu) iconMenu.classList.remove("hidden");
    if (iconClose) iconClose.classList.add("hidden");
  }

  function toggleMenu() {
    var menu = document.getElementById("mobile-menu");
    var toggle = document.getElementById("menu-toggle");
    var iconMenu = document.getElementById("icon-menu");
    var iconClose = document.getElementById("icon-close");
    var open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    iconMenu.classList.toggle("hidden", open);
    iconClose.classList.toggle("hidden", !open);
  }

  function shuffleUnexpected() {
    var pool = unexpectedPool();
    if (!pool.length) return;
    state.unexpectedAnimating = true;
    state.unexpectedIndex = (state.unexpectedIndex + 1) % pool.length;
    render();
    setTimeout(function () {
      state.unexpectedAnimating = false;
      var title = document.querySelector(".unexpected h3");
      if (title) title.style.transform = "";
    }, 400);
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest("a[href^='#/']");
    if (link) closeMenu();

    var actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    var action = actionEl.getAttribute("data-action");
    if (action === "shuffle") shuffleUnexpected();
    if (action === "clear-filters") {
      state.filters = Object.assign({}, defaultFilters);
      render();
    }
    if (action === "toggle-save") {
      if (isSaved(state.currentActivityId)) unsaveActivity(state.currentActivityId);
      else saveActivity(state.currentActivityId);
      render();
    }
    if (action === "not-now") {
      markNotNow(state.currentActivityId);
      render();
    }
    if (action === "open-reflect") {
      state.reflectOpen = true;
      state.reflection = { enjoyed: undefined, difficulty: undefined, wouldTryAgain: undefined, likedMost: "", wantToTryNext: "" };
      renderModals();
    }
    if (action === "close-reflect") {
      state.reflectOpen = false;
      renderModals();
    }
    if (action === "close-celebrate") {
      state.showCelebration = false;
      renderModals();
    }
    if (action === "revisit") {
      removeNotNow(actionEl.getAttribute("data-id"));
      render();
    }
    if (action === "role") {
      state.signupRole = actionEl.getAttribute("data-role");
      render();
    }
    if (action === "reflect-enjoyed") {
      state.reflection.enjoyed = actionEl.getAttribute("data-value") === "true";
      renderModals();
    }
    if (action === "reflect-diff") {
      state.reflection.difficulty = actionEl.getAttribute("data-value");
      renderModals();
    }
    if (action === "reflect-again") {
      state.reflection.wouldTryAgain = actionEl.getAttribute("data-value") === "true";
      renderModals();
    }
    if (action === "contact-safety" || action === "become-partner") {
      alert("This is a prototype — no backend is connected yet.");
    }
  });

  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el.hasAttribute("data-filter")) {
      state.filters[el.getAttribute("data-filter")] = el.value;
      render();
      var loc = document.getElementById("f-loc");
      if (loc && el.id !== "f-loc") loc.focus();
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target.id === "f-loc") {
      state.filters.location = e.target.value;
      var filtered = filterActivities(activities, state.filters);
      var count = document.querySelector(".wrap > p.muted");
      if (count) {
        count.textContent =
          "Showing " + filtered.length + " " + (filtered.length === 1 ? "activity" : "activities");
      }
      var cardsHost = count && count.nextElementSibling;
      if (cardsHost) {
        cardsHost.outerHTML =
          filtered.length === 0
            ? '<div class="card card-pad-lg center"><p class="text-xl font-bold navy">No activities match your filters</p><p class="muted mt-2">Try adjusting your filters or explore something unexpected!</p></div>'
            : '<div class="grid-cards">' +
              filtered
                .map(function (a) {
                  return activityCard(a);
                })
                .join("") +
              "</div>";
      }
    }
    if (e.target.id === "liked-most") state.reflection.likedMost = e.target.value;
    if (e.target.id === "try-next") state.reflection.wantToTryNext = e.target.value;
  });

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (form.getAttribute("data-form") === "login") {
      e.preventDefault();
      alert("Login is a prototype — no authentication backend connected yet.");
    }
    if (form.getAttribute("data-form") === "signup") {
      e.preventDefault();
      alert("Sign up is a prototype — no authentication backend connected yet.");
    }
    if (form.getAttribute("data-form") === "reflect") {
      e.preventDefault();
      var r = state.reflection;
      if (r.enjoyed === undefined || !r.difficulty || r.wouldTryAgain === undefined) return;
      completeActivity({
        activityId: state.currentActivityId,
        enjoyed: r.enjoyed,
        difficulty: r.difficulty,
        wouldTryAgain: r.wouldTryAgain,
        likedMost: r.likedMost || "",
        wantToTryNext: r.wantToTryNext || "",
        completedAt: new Date().toISOString().split("T")[0],
      });
      state.reflectOpen = false;
      render();
    }
  });

  document.getElementById("menu-toggle").addEventListener("click", toggleMenu);
  document.getElementById("year").textContent = new Date().getFullYear();
  window.addEventListener("hashchange", render);
  render();
})();
