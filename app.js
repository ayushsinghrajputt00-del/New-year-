
const letters = [
  { title: "Read this first", paragraphs: [
    "Meri Tanvi,",
    "Happy New Year, bachcha! ❤️",
    "I hope this year brings you lots of happiness, success and beautiful memories.",
    "Pata nahi aane wala saal kaisa hoga, but I really wish to see you smiling throughout it.",
    "Apna khayal rakhna, apne dreams poore karna aur mujhe aise hi pareshan karte rehna.",
    "I love you, mera bachcha. ❤️"
  ]},
  { title: "Things I love about you", paragraphs: [
    "Meri motu,",
    "Tumhari aankhein, tumhare baal, tumhari smile, tumhara golu-molu sa face toh hain hi aur woh bhi 😋, but I love so much more about you.",
    "Tumhara mujhe samjhana, daantna, guide karna aur phir khud hi mujhe irritate karna.",
    "Tum khud chahe kitni bhi pareshan ho, mere liye hamesha ek solution ready rakhti ho.",
    "You're my favourite little Doraemon 😂❤️"
  ]},
  { title: "If I could give you anything", paragraphs: [
    "Mera bachcha,",
    "I wish you could see yourself through my eyes, just once.",
    "Tumhe pata chale ki tum kitni pyaari ho aur kitni special ho.",
    "Main chahta hoon tum apne saare dreams poore karo, khoob haso aur hamesha khush raho.",
    "You deserve every little happiness in this world. ❤️"
  ]},
  { title: "Open when you miss me", paragraphs: [
    "Kabhi-kabhi sochta hoon ki hum itna kam kyun mil paate hain.",
    "I wish I could stop time whenever I'm with you. Tumhare saath kitna bhi time spend kar loon, it always feels less. Pata hi nahi chalta kab milne ka waqt khatam ho jaata hai.",
    "Tumhare saath bitaye hue chhote-chhote moments bhi mere liye bahut special hain. Tumhara hug karna, kiss karna aur phir mujhe chedte rehna, sab yaad aata hai.",
    "I just wish we had more time together, a little more of you and a little less goodbye.",
    "Next time milenge toh ek extra tight hug meri taraf se 🫂"
  ]},
  { title: "Open when you doubt our future", paragraphs: [
    "Mera bachcha,",
    "Kabhi-kabhi darr lagta hai ki hum saath reh paayenge ya nahi, main successful ho paunga ya nahi.",
    "But I don't want us to lose our beautiful present worrying about an uncertain future.",
    "Main apni taraf se poori koshish karunga. Mujhe tumhare saath ek khoobsurat future banana hai.",
    "Jab bhi doubt ho, mera haath thaam lena. We'll figure things out together.",
    "Aur haan, tumhara ghuchduu kahin nahi jaa raha. ❤️",
    "I really want us to make it, meri Tanvi."
  ]},
  { title: "Little things, with you", paragraphs: [
    "Meri cutu, ❤️",
    "Pata hai, mujhe tumhare saath koi extraordinary life nahi chahiye. Mujhe toh bas tumhare saath ordinary se ordinary moments bhi special banane hain.",
    "Kabhi bina kisi plan ke ghoomne jaana, random jagah par kuch khaana, long walks par jaana aur raaste bhar tumhari bakbak sunna.",
    "Kabhi tumhare saath sunsets dekhne hain, baarish mein bheegna hai, naye places explore karne hain aur kuch aisi memories banani hain jinhe yaad karke hum saalon baad bhi has sakein.",
    "Mujhe tumhare saath festivals celebrate karne hain, chhoti-chhoti achievements par khush hona hai, silly arguments karne hain aur phir ek doosre ko manaana bhi hai.",
    "I want to experience life with you, not just its beautiful moments but its ordinary, messy and unexpected ones too.",
    "Aur haan, tumhe pareshan karna toh lifetime subscription mein included hai. 😂",
    "I don't just want more days with you. I want more memories in every day we get together.",
    "Love you, shona ❤️"
  ]},
  { title: "One last thing", paragraphs: [
    "Meri Tanvi,",
    "Thank you for understanding me, supporting me aur zaroorat padne par mujhe daantne ke liye.",
    "Tumhare saath main bahut kuch feel karta hoon jo shayad words mein explain nahi kar sakta.",
    "I don't know what the future holds, but I know that I love you and I genuinely want to make it beautiful with you.",
    "Tum meri motu, cutu, bachcha, darling sab kuch ho.",
    "I love you, meri Tanvi. ❤️",
    "Always your ghuchduu ❤️"
  ]}
];

