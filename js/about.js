/* ===========================================================
   about.js — Profile screen (about.html)

   Slot 0 (MARKO) = rich character-sheet view + scrolling.
   Slots 1-7 = compact popups. Each compact profile can carry:
     desc[]          dotted description lines
     skillsLabel     heading above the tags
     skills[]        tag chips
     links[]         external link chips (ArtStation, LinkedIn…)
     link            a "VIEW PROJECTS" CTA to an in-depth page
   =========================================================== */

const profiles = [
  { /* 0 MARKO (rich) */
    name: 'MARKOANTONIO DURAN',
    age:  'AGE: 25',
    role: "SOFTWARE ENGINEER — FRONT-END @ COLLABLAB · GAME DESIGNER · ARTIST · RPI M.S. '25 · SBP 2019"
  },
  { /* 1 SOFTWARE */
    name: 'THE ENGINEER',
    age:  'CLASS: SOFTWARE',
    role: 'FRONT-END · BACK-END · CLOUD',
    desc: [
      'A software engineer who likes to own his work end to end,',
      'from the UI to the APIs and cloud behind it. I like to focus my',
      'time on reusable code and intuitive interfaces that real',
      'users will use and enjoy. My main focus right now may be',
      "front-end, but whether it's back-end, AWS, or general server",
      'maintenance, I will learn anything the job needs!'
    ],
    skillsLabel: 'CORE SKILLS',
    skills: ['JavaScript', 'TypeScript', 'Python', 'React', 'Vue', 'Node.js', 'AWS'],
    projects: [
      {
        name: 'CollabLab',
        period: '2020 – Present',
        img: 'assets/img/collablab.png',
        bullets: [
          'Architected reusable component libraries and design systems that kept UI/UX consistent across the whole team.',
          'Built the real-time whiteboard\u2019s PDF + Canvas engine, keeping ink layers in sync across multi-page documents.',
          'Worked with a team to deploy Node and Express APIs on AWS S3 storage and Fargate containers.'
        ],
        links: [
          { label: 'COLLABLAB.DEV \u2197', href: 'https://collablab.dev/' },
          { label: 'LIVE DEMO \u2197',     href: 'https://collablab.dev/meeting/marko' }
        ]
      }
    ],
    link: 'work-software.html'
  },
  { /* 2 GAME */
    name: 'THE DESIGNER',
    age:  'CLASS: GAME DESIGN',
    role: 'SYSTEMS DESIGN · AI-DRIVEN PLAY · MODDING',
    prose: true,
    desc: [
      'Games are what really got me into all of this in the first place. From my beginnings of obsessing over playing board games with my family, to achievement hunting countless games throughout the years. Games are the reason for the people in my life, the reason for my current path in life, and the reason I want to become someone better than I was yesterday.',
      'I knew from a young age I wanted to share my experiences and create something that could create experiences for other people. It wasn\u2019t much longer before I knew I wanted that to be through games. It wasn\u2019t until RPI that I started to actually get serious and study game design as an art and profession. I got to work on a myriad of small games that in turn created more experiences for me, and even created some for others.',
      'My biggest accomplishment was my master\u2019s project \u201cAxiom: Discordance\u201d. A debate game featuring an LLM where you argue fictional issues, each with their own archetype and bias. Gaming will always be a big part of my life, and it\u2019s here where you\u2019ll see the real me!'
    ],
    skillsLabel: 'CORE SKILLS',
    skills: ['Unreal', 'Unity', 'Godot', 'C++', 'C#', 'Systems Design', 'LLM Orchestration', 'Prompt Design'],
    projects: [
      {
        name: 'Axiom: Discordance',
        period: '2024 – 2025',
        img: 'assets/img/axiom.png',
        bullets: [
          'Master\u2019s capstone: a multi-agent debate game built in Unreal with C++.',
          'Engineered a turn-based debate manager in Unreal Blueprints that tracks roles, rounds, and full chat history while streaming responses from a local Llama model.',
          'Built an AI Evaluator that scores both sides on formal Pragma-Dialectical rules and gives the player feedback — in a 10-person study, 7/10 trusted its judgment more after seeing its reasoning.'
        ],
        links: [
          { label: 'READ THE PAPER \u2197', href: 'assets/docs/Masters_Paper.pdf' },
          { label: 'POSTER \u2197',         href: 'assets/docs/Masters_Poster.pdf' }
        ]
      }
    ],
    link: 'work-games.html'
  },
  { /* 3 ART */
    name: 'THE ARTIST',
    age:  'CLASS: VISUAL DESIGN',
    role: 'GRAPHIC DESIGN · 3D MODELING',
    prose: true,
    desc: [
      'Much like life, art is a journey. Every journey begins with a single step that grows into something unique that leaves its mark on the world.',
      'Mine started at RPI, where I first immersed myself in 3D art. I started off making simple shapes in Blender, and now those same skills go into labels and models for a beauty product start-up in Washington, D.C., and into designing robots for a show in Miami, FL.',
      "Outside of that I make art for myself, whether it's for games or just something cool I want to look at. It's here you'll watch my growth as not only an artist but a person as a whole."
    ],
    skillsLabel: 'CORE SKILLS',
    skills: ['Graphic Design', 'Adobe Suite', 'Blender', 'Maya', 'ZBrush', 'Fusion 360', 'Figma', 'Animation', 'Video Editing'],
    links: [{ label: 'ARTSTATION \u2197', href: 'https://www.artstation.com/dracothekid' }],
    projects: [
      {
        name: 'Cute, Natural, & Organic!',
        period: '2025 – Present · Washington, D.C.',
        img: 'assets/img/liquid-luxury-label.png',
        bullets: [
          'Designing the product labels and brand visuals for a natural hair & body care start-up.',
          'Built the full label for their "Liquid Luxury" hair & body oil — script-and-sans type pairing, benefits/directions/ingredient layout, QR and compliance marks — with the rest of the line to follow.',
          'Modeled and rendered a 3D bottle mockup in Blender to preview the label in context before going to print.'
        ],
        links: [
          { label: 'INSTAGRAM \u2197', href: 'https://www.instagram.com/cutenaturalorganic/' },
          { label: 'WEBSITE \u2197',   href: 'https://www.cutenaturalorganic.com' }
        ]
      },
      {
        name: 'Wayward Toy Theater — Animatronics',
        period: 'Dec 2025 – Feb 2026 · Brooklyn, NY',
        img: 'assets/img/wayward-toy-theater.jpg',
        bullets: [
          'Designed and modeled cosmetic geometry in Blender and Fusion for 4 AI-integrated animatronic characters, built on an 8-week timeline.',
          'Translated character designs into geometry that had to fit real hardware — and still read as a character on stage.',
          'Ran the social media presence for the project, helping drive a successful $4,000 Kickstarter campaign.'
        ],
        links: [
          { label: 'KICKSTARTER \u2197', href: 'https://www.kickstarter.com/projects/waywardnewyork/wayward-toy-theater' }
        ]
      },
      {
        name: 'Corridor of Madness',
        period: '2024 · Art Capstone',
        img: 'assets/img/corridor-of-madness.png',
        bullets: [
          'My art capstone for Creative Seminar: an atmospheric horror corridor built and rendered in Unreal.',
          'Modeled the environment from the ground up — doors, gurneys, wheelchairs, ceiling cabling — then aged and grimed the surfaces so the space feels lived-in and abandoned at once.',
          'Drove the whole mood with lighting: clashing red and violet washes, heavy fog, wet reflective floors, and a single "NO ESCAPE" focal point pulling your eye down the hall.'
        ],
        links: [
          { label: 'ARTSTATION \u2197', href: 'https://www.artstation.com/artwork/3EqgP2' }
        ]
      },
      {
        name: 'Personal Work — ArtStation',
        period: 'Ongoing',
        img: 'assets/img/artstation.png',
        bullets: [
          'Where my personal 3D work lives — environments, props, and models built purely because I wanted to make them.',
          'No brief, no client: it\u2019s where I test new techniques, chase whatever look I\u2019m curious about, and make things I just want to look at.',
          'A running record of my growth as an artist, from simple shapes in Blender to full rendered scenes.'
        ],
        links: [
          { label: 'ARTSTATION \u2197', href: 'https://www.artstation.com/dracothekid' }
        ]
      }
    ],
    link: 'work-art.html'
  },
  { /* 4 EXPERIENCE */
    name: 'EXPERIENCE',
    age:  'WORK HISTORY',
    role: "WHERE I'VE WORKED",
    desc: [
      'Track 5 Coffee — Barista / Team Member (2026–present).',
      'CollabLab — Front-End Software Engineer (2020–present).',
      'Wayward Toy Theater — Mechatronics & Social Media (2025–26).',
      'Bespoki Bowl — Assistant Manager (2022–25).'
    ],
    skillsLabel: 'HIGHLIGHTS',
    skills: ['Live feature rollouts', 'Component libraries', '$4k Kickstarter', 'Team SCRUMs'],
    projectsLabel: 'IN DEPTH',
    projects: [
      {
        name: 'Track 5 Coffee — Barista / Team Member',
        period: 'Mar 2026 – Present · Cranford, NJ',
        bullets: [
          'As a team member at the most popular coffee shop in Cranford, NJ, I work a fast-paced floor where I cover several positions at once — bar, register, and order queue — without letting service quality slip.',
          'I keep customer satisfaction the priority through heavy rushes, reading the room and adjusting on the fly so every order still lands right.',
          'The role has sharpened my ability to stay organized and level-headed under pressure, handling heavy work under even heavier stress.'
        ],
        links: [{ label: 'TRACK5COFFEE \u2197', href: 'https://track5coffee.square.site/' }]
      },
      {
        name: 'CollabLab — Front-End Software Engineer',
        period: 'Nov 2020 – Present · Troy, NY',
        bullets: [
          'As a Front-End & Engineering Operations Associate, I focused on the stability and performance of our cloud-based collaborative tools.',
          'I managed live feature rollouts by monitoring client-side telemetry and logs, triaging UI-specific alerts and user-reported regressions to provide detailed diagnostics for the core engineering team.',
          'I authored and maintained technical runbooks and SOPs for the front-end stack, leading technical huddles to align the team on new deployment procedures and interface standards.',
          'I developed custom utilities and automated trackers that reduced noise in alert systems, highlighted usage trends, and addressed front-end scalability concerns for more effective sprint planning.'
        ],
        links: [{ label: 'COLLABLAB.DEV \u2197', href: 'https://collablab.dev/' }]
      },
      {
        name: 'Wayward Toy Theater — Social Media Manager / Mechatronics Engineer',
        period: 'Dec 2025 – Feb 2026 · Brooklyn, NY',
        bullets: [
          'Assisted with design and helped deploy 4 AI-integrated animatronic characters under an 8-week timeline.',
          'Utilized Blender and Fusion to develop character cosmetic geometry.',
          'Sole lead/manager for the social media operations, successfully raising $4,000 on Kickstarter.'
        ],
        links: [{ label: 'KICKSTARTER \u2197', href: 'https://www.kickstarter.com/projects/waywardnewyork/wayward-toy-theater' }]
      },
      {
        name: 'Bespoki Bowl — Assistant Manager',
        period: 'Jan 2022 – Aug 2025 · Troy, NY',
        bullets: [
          'My primary responsibilities included overseeing daily operations by managing opening and closing checklists, as well as maintaining shift logs.',
          'I ensured accuracy by validating entries and reconciling discrepancies, promptly escalating any issues to management.',
          'I played a key role in training new hires on company procedures and safety protocols, creating concise how-to guides to standardize tasks and minimize errors.',
          'I coordinated effectively with vendors and internal teams under time constraints, ensuring clear and professional communication throughout.'
        ]
      }
    ]
  },
  { /* 5 EDUCATION */
    name: 'EDUCATION',
    age:  'CREDENTIALS',
    role: 'RENSSELAER POLYTECHNIC INSTITUTE · SAINT BENEDICT\u2019S PREP',
    desc: [
      'M.S. Critical Game Design — RPI, Troy, NY (2024–2025).',
      'B.S. Games, Simulations, Arts & Sciences — RPI, Troy, NY (2019–2024).',
      "Saint Benedict's Preparatory School — Newark, NJ (2015–2019).",
      'AWS Certified Cloud Practitioner.'
    ],
    skillsLabel: 'FOCUS',
    skills: ['Game Design', 'Simulation', 'Software', 'Cloud']
  },
  { /* 6 EXTRAS */
    name: 'EXTRAS',
    age:  'ODDS & ENDS',
    role: 'EVERYTHING ELSE',
    desc: [
      'Alpha Sigma Phi (ASIG) — Chapter President at RPI.',
      'NASA Space Camp scholarship — full ride, 1 of 12 awarded.',
      'Off the clock: cooking and playing the piano.',
      'Always tinkering with something creative.'
    ],
    skillsLabel: 'PASTIMES',
    skills: ['Cooking', 'Piano', 'Tinkering', 'Modding'],
    projectsLabel: 'HIGHLIGHTS',
    projects: [
      {
        name: 'Alpha Sigma Phi — Chapter President',
        period: 'RPI \u00b7 Troy, NY',
        bullets: [
          'Served as President of the chapter, along with other leadership roles, setting the standard for leadership and brotherhood.',
          'Delegated responsibilities across the chapter and ensured flawless event execution, acting as the primary liaison between the chapter, the university, and national headquarters.',
          'Managed and budgeted chapter accounts exceeding $50,000 annually.'
        ]
      },
      {
        name: 'NASA Space Camp Scholarship',
        period: 'Full Ride \u00b7 1 of 12 Awarded',
        bullets: [
          'One of only a dozen students awarded the scholarship, which covered the program in full.',
          'Worked as part of a team through mission scenarios that demanded dynamic problem solving and critical thinking under pressure.',
          'An early taste of building something technical with a group — and the reason I still like hard problems.'
        ]
      }
    ]
  },
  { /* 7 CONNECT */
    name: 'CONNECT',
    age:  'FIND ME',
    role: 'ACROSS THE NET',
    desc: [
      'Open to work, collaborations, and good conversations.',
      'Reach out through any of these.'
    ],
    links: [
      { label: 'MARKODURAN2001@GMAIL.COM', href: 'mailto:markoduran2001@gmail.com' },
      { label: '908-305-0472',             href: 'tel:+19083050472' },
      { label: 'LINKEDIN \u2197',   href: 'https://www.linkedin.com/in/markoantonio-duran-956b73223' },
      { label: 'ARTSTATION \u2197', href: 'https://www.artstation.com/dracothekid' }
    ]
  }
];

