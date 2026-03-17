/**
 * Personal Portfolio Scripts
 * Well-commented code to assist future and junior developers in making updates.
 */

document.addEventListener("DOMContentLoaded", () => {

    /**
     * 1. Scroll Reveal Animation Setup
     * Uses the modern IntersectionObserver API to efficiently track elements scrolling into view.
     */
    const reveals = document.querySelectorAll(".reveal");

    // Options for the Intersection Observer
    const revealOptions = {
        threshold: 0.15, // Fire when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before the element fully comes into the viewport
    };

    // Callback function when an element intersects our thresholds
    const revealOnScroll = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return; // Do nothing if not visible
            } else {
                // Add the 'active' class to start the CSS transition animation
                entry.target.classList.add("active");

                // Stop observing the element once it has been revealed once
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Apply the observer to all elements with the '.reveal' class
    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });


    /**
     * 2. Smooth Scrolling for Navigation Links
     * Safely hijacks the default anchor link behavior inside the page.
     */
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            // Check to ensure an actual anchor exists
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Smooth scroll natively without jQuery
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    /**
     * 3. Interactive Background Blob Parallax 
     * Adds a subtle dynamic feel by subtly moving the background gradients with mouse movement.
     */
    const heroSection = document.querySelector('.hero');
    const blobs = document.querySelectorAll('.blob');

    if (heroSection && blobs.length > 0) {
        // Only run listener inside the hero section for better performance
        heroSection.addEventListener('mousemove', (e) => {
            // Get position relative to screen size to calculate an offset
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;

            // Move blob 1 slightly inverted to cursor
            if (blobs[0]) {
                blobs[0].style.transform = `translate(${x * -40}px, ${y * -40}px)`;
            }

            // Move blob 2 with cursor but slightly slower/faster
            if (blobs[1]) {
                blobs[1].style.transform = `translate(${x * 40}px, ${y * 40}px)`;
            }
        });
    }
});
