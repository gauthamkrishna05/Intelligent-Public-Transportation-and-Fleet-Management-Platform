/**
 * Intelligent Public Transportation and Fleet Management Platform
 * JavaScript Operations & Interactivity (Vanilla JS)
 */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. Dynamic Year Display in Footer
       -------------------------------------------------------------------------- */
    const currentYearSpan = document.getElementById('currentYear');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

    /* --------------------------------------------------------------------------
       2. Responsive Mobile Navigation Toggle
       -------------------------------------------------------------------------- */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* --------------------------------------------------------------------------
       3. Active Navigation State on Scroll
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-list a[href*='${sectionId}']`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    });

    /* --------------------------------------------------------------------------
       4. Hero Action Buttons Scroll Handlers
       -------------------------------------------------------------------------- */
    const heroFleetBtn = document.getElementById('heroFleetBtn');
    const heroRoutesBtn = document.getElementById('heroRoutesBtn');

    if (heroFleetBtn) {
        heroFleetBtn.addEventListener('click', () => {
            const fleetSection = document.getElementById('fleet');
            if (fleetSection) {
                fleetSection.scrollIntoView({ behavior: 'smooth' });
                alert("Fleet information loaded successfully! Navigating to Fleet Management core.");
            }
        });
    }

    if (heroRoutesBtn) {
        heroRoutesBtn.addEventListener('click', () => {
            const routesSection = document.getElementById('routes');
            if (routesSection) {
                routesSection.scrollIntoView({ behavior: 'smooth' });
                alert("Route schedules loaded successfully! Navigating to Route Management.");
            }
        });
    }

    /* --------------------------------------------------------------------------
       5. Animated Statistics Counters
       -------------------------------------------------------------------------- */
    const counters = document.querySelectorAll('.counter');
    let hasAnimated = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const increment = Math.ceil(target / 40); // 40 steps animation

            const updateCount = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = count;
                    setTimeout(updateCount, 35);
                } else {
                    counter.innerText = target;
                }
            };

            updateCount();
        });
    };

    // Intersection Observer to trigger counter animation on scroll
    const statsSection = document.getElementById('stats-section');
    if (statsSection && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasAnimated) {
                    hasAnimated = true;
                    animateCounters();
                }
            });
        }, { threshold: 0.3 });

        observer.observe(statsSection);
    } else {
        // Fallback for browsers without IntersectionObserver
        animateCounters();
    }

    /* --------------------------------------------------------------------------
       6. Route & Fleet Inspection Interactivity Popups
       -------------------------------------------------------------------------- */
    // Route Table Buttons
    const routeButtons = document.querySelectorAll('.route-info-btn');
    routeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const routeName = e.target.getAttribute('data-route');
            alert(`Fleet information loaded successfully!\n\nDetailed operational status for ${routeName} retrieved from dispatch server.`);
        });
    });

    // Inspect Vehicle Buttons
    const fleetSelectButtons = document.querySelectorAll('.fleet-select-btn');
    fleetSelectButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const fleetCard = e.target.closest('.fleet-card');
            const vehicleId = fleetCard.getAttribute('data-vehicle');
            const route = fleetCard.querySelector('.v-route').textContent;
            const driver = fleetCard.querySelector('.v-driver').textContent;
            const speed = fleetCard.querySelector('.v-speed').textContent;
            const status = fleetCard.querySelector('.vehicle-status').textContent;

            alert(`Fleet Telemetry Loaded!\n\nVehicle ID: ${vehicleId}\nAssigned Route: ${route}\nDriver: ${driver}\nCurrent Speed: ${speed}\nStatus: ${status}`);
        });
    });

    /* --------------------------------------------------------------------------
       7. Simulated Fleet Telemetry Status Update
       -------------------------------------------------------------------------- */
    const simulateUpdateBtn = document.getElementById('simulateUpdateBtn');
    if (simulateUpdateBtn) {
        simulateUpdateBtn.addEventListener('click', () => {
            const speeds = ['45 km/h', '32 km/h', '0 km/h (Depot)', '50 km/h', '18 km/h'];
            const fleetCards = document.querySelectorAll('.fleet-card');

            fleetCards.forEach(card => {
                const speedElement = card.querySelector('.v-speed');
                const timeElement = card.querySelector('.v-time');

                if (speedElement && timeElement) {
                    const randomSpeed = speeds[Math.floor(Math.random() * speeds.length)];
                    speedElement.textContent = randomSpeed;
                    timeElement.textContent = 'Updated just now';
                }
            });

            alert("Telemetry Refresh Complete!\n\nAll 4 active vehicles updated with real-time GPS & speed coordinates.");
        });
    }

    /* --------------------------------------------------------------------------
       8. Contact Form Submission Popup
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('userName').value;
            alert(`Thank you, ${name}!\n\nYour message has been logged in the SmartTransit OS portal. Our fleet operations team will respond promptly.`);
            contactForm.reset();
        });
    }
});
