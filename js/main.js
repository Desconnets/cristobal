const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- CRT : aperçus projets ---------- */
    const channels = [
      { id: "brandie", name: "Brandie", cat: "Agence B2B", src: "media/moongy-sport.png", pos: "center",
        headline: "Brandie · Social media & vidéo B2B", sub: "LinkedIn : moOngy 500 → ~30\u00a0k · Bee 20\u00a0k → ~80\u00a0k · Adentis 10\u00a0k → ~70\u00a0k" },
      { id: "beer", name: "Beer Love", cat: "Événementiel", src: "media/beer-love-hero.jpg", pos: "center 55%",
        headline: "Beer Love Festival · Cadreur", sub: "Directs, films récap, shorts et reels · 2020\u00a0–\u00a02021" },
      { id: "cartenoire", name: "Carte Noire", cat: "Photo produit", src: "media/carte-noire-drone-book.jpg", pos: "center",
        headline: "Carte Noire · Packshot & reportage", sub: "Studio, chaîne de production, vue drone" },
      { id: "lokko", name: "Lokko", cat: "Événementiel", src: "media/lokko-podcast.png", pos: "center 30%",
        headline: "Lokko · Contenu & événementiel", sub: "Lokko live, site, newsletter, conseil digitale" },
      { id: "ssi", name: "Salut Salut", cat: "Événementiel", src: "media/ssi-scene.jpg", pos: "center",
        headline: "Salut Salut Internet · Événementiel & contenu", sub: "Organisation, création de contenu, gestion de projet" },
      { id: "cirad", name: "CIRAD", cat: "Recherche", src: "media/cirad-climolive.png", pos: "center",
        headline: "CIRAD · ClimOlive Med", sub: "Reportages France & Maroc · INRAE, IRD, CNRS, FAO" },
      { id: "diagonal", name: "Diagonal", cat: "Événementiel", src: "media/diagonal-vhs-02.jpg", pos: "center 40%",
        headline: "Diagonal Cinema · Film & VHS", sub: "Film de lancement, campagnes ouverture et merch" },
      { id: "festival", name: "Festival RF", cat: "Événementiel", src: "media/festival-rf-01.png", pos: "center 40%",
        headline: "Festival de Radio France · Com & RP", sub: "~90\u00a0k€ d’achat média · 8 partenaires médias · 4 éditions" },
      { id: "imt", name: "IMT Alès", cat: "Acquisition", src: "media/imt-msg1-ytb.jpg", pos: "center",
        headline: "IMT Mines Alès · Campagnes digitales", sub: "Budget pub ~100\u00a0k€ / an · ~80\u00a0000 clics · +10\u00a0M impressions" }
    ];

    const crtImg = document.getElementById("crtImg");
    const crtLink = document.getElementById("crtLink");
    const crtGoto = document.getElementById("crtGoto");
    const crtHeadline = document.getElementById("crtHeadline");
    const crtSub = document.getElementById("crtSub");
    const crtProgress = document.getElementById("crtProgress");
    const crtButtonsWrap = document.getElementById("crtButtons");
    const crtAuto = document.getElementById("crtAuto");
    const CRT_DELAY = 6000;
    let crtIndex = 0;
    let crtTimer = null;
    let crtAutoOn = !reduceMotion;

    crtProgress.style.setProperty("--crt-delay", CRT_DELAY + "ms");

    channels.forEach((ch, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ch-btn" + (i === 0 ? " active" : "");
      b.textContent = ch.name;
      b.setAttribute("aria-label", ch.name);
      b.addEventListener("click", () => {
        showChannel(i);
        setAuto(false);
      });
      crtButtonsWrap.appendChild(b);
    });
    const chBtns = crtButtonsWrap.querySelectorAll(".ch-btn");

    function showChannel(i) {
      crtIndex = i;
      const ch = channels[i];
      crtImg.classList.add("is-switching");
      setTimeout(() => {
        crtImg.src = ch.src;
        crtImg.style.objectPosition = ch.pos;
        crtImg.alt = `Aperçu du projet ${ch.name}`;
        crtImg.classList.remove("is-switching");
      }, reduceMotion ? 0 : 140);
      crtLink.href = `#p-${ch.id}`;
      if (crtGoto) crtGoto.href = `#p-${ch.id}`;
      crtHeadline.textContent = ch.headline;
      crtSub.textContent = ch.sub;
      chBtns.forEach((b, j) => b.classList.toggle("active", j === i));
      restartProgress();
    }

    function restartProgress() {
      crtProgress.classList.remove("is-running");
      if (!crtAutoOn) return;
      void crtProgress.offsetWidth;
      crtProgress.classList.add("is-running");
    }

    function setAuto(on) {
      crtAutoOn = on;
      clearInterval(crtTimer);
      crtAuto.setAttribute("aria-pressed", String(on));
      crtAuto.textContent = on ? "Pause défilement" : "Défilement auto";
      if (on) {
        crtTimer = setInterval(() => showChannel((crtIndex + 1) % channels.length), CRT_DELAY);
      }
      restartProgress();
    }

    crtAuto.addEventListener("click", () => setAuto(!crtAutoOn));
    setAuto(crtAutoOn);

    /* ---------- Filtres projets ---------- */
    const catBtns = document.querySelectorAll("#catFilters .cat-btn");
    const filterables = document.querySelectorAll("#projets [data-category]");
    const cards = document.querySelectorAll(".project-card");

    catBtns.forEach((btn) => {
      const f = btn.dataset.filter;
      const n = f === "all" ? cards.length : [...cards].filter((c) => c.dataset.category.split(" ").includes(f)).length;
      btn.insertAdjacentHTML("beforeend", `<span class="count">${n}</span>`);

      btn.addEventListener("click", () => {
        catBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        filterables.forEach((el) => {
          const show = f === "all" || el.dataset.category.split(" ").includes(f);
          el.classList.toggle("is-hidden", !show);
        });
      });
    });

    /* ---------- Vidéos & livrables ---------- */
    const ytPoster = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    const ytWatch = (id) => `https://www.youtube.com/watch?v=${id}`;

    const VIDEO_GROUPS = [
      { id: "brandie", num: "01", name: "Brandie", links: [
          { label: "Playlists Brandie", href: "https://www.youtube.com/@agencebrandie9281/playlists" },
          { label: "Instagram Brandie", href: "https://www.instagram.com/brandieagency/" },
          { label: "Carrousel Adentis", href: "https://www.instagram.com/p/C0MRny6Mr5r/?img_index=1" },
          { label: "Page moOngy", href: "https://brandie.fr/moongy/" }
        ], videos: [
          { title: "Brandie Stories · EP1 · Blanca", type: "Stories", yt: "0yBvS4WYrbo", url: "https://www.youtube.com/watch?v=0yBvS4WYrbo&list=PLeqvaBr_YRtGNDws74En5O0ZJ3Eek-rTk" },
          { title: "Brandie Stories · EP2 · La passion au service de l’engagement", type: "Stories", yt: "KNYqRuivw2U", url: "https://www.youtube.com/watch?v=KNYqRuivw2U&list=PLeqvaBr_YRtGNDws74En5O0ZJ3Eek-rTk" },
          { title: "After movie · Art & mécénat", type: "After movie", yt: "WFzTc6tQ5sg", url: "https://www.youtube.com/watch?v=WFzTc6tQ5sg&list=PLeqvaBr_YRtE_HAOS1KoKPM5U8nhpC5Gi" },
          { title: "After movie · Vœux", type: "After movie", yt: "dx60MzuaHkA", url: "https://www.youtube.com/watch?v=dx60MzuaHkA&list=PLeqvaBr_YRtE_HAOS1KoKPM5U8nhpC5Gi" },
          { title: "Snack content · Art & interview", type: "Snack", yt: "io-388VbZCA", url: "https://www.youtube.com/watch?v=io-388VbZCA&list=PLeqvaBr_YRtGO2PiMyv9kT61o6j2yHR5X" },
          { title: "Snack content · Mécénat & sport", type: "Snack", yt: "ZI0NuajUoeE", url: "https://www.youtube.com/watch?v=ZI0NuajUoeE&list=PLeqvaBr_YRtGO2PiMyv9kT61o6j2yHR5X" }
        ] },
      { id: "beer", num: "02", name: "Beer Love Festival", links: [], videos: [
          { title: "Film récap #1", type: "Film", yt: "8oDMY6J5f0E" },
          { title: "Film récap #2", type: "Film", yt: "Z-2iv29Jh5s" },
          { title: "Film récap #3", type: "Film", yt: "bngeLXqPcqQ" },
          { title: "Film récap #4", type: "Film", yt: "e1FZBuhNUWs" },
          { title: "Short festival", type: "Short", yt: "EbVP3gff39A", url: "https://www.youtube.com/shorts/EbVP3gff39A", vertical: true }
        ] },
      { id: "lokko", num: "04", name: "Lokko", links: [
          { label: "lokko.fr", href: "https://www.lokko.fr/" },
          { label: "Playlist des chroniques", href: "https://www.youtube.com/watch?v=zQyUoryKCk4&list=PLKUBEnACcN2IxC9A0yWo0UUjlnq58N2Kw" }
        ], videos: [
          { title: "TikTok : bad buzz à Cannes", type: "Chronique", yt: "KrjffwOaPk0", url: "https://www.youtube.com/watch?v=KrjffwOaPk0&list=PLKUBEnACcN2IxC9A0yWo0UUjlnq58N2Kw" },
          { title: "« Pourrir dans un monde libre » de Max Hooper", type: "Chronique", yt: "zQyUoryKCk4", url: "https://www.youtube.com/watch?v=zQyUoryKCk4&list=PLKUBEnACcN2IxC9A0yWo0UUjlnq58N2Kw" },
          { title: "Le Far West de Twitch", type: "Chronique", yt: "h9GrtB26LCQ", url: "https://www.youtube.com/watch?v=h9GrtB26LCQ&list=PLKUBEnACcN2IxC9A0yWo0UUjlnq58N2Kw" },
          { title: "Le top Lokko des jeux vidéo made in Montpellier", type: "Chronique", yt: "FZdS-exyBH0", url: "https://www.youtube.com/watch?v=FZdS-exyBH0&list=PLKUBEnACcN2IxC9A0yWo0UUjlnq58N2Kw" }
        ] },
      { id: "ssi", num: "05", name: "Salut Salut Internet", links: [
          { label: "salutsalutinternet.com", href: "https://salutsalutinternet.com/" }
        ], videos: [
          { title: "De quoi Twitch est-il fait ?", type: "Chronique", yt: "DRbPx585MB8" },
          { title: "Interview Thomas Carnicer pour Sud Piccel", type: "Interview", yt: "GGVxS_yW-sk", start: 50 },
          { title: "PlayStation 5, dernière console de Sony", type: "Chronique", yt: "fdacWcBFsdg", start: 51 }
        ] },
      { id: "cirad", num: "06", name: "CIRAD, ClimOlive Med", links: [
          { label: "Page vidéos du projet", href: "https://www.climolivemed.com/partage-ressources/videos" }
        ], videos: [
          { title: "Des racines scientifiques aux fruits du changement", type: "Film", yt: "bieRlVqYbXI", start: 187 },
          { title: "Réseau Phen’Olive", type: "Reportage", yt: "ShEgQQp1yMk" },
          { title: "Agir pour une oléiculture durable", type: "Reportage", yt: "_tJLA5zo3HY" },
          { title: "Enseignements à mi-parcours", type: "Reportage", yt: "iGjhnsPV7YA" }
        ] },
      { id: "diagonal", num: "07", name: "Diagonal Cinema", links: [
          { label: "Reel Instagram", href: "https://www.instagram.com/reels/DerrNJPnIrS/" }
        ], videos: [
          { title: "Campagne VHS · ouverture", type: "Reel Instagram", external: "https://www.instagram.com/reels/DerrNJPnIrS/", poster: "media/diagonal-vhs-01.jpg", vertical: true }
        ] }
    ];

    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const linkChip = (l) => `<a class="deliv-link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`;

    const videoGroupsEl = document.getElementById("videoGroups");
    const videoTabsEl = document.getElementById("videoTabs");
    const totalVideos = VIDEO_GROUPS.reduce((n, g) => n + g.videos.length, 0);

    videoGroupsEl.innerHTML = VIDEO_GROUPS.map((g) => {
      const tiles = g.videos.map((v, i) => {
        const poster = v.poster || ytPoster(v.yt);
        const fit = v.vertical ? "contain" : "cover";
        const href = v.local ? v.local : (v.external || v.url || ytWatch(v.yt) + (v.start ? `&t=${v.start}s` : ""));
        const linkLabel = v.local ? "Fichier mp4 ↗" : (v.external ? "Voir sur Instagram ↗" : "Ouvrir sur YouTube ↗");
        return `
          <article class="video-tile">
            <div class="os-titlebar"><span>${esc(g.name)} · ${esc(v.type)}</span></div>
            <div class="video-screen">
              <button type="button" class="video-play" data-fit="${fit}" data-group="${g.id}" data-index="${i}" aria-label="Lire : ${esc(v.title)}">
                <img src="${esc(poster)}" alt="" loading="lazy" />
              </button>
            </div>
            <div class="video-meta">
              <strong>${esc(v.title)}</strong>
              <a href="${esc(href)}" target="_blank" rel="noopener">${linkLabel}</a>
            </div>
          </article>`;
      }).join("");

      return `
        <div class="video-group" data-group="${g.id}" id="v-${g.id}">
          <div class="video-group-head">
            <h3><span class="project-num">${g.num}</span>${esc(g.name)}<small>${g.videos.length} vidéo${g.videos.length > 1 ? "s" : ""}</small></h3>
            ${g.links.length ? `<div class="video-group-links">${g.links.map(linkChip).join("")}</div>` : ""}
          </div>
          <div class="video-grid">${tiles}</div>
        </div>`;
    }).join("");

    const tabDefs = [{ id: "all", name: "Toutes", n: totalVideos }].concat(
      VIDEO_GROUPS.map((g) => ({ id: g.id, name: g.name.split(",")[0], n: g.videos.length }))
    );
    videoTabsEl.innerHTML = tabDefs.map((t, i) =>
      `<button type="button" class="cat-btn${i === 0 ? " active" : ""}" data-vfilter="${t.id}">${esc(t.name)}<span class="count">${t.n}</span></button>`
    ).join("");

    const videoTabs = videoTabsEl.querySelectorAll(".cat-btn");
    const videoGroupEls = videoGroupsEl.querySelectorAll(".video-group");

    function filterVideos(id) {
      videoTabs.forEach((b) => b.classList.toggle("active", b.dataset.vfilter === id));
      videoGroupEls.forEach((el) => el.classList.toggle("is-hidden", id !== "all" && el.dataset.group !== id));
    }
    videoTabs.forEach((b) => b.addEventListener("click", () => filterVideos(b.dataset.vfilter)));

    videoGroupsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".video-play");
      if (!btn) return;
      const g = VIDEO_GROUPS.find((x) => x.id === btn.dataset.group);
      const v = g.videos[Number(btn.dataset.index)];
      const screen = btn.parentElement;
      if (v.local) {
        const vid = document.createElement("video");
        vid.src = v.local;
        vid.poster = v.poster;
        vid.controls = true;
        vid.playsInline = true;
        vid.preload = "metadata";
        vid.style.objectFit = "contain";
        screen.replaceChildren(vid);
        vid.play().catch(() => {});
      } else if (v.external) {
        window.open(v.external, "_blank", "noopener");
      } else {
        /* file:// → YouTube refuse l’embed (erreur config lecteur). Ouvrir l’onglet. */
        if (location.protocol === "file:") {
          const href = v.url || ytWatch(v.yt) + (v.start ? `&t=${v.start}s` : "");
          window.open(href, "_blank", "noopener");
          return;
        }
        const params = new URLSearchParams({
          autoplay: "1",
          mute: "0",
          rel: "0",
          modestbranding: "1",
          playsinline: "1"
        });
        if (v.start) params.set("start", String(v.start));
        if (location.origin && location.origin !== "null") {
          params.set("origin", location.origin);
        }
        const ifr = document.createElement("iframe");
        ifr.src = `https://www.youtube.com/embed/${v.yt}?${params.toString()}`;
        ifr.title = v.title;
        ifr.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
        ifr.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        ifr.setAttribute("frameborder", "0");
        ifr.setAttribute("loading", "lazy");
        ifr.allowFullscreen = true;
        screen.replaceChildren(ifr);
      }
    });

    document.querySelectorAll("[data-goto-videos]").forEach((b) => {
      b.addEventListener("click", () => {
        filterVideos(b.dataset.gotoVideos);
        document.getElementById("videos").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      });
    });

    /* ---------- Lightbox ---------- */
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxClose = document.getElementById("lightboxClose");

    function openLightbox(src, title) {
      lightboxImg.src = src;
      lightboxTitle.textContent = title || "Aperçu";
      lightbox.classList.add("is-open");
      lightboxClose.focus();
    }

    document.querySelectorAll(".thumb-cell").forEach((cell) => {
      if (cell.closest("#projets")) return;
      cell.tabIndex = 0;
      cell.setAttribute("role", "button");
      cell.setAttribute("aria-label", `Agrandir : ${cell.dataset.title || "visuel"}`);
      cell.addEventListener("click", () => openLightbox(cell.dataset.full, cell.dataset.title));
      cell.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(cell.dataset.full, cell.dataset.title);
        }
      });
    });

    /* Galeries : hint « Glisser → » tant qu’il reste du contenu à droite */
    function setupThumbRails() {
      document.querySelectorAll(".thumb-strip").forEach((strip) => {
        if (strip.parentElement?.classList.contains("thumb-rail")) return;
        const rail = document.createElement("div");
        rail.className = "thumb-rail";
        strip.parentNode.insertBefore(rail, strip);
        rail.appendChild(strip);
        if (!strip.closest("#projets")) {
          const hint = document.createElement("div");
          hint.className = "thumb-scroll-hint";
          hint.setAttribute("aria-hidden", "true");
          hint.innerHTML = "<span>Glisser →</span>";
          rail.appendChild(hint);
        }

        const sync = () => {
          const max = strip.scrollWidth - strip.clientWidth;
          const canRight = max > 8 && strip.scrollLeft < max - 8;
          rail.classList.toggle("can-scroll-right", canRight);
        };
        strip.addEventListener("scroll", sync, { passive: true });
        window.addEventListener("resize", sync);
        if (strip.querySelector("img")) {
          strip.querySelectorAll("img").forEach((img) => {
            if (!img.complete) img.addEventListener("load", sync, { once: true });
          });
        }
        requestAnimationFrame(sync);
      });
    }
    setupThumbRails();

    function setupProjectCarousels() {
      document.querySelectorAll("#projets .thumb-strip").forEach((strip) => {
        const cells = [...strip.querySelectorAll(".thumb-cell")];
        const rail = strip.closest(".thumb-rail");
        if (!rail || rail.querySelector(".proj-carousel-nav")) return;
        if (cells.length < 2) {
          rail.classList.add("is-single");
          const only = cells[0];
          if (only) {
            only.tabIndex = 0;
            only.addEventListener("click", () => openLightbox(only.dataset.full, only.dataset.title));
          }
          return;
        }

        const nav = document.createElement("div");
        nav.className = "proj-carousel-nav";
        nav.innerHTML = [
          '<button type="button" class="proj-carousel-btn is-prev" aria-label="Visuel précédent">‹</button>',
          '<p class="proj-carousel-caption"></p>',
          '<div class="proj-carousel-dots" role="tablist" aria-label="Visuels du projet"></div>',
          '<span class="proj-carousel-count"></span>',
          '<button type="button" class="proj-carousel-btn is-next" aria-label="Visuel suivant">›</button>'
        ].join("");
        rail.appendChild(nav);

        const captionEl = nav.querySelector(".proj-carousel-caption");
        const countEl = nav.querySelector(".proj-carousel-count");
        const dotsWrap = nav.querySelector(".proj-carousel-dots");
        let index = 0;
        let dragX = 0;

        cells.forEach((cell, n) => {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "proj-carousel-dot";
          dot.setAttribute("aria-label", `Visuel ${n + 1} : ${cell.dataset.title || ""}`);
          dot.addEventListener("click", (e) => {
            e.stopPropagation();
            go(n);
          });
          dotsWrap.appendChild(dot);

          cell.tabIndex = -1;
          cell.addEventListener("pointerdown", (e) => { dragX = e.clientX; });
          cell.addEventListener("click", (e) => {
            if (Math.abs(e.clientX - dragX) > 12) return;
            openLightbox(cell.dataset.full, cell.dataset.title);
          });
        });

        const go = (n) => {
          index = (n + cells.length) % cells.length;
          const left = cells[index].offsetLeft;
          strip.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
          paint();
        };

        const paint = () => {
          const cell = cells[index];
          const cap = cell.querySelector(".thumb-caption");
          captionEl.textContent = (cap && cap.textContent.trim()) || cell.dataset.title || "";
          countEl.textContent = `${index + 1} / ${cells.length}`;
          dotsWrap.querySelectorAll(".proj-carousel-dot").forEach((d, n) => {
            d.classList.toggle("is-on", n === index);
          });
        };

        nav.querySelector(".is-prev").addEventListener("click", (e) => {
          e.stopPropagation();
          go(index - 1);
        });
        nav.querySelector(".is-next").addEventListener("click", (e) => {
          e.stopPropagation();
          go(index + 1);
        });

        strip.addEventListener("scroll", () => {
          const w = strip.clientWidth || 1;
          const next = Math.round(strip.scrollLeft / w);
          if (next !== index && next >= 0 && next < cells.length) {
            index = next;
            paint();
          }
        }, { passive: true });

        rail.tabIndex = 0;
        rail.setAttribute("aria-label", "Carrousel visuels du projet");
        rail.addEventListener("keydown", (e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
          if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
        });

        paint();
      });
    }
    setupProjectCarousels();

    document.querySelectorAll("[data-open-gallery]").forEach((b) => {
      b.addEventListener("click", () => openLightbox(b.dataset.openGallery, b.dataset.title));
    });

    lightboxClose.addEventListener("click", () => lightbox.classList.remove("is-open"));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.classList.remove("is-open");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lightbox.classList.remove("is-open");
    });

    /* ---------- Copier email ---------- */
    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText("cristobal.desconnets@gmail.com");
        const prev = copyBtn.textContent;
        copyBtn.textContent = "COPIÉ";
        setTimeout(() => { copyBtn.textContent = prev; }, 1600);
      });
    }

