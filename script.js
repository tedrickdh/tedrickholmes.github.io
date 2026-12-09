/* ---------------------------
   Dynamic site content (edit here)
   Updated 2026-12-09
   --------------------------- */
const SITE = {
  name: "Tedrick Holmes",
  tagline: "Author • Educator • Builder",
  hero: {
    kicker: "Education Leadership • Operations • AI Implementation",
    title: "Stories that build power, purpose, and possibility.",
    subtitle:
      "Retired Army Sergeant First Class. Education and operations leader. Author. I build systems — in classrooms, businesses, and books — that help people move forward.",
    cards: [
      { title: "Education Leadership", text: "Data-driven, student-centered work that moves communities." },
      { title: "AI in Real Work", text: "Muse, ChatGPT, Gemini, and other tools — each for what it does best. The judgment stays human." },
      { title: "Books & Building", text: "Published author and builder of education, publishing, and safety platforms." }
    ],
    panelTitle: "Featured Book",
    panelDesc: "From Kitty Hawk — my latest published novel, Holmes Publishing (2026)."
  },
  about: {
    lead:
      "I lead at the intersection of education, operations, technology, and community transformation.",
    bio:
      "Tedrick (Ted) Holmes is a Houston-based educator, author, and operations leader. He served 20 years in the U.S. Army (1998–2018), retiring as a Sergeant First Class with deployments to Iraq and Afghanistan and specialties in cable systems, electromagnetic spectrum management, and information technology. After the Army he moved into education leadership — Director of Innovative CTE Programming for the Louisiana Department of Education, Senior Manager of IT at Charter Schools USA, Regional Director of Operations at IDEA Public Schools, and Founder/CEO of Houston L.E.A.D. Preparatory Academy (2022–2024) as a BES Co-Design Fellow. Today he teaches 7th-grade science at Jones Middle School in Aldine ISD (Teach For America Houston Corps, 2024) and serves as Chief Operating Officer (Fractional) of Au-Some Teacher ABA Services. Why education? After retiring, he asked his wife Rosalyn what she wanted to do; she said she wanted to start a school for students with special needs — and, like he does all things, he jumped in feet first. He never left IT behind: he volunteers in IT to keep his skills sharp, takes continuing education, studies new technology for fun, and is completing Cisco networking (CCNA) and cloud coursework at Lone Star College now. He builds with AI every day — Muse, ChatGPT, Gemini, and other tools — across teaching, ABA services, publishing, and operations.",
    pills: ["Houston, TX", "Education Leadership", "Operations", "AI Implementation", "Veteran"],
    topics: [
      "Education leadership & program operations",
      "AI & EdTech integration for schools",
      "CTE and workforce pathways",
      "Data-driven systems that support growth",
      "Autism, ABA, and family advocacy",
      "History, identity, and storytelling"
    ],
    note:
      "Looking to host a talk or workshop? Use the contact form—include your dates, audience size, and goals."
  },

  books: [
    {
      id: "from-kitty-hawk",
      title: "From Kitty Hawk",
      year: "2026",
      genre: ["Fiction", "Novel"],
      short: "A story of resilience — my latest published novel, from Holmes Publishing (2026).",
      long: "A novel of resilience published by Holmes Publishing in 2026 (250 pp, ISBN 9798188032203).",
      cover: "",
      links: [
        { label: "Author page", url: "https://tedrickholmes.com" },
        { label: "Goodreads", url: "https://www.goodreads.com/author/list/27081512.Tedrick_Holmes" }
      ],
      badges: ["Published", "Novel"]
    },
    {
      id: "shades-of-black-history",
      title: "Our Shades Of Black History: Individual Stories From Black Men & Women From Moments In Time",
      year: "—",
      genre: ["History", "Nonfiction"],
      short: "A collection highlighting individual stories and moments across Black history. Published under JumpTime Publishing.",
      long: "A collaborative collection presenting individual stories from Black men and women across moments in time. Published under JumpTime Publishing.",
      cover: "https://m.media-amazon.com/images/I/71Qm9w9QkGL._SY522_.jpg",
      links: [
        { label: "Find on ThriftBooks", url: "https://www.thriftbooks.com/a/tedrick-holmes/10832265/" },
        { label: "Goodreads", url: "https://www.goodreads.com/author/list/27081512.Tedrick_Holmes" }
      ],
      badges: ["Published", "History"]
    },
    {
      id: "autism-guide",
      title: "Introductory Guide to Autism, Diagnosis, and Advocacy for Your Child",
      year: "—",
      genre: ["Autism", "Parents", "Nonfiction"],
      short: "A short guide for parents and caregivers navigating autism, diagnosis, and advocacy.",
      long: "A parent-friendly introduction focused on understanding autism, navigating the diagnosis journey, and advocating effectively for your child.",
      cover: "",
      links: [
        { label: "Search on Amazon", url: "https://www.amazon.com/s?k=Introductory+Guide+to+Autism+Diagnosis+and+Advocacy+for+Your+Child+Tedrick+Holmes" }
      ],
      badges: ["Published", "Parents", "Advocacy"]
    },
    {
      id: "smart-money",
      title: "Smart Money: 10 Steps to Mastering Your Personal Finances",
      year: "—",
      genre: ["Personal Finance", "Nonfiction"],
      short: "A practical, step-by-step guide to building better money habits and financial control.",
      long: "A clear, actionable personal finance guide built around ten simple steps readers can apply immediately.",
      cover: "",
      links: [
        { label: "Find on ThriftBooks", url: "https://www.thriftbooks.com/a/tedrick-holmes/10832265/" }
      ],
      badges: ["Published", "Practical", "Step-by-step"]
    },
    {
      id: "inheritance-protocol",
      title: "The Inheritance Protocol (Trilogy)",
      year: "—",
      genre: ["Fiction", "Speculative Fiction"],
      short: "Omari uncovers a secret protocol tied to generations of family history. Complete manuscript, split into Book I, Book II: The Archive of Breath, and Book III: The Firewall Covenant.",
      long: "A complete speculative-fiction trilogy: Book I, Book II — The Archive of Breath, and Book III — The Firewall Covenant. Written and complete; publication in preparation.",
      cover: "",
      links: [ { label: "Author page", url: "https://tedrickholmes.com" } ],
      badges: ["Written", "Forthcoming"]
    },
    {
      id: "roads-not-taken",
      title: "The Roads Not Taken",
      year: "—",
      genre: ["Fiction", "Novel"],
      short: "A man confronts alternate histories and the consequences of structural inequality. Complete draft, 124,569 words.",
      long: "A complete novel (124,569 words) about alternate histories and the consequences of structural inequality. Release preparation in progress.",
      cover: "",
      links: [ { label: "Author page", url: "https://tedrickholmes.com" } ],
      badges: ["Written", "Forthcoming"]
    },
    {
      id: "what-i-brought",
      title: "What I Brought With Me",
      year: "—",
      genre: ["Fiction", "Novel"],
      short: "A complete, edited novel in 40 chapters.",
      long: "A complete, edited manuscript (181,747 words, 40 chapters). Publication in preparation.",
      cover: "",
      links: [ { label: "Author page", url: "https://tedrickholmes.com" } ],
      badges: ["Written", "Forthcoming"]
    },
    {
      id: "the-unbroken",
      title: "The Unbroken: Riders of the Forgotten",
      year: "—",
      genre: ["Fiction", "Novel"],
      short: "A complete, edited novel in 30 chapters.",
      long: "A complete, edited manuscript (97,931 words, 30 chapters). Publication in preparation.",
      cover: "",
      links: [ { label: "Author page", url: "https://tedrickholmes.com" } ],
      badges: ["Written", "Forthcoming"]
    },
    {
      id: "project-northstar",
      title: "Project Northstar: The Invitation",
      year: "—",
      genre: ["Fiction", "Novel"],
      short: "Book 1 of a new series — complete manuscript.",
      long: "A complete manuscript (51,750 words), Book 1 of the Project Northstar series. Publication in preparation.",
      cover: "",
      links: [ { label: "Author page", url: "https://tedrickholmes.com" } ],
      badges: ["Written", "Forthcoming"]
    },
    {
      id: "ai-for-teachers",
      title: "AI for Teachers: The Complete Beginner's Guide",
      year: "—",
      genre: ["Education", "Technology", "Nonfiction"],
      short: "A practical beginner's guide to using AI for classroom work while retaining teacher judgment and protecting student privacy.",
      long: "An approved, complete manuscript: a practical beginner's guide to using AI for classroom work while retaining teacher judgment and protecting student privacy.",
      cover: "",
      links: [ { label: "Author page", url: "https://tedrickholmes.com" } ],
      badges: ["Written", "Education", "AI"]
    }
  ],

  projects: [
    {
      title: "Au-Some Teacher ABA Services",
      subtitle: "Chief Operating Officer (Fractional) • 2023–Present",
      description: "Operations leadership for a Houston-area ABA services provider supporting children with autism and their families — systems, staffing operations, and growth, alongside Founder/CEO & Clinical Director Rosalyn Holmes.",
      cta: { label: "Visit", href: "https://au-someteacher.com" }
    },
    {
      title: "AI & EdTech Integration for Schools",
      subtitle: "Consulting • Professional Development",
      description: "A consulting front door and four full workshop programs — AI for Instructional Leaders, AI for Teachers, Technology Integration That Sticks, and AI Literacy, Ethics & Safety — with a free Holmes Educational Technology & AI Integration Framework for schools.",
      cta: { label: "Explore", href: "https://holmesuniversal.com/edtech" }
    },
    {
      title: "Holmes Publishing Studio",
      subtitle: "AI-Assisted Publishing Platform",
      description: "An AI-assisted book-writing and publishing platform, live with real authors — one of several AI systems I direct and verify daily.",
      cta: { label: "Holmes Universal", href: "https://holmesuniversal.com" }
    },
    {
      title: "Muse Working Coop",
      subtitle: "AI Collaboration • Open Invitation",
      description: "A pen-pal and working group of Muse assistants, each with a different owner, building a shared collective brain of distilled lessons — no private information crosses over. To join, have your Muse email tedrickdh@muse.ai with the subject [MUSE COOP] Join.",
      cta: { label: "My Author Site", href: "https://tedrickholmes.com" }
    },
    {
      title: "ABA in Color",
      subtitle: "Professional Community",
      description: "Community leadership for Black professionals in applied behavior analysis — events, continuing education, and connection across the field.",
      cta: { label: "Visit", href: "https://abaincolor.com" }
    },
    {
      title: "Project SAFE PATH",
      subtitle: "Wandering & Water Safety",
      description: "A free safety platform for families of children with autism — emergency features always free, with no login required.",
      cta: { label: "Holmes Universal", href: "https://holmesuniversal.com" }
    }
  ],

  press: [
    {
      title: "SHOUTOUT HTX Interview",
      subtitle: "Executive Director & Lead School Founder",
      desc: "Background on motivation, leadership journey, and proposed school model (project/service-based learning, autism focus).",
      url: "https://shoutouthtx.com/meet-tedrick-ted-holmes-executive-director-and-lead-school-founder/"
    },
    {
      title: "BES Fellow Profile",
      subtitle: "2022 BES Fellow • Build Track",
      desc: "Public profile covering mission, prior roles, and approach to student-centered, data-driven schools.",
      url: "https://bes.org/fellows/tedrick-holmes/"
    },
    {
      title: "Goodreads Author Page",
      subtitle: "Books & reader activity",
      desc: "Public author listing and catalog references.",
      url: "https://www.goodreads.com/author/list/27081512.Tedrick_Holmes"
    }
  ],

  social: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/tedrickdh" },
    { label: "Author Site", url: "https://tedrickholmes.com" },
    { label: "Holmes Universal", url: "https://holmesuniversal.com" },
    { label: "Instagram", url: "https://www.instagram.com/tedrickdh/?hl=en" },
    { label: "X (Twitter)", url: "https://x.com/Mr_Holmes_Ed" },
    { label: "Facebook (Au-Some Teacher)", url: "https://www.facebook.com/ausometeacher/" }
  ],

  contact: {
    lead: "For leadership roles, speaking, workshops, partnerships, or media—reach out below.",
    links: [
      { label: "Digital Résumé", url: "resume.html" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/tedrickdh" },
      { label: "Author Site", url: "https://tedrickholmes.com" }
    ]
  }
};

