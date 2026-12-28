// Site-wide content.
// Text wrapped in [[double brackets]] is a placeholder or open question.
// It shows marked while `draft` is true, and `npm run build` lists every one left.

export default {
  // Set to false before publishing. Draft mode marks placeholders.
  draft: false,

  name: 'Júlia Betancourt',
  initials: 'JB',
  role: 'Product & Brand Development',
  descriptor: 'Campaign thinking · Product thinking · Social content',
  location: 'Barcelona',

  // Opening screen. The two lines of the big headline.
  hero: {
    lines: ['Júlia', 'Betancourt'],
    statement: 'I connect brand and product: from the research and the idea to the pack on the shelf and the message that goes with it.',
  },

  about: {
    photo: { src: 'images/about/julia.jpg', alt: 'Portrait of Júlia Betancourt, smiling, outdoors' },
    hello: "Hi, I'm Júlia!", // bold
    tagline: 'A designer by choice, an overthinker by nature.', // bold
    paragraphs: [
      "This portfolio is a little collection of things I've worked on, things I've learned and ideas I've had way too much fun bringing to life.",
    ],
  },

  // The four branches the work is organised by (Júlia, 2026-12-28): numbered list on
  // home, one section each on the Projects page, labels next to each project.
  // A project's first category is its branch on the Projects page; any others show as
  // "Also in" links. Every line is backed by real experience (see the CV).
  servicesTitle: ['From the idea', 'to the shelf', 'and the screen'], // middle part in grey
  servicesNote: 'Four areas, one way of working: research first, then the idea, then the thing.',
  services: [
    { tag: 'product', title: 'Product & Packaging', text: 'Products, packaging, labelling, collections and concept development.' },
    { tag: 'brand', title: 'Brand & Graphic Design', text: 'Visual identities, editorial design, corporate materials, catalogues and graphic systems.' },
    { tag: 'campaign', title: 'Campaigns & Communication', text: 'Creative campaigns, product communication, art direction, social content and storytelling.' },
    { tag: 'retail', title: 'Retail & Brand Experience', text: 'Point of sale, displays, promotional materials, shop windows and the in-store experience.' },
  ],

  // Same four, as labels next to each project and section titles on the Projects page.
  categories: [
    { tag: 'product', label: 'Product & Packaging' },
    { tag: 'brand', label: 'Brand & Graphic Design' },
    { tag: 'campaign', label: 'Campaigns & Communication' },
    { tag: 'retail', label: 'Retail & Brand Experience' },
  ],

  // Drawn as the hand-drawn line under About me, oldest first.
  // Dates and roles from Júlia's CV. `images` float under the text (use cut-out PNG/WebP);
  // with more than one, arrows let visitors flip through them. `kind: 'logo'` shows smaller.
  // `projects` lists the project pages made there (by slug); they replace the stop's text.
  // `link` adds a single "View project" link under the stop's picture instead. `tag` is a small hand-drawn stamp; `note` a hand-written
  // aside with an arrow. `pathEnd` is the note at the end of the line.
  // `from`/`to` (year-month) place each stop on the ruler; `lane` is its row: study, intern or work.
  path: [
    {
      when: '2020–2024', from: '2020-09', to: '2024-06', lane: 'study',
      place: 'La Llotja (ESDAP)',
      role: 'Degree in Product Design · Barcelona',
      learned: 'Training in form, colour and material. Packaging became my focus, where product, brand and people meet.',
      note: 'where packaging clicked',
      images: [
        { src: 'images/path/danonino-frozen.webp', alt: 'Render of a tall, tapered Danonino push-up pack in pink and white', caption: 'Danonino, the petit suisse we all froze as kids, sold as a push-up ice lolly. Entry to an awards competition organised by Danone.', width: 300, height: 487 },
      ],
    },
    {
      when: 'Feb–Jul 2023', from: '2023-02', to: '2023-07', lane: 'intern',
      place: 'Moodka Studio',
      role: 'Design intern · Sant Cugat',
      learned: 'Rebranding a brand, and where I learned to start with research: brand and competitor analysis before any campaign idea.',
      tag: 'rebranding',
    },
    {
      when: 'Dec 2023–Apr 2024', from: '2023-12', to: '2024-04', lane: 'intern',
      place: 'Totparquet.cat',
      role: 'Materials advisor, intern · Barcelona',
      learned: 'Advising customers on materials and types of parquet for each problem, and looking after the look of the website.',
      tag: 'wood & materials',
    },
    {
      when: '2024', at: '2024-06', lane: 'study', // a point at the end of the degree: only the year is known
      place: 'Final degree project',
      role: 'Academic project · Barcelona',
      learned: 'Family Likeness: cup, spoon and plate drawn from the SMEG universe. Not commissioned by SMEG.',
      images: [{ src: 'images/family-likeness/set-render-cutout.webp', alt: 'Render of the cup, spoon and plate set next to a SMEG coffee machine', width: 1000, height: 569 }],
      projects: ['family-likeness'],
    },
    {
      when: 'May 2024–Oct 2025', from: '2024-05', to: '2025-10', lane: 'work',
      place: 'Fedrigoni Self-Adhesives',
      role: 'Marketing & communication · Girona',
      learned: 'Telling a technical product in a creative way: product content, newsletters and trade fair materials about papers, textures and adhesives.',
      tag: 'paper, texture & adhesive',
      projects: ['paper-weight'],
    },
    {
      when: 'Oct 2025–now', from: '2025-10', to: null, lane: 'work', // to: null = still there
      place: 'Natulim',
      role: 'Product team',
      learned: 'From the brief to the shelf: product development, packaging, claims and in-store communication.',
      note: 'here now',
      images: [
        { src: 'images/path/natulim-starter-kit.webp', alt: 'Natulim kēr starter kit: refillable dispenser and Sunrise shampoo can in a cardboard pack', caption: 'Starter kit for retail.', width: 600, height: 737 },
      ],
      link: 'work/first-touch/index.html',
    },
  ],

  pathEnd: 'to be continued…',

  // The CV page (about/index.html), reached from "About" in the menu.
  // From Júlia's CV (Spanish PDF, translated) plus her later corrections:
  // Fedrigoni ended Oct 2025, Natulim since Oct 2025, Moodka = design intern, Totparquet = store.
  cv: {
    // Mirrors the Spanish CV (cv-es-f, Nov 2026), translated.
    experience: [
      { when: 'Oct 2025–now', place: 'Natulim', role: 'Product team · Barcelona',
        points: [
          'Product and packaging development, from concept to implementation.',
          'Product communication: key messages, differentiating attributes and consumer benefits.',
          'Commercial and communication claims for packaging and brand materials.',
          'Product content and messages aligned with the brand’s positioning and identity.',
          'Point-of-sale communication: displays, stoppers, flyers and other in-store pieces.',
          'Creative briefs, working with design, sales and suppliers to bring projects to life.',
          'Packaging follow-up: materials, formats, finishes and production needs.',
        ] },
      { when: 'May 2024–Oct 2025', place: 'Fedrigoni Self-Adhesives', role: 'Marketing & communication · Girona',
        points: [
          'Product communication for the self-adhesive range: product sheets, newsletters and content on its uses and creative possibilities.',
          'Product messages and visual content for the sales team, adapted to each client.',
          'Promotional materials for international trade fairs, from layout to production.',
          'Coordinating a small team and suppliers for printed materials.',
        ] },
      { when: 'Dec 2023–Apr 2024', place: 'Totparquet.cat', role: 'Materials advisor, intern · Barcelona',
        points: ['Advising customers on materials and types of parquet for each problem, and looking after the look of the website.'] },
      { when: 'Feb–Jul 2023', place: 'Moodka Studio', role: 'Design intern · Sant Cugat',
        points: [
          'Rebranding of a brand, plus visual and content proposals for clients in different sectors.',
          'Brand and competitor analysis for communication campaigns, and support on branding actions.',
        ] },
    ],
    education: [
      { when: '2020–2024', place: 'Degree in Product Design', role: 'ESDAP La Llotja · Barcelona' },
      { when: '2018–2019', place: 'Seminar in Communication', role: 'University of Girona' },
      { when: '2016–2018', place: 'Baccalaureate in Humanities', role: 'La Salle Girona' },
    ],
    languages: [['Spanish', 'Native'], ['Catalan', 'Native'], ['English', 'B2']],
    // Grouped for the CV page cards.
    skills: [
      { title: 'Design', text: 'Adobe Creative Suite (Photoshop, Illustrator, InDesign, After Effects), Figma.' },
      { title: 'Render & 3D', text: 'SolidWorks, KeyShot, AutoCAD.' },
      { title: 'AI', text: 'Claude, ChatGPT, Midjourney, Adobe Firefly, for research, ideation and visualisation.' },
      { title: 'Organisation', text: 'Microsoft Office, Google Workspace, Notion, CRM.' },
    ],
  },

  contact: {
    title: "Let's talk.",
    email: 'juliabetancourt8@gmail.com',
    linkedin: 'https://www.linkedin.com/in/julia-betancourt8',
    cv: 'files/julia-betancourt-cv.pdf', // the public CV (no phone): /mnt/project-files/cv/julia-betancourt-cv-es-f-web.pdf
  },
};
