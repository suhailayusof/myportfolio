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

   CAROUSEL POST (pictures + videos in one swipeable post)
     { title: "My Carousel", caption: "What it is about",
       slides: [ { src: "images/a.jpg" }, { src: "videos/b.mp4" } ] }

   WIDE IMAGES (like a 1920x1080 slide): add  wide: true  to the item
   and it will show full width instead of a small square.

   Tip: if a file name is wrong or the file is missing,
   that item is simply skipped instead of showing a broken image.
   ===================================================== */

const WORK = {

  pictures: [
    {
      // ONE carousel post: swipe through the slides (pictures and/or videos)
      title: "Carousel Post",
      caption: "Add what this post is about here",
      slides: [
        { src: "images/carousel-1.jpg", alt: "Carousel slide 1" },
        { src: "videos/carousel-2.mp4" },
        { src: "videos/carousel-3.mp4" },
        { src: "videos/carousel-4.mp4" }
      ]
    }
    // ADD MORE PICTURES OR CAROUSEL POSTS HERE
  ],

  posters: [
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
    { src: "images/picture6.jpg", alt: "Photography 6" },
    { src: "images/poster2.jpg", alt: "Poster 2" },
    { src: "images/poster3.jpg", alt: "Poster 3" },
    { src: "images/poster4.jpg", alt: "Poster 4" },
    { src: "images/poster5.jpg", alt: "Poster 5" },
    { src: "images/poster6.jpg", alt: "Poster 6" },
    {
      src: "images/cafe-poster.jpg",
      alt: "Moonbean Cafe strawberry hojicha latte promotional poster shown flat and in two mockups",
      title: "Cafe Promotional Poster",
      caption: "Poster design with mockups",
      wide: true
    },
    {
      src: "images/magazine-cover.jpg",
      alt: "The Art of Her magazine cover design shown flat, in hands and on a tablet",
      title: "Magazine Cover Mock-up Design",
      caption: "Magazine cover design with mockups",
      wide: true
    }
    // ADD MORE POSTERS HERE
  ],

  videos: [
    {
      src: "videos/event video.mp4",
      title: "Event Video",
      desc: "Event coverage and highlight content.",
      details: "Shot on iPhone 15, edited on CapCut"
    },
    {
      src: "videos/trend vid.mp4",
      title: "Trend Video",
      desc: "Short-form trend content created for social media.",
      details: "Shot on iPhone 15, edited on CapCut"
    },
    {
      src: "videos/booth-setup.mp4",
      title: "Event / Booth Set Up Video",
      desc: "Tanamera x Puteri Gunung Ledang The Musical 2026.",
      details: "Shot on iPhone 15, edited on CapCut"
    },
    {
      src: "videos/a-little-ritual.mp4",
      title: "A Little Ritual",
      desc: "Instagram product reel: a lifestyle-style video.",
      details: "Edited on Canva"
    },
    {
      src: "videos/sale-promo.mp4",
      title: "20% Off Sale Promo",
      desc: "Promotional video announcing a 20% off sale.",
      details: "Edited on CapCut"
    },
    {
      src: "videos/cofounder-talk.mp4",
      title: "Talk with the Co-Founder",
      desc: "Event video: a talk with the brand's co-founder.",
      details: "Shot on iPhone 11, edited on CapCut"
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



  /* ---------- CAROUSEL POSTS ---------- */

  function isVideo(src) {
    return /\.(mp4|mov|webm|m4v)$/i.test(src);
  }

  function renderCarousel(item, container) {

    const card = el("article", "work-item wide carousel-item");
    const box = el("div", "carousel");
    const track = el("div", "carousel-track");
    const dots = el("div", "carousel-dots");
    const prev = el("button", "carousel-btn carousel-prev", "‹");
    const next = el("button", "carousel-btn carousel-next", "›");
    prev.type = next.type = "button";
    prev.setAttribute("aria-label", "Previous slide");
    next.setAttribute("aria-label", "Next slide");

    function sync() {
      const n = track.children.length;
      if (n === 0) { card.remove(); return; }
      const at = Math.round(track.scrollLeft / track.clientWidth) || 0;
      dots.innerHTML = "";
      for (let i = 0; i < n; i++) {
        dots.appendChild(el("span", i === at ? "dot active" : "dot"));
      }
      prev.hidden = next.hidden = dots.hidden = n < 2;
    }

    function go(delta) {
      track.scrollBy({ left: delta * track.clientWidth, behavior: "smooth" });
    }

    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));
    track.addEventListener("scroll", () => {
      clearTimeout(track._t);
      track._t = setTimeout(sync, 60);
    });

    item.slides.forEach((slide, n) => {
      const frame = el("div", "carousel-slide");
      if (isVideo(slide.src)) {
        const video = document.createElement("video");
        video.controls = true;
        video.preload = "metadata";
        video.playsInline = true;
        const source = document.createElement("source");
        source.src = slide.src;
        source.type = "video/mp4";
        source.addEventListener("error", () => { frame.remove(); sync(); });
        video.appendChild(source);
        frame.appendChild(video);
      } else {
        const img = document.createElement("img");
        img.src = slide.src;
        img.alt = slide.alt || (item.title || "Carousel") + " slide " + (n + 1);
        img.loading = "lazy";
        img.addEventListener("error", () => { frame.remove(); sync(); });
        frame.appendChild(img);
      }
      track.appendChild(frame);
    });

    box.appendChild(track);
    box.appendChild(prev);
    box.appendChild(next);
    box.appendChild(dots);
    card.appendChild(box);

    if (item.title || item.caption) {
      const cap = el("div", "work-caption");
      if (item.title) cap.appendChild(el("strong", "", item.title));
      if (item.caption) cap.appendChild(el("span", "", item.caption));
      card.appendChild(cap);
    }

    container.appendChild(card);
    sync();

  }


  /* ---------- PICTURES & POSTERS ---------- */

  function renderImages(items, containerId, label) {

    const container = document.getElementById(containerId);
    if (!container) return;

    // Only items whose image actually loads stay in the lightbox list.
    const loaded = [];

    items.forEach((item, n) => {

      if (item.slides) {
        renderCarousel(item, container);
        return;
      }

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
      if (item.details) card.appendChild(el("p", "video-details", item.details));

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