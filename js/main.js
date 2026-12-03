/* ==========================================================
   SAFFRON TABLE - MAIN JAVASCRIPT
   Handles: mobile navigation, menu category filter, footer year
   (Form validation lives in validation.js)
   ========================================================== */

(function () {
    "use strict";

    /* ------------------------------------------------------
       1. MOBILE NAVIGATION (hamburger menu)
    ------------------------------------------------------ */
    var navToggle = document.getElementById("navToggle");
    var primaryNav = document.getElementById("primaryNav");

    function setNavOpen(isOpen) {
        primaryNav.classList.toggle("is-open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
    }

    if (navToggle && primaryNav) {
        navToggle.addEventListener("click", function () {
            var isOpen = navToggle.getAttribute("aria-expanded") === "true";
            setNavOpen(!isOpen);
        });

        // Close the menu when a link is chosen
        primaryNav.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                setNavOpen(false);
            }
        });

        // Close with the Escape key and return focus to the button
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
                setNavOpen(false);
                navToggle.focus();
            }
        });

        // Reset when the window becomes wide enough for the desktop nav
        window.addEventListener("resize", function () {
            if (window.innerWidth >= 900) {
                setNavOpen(false);
            }
        });
    }


    /* ------------------------------------------------------
       2. MENU CATEGORY FILTER (menu.html)
    ------------------------------------------------------ */
    var filterButtons = document.querySelectorAll(".filter-btn");
    var menuItems = document.querySelectorAll(".menu-item");
    var menuCount = document.getElementById("menuCount");

    function applyFilter(category) {
        var visible = 0;

        menuItems.forEach(function (item) {
            var show = category === "all" || item.dataset.category === category;
            item.hidden = !show;
            if (show) {
                visible += 1;
            }
        });

        filterButtons.forEach(function (button) {
            button.setAttribute("aria-pressed", String(button.dataset.filter === category));
        });

        if (menuCount) {
            // aria-live region: screen readers announce the new count
            menuCount.textContent = "Showing " + visible + (visible === 1 ? " dish" : " dishes");
        }
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            applyFilter(button.dataset.filter);
        });
    });


    /* ------------------------------------------------------
       3. FOOTER YEAR
    ------------------------------------------------------ */
    var yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
})();