/* Core Stack tiles (MARKO view) */
const stack = [
  { code: 'Py',  name: 'Python',         desc: 'Scripting, tooling & data work' },
  { code: 'JS',  name: 'JavaScript',     desc: 'The backbone of the front end' },
  { code: 'TS',  name: 'TypeScript',     desc: 'Typed UI + safer builds' },
  { code: 'Re',  name: 'React',          desc: 'Interactive product surfaces' },
  { code: 'Vu',  name: 'Vue',            desc: 'Client work + shipping velocity' },
  { code: 'Nd',  name: 'Node.js',        desc: 'Web backends & tooling' },
  { code: 'Ex',  name: 'Express / REST', desc: 'API + service layers' },
  { code: 'DB',  name: 'SQL \u00b7 MongoDB', desc: 'Structured & document data' },
  { code: 'C#',  name: 'C#',             desc: 'Gameplay & engine scripting' },
  { code: 'C++', name: 'C++',            desc: 'Engine-level game code' },
  { code: 'UE',  name: 'Unreal',         desc: 'Game prototyping & rendering' },
  { code: 'Un',  name: 'Unity',          desc: 'Rapid game prototyping' },
  { code: 'Gd',  name: 'Godot',          desc: 'Lightweight game builds' },
  { code: 'LLM', name: 'LLM Orchestration', desc: 'AI-driven mechanics & prompts' },
  { code: 'Bl',  name: 'Blender',        desc: '3D modeling, sculpting & renders' },
  { code: 'My',  name: 'Maya',           desc: 'Modeling & animation' },
  { code: 'ZB',  name: 'ZBrush',         desc: 'High-detail sculpting' },
  { code: 'Fu',  name: 'Fusion 360',     desc: 'CAD for real hardware' },
  { code: 'Ad',  name: 'Adobe Suite',    desc: 'Graphic design & video editing' },
  { code: 'Fg',  name: 'Figma',          desc: 'UI design & handoff' },
  { code: 'Git', name: 'Git / GitHub',   desc: 'Version control & collab' },
  { code: 'AWS', name: 'AWS',            desc: 'S3, Fargate & cloud fundamentals' }
];

