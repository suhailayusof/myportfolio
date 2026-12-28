/* =====================================================
   YOUR WORK  —  EDIT THIS FILE TO ADD NEW WORK
   =====================================================

   HOW TO ADD SOMETHING
   1. Put the file in the images/ or videos/ folder.
   2. Copy one line in the right list below, paste it under
      the last item, and change the file name and text.

   Only "src" is required. Everything else is optional,
   but a short title + caption makes your work much easier
   for recruiters to understand.

   PICTURES / POSTERS
     { src: "images/poster7.jpg",
       title: "Hari Raya Campaign Poster",
       caption: "Made in Canva for the faculty club" }

   VIDEOS
     { src: "videos/my video.mp4",
       title: "Graduation Highlights",
       desc: "Filmed and edited with CapCut",
       poster: "images/my-video-cover.jpg" }      <- poster = cover image (optional)

   PROJECTS (shows a "Projects" section only when this list has items)
     { title: "Library Information Audit",
       desc: "Group project reviewing how a library organises its content.",
       tools: ["Excel", "Canva"],
       image: "images/project1.jpg",              <- optional
       link: "https://example.com" }              <- optional

   WIDE IMAGES (like a 1920x1080 slide): add  wide: true  to the item
   and it will show full width instead of a small square.

   Tip: if a file name is wrong or the file is missing,
   that item is simply skipped instead of showing a broken image.
   ===================================================== */

const WORK = {

  pictures: [
    {
      src: "images/instagram-carousel-1.jpg",
      alt: "Instagram carousel post with four slides about ODM and OEM",
      title: "Instagram Carousel: ODM & OEM",
      caption: "Social media carousel design",
      wide: true
    },
    {
      src: "images/instagram-carousel-2.jpg",
      alt: "Instagram carousel post with three slides about formulation and packaging",
      title: "Instagram Carousel: Formulation & Packaging",
      caption: "Social media carousel design",
      wide: true
    },
    { src: "images/picture1.jpg", alt: "Photography 1" },
    { src: "images/picture2.jpg", alt: "Photography 2" },
    { src: "images/picture3.jpg", alt: "Photography 3" },
    { src: "images/picture4.jpg", alt: "Photography 4" },
    { src: "images/picture5.jpg", alt: "Photography 5" },
    { src: "images/picture6.jpg", alt: "Photography 6" }
    // ADD MORE PICTURES HERE (remember the comma after the previous line)
  ],

  posters: [
    { src: "images/poster1.jpg", alt: "Poster 1" },
    { src: "images/poster2.jpg", alt: "Poster 2" },
    { src: "images/poster3.jpg", alt: "Poster 3" },
    { src: "images/poster4.jpg", alt: "Poster 4" },
    { src: "images/poster5.jpg", alt: "Poster 5" },
    { src: "images/poster6.jpg", alt: "Poster 6" }
    // ADD MORE POSTERS HERE
  ],

  videos: [
    {
      src: "videos/event video.mp4",
      title: "Event Video",
      desc: "Event coverage and highlight content."
    },
    {
      src: "videos/trend vid.mp4",
      title: "Trend Video",
      desc: "Short-form trend content created for social media."
    }
    // ADD MORE VIDEOS HERE
  ],

  projects: [
    // ADD PROJECTS HERE
  ]

};


/* =====================================================
   CODE BELOW — you don't need to change anything
   ===================================================== */

