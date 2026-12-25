/**
 * Talem Junior School site scripts.
 *
 * Each feature checks that its HTML exists before running.
 * That way the same file can be used on every page.
 *
 * Law of Validation: if an element or data list is missing, stop that feature.
 */

(function () {
  "use strict";

  const data = window.TALEM_DATA || {};
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /**
   * Escape text before putting it into HTML.
   * This keeps captions from breaking the page if they contain < or &.
   */
  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initHeader() {
    const header = document.getElementById("siteHeader");
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("siteNav");

    if (header) {
      const onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  function initReveal() {
    const sections = document.querySelectorAll(".reveal");

    if (!sections.length) {
      return;
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      sections.forEach(function (section) {
        section.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      // A tall gallery can fill more than the screen. A high threshold
      // would then never fire, and the photos would stay hidden.
      { threshold: 0 },
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /**
   * Turn a slide title into safe HTML.
   * A newline in the data becomes a line break.
   * If there are two lines, the first line is wrapped so CSS can style it
   * separately. Example: "Welcome to" can use Lobster, while
   * "Talem Junior School" keeps the normal heading font.
   */
  function renderSlideTitle(title) {
    const safe = escapeHtml(title);
    const lines = safe.split("\n");

    if (lines.length < 2) {
      return safe;
    }

    return (
      '<span class="hero-slide__title-lead">' +
      lines[0] +
      "</span><br>" +
      lines.slice(1).join("<br>")
    );
  }

  function initSlider() {
    const slider = document.getElementById("heroSlider");
    const track = document.getElementById("heroTrack");
    const dotsWrap = document.getElementById("heroDots");
    const prev = document.getElementById("heroPrev");
    const next = document.getElementById("heroNext");
    const slidesData = Array.isArray(data.slides) ? data.slides : [];

    if (!slider || !track || !dotsWrap || !slidesData.length) {
      return;
    }

    track.innerHTML = slidesData
      .map(function (slide, index) {
        return (
          '<article class="hero-slide' +
          (index === 0 ? " is-active" : "") +
          '" data-index="' +
          index +
          '">' +
          '<img src="' +
          escapeHtml(encodePath(slide.image)) +
          '" alt="' +
          escapeHtml(slide.alt) +
          '"' +
          // The first slide is on screen straight away. Later slides can wait.
          (index === 0
            ? ' fetchpriority="high"'
            : ' loading="lazy"') +
          ' decoding="async" />' +
          '<div class="hero-slide__overlay"></div>' +
          '<div class="hero-slide__content">' +
          '<p class="eyebrow eyebrow--light">' +
          escapeHtml(slide.eyebrow) +
          "</p>" +
          "<h1>" +
          renderSlideTitle(slide.title) +
          "</h1>" +
          "<p>" +
          escapeHtml(slide.text) +
          "</p>" +
          '<a class="button" href="contact.html">Enquire about enrolment</a>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    dotsWrap.innerHTML = slidesData
      .map(function (_, index) {
        return (
          '<button class="hero-slider__dot' +
          (index === 0 ? " is-active" : "") +
          '" type="button" data-index="' +
          index +
          '" aria-label="Go to slide ' +
          (index + 1) +
          '"></button>'
        );
      })
      .join("");

    const slides = track.querySelectorAll(".hero-slide");
    const dots = dotsWrap.querySelectorAll(".hero-slider__dot");
    let current = 0;
    let timer = null;

    function showSlide(index) {
      current = (index + slides.length) % slides.length;

      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle("is-active", slideIndex === current);
      });

      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === current);
      });
    }

    function startAutoplay() {
      if (reduceMotion || slides.length < 2) {
        return;
      }
      stopAutoplay();
      timer = window.setInterval(function () {
        showSlide(current + 1);
      }, 5500);
    }

    function stopAutoplay() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prev) {
      prev.addEventListener("click", function () {
        showSlide(current - 1);
        startAutoplay();
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        showSlide(current + 1);
        startAutoplay();
      });
    }

    dotsWrap.addEventListener("click", function (event) {
      const button = event.target.closest(".hero-slider__dot");
      if (!button) {
        return;
      }
      showSlide(Number(button.getAttribute("data-index")));
      startAutoplay();
    });

    slider.addEventListener("mouseenter", stopAutoplay);
    slider.addEventListener("mouseleave", startAutoplay);
    startAutoplay();
  }

  /**
   * Encode each part of a path so folder names with spaces still load.
   * Example: "big feast" becomes "big%20feast".
   */
  function encodePath(path) {
    return String(path || "")
      .split("/")
      .map(function (part) {
        return part ? encodeURIComponent(part) : "";
      })
      .join("/");
  }

  function folderPath(folder) {
    return String(folder || "").replace(/\/?$/, "/");
  }

  function isImageFile(fileName) {
    return /\.(jpe?g|png|webp)$/i.test(String(fileName || ""));
  }

  /**
   * Read a date stamp from a photo file name.
   * 20260918_090622.jpg becomes 20260918090622.
   * IMG_20230908_102211 (...).jpg becomes 20230908102211.
   */
  function photoStamp(fileName) {
    const match = String(fileName || "").match(/(?:IMG_)?(\d{8})(?:_(\d{6}))?/);
    if (!match) {
      return "";
    }
    return match[1] + (match[2] || "000000");
  }

  function safeDecode(value) {
    try {
      return decodeURIComponent(value);
    } catch (error) {
      return value;
    }
  }

  function latestPhotoStamp(images) {
    return (images || []).reduce(function (latest, path) {
      const fileName = safeDecode(String(path).split("/").pop() || "");
      const stamp = photoStamp(fileName);
      return stamp > latest ? stamp : latest;
    }, "");
  }

  function fallbackImages(eventItem) {
    const folder = folderPath(eventItem && eventItem.folder);
    const files = Array.isArray(eventItem && eventItem.images)
      ? eventItem.images
      : [];

    return files.filter(isImageFile).map(function (fileName) {
      return folder + fileName;
    });
  }

  /**
   * Ask the local server for every image in an event folder.
   * If the folder listing cannot be read, use the fallback names in data.js.
   */
  async function listFolderImages(eventItem) {
    const folder = folderPath(eventItem && eventItem.folder);
    const fallback = fallbackImages(eventItem);

    if (!eventItem || !eventItem.folder) {
      return fallback;
    }

    try {
      const response = await fetch(encodePath(folder));
      if (!response.ok) {
        return fallback;
      }

      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const found = [];

      doc.querySelectorAll("a").forEach(function (link) {
        const href = link.getAttribute("href") || "";
        if (!href || href === "../" || href.slice(-1) === "/") {
          return;
        }

        let fileName = href.split("?")[0];
        try {
          fileName = decodeURIComponent(fileName);
        } catch (error) {
          // Keep the original name if decoding fails.
        }

        fileName = fileName.split("/").pop();
        if (isImageFile(fileName)) {
          found.push(folder + fileName);
        }
      });

      return found.length ? found : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function eventCard(eventItem, images, cardIndex) {
    const photos = Array.isArray(images) ? images : [];
    const slideshowId = "eventSlideshow" + cardIndex;
    const slides = photos
      .map(function (image, index) {
        return (
          '<figure class="event-slideshow__slide' +
          (index === 0 ? " is-active" : "") +
          '">' +
          '<img src="' +
          escapeHtml(encodePath(image)) +
          '" alt="' +
          escapeHtml(eventItem.title) +
          " photo " +
          (index + 1) +
          '"' +
          // Only the first photo of each event card needs to load immediately.
          (index === 0 ? "" : ' loading="lazy"') +
          ' decoding="async" />' +
          "</figure>"
        );
      })
      .join("");

    const controls =
      photos.length > 1
        ? '<button class="event-slideshow__arrow event-slideshow__arrow--prev" type="button" aria-label="Previous photo">‹</button>' +
          '<button class="event-slideshow__arrow event-slideshow__arrow--next" type="button" aria-label="Next photo">›</button>' +
          '<div class="event-slideshow__dots">' +
          photos
            .map(function (_, index) {
              return (
                '<button class="event-slideshow__dot' +
                (index === 0 ? " is-active" : "") +
                '" type="button" data-index="' +
                index +
                '" aria-label="Show photo ' +
                (index + 1) +
                '"></button>'
              );
            })
            .join("") +
          "</div>"
        : "";

    return (
      '<article class="card card--event-large">' +
      '<div class="event-slideshow" id="' +
      slideshowId +
      '">' +
      (slides ||
        '<p class="empty-note">Photos for this event will appear here.</p>') +
      controls +
      "</div>" +
      '<div class="card__body">' +
      '<p class="card__meta">' +
      escapeHtml(eventItem.month) +
      "</p>" +
      "<h3>" +
      escapeHtml(eventItem.title) +
      "</h3>" +
      "<p>" +
      escapeHtml(eventItem.description) +
      "</p>" +
      "</div>" +
      "</article>"
    );
  }

  function initEventSlideshow(slideshow) {
    if (!slideshow) {
      return;
    }

    const slides = slideshow.querySelectorAll(".event-slideshow__slide");
    const dots = slideshow.querySelectorAll(".event-slideshow__dot");
    const prev = slideshow.querySelector(".event-slideshow__arrow--prev");
    const next = slideshow.querySelector(".event-slideshow__arrow--next");
    let current = 0;
    let timer = null;

    function showSlide(index) {
      current = (index + slides.length) % slides.length;

      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle("is-active", slideIndex === current);
      });

      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === current);
      });
    }

    function startAutoplay() {
      if (reduceMotion) {
        return;
      }
      stopAutoplay();
      timer = window.setInterval(function () {
        showSlide(current + 1);
      }, 4500);
    }

    function stopAutoplay() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prev) {
      prev.addEventListener("click", function () {
        showSlide(current - 1);
        startAutoplay();
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        showSlide(current + 1);
        startAutoplay();
      });
    }

    slideshow.addEventListener("click", function (event) {
      const button = event.target.closest(".event-slideshow__dot");
      if (!button) {
        return;
      }
      showSlide(Number(button.getAttribute("data-index")));
      startAutoplay();
    });

    slideshow.addEventListener("mouseenter", stopAutoplay);
    slideshow.addEventListener("mouseleave", startAutoplay);

    if (slides.length > 1) {
      startAutoplay();
    }
  }

  function initEventLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    if (!lightbox || !lightboxImage || !lightboxCaption) {
      return;
    }

    function openEventPhoto(image) {
      if (!image) {
        return;
      }

      const card = image.closest(".card--event-large");
      const title = card && card.querySelector("h3");

      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt || "";
      lightboxCaption.textContent = title ? title.textContent : image.alt || "";
      lightbox.hidden = false;

      if (lightboxClose) {
        lightboxClose.focus();
      }
    }

    function closeLightbox() {
      lightbox.hidden = true;
    }

    document.addEventListener("click", function (event) {
      const image = event.target.closest(".event-slideshow__slide img");
      if (!image) {
        return;
      }
      openEventPhoto(image);
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeLightbox();
      }
    });
  }

  function renderEventList(target, items) {
    if (!target) {
      return;
    }

    if (!items.length) {
      target.innerHTML =
        '<p class="empty-note">Please contact the school for the current term calendar and family dates.</p>';
      return;
    }

    target.innerHTML = items
      .map(function (item, index) {
        return eventCard(item.event, item.images, item.cardIndex || index);
      })
      .join("");

    target.querySelectorAll(".event-slideshow").forEach(initEventSlideshow);
  }

  function packEvent(eventItem, images, cardIndex) {
    return {
      event: eventItem,
      images: images,
      latest: latestPhotoStamp(images),
      cardIndex: cardIndex,
    };
  }

  function loadFallbackEvents() {
    const events = Array.isArray(data.events) ? data.events : [];
    return events.map(function (eventItem, index) {
      return packEvent(eventItem, fallbackImages(eventItem), index);
    });
  }

  async function loadEventsWithImages() {
    const events = Array.isArray(data.events) ? data.events : [];
    const loaded = [];

    for (let index = 0; index < events.length; index += 1) {
      const eventItem = events[index];
      const images = await listFolderImages(eventItem);
      loaded.push(packEvent(eventItem, images, index));
    }

    return loaded;
  }

  function renderLoadedEvents(loaded) {
    const firstTerm = document.getElementById("firstTermEvents");
    const secondTerm = document.getElementById("secondTermEvents");
    const thirdTerm = document.getElementById("thirdTermEvents");
    const throughoutYear = document.getElementById("throughoutYearEvents");
    const homeEvents = document.getElementById("homeEvents");

    function byTerm(termName) {
      return loaded.filter(function (item) {
        return item.event.term === termName;
      });
    }

    renderEventList(firstTerm, byTerm("first"));
    renderEventList(secondTerm, byTerm("second"));
    renderEventList(thirdTerm, byTerm("third"));
    renderEventList(throughoutYear, byTerm("throughout"));

    if (homeEvents) {
      const recent = loaded
        .slice()
        .sort(function (a, b) {
          return String(b.latest).localeCompare(String(a.latest));
        })
        .slice(0, 3);
      renderEventList(homeEvents, recent);
    }
  }

  async function initEvents() {
    const firstTerm = document.getElementById("firstTermEvents");
    const secondTerm = document.getElementById("secondTermEvents");
    const thirdTerm = document.getElementById("thirdTermEvents");
    const throughoutYear = document.getElementById("throughoutYearEvents");
    const homeEvents = document.getElementById("homeEvents");

    if (
      !firstTerm &&
      !secondTerm &&
      !thirdTerm &&
      !throughoutYear &&
      !homeEvents
    ) {
      return;
    }

    // Draw the cards straight away from the photo names in data.js.
    // Folder listing can take a moment, and should not leave the page empty.
    renderLoadedEvents(loadFallbackEvents());

    try {
      const loaded = await loadEventsWithImages();
      renderLoadedEvents(loaded);
    } catch (error) {
      // Keep the fallback cards if folder listing fails.
    }
  }

  /**
   * Read the gallery folder from a photo path.
   * "images/gallery/school trips/airport-visit.jpg" becomes "school trips".
   * That folder name is the gallery filter.
   */
  function galleryFolder(photo) {
    const parts = String((photo && photo.image) || "").split("/");
    if (parts.length >= 4 && parts[0] === "images" && parts[1] === "gallery") {
      return parts[2];
    }
    return "";
  }

  /**
   * Gallery grid photos use a smaller copy so the page can load quickly.
   * "images/gallery/school/school-front.jpg"
   * becomes "images/thumbs/gallery/school/school-front.jpg".
   * The gallery grid then falls back to the full photo if the thumbnail fails.
   */
  function galleryThumb(imagePath) {
    const path = String(imagePath || "");
    const prefix = "images/gallery/";
    if (path.indexOf(prefix) !== 0) {
      return path;
    }
    return "images/thumbs/gallery/" + path.slice(prefix.length);
  }

  function initGallery() {
    const grid = document.getElementById("galleryGrid");
    const filters = document.getElementById("galleryFilters");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");
    const photos = Array.isArray(data.gallery) ? data.gallery : [];
    let visiblePhotos = [];
    let currentIndex = 0;

    if (!grid || !photos.length) {
      return;
    }

    function draw(filterName) {
      visiblePhotos = photos.filter(function (photo) {
        return galleryFolder(photo) === filterName;
      });

      grid.innerHTML = visiblePhotos
        .map(function (photo, index) {
          return (
            '<button class="gallery-item" type="button" data-index="' +
            index +
            '" data-category="' +
            escapeHtml(galleryFolder(photo)) +
            '" aria-label="' +
            escapeHtml(photo.alt) +
            '">' +
            '<img src="' +
            escapeHtml(encodePath(galleryThumb(photo.image))) +
            '" alt="' +
            escapeHtml(photo.alt) +
            '" loading="lazy" decoding="async" />' +
            "</button>"
          );
        })
        .join("");

      grid.querySelectorAll(".gallery-item").forEach(function (button, index) {
        const image = button.querySelector("img");
        const photo = visiblePhotos[index];

        // If a thumbnail is missing, fall back to the full photo.
        if (image && photo) {
          image.addEventListener("error", function () {
            const fullSrc = encodePath(photo.image);
            if (image.getAttribute("src") !== fullSrc) {
              image.src = fullSrc;
            }
          });
        }

        button.addEventListener("click", function () {
          openLightbox(index);
        });
      });
    }

    function showLightboxPhoto(index) {
      if (!lightboxImage || !visiblePhotos.length) {
        return;
      }

      currentIndex = (index + visiblePhotos.length) % visiblePhotos.length;
      const photo = visiblePhotos[currentIndex];
      if (!photo) {
        return;
      }

      lightboxImage.src = encodePath(photo.image);
      lightboxImage.alt = photo.alt || "";
      if (lightbox) {
        lightbox.setAttribute(
          "aria-label",
          photo.alt || "Enlarged gallery photo",
        );
      }

      const showArrows = visiblePhotos.length > 1;
      if (lightboxPrev) {
        lightboxPrev.hidden = !showArrows;
      }
      if (lightboxNext) {
        lightboxNext.hidden = !showArrows;
      }
    }

    function openLightbox(index) {
      if (!lightbox || !lightboxImage || !visiblePhotos.length) {
        return;
      }
      showLightboxPhoto(index);
      lightbox.hidden = false;
      if (lightboxClose) {
        lightboxClose.focus();
      }
    }

    function closeLightbox() {
      if (!lightbox) {
        return;
      }
      lightbox.hidden = true;
    }

    function moveLightbox(step) {
      if (!lightbox || lightbox.hidden || visiblePhotos.length < 2) {
        return;
      }
      showLightboxPhoto(currentIndex + step);
    }

    if (filters) {
      filters.addEventListener("click", function (event) {
        const button = event.target.closest(".filter");
        if (!button) {
          return;
        }

        filters.querySelectorAll(".filter").forEach(function (item) {
          item.classList.toggle("is-active", item === button);
        });

        draw(button.getAttribute("data-filter") || "school");
      });
    }

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", function (event) {
        event.stopPropagation();
        moveLightbox(-1);
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener("click", function (event) {
        event.stopPropagation();
        moveLightbox(1);
      });
    }

    if (lightbox) {
      lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
          closeLightbox();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (!lightbox || lightbox.hidden) {
        return;
      }
      if (event.key === "Escape") {
        closeLightbox();
      }
      if (event.key === "ArrowLeft") {
        moveLightbox(-1);
      }
      if (event.key === "ArrowRight") {
        moveLightbox(1);
      }
    });

    draw("school");
  }

  function setError(fieldId, message) {
    const error = document.getElementById(fieldId + "Error");
    if (error) {
      error.textContent = message;
    }
  }

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const success = document.getElementById("formSuccess");
    const formError = document.getElementById("formError");
    const submitButton = form
      ? form.querySelector('button[type="submit"]')
      : null;

    if (!form) {
      return;
    }

    form.addEventListener("submit", async function (event) {
      event.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const subject = form.subject.value;
      const message = form.message.value.trim();
      let valid = true;

      setError("name", "");
      setError("email", "");
      setError("phone", "");
      setError("subject", "");
      setError("message", "");
      if (success) {
        success.hidden = true;
      }
      if (formError) {
        formError.hidden = true;
      }

      if (name.length < 2) {
        setError("name", "Please enter a name.");
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError("email", "Please enter a valid email address.");
        valid = false;
      }

      if (phone.length < 7) {
        setError("phone", "Please enter a phone number.");
        valid = false;
      }

      if (!subject) {
        setError("subject", "Please choose a subject.");
        valid = false;
      }

      if (message.length < 10) {
        setError("message", "Please write a short message.");
        valid = false;
      }

      if (!valid) {
        return;
      }

      // The browser cannot send email. PHP on the server does that.
      if (submitButton) {
        submitButton.disabled = true;
      }

      try {
        const response = await fetch(form.action || "send-enquiry.php", {
          method: "POST",
          body: new FormData(form),
        });

        let result = null;
        try {
          result = await response.json();
        } catch (parseError) {
          result = null;
        }

        if (!response.ok || !result || result.ok !== true) {
          throw new Error(
            (result && result.error) ||
              "The enquiry could not be sent. Please call or email the school.",
          );
        }

        form.reset();
        if (success) {
          success.hidden = false;
        }
      } catch (error) {
        const fallback =
          "The enquiry could not be sent. Please call or email the school.";
        const rawMessage = error && error.message ? error.message : "";
        const isNetworkFailure =
          !rawMessage ||
          rawMessage === "Failed to fetch" ||
          rawMessage === "Load failed" ||
          rawMessage.indexOf("JSON") !== -1;

        if (formError) {
          formError.textContent = isNetworkFailure ? fallback : rawMessage;
          formError.hidden = false;
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initReveal();
    initSlider();
    initEvents();
    initEventLightbox();
    initGallery();
    initContactForm();
  });
})();