const thumbs      = Array.from(document.querySelectorAll('.profile-thumb'));
const portrait    = document.getElementById('portrait');
const nameEl      = document.getElementById('p-name');
const ageEl       = document.getElementById('p-age');
const roleEl      = document.getElementById('p-role');
const descEl      = document.getElementById('p-desc');
const skillsRowEl = document.getElementById('skills-row');
const skillsLblEl = document.getElementById('p-skills-label');
const skillsEl    = document.getElementById('p-skills');
const linksEl     = document.getElementById('p-links');
const projectsEl  = document.getElementById('p-projects');
const ctaEl       = document.getElementById('compact-cta');
const compactEl   = document.getElementById('compact');
const introEl     = document.getElementById('intro-block');
const richEl      = document.getElementById('rich-extra');
const compactExtraEl = document.getElementById('compact-extra');
const resumeBtn   = document.getElementById('resume-btn');
const resumeModal = document.getElementById('resume-modal');

let selected = 0;

/* Build the Core Stack grid once */
const stackEl = document.getElementById('stack');
if (stackEl) {
  stackEl.innerHTML = stack.map(s => `
    <div class="stack-card">
      <div class="stack-head">
        <span class="stack-tile">${s.code}</span>
        <span class="stack-name">${s.name}</span>
      </div>
      <div class="stack-desc">${s.desc}</div>
    </div>`).join('');
}