(function () {

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }


  /* ---------- LIGHTBOX ---------- */

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = lightbox.querySelector(".lightbox-prev");
  const lbNext = lightbox.querySelector(".lightbox-next");
  const lbClose = lightbox.querySelector(".lightbox-close");

  let group = [];
  let index = 0;

  function showCurrent() {
    const item = group[index];
    lbImg.src = item.src;
    lbImg.alt = item.alt || item.title || "";
    lbCaption.textContent =
      [item.title, item.caption].filter(Boolean).join(" — ");
    const single = group.length < 2;
    lbPrev.hidden = single;
    lbNext.hidden = single;
  }

  function openLightbox(list, i) {
    group = list;
    index = i;
    showCurrent();
    if (typeof lightbox.showModal === "function") {
      if (!lightbox.open) lightbox.showModal();
    } else {
      window.open(list[i].src, "_blank");
    }
  }

  function step(delta) {
    if (group.length < 2) return;
    index = (index + delta + group.length) % group.length;
    showCurrent();
  }

  lbPrev.addEventListener("click", () => step(-1));
  lbNext.addEventListener("click", () => step(1));
  lbClose.addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.open) return;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });


  /* ---------- PICTURES & POSTERS ---------- */

  function renderImages(items, containerId, label) {

    const container = document.getElementById(containerId);
    if (!container) return;

    // Only items whose image actually loads stay in the lightbox list.
    const loaded = [];

    items.forEach((item, n) => {

      const card = el("article", item.wide ? "work-item wide" : "work-item");
      const button = el("button", "work-thumb");
      button.type = "button";
      button.setAttribute(
        "aria-label",
        "Open " + (item.title || label + " " + (n + 1))
      );

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || item.title || label + " " + (n + 1);
      img.loading = "lazy";
      img.decoding = "async";

      img.addEventListener("error", () => {
        card.remove();
        const at = loaded.indexOf(item);
        if (at > -1) loaded.splice(at, 1);
      });

      button.appendChild(img);
      card.appendChild(button);

      if (item.title || item.caption) {
        const cap = el("div", "work-caption");
        if (item.title) cap.appendChild(el("strong", "", item.title));
        if (item.caption) cap.appendChild(el("span", "", item.caption));
        card.appendChild(cap);
      }

      button.addEventListener("click", () => {
        openLightbox(loaded, loaded.indexOf(item));
      });

      loaded.push(item);
      container.appendChild(card);

    });

  }


  /* ---------- VIDEOS ---------- */

  function renderVideos(items, containerId) {

    const container = document.getElementById(containerId);
    if (!container) return;

    items.forEach((item) => {

      const card = el("article", "video-item");

      const video = document.createElement("video");
      video.controls = true;
      video.preload = "metadata";
      video.playsInline = true;
      if (item.poster) video.poster = item.poster;

      const source = document.createElement("source");
      source.src = item.src;
      source.type = "video/mp4";
      source.addEventListener("error", () => card.remove());
      video.appendChild(source);

      card.appendChild(video);
      if (item.title) card.appendChild(el("h3", "", item.title));
      if (item.desc) card.appendChild(el("p", "", item.desc));

      container.appendChild(card);

    });

  }


  /* ---------- PROJECTS ---------- */

  function renderProjects(items, containerId) {

    const container = document.getElementById(containerId);
    if (!container) return;

    items.forEach((item) => {

      const card = el("article", "card project-card");

      if (item.image) {
        const media = el("div", "card-media");
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.title || "Project image";
        img.loading = "lazy";
        img.addEventListener("error", () => media.remove());
        media.appendChild(img);
        card.appendChild(media);
      }

      const body = el("div", "card-body");
      body.appendChild(el("h3", "card-title", item.title || "Project"));
      if (item.desc) body.appendChild(el("p", "card-text", item.desc));

      if (item.tools && item.tools.length) {
        const tools = el("ul", "tool-list");
        item.tools.forEach((t) => tools.appendChild(el("li", "", t)));
        body.appendChild(tools);
      }

      if (item.link) {
        const a = el("a", "card-link", "View project →");
        a.href = item.link;
        a.target = "_blank";
        a.rel = "noopener";
        body.appendChild(a);
      }

      card.appendChild(body);
      container.appendChild(card);

    });

  }


  /* ---------- GO ---------- */

  renderImages(WORK.pictures, "gallery-pictures", "Photo");
  renderImages(WORK.posters, "gallery-posters", "Poster");
  renderVideos(WORK.videos, "gallery-videos");

  if (WORK.projects.length) {
    renderProjects(WORK.projects, "gallery-projects");
    document.getElementById("projects").hidden = false;
    document.getElementById("projects-nav-link").hidden = false;
  }

})();