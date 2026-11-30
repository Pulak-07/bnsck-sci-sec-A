// =========================================================================
// ★ BNSCK HSC 2027 SCIENCE SECTION A — MASTER DATA FILE (data.js) ★
// =========================================================================
// GITHUB SETUP GUIDE:
// 1. Create a new repository on GitHub (e.g., bnsck-hsc27-sec-a).
// 2. Upload both `index.html` and `data.js` into the SAME folder/directory.
// 3. Go to Repo -> Settings -> Pages -> Branch: main / root -> Save.
// 4. To update notices, students, teachers, or gallery items anytime, edit
//    `data.js` directly in GitHub's web editor and click "Commit changes".
// 5. To mark a transferred classmate, set their `role` to `"Transferred"`
//    (or any text containing "transfer") — a diagonal watermark & badge
//    will appear automatically on their card and profile modal.
//
// Edit any text, notice, student roll, transfer status, or teacher below!

window.SITE_DATA = {
  // 1. Optional Remote JSON URL (Leave "" to use the data in this file)
  REMOTE_DATA_URL: "",

  // 2. General Site Info & Branding
  config: {
    pageTitle: "BNSCK • HSC 2027 Science Section A",
    logoUrl: "https://apiimage.astutebd.com/Uploads/bnsck/maincampus/About%20School//1072021113810AMzx.png",
    collegeNameLine1: "Bangladesh Noubahini School",
    collegeNameLine2: "And College Kaptai",
    fullCollegeName: "Bangladesh Noubahini School and College Kaptai",
    batchBadge: "★ HSC 2027 • SCIENCE SECTION A ★",
    locationText: "BNS Shaheed Moazzam, Kaptai, Rangamati",
    mapsUrl: "https://maps.google.com/?cid=3871538084898210974",
    taglineEn: "“A Journey We Started Together.”",
    taglineBn: "কাপ্তাইয়ের শান্ত হ্রদ আর সবুজ পাহাড়ের কোলে গড়ে ওঠা সেকশন এ-এর অমলিন পদচিহ্ন।",
    stats: {
      activeStudents: "50",
      totalCapacity: "56",
      hscYear: "2027"
    },
    about: {
      heading: "United by Kaptai Lake, Bound by Purpose",
      paragraph1: "Nested amidst the scenic hills of Kaptai and the tranquil expanse of Kaptai Lake, <strong>Bangladesh Noubahini School and College Kaptai</strong> stands as a symbol of naval discipline, intellectual curiosity, and enduring fellowship.",
      paragraph2: "Established within <strong>BNS Shaheed Moazzam</strong>, our journey began with 56 passionate students united under HSC 2027 Science Section A. As time shaped our paths, 6 classmates transitioned through transfers, leaving 50 students continuing forward together. Yet their contribution remains an inseparable part of our batch chronicle.",
      cardTitle: "HSC 2027 Science A",
      cardSubtitle: "BNS Shaheed Moazzam, Kaptai",
      cardFooter: "50 Active Classmates • Science Group"
    },
    contact: {
      email: "admin@sec-a-bnsck27.info.mp",
      officialPortal: "https://bnsck.edu.bd",
      adminPortal: "https://admin.sec-a-bnsck27.info.mp"
    },
    developer: {
      name: "Pulak Chakma ↗",
      url: "https://pulakchakma.dev.cv",
      company: "Redone IT Tech"
    },
    copyright: "© 2026–2027 HSC Batch 2027 Science Section A, Bangladesh Noubahini School and College Kaptai."
  },

  // 3. Optional Supabase Live Sync (Set enabled: false to rely 100% on this data.js file)
  supabase: {
    enabled: true,
    url: "https://mqkumbvzqjolyjmwmgcf.supabase.co",
    anonKey: "sb_publishable_efCDMztVXChCA_wW0dszow_JwTcut5N"
  },

  // 4. Background Slideshow Photos
  backgroundPhotos: [
    "https://mqkumbvzqjolyjmwmgcf.supabase.co/storage/v1/object/sign/data/phtoo%201.jpeg?token=eyJraWQiOiIwODFmOGZiMC05MDIwLTQ2NTEtOGY0OC1jZjFiODhhOTNlYTgiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJkYXRhL3BodG9vIDEuanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTEyOTkxMjAsImV4cCI6MjQyMjAxOTEyMH0.Mp_9u8leTR4pRQtc8Y-Rx08pd5fcATpWSjnhIaqk1ak",
    "https://mqkumbvzqjolyjmwmgcf.supabase.co/storage/v1/object/sign/data/photo%202.jpeg?token=eyJraWQiOiIwODFmOGZiMC05MDIwLTQ2NTEtOGY0OC1jZjFiODhhOTNlYTgiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJkYXRhL3Bob3RvIDIuanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTEyOTkxNDIsImV4cCI6MjQyMjAxOTE0Mn0.gCZprzajZLM-fFLj10UEO3GZQzhCeZzoK08pgLKUHCE",
    "https://mqkumbvzqjolyjmwmgcf.supabase.co/storage/v1/object/sign/data/photo%203.jpeg?token=eyJraWQiOiIwODFmOGZiMC05MDIwLTQ2NTEtOGY0OC1jZjFiODhhOTNlYTgiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJkYXRhL3Bob3RvIDMuanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTEyOTkxNjksImV4cCI6MjQyMjAxOTE2OX0.pbwViwDZQdVCOgo_rCFgeH-SE4cftj195Omyq3bVsgk",
    "https://mqkumbvzqjolyjmwmgcf.supabase.co/storage/v1/object/sign/data/photo%204.jpeg?token=eyJraWQiOiIwODFmOGZiMC05MDIwLTQ2NTEtOGY0OC1jZjFiODhhOTNlYTgiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJkYXRhL3Bob3RvIDQuanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTEyOTkxOTAsImV4cCI6MjQyMjAxOTE5MH0.edbqj8wgFMWnZ5x2VFlR9TR0R-8mqWXgkFMpsSzbm4Y",
    "https://mqkumbvzqjolyjmwmgcf.supabase.co/storage/v1/object/sign/data/phtoo%205.jpeg?token=eyJraWQiOiIwODFmOGZiMC05MDIwLTQ2NTEtOGY0OC1jZjFiODhhOTNlYTgiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJkYXRhL3BodG9vIDUuanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3OTEyOTkyMTIsImV4cCI6MjQyMjAxOTIxMn0.A09dBzqm0CiZ1H1fFMIeYVYwUC_tB9pMoS1CpBqFRv4"
  ],

  // 5. Notice Board Items
  // Tip: Set date: "Current Bulletin" & url: "" to show in top scrolling ticker; popup: "yes" for 9s modal
  notices: [
    {
      id: 1,
      title: "Welcome to BNSCK HSC 2027 Science Section A Portal",
      description: "Official digital capsule, classmate records, academic milestones, and class bulletin board for Section A at BNS Shaheed Moazzam, Kaptai.",
      url: "https://bnsck.edu.bd",
      popup: "",
      date: "Current Bulletin"
    },
    {
      id: 2,
      title: "Laboratory Practical Sessions Scheduled",
      description: "All students are requested to complete physics optics experiments and chemistry titration notebooks for faculty review.",
      url: "",
      popup: "",
      date: "Current Bulletin"
    }
  ],

  // 6. Students Roster
  // Tip: Set role to "Transferred" (or anything containing "Transfer") to automatically show the diagonal TRANSFERRED stamp on their photo!
  // Other roles like "Class Captain", "Deputy Captain", "Bus Captain" keep their glowing badges.
  students: Array.from({ length: 56 }, (_, i) => {
    const rollNum = String(i + 1).padStart(2, '0');
    let role = "";
    if (rollNum === "01") role = "Class Captain";
    else if (rollNum === "02") role = "Deputy Captain";
    else if (rollNum === "03") role = "Bus Captain";
    else if (parseInt(rollNum) > 50) role = "Transferred";

    return {
      id: `s-${rollNum}`,
      roll: rollNum,
      name: `Classmate Roll ${rollNum}`,
      role: role,
      photo_url: "",
      phone: "",
      email: "",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      bio: role === "Transferred"
        ? "Former member of HSC 2027 Science Section A, Kaptai (Transferred)."
        : "Member of HSC 2027 Science Section A, Kaptai.",
      student_group: "Science",
      section: "A"
    };
  }),

  // 7. Faculty & Mentors Directory
  teachers: [
    {
      id: 1,
      name: "Commander Md Alif Ullah, (Edn), BN Sir",
      designation: "Principal",
      subject: "Institutional Leadership",
      category: "Principal",
      photo_url: "https://apiimage.astutebd.com/Uploads/bnsck/maincampus/Messages/324202520410PMIMG-20250324-WA0003.jpg",
      phone: "",
      email: "principal@bnsck.edu.bd",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      message: "গুণগত ও মানসম্মত শিক্ষার পাশাপাশি মানবিক মূল্যবোধসম্পন্ন আধুনিক ও আদর্শ নাগরিক গড়ার প্রত্যয় নিয়ে এগিয়ে চলেছে এ প্রতিষ্ঠান। ভৌগোলিক অবস্থানগত সীমাবদ্ধতা সত্ত্বেও এ প্রতিষ্ঠানটি তিন পার্বত্য জেলায় শ্রেষ্ঠ প্রতিষ্ঠানের স্বীকৃতি অর্জন করেছে।"
    },
    {
      id: 2,
      name: "Md. Jahangir Alam Sir",
      designation: "Vice Principal",
      subject: "Academic Administration",
      category: "Deputy Principal",
      photo_url: "https://apiimage.astutebd.com/Uploads/bnsck/maincampus/Employees/Bangla/1025202131130PMVP.jpg",
      phone: "",
      email: "vp@bnsck.edu.bd",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      message: "Teaching is my life's mission. I constantly endeavour to fill my mind with great thoughts and celebrate the success of my students at all times."
    },
    {
      id: 3,
      name: "S. M. Sakir Ullah Sir",
      designation: "Section A Class Teacher & Lecturer in Biology",
      subject: "Biology",
      category: "Class Teacher",
      photo_url: "https://eunobyvdokmswxbfxent.supabase.co/storage/v1/object/sign/bnsck/View%20data/sir%20sakir.jpeg?token=eyJraWQiOiJjOTk5NTg3MC0yODYxLTRlN2YtODMxMi0yNDBjYzg1NzQ4ODkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJibnNjay9WaWV3IGRhdGEvc2lyIHNha2lyLmpwZWciLCJzY29wZSI6ImRvd25sb2FkIiwiaWF0IjoxNzg4NzkzODcyLCJleHAiOjI0MTk1MTM4NzJ9.VF2OAWOmkjvK6bwlNKBWg0Oxwl5lYKPNwnke11Yq_Iw",
      phone: "",
      email: "sakir@bnsck.edu.bd",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      message: "Biology illuminates the mysteries of life. Persevere with heart, discipline, and scientific inquiry."
    },
    {
      id: 4,
      name: "Md. Amirul Islam Sir",
      designation: "Lecturer in Physics",
      subject: "Physics",
      category: "Subject Teacher",
      photo_url: "https://apiimage.astutebd.com/Uploads/bnsck/maincampus/Employees/Bangla/1027202152510PMAI.1.JPG",
      phone: "",
      email: "",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      message: "Master the fundamental physical principles of the universe through experiments and rigor."
    },
    {
      id: 5,
      name: "Milton Mohajan Sir",
      designation: "Lecturer in Chemistry",
      subject: "Chemistry",
      category: "Subject Teacher",
      photo_url: "https://apiimage.astutebd.com/Uploads/bnsck/maincampus/Employees/Bangla/1025202131738PMMM.jpg",
      phone: "",
      email: "",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      message: "Exploring the atomic world through laboratory precision and chemical logic."
    },
    {
      id: 6,
      name: "Md. Kamrul Alam Sir",
      designation: "Lecturer in Mathematics & College Coordinator",
      subject: "Higher Mathematics",
      category: "Subject Teacher",
      photo_url: "https://eunobyvdokmswxbfxent.supabase.co/storage/v1/object/sign/bnsck/boys/WhatsApp%20Image%202026-09-06%20at%2010.59.39%20PM.jpeg?token=eyJraWQiOiJjOTk5NTg3MC0yODYxLTRlN2YtODMxMi0yNDBjYzg1NzQ4ODkiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJibnNjay9ib3lzL1doYXRzQXBwIEltYWdlIDIwMjYtMDktMDYgYXQgMTAuNTkuMzkgUE0uanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3ODg3MTQwMTIsImV4cCI6MjEwNDA3NDAxMn0.LZBipKRG8fDkmY_cf0KAUe9eaXI-kue_GXdI50KkqkM",
      phone: "",
      email: "",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      message: "Mathematics forms the analytical core and structural foundation of all modern sciences."
    },
    {
      id: 7,
      name: "Tanvir Alam Sir",
      designation: "Lecturer in ICT",
      subject: "ICT",
      category: "Subject Teacher",
      photo_url: "",
      phone: "",
      email: "",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      message: "Code, algorithmic logic, and computing drive the frontier of modern civilization."
    },
    {
      id: 8,
      name: "Amar Prasad Sen Sir",
      designation: "Lecturer in English",
      subject: "English",
      category: "Subject Teacher",
      photo_url: "https://apiimage.astutebd.com/Uploads/bnsck/maincampus/Employees/Bangla/1025202131506PMAPS.jpg",
      phone: "",
      email: "",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      message: "Eloquent communication and command of language are indispensable for future global leadership."
    },
    {
      id: 9,
      name: "Muhammad Shafiul Kader Sir",
      designation: "Lecturer in Bangla",
      subject: "Bangla",
      category: "Subject Teacher",
      photo_url: "https://apiimage.astutebd.com/Uploads/bnsck/maincampus/Employees/Bangla/115202685111AMMS%20.jpeg",
      phone: "",
      email: "",
      social_facebook: "",
      social_whatsapp: "",
      social_instagram: "",
      message: "আমাদের ভাষা ও ঐতিহ্য আমাদের আত্মপরিচয়ের ভিত্তিপ্রস্তর।"
    }
  ],

  // 8. Academic Journey Timeline
  timeline: [
    { date: "Mid 2025", title: "Inauguration of College Life at Kaptai", desc: "Beginning our higher secondary journey at BNS Shaheed Moazzam as Science Section A." },
    { date: "2025 – 2026", title: "Practical Laboratories & Examinations", desc: "Physics apparatus, chemistry titration benches, and biological dissections under mountain breezes." },
    { date: "2026 – 2027", title: "Test Examinations & Final HSC Prep", desc: "Rigorous study sessions, group discussions, and batch solidarity before board examinations." },
    { date: "2027", title: "HSC 2027 Board Examinations", desc: "Appearing for the higher secondary certificate examinations and stepping into university." }
  ],

  // 9. Digital Time Capsule
  capsule: [
    { title: "Kaptai Morning Assemblies", desc: "Discipline under the morning sky, surrounded by the naval base hills." },
    { title: "Science Lab Experiments", desc: "Shared glassware, calculus questions, and the warmth of Section A friendship." },
    { title: "Lake Breeze & Rainy Afternoons", desc: "Rain showers washing over Kaptai Lake as college classes wound down." }
  ],

  // 10. Photo Gallery
  gallery: [
    { title: "Campus Vista", url: "https://apiimage.astutebd.com/Uploads/bnsck/maincampus/About%20School//1072021113810AMzx.png", desc: "Panoramic hills surrounding the naval base campus of BNS Shaheed Moazzam at Kaptai.", tag: "CAMPUS" }
  ]
};