const letterGrid = document.getElementById("letter-grid");
const galleryGrid = document.getElementById("gallery-grid");
const dialog = document.getElementById("letter-dialog");
const titleNode = document.getElementById("letter-title");
const copyNode = document.getElementById("letter-copy");
const countNode = document.getElementById("letter-count");
const indexNode = document.getElementById("letter-index");
const prevButton = document.getElementById("prev-letter");
const nextButton = document.getElementById("next-letter");
let activeLetter = 0;
const paperPage = document.querySelector(".paper-inner");
let pageTurning = false;
let touchStartX = 0;
const PAGE_OUT_MS = 280;
const PAGE_IN_MS = 420;

function renderLetters() {
  letterGrid.innerHTML = letters.map((letter, index) => `
    <button class="letter-card" type="button" data-letter="${index}" aria-label="Open letter ${index + 1}: ${letter.title}">
      <span class="letter-number">LETTER ${String(index + 1).padStart(2, "0")}</span>
      <span class="envelope-art" aria-hidden="true"><span class="envelope-flap"></span><span class="envelope-seal">♡</span></span>
      <h3>${letter.title}</h3>
      <span class="letter-open-hint">Open this letter ↗</span>
    </button>
  `).join("");
}

function renderGallery() {
  const memories = [
    { src: "/assets/memories/1000121042.webp", alt: "One for the books", shape: "portrait" },
    { src: "/assets/memories/1000121043.webp", alt: "Our kind of day", shape: "portrait" },
    { src: "/assets/memories/1000121044.webp", alt: "Caught in a moment", shape: "wide" },
    { src: "/assets/memories/1000121045.webp", alt: "The usual us", shape: "wide" },
    { src: "/assets/memories/1000121046.webp", alt: "Somewhere with you", shape: "portrait" },
    { src: "/assets/memories/1000121047.webp", alt: "A random Tuesday", shape: "wide" },
    { src: "/assets/memories/Snapchat-1859313234.jpg", alt: "Still my favourite", shape: "portrait" },
    { src: "/assets/memories/Snapchat-416010086 (1).jpg", alt: "In our little world", shape: "wide" },
    { src: "/assets/memories/Snapchat-537170243.jpg", alt: "Just like that", shape: "portrait" },
    { src: "/assets/memories/Snapchat-7707771.jpg", alt: "Worth keeping", shape: "portrait" },
    { src: "/assets/memories/snap_1707587909727.jpeg", alt: "A day to remember", shape: "wide" }
  ];
  galleryGrid.innerHTML = memories.map((memory, index) => `
    <button class="photo-slot photo-${memory.shape}" type="button" data-photo="${memory.src}" aria-label="Open memory ${index + 1}" style="--tilt:${[-2,1.7,-1.2,2,-1.8,1.2][index]}deg">
      <span class="photo-tape" aria-hidden="true"></span>
      <span class="photo-window"><img src="${memory.src}" alt="${memory.alt}" loading="lazy"></span>
      <span class="photo-caption">${memory.alt}</span>
      <span class="photo-index">${String(index + 1).padStart(2, "0")}</span>
    </button>
  `).join("");
}

function showLetter(index, direction = 0, animate = false) {
  const nextIndex = Math.max(0, Math.min(letters.length - 1, index));
  if (animate && nextIndex !== activeLetter) {
    if (pageTurning) return;
    pageTurning = true;
    dialog.classList.add("is-page-turning");
    dialog.setAttribute("aria-busy", "true");
    prevButton.disabled = true;
    nextButton.disabled = true;

    // Keep the current page as a real top sheet while the next letter is
    // already rendered underneath it. This prevents the mid-flip text swap.
    const oldHeight = paperPage.getBoundingClientRect().height;
    const turningSheet = paperPage.cloneNode(true);
    turningSheet.classList.add("page-turn-sheet", direction > 0 ? "turn-next" : "turn-prev");
    turningSheet.removeAttribute("id");
    turningSheet.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
    turningSheet.setAttribute("aria-hidden", "true");
    turningSheet.inert = true;

    activeLetter = nextIndex;
    renderActiveLetter();
    const newHeight = paperPage.getBoundingClientRect().height;
    paperPage.style.minHeight = `${Math.max(oldHeight, newHeight)}px`;
    turningSheet.style.height = `${Math.max(oldHeight, newHeight)}px`;
    paperPage.appendChild(turningSheet);
    dialog.scrollTop = 0;

    const finishTurn = () => {
      turningSheet.remove();
      paperPage.style.minHeight = "";
      pageTurning = false;
      dialog.classList.remove("is-page-turning");
      dialog.removeAttribute("aria-busy");
      prevButton.disabled = activeLetter === 0;
      nextButton.disabled = activeLetter === letters.length - 1;
    };
    turningSheet.addEventListener("animationend", finishTurn, { once: true });
    window.setTimeout(() => {
      if (pageTurning && turningSheet.isConnected) finishTurn();
    }, 900);
    return;
  }
  activeLetter = nextIndex;
  renderActiveLetter();
}

