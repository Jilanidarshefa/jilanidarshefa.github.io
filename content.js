/*
 * THIS IS THE ONLY FILE YOU NEED TO EDIT.
 * Change the words between quotation marks, then save/commit the file.
 * Leave an optional value empty ("") and it will not be shown.
 * Keep commas and quotation marks in place.
 * Type \n inside any text to start a new line there, e.g. "First line\nSecond line".
 */
window.SITE_CONTENT = {
  site: {
    eyebrow: "Thoughtful care · Individual attention",
    headline: "A calm space to share your story",
    introduction: "Personalised homoeopathic consultations—where there is time to listen, understand and consider your holistic wellbeing."
  },
  doctor: {
    name: "Salma Afroz",
    membership: "Professional Member, Australian Homoeopathic Association (AHA)",
    shortTitle: "Qualified Homoeopathic Practitioner",
    // Practitioner's photo, shown in the "Know your practitioner" section and
    // beside "Meet your practitioner" near the top of the page.
    // showPhoto: true  = show the photo (photo must also be filled in below)
    // showPhoto: false = no-photo version; name and details are shown without it
    showPhoto: false,
    // Upload the picture to the assets folder, then put its path here.
    photo: "", // Example: "assets/salma-afroz.jpg"
    bio: "Salma Afroz offers personalised consultations in a respectful, caring, and supportive environment.",
    philosophy: "Her approach allows space to explore each person’s unique life history, childhood experiences, emotional wellbeing, physical concerns, daily routines, lifestyle, and overall wellbeing. She encourages open communication and collaboration with all members of your healthcare team, supporting a holistic and individual-centred approach to care.",
    credentials: [
      "Professional Member, Australian Homoeopathic Association (AHA)",
      "Bachelor of Homoeopathic Medicine and Surgery (BHMS)\nAssessed by VETASSESS, Australia, as comparable to an Australian Qualifications Framework (AQF) Bachelor Degree"
    ],
    languages: ["Bengali", "English", "Persian", "Urdu", "Hindi"]
  },
  clinic: {
    name: "Jilani Dar Shefa",
    tagline: "Natural Health - Homoeo Clinic",
    location: "Box Hill South, Melbourne, Australia",
    // Hospital logo, shown beside the name at the top of the page, in the
    // contact card, and at the bottom, and as the small icon on the browser tab.
    // Leave empty ("") to show the first letter of the name instead.
    logo: "", // Example: "assets/logo.png"
    // Hospital photo, shown as the large picture at the top of the page.
    // Leave empty ("") to keep the default picture.
    photo: "", // Example: "assets/hospital.jpg"
    // Hospital details, shown in the "About" section.
    about: "Jilani Dar Shefa is a natural health and homoeopathic clinic in Box Hill South, Melbourne.",
    description: "The clinic offers personalised homoeopathic consultations in a calm, private, and respectful setting. Appointments are available at the clinic, as a home visit where appropriate, or online by video or audio call.",
    address: "",
    mapUrl: "",
    appointmentTypes: "Clinic · Home visit · Online Call",
    consultationTypes: [
      { title: "At the clinic", text: "Meet in person at Jilani Dar Shefa for a private consultation." },
      { title: "At the patient’s home", text: "An in-person home visit may be arranged when appropriate and available." },
      { title: "Online video/audio call", text: "Speak from your own home through an agreed video-calling service." }
    ],
    hours: "Weekdays: 9 am to 2 pm\nWeekends and Public Holidays: Closed"
  },
  contact: {
    heading: "Ready to begin a conversation?",
    intro: "Get in touch to ask a question or arrange a consultation. Please do not include sensitive medical information in an initial message.",
    // Powers the "Book a consultation" / "Arrange a consultation" buttons.
    // Accepts either a booking web link or an email address (used while the
    // booking app is down); an address opens the visitor's email app instead.
    // appointmentUrl: "https://myappointments.app/portal/public/get-embeded-code?business_id=NDg1Nw==",
    appointmentUrl: "salmajds@yahoo.com",
    phone: "",
    whatsapp: "",
    email: "salmajds@yahoo.com", // Powers the "Email us" button. Example: "hello@naturalhealthhomoeo.com.au"
    facebook: "",
    // facebook: "https://www.facebook.com/profile.php?id=61576818717827",
    instagram: "" // Example: "https://www.instagram.com/your-profile"
  },
  approach: {
    intro: "A consultation is a conversation. You will have time to describe what brought you in, ask questions, and understand the next steps.",
    steps: [
      { title: "Share your story", text: "The first consultation explores your health concerns, routines, preferences, and wider context. Please allow approximately 45-90 minutes for your appointment." },
      { title: "Consider the whole picture", text: "Your information is reviewed carefully before an individual plan and practical guidance are discussed." },
      { title: "Review and follow up", text: "Follow-up visits provide space to discuss changes, questions, and whether the plan should be adjusted." }
    ]
  },
  areas: {
    heading: "Areas of health and wellbeing supports",
    intro: "Homoeopathy and complementary care can play a valuable role in supporting your health and wellbeing, alongside appropriate medical care when needed. These areas reflect our practice interests and are not guarantees of cure.",
    items: ["Everyday and seasonal concerns", "Digestive wellbeing", "Sleep and stress support", "Women’s wellbeing", "Children and family care", "General wellbeing"]
  },
  preparation: {
    heading: "A little preparation helps us listen well",
    intro: "To help understand your case and make the most of our consultation time, you need to complete the relevant questionnaire before your first appointment. Try to provide as much information as you can. Your answers will help me understand your individual symptoms, health history, and overall situation before we meet. On confirmation of your appointment, you will receive a personalised case questionnaire to complete before consultation. Your information will be discussed privately during the consultation.",
    notes: [
      "Acute Case Questionnaire – for a recent or sudden health concern.",
      "Chronic Case Questionnaire – for ongoing or long-term health concerns."
    ],
    // Shown under the two questionnaire notes. Leave empty ("") to hide it.
    notesOutro: "Once your appointment is confirmed, you will receive an acute/chronic Case Questionnaire to complete before your consultation.",
    itemsIntro: "This will include the following:",
    items: [
      "Your main concern, when it began, and how it has changed",
      "What seems to make it better or worse",
      "Current medicines, supplements, and complementary products",
      "Relevant diagnoses, tests, allergies, and significant health history",
      "Typical sleep, appetite, digestion, energy, and daily routines",
      "Questions you would like answered during the consultation"
    ]
  },
  resources: {
    heading: "Useful introductions",
    intro: "A small library for people who want to understand the consultation process before booking.",
    // Shown under the list. Leave empty ("") to hide it.
    disclaimer: "",
    // category and summary are optional: leave either as "" to hide it.
    items: [
      { category: "Introduction", title: "What is Homoeopathy?", summary: "", url: "https://hpathy.com/homeopathy-papers/homeopathy-what-it-is/", source: "Hpathy" },
      { category: "Consultations", title: "Wouldn’t It Be Better to See a Homeopath?", summary: "", url: "https://hpathy.com/homeopathy-papers/wouldnt-it-be-better-to-see-a-homeopath/", source: "Hpathy" },
      { category: "Consultations", title: "Why does a homoeopath ask so many questions?", summary: "An introduction to the detailed interview and the kinds of information commonly discussed.", url: "https://hpathy.com/homeopathy-papers/homeopathic-interview-ask-ask/", source: "Hpathy" },
      { category: "Common questions", title: "Can Homeopathy Cure My Disease?", summary: "", url: "https://hpathy.com/homeopathy-papers/can-homeopathy-cure-disease/", source: "Hpathy" },
      { category: "Getting started", title: "Presenting a recent or short-term concern", summary: "A practical guide to organising observations before discussing a recent concern with a practitioner.", url: "https://hpathy.com/homeopathy-papers/a-flurry-of-questions-presenting-your-acute-case-to-a-homeopath/", source: "Hpathy" },
      { category: "Introduction", title: "What is Homeopathy? Definition and Details.", summary: "", url: "https://hpathy.com/abc-homeopathy/what-is-homeopathy-definition-and-details/", source: "Hpathy" }
    ]
  },
  // Frequently asked questions. The FAQ section and its menu links are hidden
  // while this list is empty. To bring it back, add items like:
  //   { question: "Your question?", answer: "Your answer." },
  faqs: [
  ],
  legal: {
    disclaimer: "Homoeopathy is a complementary practice and is not a substitute for diagnosis or treatment by a registered medical practitioner. No outcome can be guaranteed."
  }
};