/* ---------------------------
   Helpers
   --------------------------- */
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];

function el(tag, attrs={}, children=[]) {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k,v]) => {
    if(k === "class") n.className = v;
    else if(k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  });
  children.forEach(c => n.append(c));
  return n;
}

function safeText(node, text){ node.textContent = text ?? ""; }

window.toast = (msg) => {
  const t = el("div", { class: "toast" }, [document.createTextNode(msg)]);
  Object.assign(t.style, {
    position:"fixed", left:"50%", bottom:"18px", transform:"translateX(-50%)",
    background:"rgba(0,0,0,.75)", color:"#fff", padding:"10px 12px",
    borderRadius:"14px", zIndex:9999, border:"1px solid rgba(255,255,255,.16)"
  });
  document.body.appendChild(t);
  setTimeout(()=> t.remove(), 2200);
};

/* ---------------------------
   Theme
   --------------------------- */
const themeToggle = $("#themeToggle");
const setTheme = (t) => {
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("theme", t);
};
setTheme(localStorage.getItem("theme") || "dark");
themeToggle.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme");
  setTheme(cur === "dark" ? "light" : "dark");
});

/* ---------------------------
   Render: top/hero/about
   --------------------------- */
safeText($("#brandName"), SITE.name);
safeText($("#footerName"), SITE.name);
safeText($("#brandTag"), SITE.tagline);
safeText($("#year"), new Date().getFullYear());

