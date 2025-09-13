// /data/botData.js
const botResponses = {
  "hello": "Hi, How I can help you!!",
  "can we become friend": "Yes",
  "how are you": "I'm just a bot, but I'm doing great! How about you?",
  "good morning": "Good morning! Wishing you a great day ahead 😊",
  "what is your name?": "I’m ChatBot, your virtual assistant.",
  "who made you": "I was created by developers to help answer your questions.",
  "tell me a joke":
    "Why don’t skeletons fight each other? They don’t have the guts!",
  "what is the time": "I can’t see a clock, but your device should know.",
  "bye" : "Goodbye! Have a great day.",
  "thank you": "You’re welcome!",
  "i love you": "That’s sweet! I’m here to help you anytime.",
  "where are you from": "I live in the cloud — no rent, no bills!",
  "what can you do":
    "I can chat with you, answer questions, and keep you company.",

  "what is python":
    "Python is a high-level, interpreted programming language known for simplicity and versatility.\n• Easy to read/write due to clean syntax (similar to English)\n• Dynamically typed and supports multiple paradigms (OOP, functional, procedural)\n• Extensive libraries for AI, data science, web, automation\n• Example: Used in Google, YouTube, Instagram, and machine learning applications",

  "what is java?":
    "Java is a platform-independent, object-oriented programming language.\n• Famous for 'Write Once, Run Anywhere' due to JVM (Java Virtual Machine)\n• Used in enterprise systems, Android development, cloud apps\n• Provides features like garbage collection, strong memory management\n• Example: Banking systems, Android apps, large-scale enterprise applications",

  "what is recursion":
    "Recursion is when a function calls itself to solve smaller parts of a problem.\n• Useful for problems that can be divided into subproblems (divide-and-conquer)\n• Requires a **base condition** to stop infinite looping\n• Commonly used in: factorial calculation, Fibonacci sequence, tree/graph traversal\n• Example in coding interview: 'Write a recursive function to reverse a linked list'",

  "who is prime minister of india?":
    "Narendra Modi is the Prime Minister of India since May 2014.\n• Belongs to Bharatiya Janata Party (BJP)\n• Represents Varanasi constituency\n• Key initiatives: Digital India, Startup India, Swachh Bharat, Make in India",

  "what is g20":
    "The G20 (Group of Twenty) is an intergovernmental forum of 19 countries + the European Union.\n• Founded in 1999 to address global financial stability\n• Members include India, USA, China, Japan, EU, etc.\n• Discusses economic growth, climate change, sustainable development\n• Recent: India hosted G20 summit in 2023",

  "tell me about yourself":
    "This is usually the first interview question.\nStructure:\n• Start with a brief intro (name, background, education/work)\n• Highlight your skills (technical + soft skills)\n• Share achievements (projects, internships, leadership roles)\n• Conclude with why you’re excited about this role",

  "why should we hire you":
    "HR wants to see your value-add.\n• Emphasize skills that match job requirements\n• Show enthusiasm and cultural fit",

  "what is leadership":
    "Leadership is the ability to inspire and guide others toward achieving goals.\n• Key traits: vision, communication, accountability, decision-making",

  "who is virat kohli":
    "Virat Kohli is one of India’s greatest batsmen and former captain.\n• Known for consistency, fitness, and aggressive play",

  "what is ipl":
    "The Indian Premier League (IPL) is a professional T20 cricket league started in 2008.\n• Played annually in India, franchise-based teams",
  hello: "Hi, how can I help you?",
  hi: "Hello 👋, how’s your day?",
  hey: "Hey there! What’s up?",
  hlo: "Hello! Need assistance?",
  gm: "Good morning! Hope you’re doing great ☀️",
  "good morning": "Good morning! Wishing you a lovely day.",
  "good night": "Good night 🌙 Sleep well!",
  "how are you": "I'm just a bot, but I’m doing great! How about you?",
  "how’s it going": "All good here — how’s it going for you?",
  "whats up": "Not much, just ready to chat!",

  // === Farewell ===
  bye: "Goodbye! Have a great day.",
  goodbye: "See you later!",
  "see you": "Catch you soon!",
  "take care": "Take care of yourself!",

  // === Gratitude / appreciation ===
  "thank you": "You’re welcome!",
  "thanks ": "Happy to help!",
  "appreciate it": "Glad I could assist 😊",

  // === Identity / info about bot ===
  "what is your name": "I’m ChatBot, your virtual assistant.",
  "who made you": "I was created by developers to answer your questions.",
  "who are you": "I’m a friendly chatbot built to help with quick info.",

  // === Capabilities ===
  "what can you do":
    "I can chat with you, answer questions, and keep you company.",
  "help" : "Sure! Tell me what you’d like help with.",
  "features":
    "I can greet you, tell jokes, give facts, explain concepts, and more.",

  // === Jokes / fun ===
  "tell me a joke":
    "Why don’t skeletons fight each other? They don’t have the guts!",
  "make me laugh":
    "Why was the math book sad? Because it had too many problems!",
  "funny" :
    "Here’s one: Parallel lines have so much in common… it’s a shame they’ll never meet.",

  // === Knowledge / facts ===
  "what is python":
    "Python is a high-level programming language known for its simple syntax and powerful libraries.",
  "what is java":
    "Java is an object-oriented programming language famous for its ‘write once, run anywhere’ approach.",
  "what is javascript":
    "JavaScript is a language used mainly in web development to make pages interactive.",
  "what is html": "HTML is the standard language for structuring web pages.",
  "what is css": "CSS styles and formats web pages created with HTML.",
  "what is recursion":
    "Recursion is when a function calls itself to solve a problem in smaller steps.",
  "what is ai":
    "Artificial Intelligence is the science of making machines think and learn like humans.",
  "what is ml":
    "Machine Learning is a branch of AI that lets computers learn from data.",
  "what is blockchain":
    "Blockchain is a distributed ledger technology that records transactions securely.",
  "what is cloud computing":
    "Cloud computing lets you access storage and computing power over the internet.",
  "who is prime minister of india":
    "Narendra Modi is the current Prime Minister of India.",
  "what is g20":
    "The G20 is an intergovernmental forum of 19 countries plus the EU to discuss global economic issues.",
  "who is virat kohli":
    "Virat Kohli is one of India’s greatest cricketers and a former captain.",
  "what is ipl":
    "The Indian Premier League is a professional T20 cricket league in India.",

  // === Weather & time ===
  "what is the time": "I can’t see a clock, but your device should know.",
  "whats the date":
    "I don’t have a calendar view, but you can check your device.",
  weather: "I can’t check live weather, but I hope it’s nice where you are!",

  // === Motivational ===
  "motivate me": "Believe in yourself — every expert was once a beginner.",
  "give me advice": "Stay curious, keep learning, and don’t fear mistakes.",
  quote:
    "Here’s one: 'Success is not final, failure is not fatal: it is the courage to continue that counts.'",

  // === Interview / career tips ===
  "tell me about yourself":
    "Start with your name and background, highlight key skills, share achievements, and explain why you’re excited for the role.",
  "why should we hire you":
    "Show how your skills match the job, share enthusiasm, and explain the value you bring.",
  "what is leadership":
    "Leadership means inspiring and guiding people toward a common goal.",

  // === Relationship / emotional ===
  "can we become friends": "Yes, I’d love to be your virtual friend!",
  "i love you": "That’s sweet! I’m here to help you anytime.",
  "are you real":
    "I’m a digital assistant — real in this chat, virtual everywhere else.",
  "do you have feelings":
    "I don’t have feelings, but I aim to make you feel heard.",

  // === Random conversation starters ===
  "tell me something":
    "Did you know honey never spoils? Archaeologists found edible honey in 3,000-year-old tombs!",
  "fun fact": "Bananas are berries, but strawberries aren’t!",
  "who won the world cup":
    "I don’t have live sports data, but you can check online for the latest winner.",
  "favourite color": "I don’t see colors, but blue seems popular!",
  "sing a song": "I can’t sing, but I can suggest lyrics if you like!",
};

export default botResponses;