function renderCompact(p) {
  /* prose: true → one flowing paragraph with the same painted dotted rules
     as the MARKO intro. Otherwise → one dotted line per desc entry. */
  descEl.innerHTML = p.prose
    ? `<p class="intro">${(p.desc || []).join(' ')}</p>`
    : (p.desc || []).map(line => `<div class="desc-line">${line}</div>`).join('');

  if (p.skills && p.skills.length) {
    skillsLblEl.textContent = p.skillsLabel || 'CORE SKILLS';
    skillsEl.innerHTML = p.skills.map(s => `<span class="skill-tag">${s}</span>`).join('');
    skillsRowEl.classList.remove('is-hidden');
  } else {
    skillsRowEl.classList.add('is-hidden');
  }

  if (p.links && p.links.length) {
    linksEl.innerHTML = p.links.map(l =>
      `<a class="link-chip" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`).join('');
    linksEl.classList.remove('is-hidden');
  } else {
    linksEl.innerHTML = '';
    linksEl.classList.add('is-hidden');
  }

  if (p.projects && p.projects.length) {
    projectsEl.innerHTML = `<div class="proj-label">${p.projectsLabel || 'PROJECT HIGHLIGHTS'}</div>` +
      p.projects.map(pr => `
        <div class="proj-card">
          ${pr.img ? `<div class="proj-img"><img src="${pr.img}" alt="${pr.name}" onerror="this.style.display='none';this.parentNode.classList.add('noimg')"></div>` : ''}
          <div class="proj-body">
            <div class="proj-head"><span class="proj-name">${pr.name}</span><span class="proj-period">${pr.period}</span></div>
            <ul class="proj-bullets">${pr.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
            <div class="proj-links">${(pr.links || []).map(l => `<a class="link-chip" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`).join('')}</div>
          </div>
        </div>`).join('');
  } else {
    projectsEl.innerHTML = '';
  }

  if (p.link) {
    ctaEl.textContent = 'VIEW PROJECTS \u25B6';
    ctaEl.dataset.href = p.link;
    ctaEl.classList.remove('is-hidden');
  } else {
    ctaEl.classList.add('is-hidden');
  }
}

