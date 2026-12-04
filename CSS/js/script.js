/* =========================================================
   NextGen Electronics - shared script (js/script.js)
   Every feature only runs if its elements exist on the page.
   ========================================================= */

const RECIPIENT_EMAIL = "NextGenElectronics@gmail.com";
const enc = encodeURIComponent;

/* ---------- Lightbox (about page) ---------- */
function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const captionText = document.getElementById("caption");
    const closeBtn = document.querySelector("#lightbox .close");
    if (!lightbox || !lightboxImg || !captionText || !closeBtn) return;

    const close = () => {
        lightbox.style.display = "none";
        document.body.style.overflow = "";
    };

    document.querySelectorAll(".gallery-img").forEach(img => {
        img.addEventListener("click", () => {
            lightbox.style.display = "block";
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            captionText.textContent = img.alt;
            document.body.style.overflow = "hidden";
        });
    });

    closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", e => { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
}

/* ---------- Search (services page) ---------- */
function initSearch() {
    const searchInput = document.getElementById("searchInput");
    const list = document.getElementById("productList");
    if (!searchInput || !list) return;

    const items = list.querySelectorAll("li");
    const noResults = document.getElementById("noResults");

    searchInput.addEventListener("input", () => {
        const filter = searchInput.value.trim().toLowerCase();
        let visible = 0;
        items.forEach(li => {
            const match = li.textContent.toLowerCase().includes(filter);
            li.classList.toggle("hide", !match);
            if (match) visible++;
        });
        if (noResults) noResults.hidden = visible > 0;
    });
}

/* ---------- Inline validation helpers ---------- */
function showError(field, message) {
    clearError(field);
    field.classList.add("input-error");
    const msg = document.createElement("span");
    msg.className = "error-message";
    msg.id = field.id + "-error";
    msg.textContent = message;
    field.setAttribute("aria-describedby", msg.id);
    field.insertAdjacentElement("afterend", msg);
}

function clearError(field) {
    field.classList.remove("input-error");
    field.removeAttribute("aria-describedby");
    const old = document.getElementById(field.id + "-error");
    if (old) old.remove();
}

const required = (message) => (value) => (value ? "" : message);

const validEmail = (value) => {
    if (!value) return "Please enter your email address.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ? "" : "Please enter a valid email address, e.g. name@example.com.";
};

const validPhone = (value) => {
    if (!value) return "Please enter your phone number.";
    return /^\+?\d{10,13}$/.test(value.replace(/[\s-]/g, ""))
        ? "" : "Please enter a valid phone number (at least 10 digits).";
};

/* ---------- Email composers ---------- */
const composers = {
    mailto: (to, s, b) => `mailto:${enc(to)}?subject=${enc(s)}&body=${enc(b)}`,
    gmail: (to, s, b) => `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(to)}&su=${enc(s)}&body=${enc(b)}`,
    outlook: (to, s, b) => `https://outlook.live.com/owa/?path=/mail/action/compose&to=${enc(to)}&subject=${enc(s)}&body=${enc(b)}`
};

/* ---------- One function that powers all three forms ---------- */
function initEmailForm({ formId, fields, subject, buildBody, successMessage }) {
    const form = document.getElementById(formId);
    const status = document.getElementById("formMessage");
    if (!form || !status) return;

    // Remove an error as soon as the user starts fixing the field
    fields.forEach(({ id }) => {
        document.getElementById(id).addEventListener("input", e => clearError(e.target));
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        status.textContent = "";

        let firstInvalid = null;
        fields.forEach(({ id, check }) => {
            const input = document.getElementById(id);
            const message = check(input.value.trim());
            if (message) {
                showError(input, message);
                if (!firstInvalid) firstInvalid = input;
            } else {
                clearError(input);
            }
        });

        if (firstInvalid) { firstInvalid.focus(); return; }

        const data = {};
        new FormData(form).forEach((value, key) => { data[key] = String(value).trim(); });

        const method = data.sendMethod || "mailto";
        const url = composers[method](RECIPIENT_EMAIL, subject, buildBody(data));

        if (method === "mailto") window.location.href = url;
        else window.open(url, "_blank", "noreferrer");

        status.style.color = "green";
        status.style.fontWeight = "bold";
        status.textContent = successMessage;
        form.reset();
    });
}

/* ---------- Start everything ---------- */
document.addEventListener("DOMContentLoaded", () => {
    initLightbox();
    initSearch();

    initEmailForm({
        formId: "serviceForm",
        fields: [
            { id: "name", check: required("Please enter your name.") },
            { id: "email", check: validEmail },
            { id: "number", check: validPhone },
            { id: "service", check: required("Please choose a service.") }
        ],
        subject: "NextGen Electronics Service Request",
        buildBody: (d) => [
            "Hello,", "",
            "You have received a new service request from your website.", "",
            `Name: ${d.name}`,
            `Email: ${d.email}`,
            `Phone: ${d.number}`,
            `Service one: ${d.service}`,
            `Service two: ${d.service2}`, "",
            "Sent from the NextGen Electronics website."
        ].join("\n"),
        successMessage: "Thank you, we have received your request! We will get back to you soon."
    });

    initEmailForm({
        formId: "enquiryForm",
        fields: [
            { id: "email", check: validEmail },
            { id: "enquiry", check: required("Please type your enquiry.") }
        ],
        subject: "NextGen Electronics Enquiry",
        buildBody: (d) => [
            "Hello,", "",
            "You have received a new enquiry from your website.", "",
            `Email: ${d.email}`,
            `Enquiry: ${d.enquiry}`, "",
            "Sent from the NextGen Electronics website."
        ].join("\n"),
        successMessage: "Thank you for your enquiry! We will get back to you soon."
    });

    initEmailForm({
        formId: "contact-form",
        fields: [
            { id: "name", check: required("Please enter your name.") },
            { id: "email", check: validEmail },
            { id: "message", check: required("Please type your message.") }
        ],
        subject: "NextGen Electronics Contact Form Submission",
        buildBody: (d) => [
            "Hello,", "",
            "You have received a new message from your website contact form.", "",
            `Name: ${d.name}`,
            `Email: ${d.email}`,
            `Message: ${d.message}`, "",
            "Sent from the NextGen Electronics website."
        ].join("\n"),
        successMessage: "Thank you for contacting us! We will get back to you soon."
    });
});