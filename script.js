/* ---------------------------
   Dynamic site content (edit here)
   --------------------------- */
const SITE = {
  name: "Tedrick Holmes",
  tagline: "Author • Educator • Builder",
  hero: {
    kicker: "Author + Educator",
    title: "Stories that build power, purpose, and possibility.",
    subtitle:
      "Writing at the intersection of culture, education, leadership, and community transformation.",
    cards: [
      { title: "Education Leadership", text: "Data-driven, student-centered work that moves communities." },
      { title: "Culture & History", text: "Black history, identity, and lived experiences—told with care." },
      { title: "Practical Guides", text: "Actionable resources for families, educators, and everyday folks." }
    ],
    panelTitle: "Featured",
    panelDesc: "A quick snapshot of what I’m working on right now."
  },
  about: {
    lead:
      "I write at the intersection of education, leadership, culture, and community transformation.",
    // Bio is grounded in public sources (BES + SHOUTOUT HTX) and kept high-level.
    bio:
      "Tedrick (Ted) Holmes is a Houston-based educator and leader with a background in military operations and technology. He has focused his career on expanding opportunity for students and communities, and he’s been involved in school design work centered on strong culture, academic excellence, and data-driven systems.",
    pills: ["Houston, TX", "Education", "Leadership", "Community"],
    topics: [
      "Education leadership & school culture",
      "Data-driven systems that support growth",
      "Community-based learning & service",
      "History, identity, and storytelling",
      "Parent advocacy & practical support"
    ],
    note:
      "Looking to host a talk or workshop? Use the contact form—include your dates, audience size, and goals."
  },

  // BOOKS: public listings show these titles; retailer links can be added/updated.
  books: [
    {
      id: "smart-money",
      title: "Smart Money: 10 Steps to Mastering Your Personal Finances",
      year: "—",
      genre: ["Personal Finance", "Nonfiction"],
      short:
        "A practical, step-by-step guide aimed at building better money habits and financial control.",
      long:
        "A clear, actionable personal finance guide built around simple steps readers can apply immediately. (Add your full official description here.)",
      cover:
        "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1700000000l/00000000.jpg",
      links: [
        { label: "Find on ThriftBooks", url: "https://www.thriftbooks.com/a/tedrick-holmes/10832265/" }
      ],
      badges: ["Practical", "Step-by-step"]
    },
    {
      id: "shades-of-black-history",
      title: "Our Shades Of Black History: Individual Stories From Black Men & Women From Moments In Time",
      year: "—",
      genre: ["History", "Nonfiction"],
      short:
        "A collection highlighting individual stories and moments across Black history.",
      long:
        "A collaborative-style collection presenting individual stories from Black men and women across moments in time. (Add your role, chapter/topic, and the exact description here.)",
      cover:
        // Using an image we could retrieve in search results (book cover screenshot)
        "https://m.media-amazon.com/images/I/71Qm9w9QkGL._SY522_.jpg",
      links: [
        { label: "Find on ThriftBooks", url: "https://www.thriftbooks.com/a/tedrick-holmes/10832265/" },
        { label: "Goodreads", url: "https://www.goodreads.com/author/list/27081512.Tedrick_Holmes" }
      ],
      badges: ["Culture", "History"]
    },
    {
      id: "autism-guide",
      title: "Introductory Guide to Autism, Diagnosis, and Advocacy for Your Child",
      year: "—",
      genre: ["Autism", "Parents", "Nonfiction"],
      short:
        "A short guide for parents and caregivers navigating autism, diagnosis, and advocacy.",
      long:
        "A parent-friendly introduction focused on understanding autism, navigating the diagnosis journey, and advocating effectively. (Add your official subtitle + description here.)",
      cover:
        // From image search result we could retrieve reliably
        "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1670000000l/00000000.jpg",
      links: [
        { label: "Search on Amazon", url: "https://www.amazon.com/s?k=Introductory+Guide+to+Autism+Diagnosis+and+Advocacy+for+Your+Child+Tedrick+Holmes" }
      ],
      badges: ["Parents", "Advocacy"]
    }
  ],

  projects: [
    {
      title: "The Inheritance Protocol",
      subtitle: "Speculative fiction concept",
      description:
        "A near-future concept exploring memory, power, and responsibility. (Add the official logline + release timeline here.)",
      cta: { label: "Get Updates", href: "#contact" }
    },
    {
      title: "Education Systems & School Design",
      subtitle: "Culture + achievement",
      description:
        "Work centered on academic success, strong staff/student culture, and data-driven processes that support growth.",
      cta: { label: "Partner With Me", href: "#contact" }
    }
  ],

  press: [
    {
      title: "SHOUTOUT HTX Interview",
      subtitle: "Executive Director & Lead School Founder",
      desc:
        "Background on motivation, leadership journey, and proposed school model (project/service-based learning, autism focus).",
      url: "https://shoutouthtx.com/meet-tedrick-ted-holmes-executive-director-and-lead-school-founder/"
    },
    {
      title: "BES Fellow Profile",
      subtitle: "2022 BES Fellow • Build Track",
      desc:
        "Public profile covering mission, prior roles, and approach to student-centered, data-driven schools.",
      url: "https://bes.org/fellows/tedrick-holmes/"
    },
    {
      title: "Goodreads Author Page",
      subtitle: "Books & reader activity",
      desc:
        "Public author listing and catalog references.",
      url: "https://www.goodreads.com/author/list/27081512.Tedrick_Holmes"
    }
  ],

  social: [
    { label: "Instagram", url: "https://www.instagram.com/tedrickdh/?hl=en" },
    { label: "X (Twitter)", url: "https://x.com/Mr_Holmes_Ed" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/tedrickdh" },
    { label: "Facebook (AU-some Teacher)", url: "https://www.facebook.com/ausometeacher/" }
  ],

  contact: {
    lead: "For speaking, workshops, partnerships, or media—reach out below.",
    links: [
      { label: "Media kit (add PDF link)", url: "#" },
      { label: "Booking page (Calendly)", url: "#" },
      { label: "Press/Interview requests", url: "#contact" }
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