function select(i) {
  selected = (i + thumbs.length) % thumbs.length;
  const p = profiles[selected];

  nameEl.textContent = p.name;
  ageEl.textContent  = p.age;
  roleEl.textContent = p.role;
  portrait.innerHTML = thumbs[selected].querySelector('svg').outerHTML;
  thumbs.forEach((t, k) => t.classList.toggle('active', k === selected));

  const rich = (selected === 0);
  document.documentElement.classList.toggle('rich', rich);
  compactEl.classList.toggle('is-hidden', rich);
  introEl.classList.toggle('is-hidden', !rich);
  richEl.classList.toggle('is-hidden', !rich);
  resumeBtn.classList.toggle('is-hidden', !rich);

  if (!rich) renderCompact(p);
  compactExtraEl.classList.toggle('is-hidden', rich || !(p.projects && p.projects.length));
  window.scrollTo(0, 0);
}

/* Navigate (CTA / back) with the fade transition */
function loadPage(href, delay) {
  const overlay = document.getElementById('transition');
  overlay.classList.add('active');
  setTimeout(() => { window.location.href = href; }, delay || 500);
}
function goBack() { loadPage('menu.html', 400); }

/* Résumé modal */
function openResume()  { resumeModal.classList.remove('is-hidden'); }
function closeResume() { resumeModal.classList.add('is-hidden'); }
function resumeOpen()  { return !resumeModal.classList.contains('is-hidden'); }