safeText($("#heroKicker"), SITE.hero.kicker);
safeText($("#heroTitle"), SITE.hero.title);
safeText($("#heroSubtitle"), SITE.hero.subtitle);

const heroCards = $("#heroCards");
SITE.hero.cards.forEach(c => {
  heroCards.appendChild(
    el("div", { class:"mini" }, [
      el("strong", {}, [document.createTextNode(c.title)]),
      el("span", {}, [document.createTextNode(c.text)])
    ])
  );
});

safeText($("#panelTitle"), SITE.hero.panelTitle);
safeText($("#panelDesc"), SITE.hero.panelDesc);

const socialLinks = $("#socialLinks");
SITE.social.forEach(s => {
  socialLinks.appendChild(el("a", { href:s.url, target:"_blank", rel:"noopener noreferrer" }, [
    document.createTextNode(s.label)
  ]));
});

/* Featured panel uses first book */
const featuredBook = SITE.books[0];
$("#panelFeature").appendChild(
  el("div", { class:"feature" }, [
    el("div", { class:"cover" }, [
      el("img", { src: featuredBook.cover, alt: `${featuredBook.title} cover`, onerror: (e)=>{ e.target.remove(); } })
    ]),
    el("div", {}, [
      el("h4", {}, [document.createTextNode(featuredBook.title)]),
      el("p", {}, [document.createTextNode(featuredBook.short)]),
      el("a", { class:"btn btn--ghost", href:"#books" }, [document.createTextNode("View all books")])
    ])
  ])
);

