/* Your public content lives here. No account, build step, or API key is needed. */
window.PORTFOLIO = {
  firstName: 'Palak',
  lastName: 'Sharma',
  role: 'IIT Delhi · B.Tech ’29',
  description: 'An engineer in the making, following questions in mathematics, autonomous systems, and artificial intelligence. Sometimes, I build things to find the answers.',
  email: 'palak03122007@gmail.com',
  about: [
    'I’m a B.Tech student at IIT Delhi, class of 2029. I’m interested in the places where mathematics, engineering, and a good question meet—and especially in the strange, fascinating geometry of higher dimensions.',
    'I’m exploring aerospace, autonomous systems, and machine learning, and working on embedded firmware with AXLR8R Racing. From a generative animation to an agentic system, I enjoy turning an idea into something I can actually experiment with.',
    'This is my little corner of the internet: things I’m making, things I’m learning, and the mathematical rabbit holes I’d like to write about.'
  ],
  socials: {
    linkedin: 'https://www.linkedin.com/in/palaksharma3/',
    github: 'https://github.com/palaksharma3',
    x: 'https://x.com/palaksharma3_',
    instagram: 'https://www.instagram.com/palak.sharma.3/',
    youtube: 'https://www.youtube.com/@PalakIIT-DELHI29',
    website: 'https://palaksharma.tech/'
  },
  // To update your CV, replace assets/cv.pdf with the new PDF and keep the same name.
  cvUrl: 'assets/cv.pdf',
  stories: {
    bloom: {
      title: 'Learning, by asking why.',
      text: 'B.Tech at IIT Delhi, class of 2029. Building a foundation in mathematics, engineering, and machine learning.',
      label: 'The student'
    },
    orbit: {
      title: 'Ideas are better in motion.',
      text: 'Embedded firmware with AXLR8R Racing, experiments in autonomous systems, and small tools built out of curiosity.',
      label: 'The builder'
    },
    wave: {
      title: 'Following the interesting question.',
      text: 'Higher-dimensional geometry, mathematical animations, and game theory. A notebook for the ideas and short papers I want to explore next.',
      label: 'The explorer'
    }
  },
  achievements: [
    {
      period: 'IITB Techfest 2026',
      title: 'Namma Space',
      result: 'National finalist',
      description: 'Selected for the offline Round 3 finals at IIT Bombay Techfest, hosted by Juspay. Built an interactive 3D Gaussian Splatting spatial reconstruction and navigation prototype with custom A* pathfinding and POI tagging.'
    },
    {
      period: 'Tryst 2026',
      title: 'Stratazenith',
      result: '1st place',
      description: 'Won the competitive game theory and strategic puzzle tournament at IIT Delhi, hosted by the Indian Game Theory Society.'
    },
    {
      period: 'January 2026',
      title: 'eRaksha Hackathon',
      result: 'National top 10',
      description: 'A national finalist among 1,000+ competing teams. Designed and developed an autonomous cybersecurity threat-detection agentic system with custom rule-based anomaly scoring.'
    },
    {
      period: '2025',
      title: 'JEE Main',
      result: 'AIR 1105',
      description: 'Achieved All India Rank 1105, placing in approximately the top 0.1% nationally.'
    },
    {
      period: '2025',
      title: 'JEE Advanced',
      result: 'AIR 4074',
      description: 'Achieved All India Rank 4074, securing admission to IIT Delhi.'
    }
  ],
  // Add real notes or papers here when ready. See START-HERE.txt for an example.
  writings: [],
  projects: {
    breastCell: {
      title: 'Cancer Cell Classification',
      description: 'An educational machine-learning demo that classifies cancer-cell measurements with Gaussian Naive Bayes. Explore sample cases and editable numerical inputs—not medical images or a clinical diagnosis.',
      live: 'https://cancer-cell-classification.streamlit.app/',
      source: 'https://github.com/palaksharma3/cancer-cell-classification-demo'
    },
    flowlab: {
      title: 'FlowLab',
      description: 'An interactive fluid-mechanics workbench for combining elementary potential flows. Build a flow field, follow animated tracers, and probe its velocity in the browser.',
      live: 'https://palaksharma3.github.io/Elementary-Flows/',
      source: 'https://github.com/palaksharma3/Elementary-Flows'
    },
    namma: {
      title: 'Namma Space',
      period: 'October–November 2026',
      description: 'A phone scan of my home, turned into a photorealistic 3D world you can walk through in the browser. Built for Namma Space at Techfest 2026-27, IIT Bombay.',
      source: 'https://github.com/palaksharma3/Namma-space'
    },
    drone: {
      title: 'Drone world simulation',
      period: 'February–April 2026',
      description: 'A simulated drone environment with working controls, objects, and obstacles, connecting ROS2 control nodes with the PX4 autopilot suite.',
      source: ''
    },
    math: {
      title: 'MathScribble',
      description: 'A formula, a phrase, a little curiosity. Turn what you type into flowing mathematical animations.',
      source: 'https://github.com/palaksharma3/Math-Simulations'
    },
    gesture: {
      title: 'Gesture-controlled 3D viewer',
      description: 'Exploring a more intuitive interface to three dimensions, with gesture recognition and an Ollama assistant.',
      source: 'https://github.com/palaksharma3/gesture-3d-viewer'
    },
    keyboard: {
      title: 'Canvas Typewriter',
      description: 'A small experiment in creative interaction: turning your physical keystrokes into marks on a canvas.',
      source: 'https://github.com/palaksharma3/canvas-keyboard-app'
    }
  }
};
