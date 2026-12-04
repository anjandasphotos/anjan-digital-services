/* ==========================================
   Anjan Digital Services
   Main JavaScript (v3 - Cleaned & Fixed)
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       Scroll Reveal
    ========================== */
    const revealElements = document.querySelectorAll(
        ".service-card, .process-card, .testimonial-card, .contact-card, .notice-box, .reveal"
    );

    function revealOnScroll() {
        revealElements.forEach(el => {
            const top = el.getBoundingClientRect().top;
            if (top < window.innerHeight - 100) {
                el.classList.add("active");
            }
        });
    }

    if (revealElements.length) {
        window.addEventListener("scroll", revealOnScroll, { passive: true });
        revealOnScroll();
    }

    /* ==========================
       FAQ Accordion
    ========================== */
    document.querySelectorAll(".faq-question").forEach(button => {
        button.addEventListener("click", () => {
            const answer = button.nextElementSibling;
            if (!answer) return;

            document.querySelectorAll(".faq-answer").forEach(item => {
                if (item !== answer) {
                    item.style.display = "none";
                }
            });

            answer.style.display =
                answer.style.display === "block" ? "none" : "block";
        });
    });

    /* ==========================
       Mobile Menu
    ========================== */
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar") || document.getElementById("mainNav");

    if (menuToggle && navbar) {
        const closeMenu = () => {
            navbar.classList.remove("active");
            document.body.classList.remove("menu-open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        };

        menuToggle.addEventListener("click", () => {
            const isOpen = navbar.classList.toggle("active");
            document.body.classList.toggle("menu-open", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        });

        navbar.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", e => {
            if (e.key === "Escape" && navbar.classList.contains("active")) {
                closeMenu();
            }
        });
    }

    /* ==========================
       English / Bengali Toggle
    ========================== */
    const languageToggle = document.getElementById("languageToggle");

    if (languageToggle) {
        const translatableElements = document.querySelectorAll("[data-en][data-bn]");
        const languageStorageKey = "ads-language";
        let isBengali = false;

        try {
            isBengali = localStorage.getItem(languageStorageKey) === "bn";
        } catch {
            isBengali = false;
        }

        function applyLanguage() {
            document.documentElement.lang = isBengali ? "bn" : "en";

            translatableElements.forEach(element => {
                element.textContent = isBengali ? element.dataset.bn : element.dataset.en;
            });

            languageToggle.textContent = isBengali ? "English" : "বাংলা";
            const nextLanguage = isBengali ? "English" : "Bengali";
            languageToggle.setAttribute("aria-label", `Switch translated labels to ${nextLanguage}`);
            languageToggle.title = `Switch translated labels to ${nextLanguage}`;
        }

        applyLanguage();
        languageToggle.addEventListener("click", () => {
            isBengali = !isBengali;
            applyLanguage();

            try {
                localStorage.setItem(languageStorageKey, isBengali ? "bn" : "en");
            } catch {
                // Language switching still works for the current page when storage is unavailable.
            }
        });
    }

    /* ==========================
       Sticky Header
    ========================== */
    const header = document.querySelector("header");

    function updateHeader() {
        if (!header) return;
        header.classList.toggle("scrolled", window.scrollY > 60);
    }

    if (header) {
        window.addEventListener("scroll", updateHeader, { passive: true });
        updateHeader();
    }

    /* ==========================
       Scroll Progress Bar
    ========================== */
    const progressBar = document.getElementById("progress-bar");

    if (progressBar) {
        window.addEventListener("scroll", () => {
            const scrollTop = window.scrollY;
            const pageHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;
            if (pageHeight > 0) {
                progressBar.style.width = ((scrollTop / pageHeight) * 100) + "%";
            }
        }, { passive: true });
    }

    /* ==========================
       Mouse Glow
    ========================== */
    const glow = document.getElementById("mouse-glow");

    if (glow) {
        document.addEventListener("mousemove", e => {
            glow.style.left = e.clientX + "px";
            glow.style.top = e.clientY + "px";
        }, { passive: true });
    }

    /* ==========================
       Download Search
    ========================== */
    const downloadSearch = document.getElementById("downloadSearch");
    const downloadCategory = document.getElementById("downloadCategory");
    const downloadResults = document.getElementById("downloadResults");
    const downloadCards = Array.from(document.querySelectorAll(".download-service-card"));

    if (downloadSearch && downloadCategory && downloadResults && downloadCards.length) {
        const categories = downloadCards.map(card => card.querySelector("h2")?.textContent.trim() || "");
        const totalDownloads = downloadCards.reduce(
            (total, card) => total + card.querySelectorAll(".download-item").length,
            0
        );

        categories.forEach(category => {
            if (!category) return;
            const option = document.createElement("option");
            option.value = category;
            option.textContent = category;
            downloadCategory.append(option);
        });

        function filterDownloads() {
            const query = downloadSearch.value.trim().toLowerCase();
            const selectedCategory = downloadCategory.value;
            let visibleDownloads = 0;

            downloadCards.forEach(card => {
                const heading = card.querySelector("h2")?.textContent.trim() || "";
                const categoryMatches = !selectedCategory || heading === selectedCategory;
                let cardDownloads = 0;

                card.querySelectorAll(".download-item").forEach(item => {
                    const searchableText = `${heading} ${item.textContent}`.toLowerCase();
                    const matches = categoryMatches && searchableText.includes(query);
                    item.hidden = !matches;
                    if (matches) cardDownloads += 1;
                });

                card.hidden = cardDownloads === 0;
                visibleDownloads += cardDownloads;
            });

            downloadResults.textContent = visibleDownloads === 0
                ? "No guides match your search."
                : `Showing ${visibleDownloads} of ${totalDownloads} downloads`;
        }

        downloadSearch.addEventListener("input", filterDownloads);
        downloadCategory.addEventListener("change", filterDownloads);
        filterDownloads();
    }

});
