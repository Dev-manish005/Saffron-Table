/* ==========================================================
   SAFFRON TABLE - FORM VALIDATION
   Used on contact.html for both forms (reservation + message).

   How it works
   1. Every field has a "validator" function (see `validators`).
      It receives the typed value and returns an error message,
      or an empty string when the value is valid.
   2. Fields are checked when the user leaves them (blur), then
      re-checked on every keystroke so errors disappear live.
   3. On submit ALL fields are checked, an error summary is shown,
      and focus moves to the first invalid field.
   4. On success a confirmation panel replaces the form.
   (There is no server, so nothing is actually sent anywhere.)
   ========================================================== */

(function () {
    "use strict";

    /* ------------------------------------------------------
       HELPERS
    ------------------------------------------------------ */
    function pad(n) {
        return n < 10 ? "0" + n : String(n);
    }

    function toDateString(date) {
        return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
    }

    // "2026-12-25" -> local Date object (avoids time-zone shifts)
    function parseDate(value) {
        var parts = value.split("-");
        if (parts.length !== 3) {
            return null;
        }
        var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
        return isNaN(date.getTime()) ? null : date;
    }

    function startOfToday() {
        var now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    }

    // Keeps only the 10 mobile digits: removes spaces, dashes, brackets, +91 and 0
    function cleanPhone(value) {
        var digits = value.replace(/[\s\-()]/g, "");
        if (digits.indexOf("+91") === 0) {
            digits = digits.slice(3);
        } else if (digits.length === 12 && digits.indexOf("91") === 0) {
            digits = digits.slice(2);
        } else if (digits.length === 11 && digits.charAt(0) === "0") {
            digits = digits.slice(1);
        }
        return digits;
    }

    var MAX_DAYS_AHEAD = 90;
    var CLOSED_DAY = 1; // Monday (Sunday = 0)


    /* ------------------------------------------------------
       VALIDATORS - one per field name
    ------------------------------------------------------ */
    var validators = {
        name: function (value) {
            if (value === "") { return "Please enter your name."; }
            if (value.length < 2) { return "Name must contain at least 2 characters."; }
            if (!/^[A-Za-z][A-Za-z\s.'\-]*$/.test(value)) {
                return "Name can only contain letters, spaces, dots, apostrophes and hyphens.";
            }
            return "";
        },

        email: function (value) {
            if (value === "") { return "Please enter your email address."; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
                return "Please enter a valid email address (for example name@example.com).";
            }
            return "";
        },

        phone: function (value) {
            if (value === "") { return "Please enter your phone number."; }
            if (!/^[6-9]\d{9}$/.test(cleanPhone(value))) {
                return "Please enter a valid 10-digit Indian mobile number.";
            }
            return "";
        },

        date: function (value) {
            if (value === "") { return "Please choose a date."; }
            var chosen = parseDate(value);
            if (!chosen) { return "Please enter a valid date."; }

            var today = startOfToday();
            var latest = new Date(today.getFullYear(), today.getMonth(), today.getDate() + MAX_DAYS_AHEAD);

            if (chosen < today) { return "The date cannot be in the past."; }
            if (chosen > latest) { return "Bookings open up to " + MAX_DAYS_AHEAD + " days in advance."; }
            if (chosen.getDay() === CLOSED_DAY) { return "Sorry, we are closed on Mondays. Please pick another day."; }
            return "";
        },

        time: function (value) {
            return value === "" ? "Please choose a time slot." : "";
        },

        guests: function (value) {
            if (value === "") { return "Please enter the number of guests."; }
            var count = Number(value);
            if (!Number.isInteger(count)) { return "Number of guests must be a whole number."; }
            if (count < 1) { return "At least 1 guest is required."; }
            if (count > 12) { return "For groups larger than 12, please contact us directly."; }
            return "";
        },

        notes: function (value) {
            return value.length > 300 ? "Special requests must be 300 characters or fewer." : "";
        },

        subject: function (value) {
            if (value === "") { return "Please enter a subject."; }
            if (value.length < 3) { return "Subject must contain at least 3 characters."; }
            return "";
        },

        message: function (value) {
            if (value === "") { return "Please enter your message."; }
            if (value.length < 10) { return "Message must contain at least 10 characters."; }
            if (value.length > 500) { return "Message must be 500 characters or fewer."; }
            return "";
        }
    };


    /* ------------------------------------------------------
       SHOW / CLEAR ERRORS
    ------------------------------------------------------ */
    function validateField(field) {
        var check = validators[field.name];
        if (!check) { return true; }

        var message = check(field.value.trim());
        var errorBox = document.getElementById(field.id + "-error");
        var isOptionalAndEmpty = field.value.trim() === "" && !field.required;

        field.classList.toggle("is-invalid", message !== "");
        field.classList.toggle("is-valid", message === "" && !isOptionalAndEmpty);
        field.setAttribute("aria-invalid", String(message !== ""));

        if (errorBox) {
            errorBox.textContent = message;
        }
        return message === "";
    }

    function clearForm(form) {
        form.reset();
        form.querySelectorAll("input, select, textarea").forEach(function (field) {
            field.classList.remove("is-invalid", "is-valid");
            field.removeAttribute("aria-invalid");
            delete field.dataset.touched;
        });
        form.querySelectorAll(".error-message").forEach(function (box) {
            box.textContent = "";
        });
        form.querySelectorAll("[data-counter]").forEach(updateCounter);
    }


    /* ------------------------------------------------------
       CHARACTER COUNTER (textareas)
    ------------------------------------------------------ */
    function updateCounter(field) {
        var counter = document.getElementById(field.id + "-count");
        if (counter) {
            counter.textContent = field.value.length + " / " + field.dataset.counter + " characters";
        }
    }


    /* ------------------------------------------------------
       SUCCESS PANEL
    ------------------------------------------------------ */
    function formatDate(value) {
        var date = parseDate(value);
        return date
            ? date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
            : value;
    }

    function showSuccess(form) {
        var panel = document.getElementById(form.dataset.success);
        if (!panel) { return; }

        // Fill the summary with the submitted values (textContent = safe from HTML injection)
        panel.querySelectorAll("[data-fill]").forEach(function (slot) {
            var field = form.elements[slot.dataset.fill];
            if (!field) { return; }

            var text = field.value.trim();
            if (field.name === "date") { text = formatDate(text); }
            if (field.tagName === "SELECT") { text = field.options[field.selectedIndex].text; }
            if (field.name === "guests") { text = text + (Number(text) === 1 ? " guest" : " guests"); }
            slot.textContent = text || "None";
        });

        form.hidden = true;
        panel.hidden = false;
        panel.focus();
        panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }


    /* ------------------------------------------------------
       WIRE UP EVERY <form data-validate>
    ------------------------------------------------------ */
    document.querySelectorAll("form[data-validate]").forEach(function (form) {
        var summary = form.querySelector(".form-summary");
        var fields = Array.prototype.filter.call(form.elements, function (field) {
            return validators[field.name];
        });

        // Date picker: only allow today ... today + 90 days
        form.querySelectorAll('input[type="date"]').forEach(function (input) {
            var today = startOfToday();
            input.min = toDateString(today);
            input.max = toDateString(new Date(today.getFullYear(), today.getMonth(), today.getDate() + MAX_DAYS_AHEAD));
        });

        fields.forEach(function (field) {
            // First check when the user leaves the field...
            field.addEventListener("blur", function () {
                field.dataset.touched = "true";
                validateField(field);
            });

            // ...then give live feedback while typing / changing
            var liveEvent = field.tagName === "SELECT" ? "change" : "input";
            field.addEventListener(liveEvent, function () {
                if (field.dataset.touched === "true") {
                    validateField(field);
                }
                if (field.dataset.counter) {
                    updateCounter(field);
                }
            });
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            var firstInvalid = null;
            var invalidCount = 0;

            fields.forEach(function (field) {
                field.dataset.touched = "true";
                if (!validateField(field)) {
                    invalidCount += 1;
                    if (!firstInvalid) { firstInvalid = field; }
                }
            });

            if (invalidCount > 0) {
                if (summary) {
                    summary.textContent = "Please fix the " + invalidCount +
                        (invalidCount === 1 ? " highlighted field" : " highlighted fields") + " and try again.";
                    summary.hidden = false;
                }
                firstInvalid.focus();
                return;
            }

            if (summary) {
                summary.hidden = true;
                summary.textContent = "";
            }
            showSuccess(form);
            clearForm(form);
        });

        // "Make another request" buttons inside the success panel
        var panel = document.getElementById(form.dataset.success);
        if (panel) {
            var againButton = panel.querySelector("[data-reset-form]");
            if (againButton) {
                againButton.addEventListener("click", function () {
                    panel.hidden = true;
                    form.hidden = false;
                    var first = form.querySelector("input, select, textarea");
                    if (first) { first.focus(); }
                });
            }
        }

        form.querySelectorAll("[data-counter]").forEach(updateCounter);
    });
})();
