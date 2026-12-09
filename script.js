
// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(
    ".about-content,.education-card, .skill-category, .project-card, .contact-content"
);

// Check browser support
if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                // Stop observing after the element becomes visible
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    // Observe all selected elements
    revealElements.forEach((element) => {

        element.classList.add("reveal");

        observer.observe(element);

    });

} else {

    // Show everything if IntersectionObserver is unsupported
    revealElements.forEach((element) => {
        element.classList.add("show");
    });

}


// =========================
// HERO ROLE TEXT ANIMATION
// =========================

const roleElement = document.getElementById("changing-role");

const roles = [
    "MERN Developer",
    "Frontend Developer",
    "Full Stack Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function changeRole() {

    const currentRole = roles[roleIndex];

    if (!deleting) {
        roleElement.textContent = currentRole.substring(0, characterIndex + 1);
        characterIndex++;

        if (characterIndex === currentRole.length) {
            deleting = true;
            setTimeout(changeRole, 1500);
            return;
        }

    } else {
        roleElement.textContent = currentRole.substring(0, characterIndex - 1);
        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(changeRole, deleting ? 60 : 100);
}

if (roleElement) {
    changeRole();
}