function renderActiveLetter() {
  const letter = letters[activeLetter];
  countNode.textContent = `LETTER ${String(activeLetter + 1).padStart(2, "0")} OF 07`;
  indexNode.textContent = `${activeLetter + 1} / 7`;
  titleNode.textContent = letter.title;
  copyNode.replaceChildren();
  letter.paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    copyNode.appendChild(p);
  });
  prevButton.disabled = activeLetter === 0;
  nextButton.disabled = activeLetter === letters.length - 1;
  const replyContext = document.getElementById("reply-context");
  if (replyContext) replyContext.value = `Letter ${activeLetter + 1}: ${letter.title}`;
  const replyPanel = document.getElementById("reply-form-wrap");
  if (replyPanel) replyPanel.hidden = true;
  const replyToggle = document.getElementById("reply-toggle");
  if (replyToggle) replyToggle.setAttribute("aria-expanded", "false");
  const replyStatus = document.getElementById("reply-status");
  if (replyStatus) replyStatus.textContent = "";
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

letterGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-letter]");
  if (card) showLetter(Number(card.dataset.letter));
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
prevButton.addEventListener("click", () => showLetter(activeLetter - 1, -1, true));
nextButton.addEventListener("click", () => showLetter(activeLetter + 1, 1, true));
paperPage.addEventListener("touchstart", (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
paperPage.addEventListener("touchend", (event) => {
  const delta = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) < 55 || pageTurning) return;
  if (delta < 0 && activeLetter < letters.length - 1) showLetter(activeLetter + 1, 1, true);
  if (delta > 0 && activeLetter > 0) showLetter(activeLetter - 1, -1, true);
}, { passive: true });
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("keydown", (event) => {
  if (!dialog.open) return;
  if (event.key === "ArrowLeft" && activeLetter > 0) showLetter(activeLetter - 1, -1, true);
  if (event.key === "ArrowRight" && activeLetter < letters.length - 1) showLetter(activeLetter + 1, 1, true);
});

renderLetters();
renderGallery();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const cardObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [{ opacity: 0, transform: "translateY(18px) scale(.98)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
        { duration: 650, delay: Math.min(index * 55, 260), easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" }
      );
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll(".letter-card,.photo-slot").forEach((element) => cardObserver.observe(element));
const photoRevealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("photo-revealed");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.16 });
document.querySelectorAll(".photo-slot").forEach((element, index) => {
  element.style.setProperty("--reveal-delay", `${(index % 4) * 85}ms`);
  photoRevealObserver.observe(element);
});


const openingScreen = document.getElementById("opening-screen");
const openGiftButton = document.getElementById("open-gift");
const siteAudio = document.getElementById("site-audio");
openGiftButton.addEventListener("click", () => {
  document.body.classList.add("is-open");
  openingScreen.classList.add("is-leaving");
  window.setTimeout(() => openingScreen.remove(), 950);
  const song = document.getElementById("our-song");
  if (song) {
    song.currentTime = 0;
    song.play().catch((error) => {
      console.warn("The local song could not start:", error);
    });
  }
});

const photoViewer = document.getElementById("photo-viewer");
const viewerImage = document.getElementById("viewer-image");
const viewerCaption = document.getElementById("viewer-caption");
const viewerCount = document.getElementById("viewer-count");
const viewerPrev = document.getElementById("viewer-prev");
const viewerNext = document.getElementById("viewer-next");
let activePhoto = 0;
let galleryPhotos = [];

