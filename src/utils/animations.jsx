/**
 * Utility functions for animations
 */

/**
 * Creates a smooth scroll animation to a target element
 * @param {string} targetId - The ID of the element to scroll to
 * @param {number} duration - Duration of the scroll animation in milliseconds
 */
export function smoothScrollTo(targetId, duration = 1000) {
    const target = document.getElementById(targetId);

    if (!target) {
        console.error(`Element with ID '${targetId}' not found.`);
        return;
    }

    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const easeInOutCubic = progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(0, startPosition + distance * easeInOutCubic);

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}

/**
 * Applies a reveal animation to elements as they come into view
 * @param {string} selector - CSS selector for elements to animate
 */
export function setupScrollReveal(selector) {
    const elements = document.querySelectorAll(selector);

    // Add necessary CSS
    const style = document.createElement('style');
    style.innerHTML = `
    .reveal-hidden {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    .reveal-visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
    document.head.appendChild(style);

    // Set initial state
    elements.forEach(element => {
        element.classList.add('reveal-hidden');
    });

    // Create IntersectionObserver
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    // Observe elements
    elements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Creates a particle effect at the specified coordinates
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 * @param {string} color - Particle color
 * @param {number} count - Number of particles
 * @param {HTMLElement} container - Container element
 */
export function createParticles(x, y, color = '#ffde59', count = 20, container = document.body) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');

        // Random size
        const size = Math.random() * 8 + 4;

        // Random direction
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 100 + 50;
        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;

        // Set style
        particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      left: ${x}px;
      top: ${y}px;
      pointer-events: none;
      z-index: 1000;
    `;

        container.appendChild(particle);

        // Animate and remove
        const startTime = performance.now();
        const duration = Math.random() * 500 + 500;

        function animateParticle(timestamp) {
            const elapsed = timestamp - startTime;
            const progress = elapsed / duration;

            if (progress < 1) {
                const currentX = x + vx * progress;
                const currentY = y + vy * progress - 0.5 * 980 * progress * progress; // Add gravity
                const scale = 1 - progress;

                particle.style.transform = `translate(${currentX - x}px, ${currentY - y}px) scale(${scale})`;
                particle.style.opacity = 1 - progress;

                requestAnimationFrame(animateParticle);
            } else {
                particle.remove();
            }
        }

        requestAnimationFrame(animateParticle);
    }
}

/**
 * Creates a wave animation effect on water
 * @param {HTMLElement} waterElement - The water DOM element
 */
export function animateWater(waterElement) {
    // Add wave animation CSS
    const style = document.createElement('style');
    style.innerHTML = `
    @keyframes wave {
      0%, 100% {
        border-top-left-radius: 50% 60%;
        border-top-right-radius: 50% 60%;
      }
      25% {
        border-top-left-radius: 40% 80%;
        border-top-right-radius: 60% 40%;
      }
      50% {
        border-top-left-radius: 50% 50%;
        border-top-right-radius: 50% 50%;
      }
      75% {
        border-top-left-radius: 60% 40%;
        border-top-right-radius: 40% 80%;
      }
    }
    
    .wave-animation {
      animation: wave 8s infinite ease-in-out;
    }
  `;
    document.head.appendChild(style);

    // Apply animation
    waterElement.classList.add('wave-animation');
}