const en = {
  common: {
    language: "Language",
    english: "English",
    arabic: "Arabic",
  },
  nav: {
    home: "Home",
    services: "Services",
    portfolio: "Our games",
    tools: "Tools",
    about: "About",
    contact: "Contact",
    getStarted: "Get Started",
    soundOn: "Turn sound on",
    soundOff: "Turn sound off",
    soundPromptTitle: "Turn on the sound",
    soundPromptText: "Enjoy the oud music and the sounds of the island.",
    soundPromptOk: "OK",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    titleTop: "WE BUILD GAMES",
    titleBottom: "AND THE TOOLS BEHIND THEM",
    descriptionLine1: "Dawaniyah Games is a Canadian game studio in Vancouver, with clients in Saudi Arabia.",
    descriptionLine2:
      "We build mobile and PC games for clients on Unity and Unreal, create original games for Gulf players, and publish open-source tools that Unity developers use in their own projects. Our founder brings 15 years on large productions, including XCOM and Angry Birds Evolution.",
    ctaServices: "Start a project",
    ctaPortfolio: "Explore our tools",
    tilt: "Tilt your phone to move the island",
  },
  services: {
    heading: "GAME DEVELOPMENT SERVICES",
    subheading: "From prototype to launch and live operation, on Unity and Unreal.",
    items: {
      fullCycle: {
        title: "Full-Cycle Game Development",
        description:
          "From concept to release, we handle every stage of production on Unity and Unreal Engine.",
      },
      mobile: {
        title: "Mobile Game Production",
        description:
          "iOS and Android games built for performance, retention and monetization.",
      },
      art: {
        title: "Art & Animation",
        description:
          "Characters, 2D and 3D game art and animation, made in-house and ready for production.",
      },
      uiux: {
        title: "UI/UX Design",
        description:
          "Game interfaces that are clear, fast and built to scale, using the same UI architecture we open-source.",
      },
      liveops: {
        title: "LiveOps & Support",
        description:
          "Updates, live events and analytics that keep players engaged after launch.",
      },
      perf: {
        title: "Performance Optimization",
        description:
          "Smooth frame rates and fast load times on every target device.",
      },
    },
  },
  portfolio: {
    heading: "OUR GAMES",
    subheading: "Original games for players in Saudi Arabia and the Gulf, now in development.",
    comingSoon: "In development",
    actions: {
      viewGithub: "View on GitHub",
      viewDocs: "View Docs",
      visitWebsite: "Visit Website",
    },
    tools: {
      unity: "Unity",
      voiceChat: "Voice Chat",
      multiplayer: "Multiplayer",
    },
    projects: {
      dendon: {
        title: "Dendon Games",
        category: "Social Board Games",
      },
      khuzama: {
        title: "Khuzama Games",
        category: "Puzzle & Strategy",
      },
      // wallary: {
      //   title: "WALLARY",
      //   category: "AR Wall Art Visualization",
      // },
    },
  },
  toolsSection: {
    heading: "TOOLS FOR UNITY DEVELOPERS",
    subheading: "We build the tools we needed on large productions, and share them.",
    uiframework: {
      title: "UI Framework for Unity",
      description:
        "Smooth, organized game UI, AI-ready. Build Unity game UI from Addressable scenes on a state stack, with shared elements, built-in animations and an editor that generates the scripts, scenes and config for you. Free and open source, Unity 2022.3 to Unity 6.",
      tags: ["Free and open source", "MIT license", "Unity 2022.3+", "UGUI + Addressables"],
      docs: "Read the docs",
      github: "View on GitHub",
      guide: "Guide: how to build smooth, organized game UI in Unity →",
    },
  },
  why: {
    heading: "WHY WORK WITH US",
    reasons: {
      experience: {
        title: "15 Years on Large Productions",
        text: "Our founder worked on titles including XCOM and Angry Birds Evolution.",
      },
      cross: {
        title: "Every Platform",
        text: "Mobile, PC, console and VR, on Unity and Unreal.",
      },
      scalable: {
        title: "Our Own Tools",
        text: "We build and open-source the tools we use, like UI Framework for Unity.",
      },
      player: {
        title: "Clients in Saudi Arabia",
        text: "We are a Canadian studio in Vancouver, BC, with clients in Saudi Arabia.",
      },
      qa: {
        title: "Tested at Every Milestone",
        text: "Testing is part of each milestone, not left to the end.",
      },
      reach: {
        title: "Arabic and English",
        text: "We work with your team in Arabic or English, whichever you prefer.",
      },
    },
  },
  xo: {
    heading: "WE MAKE GAMES",
    headingTop: "WE MAKE",
    headingAccent: "GAMES",
    cellAria: "Cell {{n}}",
    status: {
      win: "You win!",
      lose: "You lose!",
      draw: "Draw!",
      yourTurn: "Your turn (X)",
      aiThinking: "AI is thinking…",
    },
    tryAgain: "Try Again",
  },
  technologies: {
    poweredBy: "Powered By",
  },
  testimonials: {
    heading: "TESTIMONIALS",
    subheading: "What clients say about working with us.",
    items: [
      {
        quote:
          "Dawaniyah Games delivered our project ahead of schedule and with exceptional quality.",
        author: "Alex Johnson",
        role: "CEO, TechStream",
      },
      {
        quote:
          "Their expertise in Unity and scalable systems saved us months of development time.",
        author: "Sarah Chen",
        role: "Product Lead, MobileFirst",
      },
      {
        quote:
          "A true partner in creativity. They understood our vision perfectly.",
        author: "Mike Ross",
        role: "Director, IndieStudio",
      },
    ],
  },
  contact: {
    headingTop: "HAVE A GAME",
    headingBottom: "TO BUILD?",
    intro:
      "Tell us about your project. We work with companies and founders in Arabic or English.",
    emailUs: "Email Us",
    linkedIn: "LinkedIn",
    followUs: "Follow Us",
    github: "GitHub",
    viewRepos: "View Repositories",
    phone: "+1 604 803 6135",
    form: {
      name: "Name",
      email: "Email",
      details: "Project Details",
      namePlaceholder: "Your Name",
      emailPlaceholder: "your@email.com",
      detailsPlaceholder: "Tell us about your project...",
      send: "Send Message",
      sending: "Sending…",
      sent: "Sent",
    },
    toast: {
      sentTitle: "Message sent!",
      sentDesc: "We'll be in touch with you shortly via email.",
      failedTitle: "Failed to send message.",
      failedDesc: "Please try again later or contact us directly by email.",
      rateLimit: "Please wait {{minutes}} more minute before sending another message.",
      rateLimit_plural:
        "Please wait {{minutes}} more minutes before sending another message.",
    },
    validation: {
      nameMin: "Name must be at least 2 characters.",
      emailInvalid: "Please enter a valid email address.",
      messageMin: "Message must be at least 10 characters.",
    },
  },
  map: {
    heading: "WHERE WE WORK",
    subheading: "We are a Canadian company, registered in Vancouver, British Columbia. We have clients in Saudi Arabia.",
    vancouver: "Vancouver, BC, Canada",
    clients: "Clients in Saudi Arabia",
    locationsLine: "Vancouver, British Columbia, Canada",
  },
  faq: {
    heading: "FAQ",
    subheading:
      "Quick answers for companies in Saudi Arabia and the Gulf looking for a game development studio.",
    items: {
      q1: {
        question: "Where is Dawaniyah Games based?",
        answer:
          "Dawaniyah Games is a Canadian company, registered in Vancouver, British Columbia. We have clients in Saudi Arabia.",
      },
      q2: {
        question: "Can I hire you for a project in Saudi Arabia?",
        answer:
          "Yes. We have clients in Saudi Arabia. You can hire us for a full project, from concept to launch, or to strengthen your team with engineering, UI/UX, art or optimization.",
      },
      q3: {
        question: "What engines and tech do you use?",
        answer:
          "We build on Unity and Unreal Engine, and maintain our own open-source Unity tools, such as UI Framework for Unity.",
      },
      q4: {
        question: "What types of games do you build?",
        answer:
          "Mobile games (iOS and Android), PC and console games, multiplayer and social games, and 3D games. Our own titles, Dendon Games and Khuzama Games, are social and strategy games for Gulf players.",
      },
      q5: {
        question: "Do you provide game art and character design?",
        answer:
          "Yes. We create characters, 2D and 3D game art and animation in-house, ready for production.",
      },
      q6: {
        question: "How much does game development cost?",
        answer:
          "Game development costs vary depending on the concept and project scope. Contact us now to get a custom quote.",
      },
      q7: {
        question: "How long does it take to develop a game?",
        answer:
          "Development time depends on project complexity, ranging from weeks for prototypes to several months for full-scale projects.",
      },
      q8: {
        question: "Can you develop a custom game based on my idea?",
        answer:
          "Yes. We build custom games from your idea, including for clients in Saudi Arabia.",
      },
      q9: {
        question: "Do you offer post-launch support?",
        answer:
          "Yes, we provide ongoing support and LiveOps updates to ensure your game's success and boost user engagement.",
      },
      q10: {
        question: "How do you start a project with Dawaniyah Games?",
        answer:
          "Contact us with a short description of your idea. We reply with questions and next steps, then agree scope, timeline and cost before work starts.",
      },
    },
  },
  footer: {
    tagline:
      "Games and tools for developers. A Canadian studio.",
    rights: "© 2026 Dawaniyah Games. All rights reserved.",
  },
  whatsapp: {
    ariaLabel: "Chat with us on WhatsApp",
    defaultMessage: "Hello! I'm interested in your game development services. Can we talk?",
    supportTeam: "Support Team",
    greeting: "Hi there! 👋 How can we help you today?",
    dismiss: "Close chat",
  },
};

export default en;