function refreshGalleryPhotos() {
  galleryPhotos = [...galleryGrid.querySelectorAll("[data-photo]")];
}
function showPhoto(index, direction = 1) {
  if (!galleryPhotos.length) refreshGalleryPhotos();
  activePhoto = (index + galleryPhotos.length) % galleryPhotos.length;
  const card = galleryPhotos[activePhoto];
  const image = card.querySelector("img");
  viewerImage.classList.remove("photo-arrive-next", "photo-arrive-prev");
  void viewerImage.offsetWidth;
  viewerImage.src = card.dataset.photo;
  viewerImage.alt = image?.alt || `Memory ${activePhoto + 1}`;
  viewerCaption.textContent = image?.alt || "A little memory together";
  viewerCount.textContent = `${String(activePhoto + 1).padStart(2, "0")} / ${String(galleryPhotos.length).padStart(2, "0")}`;
  viewerImage.classList.add(direction > 0 ? "photo-arrive-next" : "photo-arrive-prev");
  viewerPrev.disabled = galleryPhotos.length < 2;
  viewerNext.disabled = galleryPhotos.length < 2;
}
galleryGrid.addEventListener("click", event => {
  const photo = event.target.closest("[data-photo]");
  if (!photo) return;
  refreshGalleryPhotos();
  showPhoto(galleryPhotos.indexOf(photo), 1);
  photoViewer.showModal();
});
viewerPrev.addEventListener("click", () => showPhoto(activePhoto - 1, -1));
viewerNext.addEventListener("click", () => showPhoto(activePhoto + 1, 1));
photoViewer.addEventListener("click", event => {
  if (event.target === photoViewer || event.target.closest(".viewer-close")) photoViewer.close();
});
photoViewer.addEventListener("close", () => {
  viewerImage.removeAttribute("src");
  viewerImage.classList.remove("photo-arrive-next", "photo-arrive-prev");
});
photoViewer.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") { event.preventDefault(); showPhoto(activePhoto + 1, 1); }
  if (event.key === "ArrowLeft") { event.preventDefault(); showPhoto(activePhoto - 1, -1); }
});


/* Letter replies */
const replyToggle = document.getElementById("reply-toggle");
const replyWrap = document.getElementById("reply-form-wrap");
const replyForm = document.getElementById("reply-form");
if (replyToggle && replyWrap) {
  replyToggle.addEventListener("click", () => {
    replyWrap.hidden = !replyWrap.hidden;
    replyToggle.setAttribute("aria-expanded", String(!replyWrap.hidden));
    if (!replyWrap.hidden) document.getElementById("reply-message")?.focus();
  });
}
if (replyForm) {
  replyForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const sendButton = document.getElementById("reply-send");
    const status = document.getElementById("reply-status");
    const formData = new FormData(replyForm);
    const payload = Object.fromEntries(formData.entries());
    if (!String(payload.message || "").trim()) {
      status.textContent = "Write a little something before sending. ♡";
      return;
    }
    sendButton.disabled = true;
    sendButton.textContent = "Sending…";
    status.textContent = "";
    try {
      const response = await fetch("https://formsubmit.co/ajax/649f9af3b70eb9dfc08ff0e3782b7683", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: String(payload.name || "Tanvi").trim().slice(0, 60),
          message: String(payload.message || "").trim().slice(0, 3000),
          _subject: `A reply from Tanvi · ${String(payload.letter || "A little letter").slice(0, 120)}`,
          _template: "table",
          _captcha: "false",
          _honey: String(payload._honey || "")
        })
      });
      const result = await response.json();
      if (!response.ok || (result.success !== "true" && result.success !== true)) throw new Error(result.message || "Could not send your reply.");
      replyForm.reset();
      status.textContent = "Your little note has been sent. ❤️";
      replyWrap.hidden = true;
      replyToggle.setAttribute("aria-expanded", "false");
    } catch (error) {
      status.textContent = "Your reply couldn't be sent just now. Please try again in a little while.";
      console.error("Reply submission failed:", error);
    } finally {
      sendButton.disabled = false;
      sendButton.textContent = "Send my reply";
    }
  });
}

/* Graceful photo placeholders when personal image files are not present yet. */
galleryGrid.querySelectorAll(".photo-window img").forEach((img) => {
  img.addEventListener("error", () => {
    const windowNode = img.closest(".photo-window");
    if (!windowNode) return;
    const card = img.closest(".photo-slot");
    card?.removeAttribute("data-photo");
    card?.classList.add("is-placeholder");
    img.remove();
    const placeholder = document.createElement("span");
    placeholder.className = "photo-placeholder-note";
    placeholder.textContent = "a little memory ♡";
    windowNode.appendChild(placeholder);
  }, { once: true });
});
