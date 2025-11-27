/**
 * Creates a capybara character DOM element
 * @returns {HTMLElement} The capybara DOM element
 */
export function createCapybara() {
    // Create main capybara container
    const capybara = document.createElement('div');
    capybara.className = 'capybara walking';
    capybara.id = 'capybara';

    // Create capybara body
    const body = document.createElement('div');
    body.className = 'capybara-body';

    // Create legs
    const legFrontLeft = document.createElement('div');
    legFrontLeft.className = 'capybara-leg leg-front-left';

    const legFrontRight = document.createElement('div');
    legFrontRight.className = 'capybara-leg leg-front-right';

    const legBackLeft = document.createElement('div');
    legBackLeft.className = 'capybara-leg leg-back-left';

    const legBackRight = document.createElement('div');
    legBackRight.className = 'capybara-leg leg-back-right';

    // Append legs to body
    body.appendChild(legFrontLeft);
    body.appendChild(legFrontRight);
    body.appendChild(legBackLeft);
    body.appendChild(legBackRight);

    // Create head
    const head = document.createElement('div');
    head.className = 'capybara-head';

    // Create ears
    const earLeft = document.createElement('div');
    earLeft.className = 'capybara-ear ear-left';

    const earRight = document.createElement('div');
    earRight.className = 'capybara-ear ear-right';

    // Create eyes
    const eyeLeft = document.createElement('div');
    eyeLeft.className = 'capybara-eye eye-left';

    const eyeRight = document.createElement('div');
    eyeRight.className = 'capybara-eye eye-right';

    // Create nose
    const nose = document.createElement('div');
    nose.className = 'capybara-nose';

    // Append features to head
    head.appendChild(earLeft);
    head.appendChild(earRight);
    head.appendChild(eyeLeft);
    head.appendChild(eyeRight);
    head.appendChild(nose);

    // Append body and head to capybara
    capybara.appendChild(body);
    capybara.appendChild(head);

    // Add interaction functionality
    setupCapybaraInteractions(capybara);

    return capybara;
}

/**
 * Sets up interaction events for the capybara
 * @param {HTMLElement} capybara - The capybara DOM element
 */
function setupCapybaraInteractions(capybara) {
    const bubbles = document.getElementById('bubbles');

    // Click interaction
    capybara.addEventListener('click', () => {
        // Show bubbles
        bubbles.style.opacity = '1';

        // Reset bubbles after animation
        setTimeout(() => {
            bubbles.style.opacity = '0';
        }, 3000);

        // Make capybara jump
        capybara.style.transform = 'translateX(-40%) translateY(-10px)';
        setTimeout(() => {
            capybara.style.transform = 'translateX(-50%) translateY(0)';
        }, 300);
    });

    // Animate capybara walking
    let position = 50;
    let direction = 1;
    const walkSpeed = 0.1;

    function animateCapybara() {
        position += walkSpeed * direction;

        // Change direction when reaching edges
        if (position > 80) {
            direction = -1;
            capybara.style.transform = 'translateX(-50%) scaleX(-1)';
        } else if (position < 20) {
            direction = 1;
            capybara.style.transform = 'translateX(-50%) scaleX(1)';
        }

        capybara.style.left = `${position}%`;
        requestAnimationFrame(animateCapybara);
    }

    // Start animation
    animateCapybara();
}