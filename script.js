/* ==========================================================================
   ForgeFlow Studio — Interactive Portfolio Scripts
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const STUDIO_EMAIL = "veterstar1967@gmail.com";

  // --------------------------------------------------------------------------
  // 1. Mobile Navigation Drawer
  // --------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (hamburgerBtn && mobileDrawer) {
    const toggleDrawer = (forceState) => {
      const isOpen =
        typeof forceState === "boolean"
          ? forceState
          : !mobileDrawer.classList.contains("is-open");

      mobileDrawer.classList.toggle("is-open", isOpen);
      hamburgerBtn.classList.toggle("is-open", isOpen);
      hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    };

    hamburgerBtn.addEventListener("click", () => toggleDrawer());

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(false));
    });
  }

  // --------------------------------------------------------------------------
  // 2. Hero Mini Lead-Gain Preview Widget
  // --------------------------------------------------------------------------
  const trafficSlider = document.getElementById("heroTraffic");
  const cvrSlider = document.getElementById("heroCvr");
  const trafficVal = document.getElementById("heroTrafficVal");
  const cvrVal = document.getElementById("heroCvrVal");
  const currentLeadsEl = document.getElementById("heroCurrentLeads");
  const projectedLeadsEl = document.getElementById("heroProjectedLeads");
  const extraLeadsEl = document.getElementById("heroExtraLeads");

  const updateHeroWidget = () => {
    if (!trafficSlider || !cvrSlider) return;

    const visitors = Number(trafficSlider.value);
    const cvr = Number(cvrSlider.value);

    const currentLeads = Math.round(visitors * (cvr / 100));
    const projectedLeads = Math.round(currentLeads * 2.4);
    const extraLeads = Math.max(1, projectedLeads - currentLeads);

    trafficVal.textContent = visitors.toLocaleString("en-US");
    cvrVal.textContent = `${cvr.toFixed(1)}%`;
    currentLeadsEl.textContent = `${currentLeads.toLocaleString("en-US")} leads/mo`;
    projectedLeadsEl.textContent = `${projectedLeads.toLocaleString("en-US")} leads/mo`;
    extraLeadsEl.textContent = `+${extraLeads.toLocaleString("en-US")}`;
  };

  if (trafficSlider && cvrSlider) {
    trafficSlider.addEventListener("input", updateHeroWidget);
    cvrSlider.addEventListener("input", updateHeroWidget);
    updateHeroWidget();
  }

  // --------------------------------------------------------------------------
  // 3. Showcase Filter Tabs (Smooth Fade/Scale Transition)
  // --------------------------------------------------------------------------
  const filterPills = document.querySelectorAll(".filter-pill");
  const showcaseItems = document.querySelectorAll(".showcase-item");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const targetFilter = pill.dataset.filter;

      filterPills.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });
      pill.classList.add("active");
      pill.setAttribute("aria-selected", "true");

      showcaseItems.forEach((item) => {
        const matches =
          targetFilter === "all" || item.dataset.category === targetFilter;

        if (matches) {
          item.classList.remove("is-hidden");
          requestAnimationFrame(() => {
            item.classList.remove("is-hiding");
          });
        } else {
          item.classList.add("is-hiding");
          setTimeout(() => {
            if (item.classList.contains("is-hiding")) {
              item.classList.add("is-hidden");
            }
          }, 240);
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 4. Video Slot Placeholder Handler
  // --------------------------------------------------------------------------
  const demoVideo = document.getElementById("demoVideo");
  const videoPlaceholder = document.getElementById("videoPlaceholder");
  const videoPlayTrigger = document.getElementById("videoPlayTrigger");

  if (demoVideo && videoPlaceholder) {
    const startVideoPlayback = () => {
      videoPlaceholder.classList.add("is-hidden");
      const playPromise = demoVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          videoPlaceholder.classList.remove("is-hidden");
          showToast("Unable to play assets/demo-video.mp4.");
        });
      }
    };

    demoVideo.addEventListener("play", () => {
      videoPlaceholder.classList.add("is-hidden");
    });

    videoPlaceholder.addEventListener("click", startVideoPlayback);
  }

  // --------------------------------------------------------------------------
  // 5. Toast Notification Helper
  // --------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3200);
  };

  // --------------------------------------------------------------------------
  // 6. Copy Studio Email Button
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
        showToast(`Copied ${STUDIO_EMAIL} to clipboard!`);
      } catch {
        const tempInput = document.createElement("input");
        tempInput.value = STUDIO_EMAIL;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast(`Copied ${STUDIO_EMAIL} to clipboard!`);
      }
    });
  }

  // --------------------------------------------------------------------------
  // 7. Package Selection & Interactive Project Configurator
  // --------------------------------------------------------------------------
  const servicePills = document.querySelectorAll(".service-pill");
  const selectPkgButtons = document.querySelectorAll(".select-pkg-btn");
  const inquiryForm = document.getElementById("inquiryForm");

  const setActiveServicePill = (serviceName) => {
    servicePills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.service === serviceName);
    });
  };

  servicePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pill.classList.toggle("active");
      const anyActive = document.querySelectorAll(".service-pill.active").length > 0;
      if (!anyActive) {
        pill.classList.add("active");
      }
    });
  });

  selectPkgButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pkg = btn.dataset.package;
      setActiveServicePill(pkg);
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      showToast(`Selected: ${pkg}`);
    });
  });

  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const selectedServices = Array.from(
        document.querySelectorAll(".service-pill.active")
      ).map((p) => p.dataset.service);

      const clientName = document.getElementById("clientName").value.trim();
      const clientNiche = document.getElementById("clientNiche").value.trim();
      const clientGoal = document.getElementById("clientGoal").value.trim();

      const subject = encodeURIComponent(
        `[ForgeFlow Studio Inquiry] ${clientNiche || "New Project"} — ${selectedServices[0] || "Custom Asset"}`
      );

      const bodyLines = [
        `Hi ForgeFlow Studio,`,
        ``,
        `Name: ${clientName}`,
        `Industry / Niche: ${clientNiche}`,
        `Selected Service(s): ${selectedServices.join(", ")}`,
        ``,
        `Project Goal & Details:`,
        `${clientGoal}`,
        ``,
        `Looking forward to your reply!`
      ];

      const mailtoUrl = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${encodeURIComponent(
        bodyLines.join("\n")
      )}`;

      window.location.href = mailtoUrl;
      showToast("Opening your email client with formatted inquiry...");
    });
  }
});
