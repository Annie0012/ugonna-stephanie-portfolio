
document.addEventListener("DOMContentLoaded", () => {

    // 1. Header background on scroll
    const header = document.querySelector("header");

    function updateHeader() {
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader);
    updateHeader();


    // 2. Highlight the navigation link for the current section
    const navLinks = document.querySelectorAll(".menu a");

    const sections = document.querySelectorAll(
        "#about, #skills, #projects, #experience, #contact"
    );

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.removeAttribute("aria-current");

                    if (link.getAttribute("href") === `#${entry.target.id}`) {
                        link.setAttribute("aria-current", "page");
                    }
                });
            }
        });
    }, {
        threshold: 0.3
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // 3. Close navigation when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navLinks.forEach(item => {
                item.removeAttribute("aria-current");
            });

            link.setAttribute("aria-current", "page");
        });
    });


    // 4. Automatically update copyright year
    const footerText = document.querySelector("footer p");

    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} Orisakwe Ugonna Stephanie`;
    }

});