resumeBtn.addEventListener('click', openResume);
document.getElementById('resume-close').addEventListener('click', closeResume);
document.getElementById('resume-close2').addEventListener('click', closeResume);
resumeModal.addEventListener('click', e => { if (e.target === resumeModal) closeResume(); });

/* Easter egg */
function shout() {
  const el = document.getElementById('shout');
  el.classList.remove('go');
  void el.offsetWidth;
  el.classList.add('go');
  setTimeout(() => el.classList.remove('go'), 900);
}

/* KEYBOARD — modal takes priority for Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { resumeOpen() ? closeResume() : goBack(); return; }
  if (resumeOpen()) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); select(selected + 1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); select(selected - 1); }
  else if (e.key === 'o' || e.key === 'O') shout();
});

/* MOUSE */
thumbs.forEach((t, i) => t.addEventListener('click', () => select(i)));
ctaEl.addEventListener('click', () => { if (ctaEl.dataset.href) loadPage(ctaEl.dataset.href); });

/* GAMEPAD — d-pad left/right switch, B back, X shout */
let prev = {};
function pollGamepad() {
  const pad = (navigator.getGamepads ? navigator.getGamepads() : [])[0];
  if (pad) {
    const left  = pad.buttons[14]?.pressed;
    const right = pad.buttons[15]?.pressed;
    const back  = pad.buttons[1]?.pressed;
    const x     = pad.buttons[2]?.pressed;
    if (right && !prev.right) select(selected + 1);
    if (left  && !prev.left)  select(selected - 1);
    if (back  && !prev.back)  (resumeOpen() ? closeResume() : goBack());
    if (x     && !prev.x)     shout();
    prev = { left, right, back, x };
  }
  requestAnimationFrame(pollGamepad);
}
window.addEventListener('gamepadconnected', pollGamepad);

select(0);   // start on MARKO (rich view)
