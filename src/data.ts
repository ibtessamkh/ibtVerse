export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`

export const profile = {
  name: 'Khobizi Ibtessam',
  arabic: 'خبيزي ابتسام',
  role: 'Veterinary Doctor · Computer Science',
  intro: [
    'I care for animals and I build secure, thoughtful software. I am a qualified Veterinary Doctor (DVM) with a strong clinical and scientific background.',
    'Today I teach Cell Biology and Animal Biology at university, and I am growing in Computer Science and Cybersecurity, with a professional internship in banking.',
    'Currently building a portfolio of real websites: boutiques, a driving school platform and a daily notebook app.',
  ],
  location: 'Sour El Ghozlane, Algeria',
  email: 'khobiziibtessam@gmail.com',
  linkedin: 'https://www.linkedin.com/in/khobizi-ibtessam-482781307',
  github: 'https://github.com/ibtessamkh',
  cv: 'cv/Khobizi_Ibtessam_CV.pdf',
  cvFr: 'cv/Khobizi_Ibtessam_CV_FR.pdf',
}

export type Project = {
  id: string
  name: string
  kind: string
  year: string
  desc: string[]
  stack: string[]
  video?: string
  poster?: string
  vertical?: boolean
  live?: string
  repo?: string
  note?: string
}

export const projects: Project[] = [
  {
    id: 'programmingo', name: 'Programmingo', kind: 'Web app · Learn to code from zero', year: '2026',
    desc: [
      'A gamified platform that teaches Python, JavaScript, HTML & CSS and Java from scratch: 32 levels, 256 challenges including hard ones, XP and day streaks, with sign-in by Google or GitHub.',
      'Each level ends with a mini project the learner writes alone. The next level stays locked until both the challenges and the project are passed.',
    ],
    stack: ['HTML · CSS · JavaScript', 'Firebase Auth', 'Pyodide', 'Vercel'],
    video: 'media/programmingo.mp4', poster: 'media/programmingo.jpg', live: 'https://programmingo.vercel.app/', repo: 'https://github.com/ibtessamkh/programmingo',
  },
  {
    id: 'lamsa', name: 'LAMSA | لمسة', kind: 'E-commerce · Artisan tiramisu boutique', year: '2026',
    desc: [
      'A cinematic boutique for an artisan tiramisu brand, in French, Arabic and English, with light and dark themes.',
      'Visitors browse the collection, compose their own tiramisu step by step (format, base, cream, flavour) and get a receipt-style summary. Orders are sent by private message on Instagram or Facebook: no online payment.',
    ],
    stack: ['React', 'TypeScript', 'FR · AR · EN', 'Vercel'],
    video: 'media/lamsa.mp4', poster: 'media/lamsa.jpg', live: 'https://lamsa-pearl.vercel.app',
  },
  {
    id: 'eilda', name: 'Eilda Nails', kind: 'Boutique · Handmade press-on nails', year: '2026',
    desc: [
      'A soft, elegant storefront for handmade press-on nails made to measure in Algeria: sixteen designs, favourites saved into “My set”, and a style assistant that recommends sets.',
      'Fully static, in English, French and Arabic (right-to-left). Customers order through private message, with delivery across all 58 wilayas.',
    ],
    stack: ['HTML · CSS · JavaScript', 'EN · FR · AR', 'Responsive', 'No database'],
    video: 'media/eilda.mp4', poster: 'media/eilda.jpg', repo: 'https://github.com/ibtessamkh/eilda-nails',
  },
  {
    id: 'hafid', name: 'Hafid Auto École', kind: 'Platform · Driving school website', year: '2026',
    desc: [
      '“Conduis aujourd’hui, roule en sécurité demain.” A professional website for a driving school: licence categories (B, A, C, trailer BE), the school’s information and a candidate space to get in touch and submit a file.',
      'Palette in baby blue, red and sunshine yellow, built around the school’s navy, gold and silver logo.',
    ],
    stack: ['Web design', 'Candidate space', 'Responsive', 'Vercel'],
    video: 'media/hafid.mp4', poster: 'media/hafid.jpg', live: 'https://hafid-auto-ecole.vercel.app/',
  },
  {
    id: 'notebook', name: 'My Daily Notebook', kind: 'Web app · Daily planner', year: '2026', vertical: true,
    desc: [
      'A digital notebook that feels like paper: tasks you strike out with an animated pen line, repeating daily tasks, a log of everything accomplished, and a day streak.',
      'It includes a Quran memorization planner (60 Hizb split over your chosen days), a dhikr counter, and 6 languages (Arabic, English, French, Spanish, Italian, Russian). Everything is saved on your device.',
    ],
    stack: ['HTML · CSS · JavaScript', 'localStorage', '6 languages', 'RTL support'],
    video: 'media/notebook.mp4', poster: 'media/notebook.jpg', live: 'https://todolist-36z8.vercel.app/',
  },
  {
    id: 'campus', name: 'Campus Travail', kind: 'Concept · Graduates ↔ companies', year: '2026',
    desc: [
      'A concept for a platform that connects universities, graduates and companies in Algeria: the university verifies the diploma, the graduate builds a profile (skills, experience, languages), then applies and companies schedule interviews.',
      'Each candidate has five active applications maximum, so every application counts. Shown here with demonstration data.',
    ],
    stack: ['Product concept', 'UI design', 'Motion', 'FR'],
    video: 'media/campus.mp4', poster: 'media/campus.jpg',
  },
  {
    id: 'cybershield', name: 'CyberShield AI', kind: 'Security project · Awareness tool', year: '2026',
    desc: [
      'A security analysis project that helps people check URLs, email content and password strength for common risk signals, bringing cybersecurity learning into accessible, practical guidance.',
      'Built alongside hands-on practice on TryHackMe and Hack The Box.',
    ],
    stack: ['Python', 'AI-assisted analysis', 'Cybersecurity'],
  },
]

export const experience = [
  {
    role: 'Enseignante Vacataire — Cell Biology & Animal Biology', org: 'Université Akli Mohand Oulhadj · Bouira, Algeria', when: '2026 – Present',
    points: ['Deliver lectures and practical sessions in Cell Biology and Animal Biology.', 'Prepare and present scientific and educational material.', 'Explain biological concepts clearly and assess student knowledge.', 'Develop scientific communication, teaching and presentation skills.'],
  },
  {
    role: 'Veterinary Assistant', org: 'Private Veterinary Practice · Algeria', when: 'Clinical practice',
    points: ['Assisted clinical examinations, vaccination, antiparasitic treatments, wound care and dressings under supervision.', 'Advised owners on nutrition, hygiene and disease prevention.', 'Maintained medical records, supplies and the hygiene of surgical equipment; assisted postoperative care.'],
  },
  {
    role: 'Internship Trainee', org: 'Banque Extérieure d’Algérie (BEA) · Algeria', when: '2026',
    points: ['Gained experience in a structured banking environment.', 'Supported administrative and organizational tasks, information management and professional communication.', 'Applied digital tools in a professional setting.'],
  },
]

export const education = [
  { title: 'Doctor of Veterinary Medicine (DVM)', school: 'Université Saad Dahlab Blida 1 · Algeria', note: 'Institute of Veterinary Sciences' },
  { title: 'Complementary Master’s — Dominant Diseases in Veterinary Medicine', school: 'Université Saad Dahlab Blida 1 · Algeria', note: 'Academic master’s, pathology focus' },
  { title: 'Licence in Computer Science', school: 'Université Akli Mohand Oulhadj · Bouira, Algeria', note: 'Faculty of Exact Sciences' },
  { title: 'International Diploma in Cybersecurity', school: 'Technoformat · 2026', note: 'Network security, ethical hacking, web security, forensics, security audit' },
  { title: 'Scientific Baccalaureate', school: 'Algeria', note: '' },
]

export const skills = [
  { group: 'Veterinary', items: ['Clinical examination & animal care', 'Preventive medicine', 'Vaccination & disease prevention', 'Diagnosis & treatment support', 'Animal welfare', 'Hygiene & biosecurity', 'Record management', 'Postoperative care'] },
  { group: 'Scientific & Teaching', items: ['Animal Biology', 'Cell Biology', 'Scientific communication', 'Teaching & training', 'Literature review', 'Teamwork', 'Problem-solving'] },
  { group: 'Digital & Security', items: ['Python', 'Java', 'Web development (React, TypeScript)', 'Cybersecurity fundamentals', 'TryHackMe', 'Hack The Box', 'Microsoft Word & Excel', 'Data management'] },
]

export const languages = [
  { name: 'Arabic', level: 'Native', pct: 100 },
  { name: 'French', level: 'Professional', pct: 80 },
  { name: 'English', level: 'Working proficiency', pct: 65 },
]

export const themes = [
  { id: 'sky', label: 'Sky', dot: 'linear-gradient(135deg,#cfe0ff,#7d9ee0)' },
  { id: 'rose', label: 'Rose', dot: 'linear-gradient(135deg,#ffd2e6,#c79cf0)' },
  { id: 'night', label: 'Night', dot: 'linear-gradient(135deg,#2b2f55,#0c0e1d)' },
  { id: 'maple', label: 'Maple', dot: 'linear-gradient(135deg,#ffe9d6,#e0545f)' },
] as const

export const stickers = ['🍁', '🌸', '💖', '⭐', '✨', '🩺', '🐄', '🐾', '🔒', '💻', '🧬', '📚', '🌙', '☕', '🎓', '🦋', '🌷', '🧿', '🪄', '🌈']

export const notebookTasks = ['Fajr prayer', 'Memorize Hizb 1', 'Finish the portfolio', 'Review lecture notes']