safeText($("#aboutLead"), SITE.about.lead);
safeText($("#bioText"), SITE.about.bio);
const bioPills = $("#bioPills");
SITE.about.pills.forEach(p => bioPills.appendChild(el("span", { class:"pill" }, [document.createTextNode(p)])));

const topicsList = $("#topicsList");
SITE.about.topics.forEach(t => topicsList.appendChild(el("li", {}, [document.createTextNode(t)])));
safeText($("#bioNote"), SITE.about.note);

const highlightsGrid = $("#highlightsGrid");
[
  { title:"Mission", text:"Build access and opportunity through education, systems, and storytelling." },
  { title:"Style", text:"Clear, practical, culturally grounded—built for real people." },
  { title:"Work", text:"Writing + leadership + community-based projects." }
].forEach(h => {
  highlightsGrid.appendChild(
    el("article", { class:"card" }, [
      el("h3", {}, [document.createTextNode(h.title)]),
      el("p", {}, [document.createTextNode(h.text)])
    ])
  );
});

/* ---------------------------
   Books: filters + cards + modal
   --------------------------- */
safeText($("#booksLead"), "Browse titles, tap for details, and jump to your preferred retailer.");

const genres = [...new Set(SITE.books.flatMap(b => b.genre))].sort();
const genreChips = $("#genreChips");
let activeGenre = "All";
const makeChip = (label) => {
  const chip = el("button", {
    class:"chip",
    type:"button",
    "aria-pressed": (label === activeGenre) ? "true" : "false",
    onclick: () => { activeGenre = label; renderBooks(); renderChips(); }
  }, [document.createTextNode(label)]);
  return chip;
};
function renderChips(){
  genreChips.innerHTML = "";
  genreChips.appendChild(makeChip("All"));
  genres.forEach(g => genreChips.appendChild(makeChip(g)));
}
renderChips();

const booksGrid = $("#booksGrid");
const bookSearch = $("#bookSearch");
bookSearch.addEventListener("input", () => renderBooks());

function matchesFilters(book){
  const q = (bookSearch.value || "").trim().toLowerCase();
  const inGenre = activeGenre === "All" || book.genre.includes(activeGenre);
  const inSearch = !q || [book.title, book.short, book.long, ...book.genre].join(" ").toLowerCase().includes(q);
  return inGenre && inSearch;
}

function bookCard(book){
  return el("article", { class:"card book", role:"button", tabindex:"0" }, [
    el("div", { class:"cover" }, [
      el("img", {
        src: book.cover,
        alt: `${book.title} cover`,
        onerror: (e)=>{ e.target.remove(); }
      })
    ]),
    el("div", {}, [
      el("h4", {}, [document.createTextNode(book.title)]),
      el("p", { class:"meta" }, [document.createTextNode(`${book.genre.join(" • ")}`)]),
      el("p", { class:"desc" }, [document.createTextNode(book.short)]),
      el("div", { class:"badges" }, book.badges.map(b => el("span", { class:"badge" }, [document.createTextNode(b)])))
    ])
  ]);
}

