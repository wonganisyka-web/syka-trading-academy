    // Update this WhatsApp number if the academy mentor number changes.
    const MENTOR_WHATSAPP = "265989906743";
    const roadmap = {
      1: { title: "Trading Foundation", free: true },
      2: { title: "Market Structure", preview: true },
      3: { title: "Premium Stage", premium: true },
      4: { title: "Technical Analysis", preview: true },
      5: { title: "Premium Stage", premium: true },
      6: { title: "Premium Stage", premium: true },
      7: { title: "Premium Stage", premium: true },
      8: { title: "Premium Stage", premium: true },
      9: { title: "Premium Stage", premium: true },
      10: { title: "Premium Stage", premium: true },
      11: { title: "Premium Stage", premium: true },
      12: { title: "Premium Stage", premium: true },
      13: { title: "Premium Stage", premium: true },
      14: { title: "Premium Stage", premium: true }
    };

    const modal = document.getElementById("stageModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalText = document.getElementById("modalText");
    const freeLesson = document.getElementById("freeLesson");
    const modalContact = document.getElementById("modalContact");

    document.querySelectorAll(".stage").forEach((button) => {
      button.addEventListener("click", () => {
        const stageNumber = Number(button.dataset.stage);
        const stage = roadmap[stageNumber];
        freeLesson.classList.remove("show");
        modalContact.style.display = "inline-flex";
        if (stage.free) {
          modalTitle.textContent = "01. Trading Foundation";
          modalText.textContent = "Welcome to the free first stage of Syka Trading Academy. Begin your trading education here.";
          freeLesson.classList.add("show");
          modalContact.style.display = "none";
        } else if (stage.preview) {
          modalTitle.textContent = String(stageNumber).padStart(2, "0") + ". " + stage.title;
          modalText.textContent = "This topic is visible as part of the roadmap, but its lessons are currently locked. At this stage, learning is arranged directly with the mentor through WhatsApp.";
          modalContact.href = "https://wa.me/" + MENTOR_WHATSAPP + "?text=" + encodeURIComponent("Hello Syka Trading Academy. I would like to ask about Stage " + stageNumber + ": " + stage.title + ".");
        } else {
          modalTitle.textContent = "Premium learning";
          modalText.textContent = "This stage is reserved for premium learners. The full topic and lessons will be added to the website as the academy grows. For current mentor-guided learning and manual payment information, please contact the mentor on WhatsApp.";
          modalContact.href = "https://wa.me/" + MENTOR_WHATSAPP + "?text=" + encodeURIComponent("Hello Syka Trading Academy. I would like information about premium learning.");
        }
        modal.classList.add("open");
      });
    });

    function closeModal() { modal.classList.remove("open"); }
    document.getElementById("closeModal").addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      navLinks.classList.remove("show"); menuBtn.setAttribute("aria-expanded", "false");
    }));
    document.getElementById("year").textContent = "2026/2027";