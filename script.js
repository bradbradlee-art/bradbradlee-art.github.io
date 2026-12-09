/* =========================================================
   B+ FACTORY — script.js
   헤더 / 모바일 메뉴 / 스크롤 등장 / 문의 폼 / 유튜브 임베드
   ========================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. 헤더 배경 ---------- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-solid", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 2. 모바일 메뉴 ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "메뉴 열기");
    document.body.style.overflow = "";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      document.body.style.overflow = open ? "hidden" : "";
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---------- 3. 스크롤 등장 ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = Number(el.dataset.delay || 0);
        window.setTimeout(function () { el.classList.add("is-in"); }, delay);
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    revealItems.forEach(function (el, i) {
      // 같은 그리드 안의 카드는 살짝 시차를 준다
      if (!el.dataset.delay && el.parentElement) {
        var siblings = Array.prototype.filter.call(
          el.parentElement.children,
          function (c) { return c.classList && c.classList.contains("reveal"); }
        );
        var idx = siblings.indexOf(el);
        if (siblings.length > 1 && idx > 0) el.dataset.delay = String(Math.min(idx * 90, 360));
      }
      io.observe(el);
    });
  }

  /* ---------- 4. 연도 ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- 5. 문의 폼 (메일 앱으로 전달) ---------- */
  var form = document.getElementById("inquiryForm");
  var status = document.getElementById("formStatus");
  var MAIL = "bplus24@naver.com";

  function setStatus(msg, isError) {
    if (!status) return;
    status.textContent = msg;
    status.classList.toggle("is-error", !!isError);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = form.querySelector("#name");
      var reply = form.querySelector("#reply");
      var message = form.querySelector("#message");
      var kind = form.querySelector("#kind");

      if (!name.value.trim()) {
        setStatus("성함 또는 기관명을 입력해 주세요.", true);
        name.focus();
        return;
      }
      if (!reply.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply.value.trim())) {
        setStatus("회신 받을 이메일 주소를 확인해 주세요.", true);
        reply.focus();
        return;
      }
      if (!message.value.trim()) {
        setStatus("문의 내용을 입력해 주세요.", true);
        message.focus();
        return;
      }

      var subject = "[제작 문의] " + (kind ? kind.value : "영상 제작") + " — " + name.value.trim();
      var body = [
        "성함/기관명: " + name.value.trim(),
        "회신 이메일: " + reply.value.trim(),
        "제작 분야: " + (kind ? kind.value : ""),
        "",
        "문의 내용:",
        message.value.trim(),
        "",
        "—",
        "비플러스팩토리 홈페이지 문의 양식에서 보냈습니다."
      ].join("\n");

      var href = "mailto:" + MAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      setStatus("메일 앱을 엽니다. 내용을 확인한 뒤 전송해 주세요.");
      window.location.href = href;
    });
  }

  /* ---------- 6. 추천 영상 클릭 시 유튜브 임베드 ---------- */
  var media = document.getElementById("featureMedia");
  var playBtn = document.getElementById("featurePlay");

  if (media && playBtn) {
    var videoId = media.getAttribute("data-video");
    playBtn.addEventListener("click", function () {
      if (!videoId) return;
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + videoId +
        "?autoplay=1&rel=0&modestbranding=1";
      iframe.title = "웹드라마 나는 미래를 보았다 EP.1";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      media.innerHTML = "";
      media.appendChild(iframe);
    });
  }

  /* ---------- 7. 대표진 프로필 접기/펼치기 ---------- */
  document.querySelectorAll(".team-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".team-card");
      if (!card) return;

      var open = !card.classList.contains("is-open");
      card.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");

      var label = btn.querySelector(".tt-label");
      if (label) label.textContent = open ? "이력 접기" : "주요 이력 보기";
    });
  });
})();