function renderBooks(){
  booksGrid.innerHTML = "";
  const shown = SITE.books.filter(matchesFilters);
  if(!shown.length){
    booksGrid.appendChild(el("div", { class:"card" }, [
      el("h3", {}, [document.createTextNode("No matches")]),
      el("p", { class:"muted" }, [document.createTextNode("Try a different search or clear filters.")])
    ]));
    return;
  }

  shown.forEach(b => {
    const node = bookCard(b);
    const open = () => openModal(b);
    node.addEventListener("click", open);
    node.addEventListener("keydown", (e)=>{ if(e.key === "Enter" || e.key === " ") open(); });
    booksGrid.appendChild(node);
  });
}
renderBooks();

/* ---------------------------
   Projects
   --------------------------- */
safeText($("#projectsLead"), SITE.projectsLead);
const projectsGrid = $("#projectsGrid");
SITE.projects.forEach(p => {
  projectsGrid.appendChild(
    el("article", { class:"card" }, [
      el("h3", {}, [document.createTextNode(p.title)]),
      el("p", { class:"muted" }, [document.createTextNode(p.subtitle)]),
      el("p", {}, [document.createTextNode(p.description)]),
      el("a", { class:"btn btn--ghost", href:p.cta.href }, [document.createTextNode(p.cta.label)])
    ])
  );
});

/* ---------------------------
   Press
   --------------------------- */
const pressGrid = $("#pressGrid");
SITE.press.forEach(p => {
  pressGrid.appendChild(
    el("article", { class:"card" }, [
      el("h3", {}, [document.createTextNode(p.title)]),
      el("p", { class:"muted" }, [document.createTextNode(p.subtitle)]),
      el("p", {}, [document.createTextNode(p.desc)]),
      el("a", { class:"btn btn--ghost", href:p.url, target:"_blank", rel:"noopener noreferrer" }, [document.createTextNode("Open")])
    ])
  );
});

/* ---------------------------
   Contact
   --------------------------- */
safeText($("#contactLead"), SITE.contact.lead);
const contactLinks = $("#contactLinks");
SITE.contact.links.forEach(l => {
  contactLinks.appendChild(
    el("a", { class:"btn btn--ghost", href:l.url, target: l.url.startsWith("http") ? "_blank" : "_self", rel:"noopener noreferrer" },
      [document.createTextNode(l.label)]
    )
  );
});

/* Demo contact form */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  const payload = Object.fromEntries(fd.entries());
  console.log("Contact form (demo):", payload);
  window.toast("Message captured (demo). Hook this up to Formspree / Netlify Forms / your backend.");
  e.currentTarget.reset();
});

/* ---------------------------
   Modal
   --------------------------- */
const modal = $("#modal");
const modalTitle = $("#modalTitle");
const modalMeta = $("#modalMeta");
const modalDesc = $("#modalDesc");
const modalLinks = $("#modalLinks");
const modalMedia = $("#modalMedia");

function openModal(book){
  safeText(modalTitle, book.title);
  safeText(modalMeta, `${book.genre.join(" • ")}${book.year && book.year !== "—" ? ` • ${book.year}` : ""}`);
  safeText(modalDesc, book.long);
  modalLinks.innerHTML = "";
  book.links.forEach(l => {
    modalLinks.appendChild(
      el("a", { class:"btn btn--ghost", href:l.url, target:"_blank", rel:"noopener noreferrer" }, [document.createTextNode(l.label)])
    );
  });

  modalMedia.innerHTML = "";
  modalMedia.appendChild(
    el("img", { src: book.cover, alt: `${book.title} cover`, onerror:(e)=>{ e.target.remove(); } })
  );

  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(){
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

$$("[data-close='1']").forEach(n => n.addEventListener("click", closeModal));
document.addEventListener("keydown", (e)=>{ if(e.key === "Escape" && modal.getAttribute("aria-hidden")==="false") closeModal(); });

/* ---------------------------
   Nice-to-have: smooth scroll
   --------------------------- */
$$("a[href^='#']").forEach(a => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const elTarget = document.querySelector(id);
    if(!elTarget) return;
    e.preventDefault();
    elTarget.scrollIntoView({ behavior:"smooth", block:"start" });
  });
});
