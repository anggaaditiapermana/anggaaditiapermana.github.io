(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  let activeCategory = "Semua";
  let lastFocusedElement = null;
  let toastTimer = null;

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2500);
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(successMsg);
    } catch {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
  }

  function createSvgIcon(paths, size = 15) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.9");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    paths.forEach(({ tag, attrs }) => {
      const node = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
      svg.appendChild(node);
    });
    return svg;
  }

  function createArrowIcon() {
    return createSvgIcon(
      [
        { tag: "line", attrs: { x1: 7, y1: 17, x2: 17, y2: 7 } },
        { tag: "polyline", attrs: { points: "7 7 17 7 17 17" } }
      ],
      14
    );
  }

  function createSkillIcon(type) {
    const map = {
      backend: [
        { tag: "polyline", attrs: { points: "16 18 22 12 16 6" } },
        { tag: "polyline", attrs: { points: "8 6 2 12 8 18" } }
      ],
      frontend: [
        { tag: "rect", attrs: { x: 3, y: 4, width: 18, height: 14, rx: 2 } },
        { tag: "line", attrs: { x1: 8, y1: 21, x2: 16, y2: 21 } },
        { tag: "line", attrs: { x1: 12, y1: 18, x2: 12, y2: 21 } }
      ],
      database: [
        { tag: "ellipse", attrs: { cx: 12, cy: 5, rx: 9, ry: 3 } },
        { tag: "path", attrs: { d: "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" } },
        { tag: "path", attrs: { d: "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" } }
      ],
      tools: [
        { tag: "path", attrs: { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" } }
      ]
    };
    return createSvgIcon(map[type] || map.backend, 15);
  }

  function renderProfile() {
    const { profil, sosial, kontak } = data;

    document.title = `${profil.nama} | ${profil.peran}`;
    $("#nav-brand").textContent = profil.brand;
    $("#hero-status").textContent = profil.status;
    $("#hero-role").textContent = profil.peran;
    $("#hero-name").textContent = profil.nama;
    $("#hero-lead").textContent = profil.ringkasanHero;
    $("#footer-name").textContent = profil.nama;
    $("#footer-year").textContent = String(new Date().getFullYear());
    $("#contact-desc").textContent = kontak.deskripsi;

    const heroPhoto = $("#hero-photo");
    if (heroPhoto && profil.foto) {
      heroPhoto.src = profil.foto;
      heroPhoto.alt = profil.fotoAlt || `Foto ${profil.nama}`;
    }

    const photoBadge = $("#hero-photo-badge");
    if (photoBadge && profil.badgeFoto) photoBadge.textContent = profil.badgeFoto;
    const photoName = $("#hero-photo-name");
    if (photoName) photoName.textContent = profil.nama;
    const photoLoc = $("#hero-photo-loc");
    if (photoLoc) photoLoc.textContent = profil.lokasi;
    const photoBio = $("#hero-photo-bio");
    if (photoBio && profil.bioSingkat) photoBio.textContent = profil.bioSingkat;

    const contactAvatar = $("#contact-avatar");
    if (contactAvatar && profil.foto) {
      contactAvatar.src = profil.foto;
      contactAvatar.alt = profil.fotoAlt || `Foto ${profil.nama}`;
    }
    const contactName = $("#contact-person-name");
    if (contactName) contactName.textContent = profil.nama;
    const contactStatus = $("#contact-person-status");
    if (contactStatus) contactStatus.textContent = profil.status;

    const highlightsEl = $("#hero-highlights");
    if (highlightsEl && Array.isArray(profil.sorotan)) {
      highlightsEl.innerHTML = "";
      profil.sorotan.forEach((stat) => {
        const box = createEl("div", "hero-stat");
        box.append(
          createEl("span", "hero-stat__val", stat.nilai),
          createEl("span", "hero-stat__label", stat.label)
        );
        highlightsEl.appendChild(box);
      });
    }

    const emailLink = $("#contact-email-link");
    emailLink.textContent = profil.email;
    emailLink.href = `mailto:${profil.email}`;

    const specsContainer = $("#hero-specs");
    specsContainer.innerHTML = "";
    profil.spesifikasi.forEach((item) => {
      const row = createEl("div", "profile-fact");
      const dt = createEl("dt", "", item.label);
      const dd = createEl("dd", item.aksen ? "is-accent" : "", item.nilai);
      row.append(dt, dd);
      specsContainer.appendChild(row);
    });

    const heroSocials = $("#hero-socials");
    heroSocials.innerHTML = "";
    const heroLinks = [
      ...sosial.slice(0, 2),
      { nama: profil.email, url: `mailto:${profil.email}` }
    ].slice(0, 3);

    heroLinks.forEach((item) => {
      const link = createEl("a", "social-inline");
      link.href = item.url;
      if (item.url.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.append(createEl("span", "", item.nama), createArrowIcon());
      heroSocials.appendChild(link);
    });

    const contactLinks = $("#contact-links");
    contactLinks.innerHTML = "";
    contactLinks.hidden = sosial.length === 0;
    sosial.forEach((item) => {
      const card = createEl("a", "contact-link-card");
      card.href = item.url;
      if (item.url.startsWith("http")) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }
      card.append(createEl("span", "", item.nama), createArrowIcon());
      contactLinks.appendChild(card);
    });
  }

  function renderAboutAndSkills() {
    const paragraphsEl = $("#about-paragraphs");
    paragraphsEl.innerHTML = "";
    data.tentang.paragraf.forEach((text) => {
      paragraphsEl.appendChild(createEl("p", "", text));
    });

    const focusEl = $("#about-principles");
    focusEl.innerHTML = "";
    (data.tentang.fokusKerja || []).forEach((item) => {
      const card = createEl("article", "focus-item");
      card.append(
        createEl("h3", "focus-item__title", item.judul),
        createEl("p", "focus-item__desc", item.deskripsi)
      );
      focusEl.appendChild(card);
    });

    const skillsEl = $("#skills-groups");
    skillsEl.innerHTML = "";
    data.keahlian.forEach((group) => {
      const wrap = createEl("div", "skill-group");
      const head = createEl("div", "skill-group__head");
      head.append(
        createSkillIcon(group.ikon),
        createEl("span", "skill-group__label", group.kategori)
      );
      wrap.appendChild(head);

      const tagsWrap = createEl("div", "skill-tags");
      group.daftar.forEach((skill) => {
        tagsWrap.appendChild(createEl("span", "tag", skill));
      });

      wrap.appendChild(tagsWrap);
      skillsEl.appendChild(wrap);
    });
  }

  function renderProjectFilters() {
    const filterBar = $("#project-filters");
    const categories = ["Semua", ...new Set(data.proyek.map((p) => p.kategori))];
    filterBar.innerHTML = "";

    categories.forEach((category) => {
      const btn = createEl(
        "button",
        `filter-btn${category === activeCategory ? " is-active" : ""}`,
        category
      );
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(category === activeCategory));

      btn.addEventListener("click", () => {
        activeCategory = category;
        renderProjectFilters();
        renderProjects();
      });

      filterBar.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    grid.innerHTML = "";

    const filtered =
      activeCategory === "Semua"
        ? data.proyek
        : data.proyek.filter((item) => item.kategori === activeCategory);

    filtered.forEach((project, idx) => {
      const card = createEl("article", "project-card");
      card.style.animationDelay = `${idx * 55}ms`;

      const coverVariant = idx % 3 === 1 ? " project-card__cover--alt-1" : idx % 3 === 2 ? " project-card__cover--alt-2" : "";
      const cover = createEl("div", `project-card__cover${coverVariant}`);

      if (project.gambar) {
        const img = createEl("img", "project-card__cover-img");
        img.src = project.gambar;
        img.alt = `Tampilan ${project.judul}`;
        img.loading = "lazy";
        cover.appendChild(img);
      }

      const coverTop = createEl("div", "project-card__cover-top");
      const badgeGroup = createEl("div", "project-badge-group");
      badgeGroup.appendChild(createEl("span", "project-badge", project.kategori));
      if (project.status) {
        badgeGroup.appendChild(createEl("span", "project-status-badge", project.status));
      }
      coverTop.append(badgeGroup, createEl("span", "project-year", project.tahun));

      const coverBottom = createEl("div", "project-card__cover-bottom");
      coverBottom.append(
        createEl("span", "project-type", project.jenis || "Web App"),
        createEl("span", "project-highlight", project.sorotan || "")
      );

      cover.append(coverTop, coverBottom);

      const body = createEl("div", "project-card__body");
      body.append(
        createEl("h3", "project-card__title", project.judul),
        createEl("p", "project-card__desc", project.ringkasan)
      );

      const stackWrap = createEl("div", "project-card__stack");
      project.stack.forEach((tech) => {
        stackWrap.appendChild(createEl("span", "tag", tech));
      });
      body.appendChild(stackWrap);

      const actions = createEl("div", "project-card__actions");
      const detailBtn = createEl("button", "btn btn--sm btn--ghost", "Lihat Detail");
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openProjectModal(project));

      const linksWrap = createEl("div", "project-card__links");
      if (project.urlRepo && project.urlRepo !== "#") {
        const repoLink = createEl("a", "icon-link");
        repoLink.href = project.urlRepo;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.append(createEl("span", "", "Kode"), createArrowIcon());
        linksWrap.appendChild(repoLink);
      } else if (project.akses) {
        linksWrap.appendChild(createEl("span", "project-access-tag mono", project.akses));
      }

      if (project.urlDemo && project.urlDemo !== "#") {
        const demoLink = createEl("a", "icon-link");
        demoLink.href = project.urlDemo;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.append(createEl("span", "", "Demo"), createArrowIcon());
        linksWrap.appendChild(demoLink);
      }

      actions.append(detailBtn, linksWrap);
      body.appendChild(actions);
      card.append(cover, body);

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });

      grid.appendChild(card);
    });
  }

  function openProjectModal(project) {
    const modal = $("#project-modal");
    const meta = $("#modal-meta");
    const title = $("#modal-title");
    const body = $("#modal-body");
    const foot = $("#modal-foot");

    lastFocusedElement = document.activeElement;
    meta.textContent = `${project.tahun} | ${project.kategori}`;
    title.textContent = project.judul;

    body.innerHTML = "";

    const challengeSec = createEl("div", "modal-section");
    challengeSec.append(
      createEl("span", "modal-section__label", "Latar Belakang"),
      createEl("p", "modal-section__text", project.detail.tantangan)
    );

    const solutionSec = createEl("div", "modal-section");
    solutionSec.append(
      createEl("span", "modal-section__label", "Yang Dikerjakan"),
      createEl("p", "modal-section__text", project.detail.solusi)
    );

    const featureSec = createEl("div", "modal-section");
    featureSec.appendChild(createEl("span", "modal-section__label", "Fitur Utama"));
    const featureList = createEl("ul", "modal-highlights");
    project.detail.fiturUtama.forEach((feat) => {
      featureList.appendChild(createEl("li", "", feat));
    });
    featureSec.appendChild(featureList);

    const stackSec = createEl("div", "modal-section");
    stackSec.appendChild(createEl("span", "modal-section__label", "Tech Stack"));
    const stackWrap = createEl("div", "skill-tags");
    project.stack.forEach((tech) => {
      stackWrap.appendChild(createEl("span", "tag", tech));
    });
    stackSec.appendChild(stackWrap);

    body.append(challengeSec, solutionSec, featureSec, stackSec);

    foot.innerHTML = "";
    if (project.urlDemo && project.urlDemo !== "#") {
      const demoBtn = createEl("a", "btn btn--sm btn--secondary");
      demoBtn.href = project.urlDemo;
      demoBtn.target = "_blank";
      demoBtn.rel = "noopener noreferrer";
      demoBtn.append(createEl("span", "", "Buka Demo"), createArrowIcon());
      foot.appendChild(demoBtn);
    }

    if (project.urlRepo && project.urlRepo !== "#") {
      const repoBtn = createEl("a", "btn btn--sm btn--secondary");
      repoBtn.href = project.urlRepo;
      repoBtn.target = "_blank";
      repoBtn.rel = "noopener noreferrer";
      repoBtn.append(createEl("span", "", "Lihat Kode"), createArrowIcon());
      foot.appendChild(repoBtn);
    }

    const discussBtn = createEl("a", "btn btn--sm btn--primary", "Tanya Proyek Ini");
    discussBtn.href = "#kontak";
    discussBtn.addEventListener("click", closeProjectModal);
    foot.appendChild(discussBtn);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    $("#modal-close").focus();
  }

  function closeProjectModal() {
    const modal = $("#project-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function setupModalEvents() {
    const modal = $("#project-modal");
    const closeBtn = $("#modal-close");

    closeBtn.addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) closeProjectModal();
    });
  }

  function renderExperience() {
    const list = $("#experience-list");
    list.innerHTML = "";

    data.pengalaman.forEach((exp) => {
      const item = createEl("article", "timeline-item reveal");

      const left = createEl("div", "timeline-item__meta");
      left.append(
        createEl("div", "timeline-item__period", exp.periode),
        createEl("span", "timeline-item__type", exp.tipe)
      );

      const right = createEl("div", "timeline-item__content");
      right.append(
        createEl("h3", "timeline-item__role", exp.peran),
        createEl("p", "timeline-item__org", exp.organisasi)
      );

      const bullets = createEl("ul", "timeline-item__bullets");
      exp.poin.forEach((point) => {
        bullets.appendChild(createEl("li", "", point));
      });
      right.appendChild(bullets);

      const stackWrap = createEl("div", "timeline-item__stack");
      exp.stack.forEach((tech) => {
        stackWrap.appendChild(createEl("span", "tag", tech));
      });
      right.appendChild(stackWrap);

      item.append(left, right);
      list.appendChild(item);
    });
  }

  function createGradCapIcon() {
    return createSvgIcon(
      [
        { tag: "path", attrs: { d: "M22 10v6M2 10l10-5 10 5-10 5z" } },
        { tag: "path", attrs: { d: "M6 12v5c3 3 9 3 12 0v-5" } }
      ],
      18
    );
  }

  function createUsersIcon() {
    return createSvgIcon(
      [
        { tag: "path", attrs: { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" } },
        { tag: "circle", attrs: { cx: 9, cy: 7, r: 4 } },
        { tag: "path", attrs: { d: "M23 21v-2a4 4 0 0 0-3-3.87" } },
        { tag: "path", attrs: { d: "M16 3.13a4 4 0 0 1 0 7.75" } }
      ],
      18
    );
  }

  function renderEducation() {
    const list = $("#education-list");
    if (!list) return;
    list.innerHTML = "";

    const items = Array.isArray(data.pendidikan) ? data.pendidikan : [];
    items.forEach((edu) => {
      const card = createEl("article", "edu-card edu-card--wide");

      const top = createEl("div", "edu-card__meta");
      const topLeft = createEl("div", "edu-card__meta-left");
      const iconWrap = createEl("span", "edu-card__icon");
      iconWrap.appendChild(createGradCapIcon());
      topLeft.append(iconWrap, createEl("div", "edu-card__period", edu.periode));

      const badges = createEl("div", "edu-card__badges");
      if (edu.status) badges.appendChild(createEl("span", "project-badge", edu.status));
      if (edu.ipk) badges.appendChild(createEl("span", "edu-card__gpa", `IPK ${edu.ipk}`));
      top.append(topLeft, badges);

      const content = createEl("div", "edu-card__content");
      content.append(
        createEl("h3", "edu-card__campus", edu.kampus),
        createEl("p", "edu-card__major", edu.jenjang)
      );

      if (edu.prestasi) {
        content.appendChild(createEl("div", "edu-card__achievement", edu.prestasi));
      }

      if (edu.ringkasan) {
        content.appendChild(createEl("p", "edu-card__desc", edu.ringkasan));
      }

      if (Array.isArray(edu.fokusKuliah) && edu.fokusKuliah.length > 0) {
        const tagsWrap = createEl("div", "edu-card__tags");
        edu.fokusKuliah.forEach((topic) => {
          tagsWrap.appendChild(createEl("span", "tag", topic));
        });
        content.appendChild(tagsWrap);
      }

      card.append(top, content);
      list.appendChild(card);
    });
  }

  function renderOrganizations() {
    const list = $("#organization-list");
    if (!list) return;
    list.innerHTML = "";

    const items = Array.isArray(data.organisasi) ? data.organisasi : [];
    items.forEach((org) => {
      const card = createEl("article", "edu-card");

      const top = createEl("div", "edu-card__meta");
      const topLeft = createEl("div", "edu-card__meta-left");
      const iconWrap = createEl("span", "edu-card__icon");
      iconWrap.appendChild(createUsersIcon());
      topLeft.append(iconWrap, createEl("div", "edu-card__period", org.periode));

      const badges = createEl("div", "edu-card__badges");
      if (org.status) badges.appendChild(createEl("span", "project-badge", org.status));
      top.append(topLeft, badges);

      const content = createEl("div", "edu-card__content");
      content.append(
        createEl("h3", "edu-card__campus", org.nama),
        createEl("p", "edu-card__major", org.jabatan)
      );

      if (org.ringkasan) {
        content.appendChild(createEl("p", "edu-card__desc", org.ringkasan));
      }

      if (Array.isArray(org.fokus) && org.fokus.length > 0) {
        const tagsWrap = createEl("div", "edu-card__tags");
        org.fokus.forEach((topic) => {
          tagsWrap.appendChild(createEl("span", "tag", topic));
        });
        content.appendChild(tagsWrap);
      }

      card.append(top, content);
      list.appendChild(card);
    });
  }

  function createAwardIcon() {
    return createSvgIcon(
      [
        { tag: "circle", attrs: { cx: 12, cy: 8, r: 6 } },
        { tag: "path", attrs: { d: "M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" } }
      ],
      17
    );
  }

  function renderCertifications() {
    const grid = $("#certifications-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const list = Array.isArray(data.sertifikasi) ? data.sertifikasi : [];
    const isSingle = list.length === 1;
    grid.classList.toggle("certs-grid--single", isSingle);

    list.forEach((cert) => {
      const isFeatured = isSingle || Boolean(cert.unggulan);
      const card = createEl("article", `cert-card reveal${isFeatured ? " cert-card--featured" : ""}`);

      const media = createEl(
        "div",
        `cert-card__media${cert.gambar ? " cert-card__media--has-img" : ""}`
      );

      if (cert.gambar) {
        const img = createEl("img", "cert-card__img");
        img.src = cert.gambar;
        img.alt = `Sertifikat ${cert.judul}`;
        img.loading = "lazy";
        media.append(img, createEl("span", "cert-card__zoom-hint", "Klik untuk perbesar"));
        media.addEventListener("click", () => openCertModal(cert));
      } else {
        const top = createEl("div", "cert-card__media-top");
        const iconWrap = createEl("span", "cert-card__icon");
        iconWrap.appendChild(createAwardIcon());
        top.append(iconWrap, createEl("span", "cert-card__year", cert.tahun || ""));
        media.append(top, createEl("span", "cert-card__cat", cert.kategori || "Sertifikasi"));
      }

      const body = createEl("div", "cert-card__body");

      if (cert.gambar) {
        const badges = createEl("div", "cert-card__badges");
        if (cert.kategori) badges.appendChild(createEl("span", "project-badge", cert.kategori));
        if (cert.tahun) badges.appendChild(createEl("span", "tag", `Berlaku ${cert.tahun}`));
        body.appendChild(badges);
      }

      body.append(
        createEl("h3", "cert-card__title", cert.judul),
        createEl("p", "cert-card__issuer", cert.penerbit)
      );

      if (cert.tanggalTerbit) {
        const metaRow = createEl("div", "cert-card__meta-row");
        metaRow.appendChild(createEl("span", "", `Terbit: ${cert.tanggalTerbit}`));
        body.appendChild(metaRow);
      }

      if (cert.ringkasan) {
        body.appendChild(createEl("p", "cert-card__desc", cert.ringkasan));
      }

      if (cert.kredensialId) {
        body.appendChild(createEl("p", "cert-card__id", `ID: ${cert.kredensialId}`));
      }

      const foot = createEl("div", "cert-card__foot");
      const detailBtn = createEl(
        "button",
        `btn btn--sm ${cert.gambar ? "btn--primary" : "btn--ghost"}`,
        cert.gambar ? "Lihat Sertifikat Penuh" : "Detail"
      );
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openCertModal(cert));
      foot.appendChild(detailBtn);

      if (cert.urlKredensial && cert.urlKredensial !== "#") {
        const verifyLink = createEl("a", "icon-link");
        verifyLink.href = cert.urlKredensial;
        verifyLink.target = "_blank";
        verifyLink.rel = "noopener noreferrer";
        verifyLink.append(createEl("span", "", "Verifikasi"), createArrowIcon());
        foot.appendChild(verifyLink);
      }

      body.appendChild(foot);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function openCertModal(cert) {
    const modal = $("#project-modal");
    const meta = $("#modal-meta");
    const title = $("#modal-title");
    const body = $("#modal-body");
    const foot = $("#modal-foot");

    lastFocusedElement = document.activeElement;
    meta.textContent = `${cert.tahun || ""} | ${cert.penerbit}`;
    title.textContent = cert.judul;

    body.innerHTML = "";

    if (cert.gambar) {
      const img = createEl("img", "modal-cert-img");
      img.src = cert.gambar;
      img.alt = `Sertifikat ${cert.judul}`;
      body.appendChild(img);
    }

    if (cert.ringkasan) {
      const descSec = createEl("div", "modal-section");
      descSec.append(
        createEl("span", "modal-section__label", "Materi & Kompetensi"),
        createEl("p", "modal-section__text", cert.ringkasan)
      );
      body.appendChild(descSec);
    }

    if (cert.kredensialId) {
      const idSec = createEl("div", "modal-section");
      idSec.append(
        createEl("span", "modal-section__label", "ID Kredensial"),
        createEl("p", "modal-section__text mono", cert.kredensialId)
      );
      body.appendChild(idSec);
    }

    foot.innerHTML = "";
    if (cert.urlKredensial && cert.urlKredensial !== "#") {
      const verifyBtn = createEl("a", "btn btn--sm btn--primary");
      verifyBtn.href = cert.urlKredensial;
      verifyBtn.target = "_blank";
      verifyBtn.rel = "noopener noreferrer";
      verifyBtn.append(createEl("span", "", "Verifikasi Kredensial"), createArrowIcon());
      foot.appendChild(verifyBtn);
    }

    const closeFootBtn = createEl("button", "btn btn--sm btn--secondary", "Tutup");
    closeFootBtn.type = "button";
    closeFootBtn.addEventListener("click", closeProjectModal);
    foot.appendChild(closeFootBtn);

    modal.hidden = false;
    document.body.classList.add("modal-open");
    $("#modal-close").focus();
  }

  function setupProfileTilt() {
    const card = $("#hero-profile-card");
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    card.addEventListener("pointermove", (e) => {
      if (window.innerWidth <= 960) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      const rotateX = ((y / rect.height) - 0.5) * -6;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  }

  function setupNavigation() {
    const toggle = $("#menu-toggle");
    const drawer = $("#mobile-drawer");

    function closeDrawer() {
      drawer.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
      const isOpen = !drawer.hidden;
      drawer.hidden = isOpen;
      toggle.setAttribute("aria-expanded", String(!isOpen));
    });

    $$(".mobile-drawer__link").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) closeDrawer();
    });

    const sections = $$("main section[id]");
    const navLinks = $$(".nav__link");

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.nav === id);
            });
          });
        },
        { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  function setupCopyButtons() {
    const email = data.profil.email;
    const heroBtn = $("#hero-copy-email");
    const heroLabel = $("#hero-copy-label");
    const contactBtn = $("#contact-copy-email");

    heroBtn.addEventListener("click", async () => {
      await copyToClipboard(email, `Email disalin: ${email}`);
      heroLabel.textContent = "Tersalin";
      setTimeout(() => {
        heroLabel.textContent = "Salin Email";
      }, 1800);
    });

    contactBtn.addEventListener("click", async () => {
      await copyToClipboard(email, `Email disalin: ${email}`);
      contactBtn.textContent = "Tersalin";
      setTimeout(() => {
        contactBtn.textContent = "Salin";
      }, 1800);
    });
  }

  function setupContactForm() {
    const form = $("#contact-form");
    const status = $("#form-status");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nama = $("#input-nama").value.trim();
      const email = $("#input-email").value.trim();
      const pesan = $("#input-pesan").value.trim();

      status.className = "form-note";

      if (!nama || !email || !pesan) {
        status.textContent = "Mohon isi nama, email, dan pesan dulu ya.";
        status.classList.add("is-error");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        status.textContent = "Format email sepertinya belum benar.";
        status.classList.add("is-error");
        return;
      }

      const firstName = (data.profil.nama || "Angga").split(" ")[0];
      const subject = encodeURIComponent(`Pesan dari ${nama}`);
      const body = encodeURIComponent(
        `Halo ${firstName},\n\nNama: ${nama}\nEmail: ${email}\n\nPesan:\n${pesan}`
      );

      window.location.href = `mailto:${data.profil.email}?subject=${subject}&body=${body}`;
      status.textContent = "Draft email sudah dibuka di aplikasi emailmu.";
      status.classList.add("is-success");
      showToast("Membuka aplikasi email...");
      form.reset();
    });
  }

  function setupScrollProgress() {
    const bar = $("#scroll-progress");
    if (!bar) return;

    let ticking = false;
    function update() {
      const top = window.scrollY || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? Math.min(Math.max(top / height, 0), 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  function setupReveal() {
    const revealEls = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderProfile();
    renderAboutAndSkills();
    renderProjectFilters();
    renderProjects();
    renderExperience();
    renderEducation();
    renderOrganizations();
    renderCertifications();
    setupProfileTilt();
    setupModalEvents();
    setupNavigation();
    setupCopyButtons();
    setupContactForm();
    setupScrollProgress();
    setupReveal();
  });
})();
