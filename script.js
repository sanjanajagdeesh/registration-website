
// ===== HOME PAGE SCROLL ANIMATION =====

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.08
    });

    revealElements.forEach(function(element) {
        observer.observe(element);
    });

} else {

    revealElements.forEach(function(element) {
        element.classList.add("show");
    });

}


// ===== EVENT DETAILS POPUP =====

function showEvent(title, date, venue, description, highlights) {

    document.getElementById("modalTitle").textContent = title;

    document.getElementById("modalDate").textContent = date;

    document.getElementById("modalVenue").textContent = venue;

    document.getElementById("modalDescription").textContent = description;

    document.getElementById("modalHighlights").textContent = highlights;

    document.getElementById("eventModal").style.display = "flex";

    const registerButton = document.getElementById("modalRegister");

    if (registerButton) {

        registerButton.href =
            "registration.html?event=" + encodeURIComponent(title);

    }

}


// ===== CLICK EVENT CARDS =====

document.querySelectorAll(".event-card").forEach(function(card) {

    card.addEventListener("click", function() {

        showEvent(
            card.dataset.title,
            card.dataset.date,
            card.dataset.venue,
            card.dataset.description,
            card.dataset.highlights
        );

    });

});


// ===== CLOSE POPUP =====

function closeModal() {

    const modal = document.getElementById("eventModal");

    if (modal) {
        modal.style.display = "none";
    }

}

window.addEventListener("click", function(event) {

    const modal = document.getElementById("eventModal");

    if (modal && event.target === modal) {
        closeModal();
    }

});

window.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});


// ===== REGISTRATION FORM =====

const registrationForm =
    document.getElementById("registrationForm");

if (registrationForm) {

    const params = new URLSearchParams(window.location.search);

    const eventName = params.get("event");

    const eventSelect =
        document.getElementById("selectedEvent");

    if (eventName && eventSelect) {

        const matchingOption = Array.from(eventSelect.options)
            .find(option => option.value === eventName ||
                            option.textContent === eventName);

        if (matchingOption) {
            eventSelect.value = matchingOption.value;
        }

    }

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your demo registration has been submitted.");

        registrationForm.reset();

    });

}


// ===== CONTACT FORM =====

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you for contacting EventSphere!");

        contactForm.reset();

    });

}
