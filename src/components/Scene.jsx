/**
 * Initializes the scene with interactive elements
 */
export function initScene() {
    const sun = document.getElementById('sun');
    const water = document.getElementById('water');
    const scene = document.querySelector('.scene');
    let isNight = false;

    // Add transition class to scene elements
    scene.classList.add('scene-transition');
    water.classList.add('scene-transition');

    // Set up day/night toggle
    sun.addEventListener('click', () => {
        isNight = !isNight;

        if (isNight) {
            // Night mode
            scene.style.background = 'linear-gradient(0deg, #0f2027 0%, #203a43 50%, #2c5364 100%)';
            water.style.background = 'linear-gradient(0deg, #000428 0%, #004e92 100%)';
            sun.style.background = 'radial-gradient(circle, #f5f5f5 0%, #e0e0e0 100%)';
            sun.style.boxShadow = '0 0 40px #f5f5f5';

            // Create stars
            createStars(scene);
        } else {
            // Day mode
            scene.style.background = 'linear-gradient(0deg, #8ec5fc 0%, #e0c3fc 100%)';
            water.style.background = 'linear-gradient(0deg, #4facfe 0%, #00f2fe 100%)';
            sun.style.background = 'radial-gradient(circle, #ffde59 0%, #ff914d 100%)';
            sun.style.boxShadow = '0 0 40px #ffde59';

            // Remove stars
            removeStars(scene);
        }
    });

    // Add environment effects
    addRain();
}

/**
 * Creates star elements in the night sky
 * @param {HTMLElement} scene - The scene container
 */
function createStars(scene) {
    // Remove any existing stars first
    removeStars(scene);

    // Create 50 random stars
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        // Random positioning
        const top = Math.random() * 60; // Top 60% of the scene
        const left = Math.random() * 100;

        // Random size
        const size = Math.random() * 3 + 1; // 1-4px

        // Set star styles
        star.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: white;
      border-radius: 50%;
      top: ${top}%;
      left: ${left}%;
      opacity: ${Math.random() * 0.5 + 0.5};
      animation: twinkle ${Math.random() * 3 + 2}s infinite ease-in-out;
    `;

        scene.appendChild(star);
    }

    // Add twinkle animation if it doesn't exist
    if (!document.getElementById('twinkle-animation')) {
        const style = document.createElement('style');
        style.id = 'twinkle-animation';
        style.innerHTML = `
      @keyframes twinkle {
        0%, 100% { opacity: 0.2; }
        50% { opacity: 1; }
      }
    `;
        document.head.appendChild(style);
    }
}

/**
 * Removes star elements from the scene
 * @param {HTMLElement} scene - The scene container
 */
function removeStars(scene) {
    const stars = scene.querySelectorAll('.star');
    stars.forEach(star => star.remove());
}

/**
 * Adds rain effects to the scene
 */
function addRain() {
    // Create rain button
    const rainButton = document.createElement('button');
    rainButton.textContent = 'Toggle Rain';
    rainButton.style.cssText = `
    position: absolute;
    top: 20px;
    left: 20px;
    z-index: 10;
  `;

    const scene = document.querySelector('.scene');
    scene.appendChild(rainButton);

    let isRaining = false;

    rainButton.addEventListener('click', () => {
        isRaining = !isRaining;

        if (isRaining) {
            createRaindrops(scene);
            rainButton.textContent = 'Stop Rain';
        } else {
            stopRain(scene);
            rainButton.textContent = 'Start Rain';
        }
    });
}

/**
 * Creates raindrop elements in the scene
 * @param {HTMLElement} scene - The scene container
 */
function createRaindrops(scene) {
    // Create rain container if it doesn't exist
    let rainContainer = document.getElementById('rain-container');

    if (!rainContainer) {
        rainContainer = document.createElement('div');
        rainContainer.id = 'rain-container';
        rainContainer.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 5;
    `;
        scene.appendChild(rainContainer);
    }

    // Add raindrop animation if it doesn't exist
    if (!document.getElementById('rain-animation')) {
        const style = document.createElement('style');
        style.id = 'rain-animation';
        style.innerHTML = `
      @keyframes rainfall {
        0% {
          transform: translateY(-100px);
        }
        100% {
          transform: translateY(calc(100vh));
        }
      }
      
      .raindrop {
        position: absolute;
        background: linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.4));
        width: 2px;
        height: 20px;
        animation: rainfall linear forwards;
      }
    `;
        document.head.appendChild(style);
    }

    // Create raindrops continuously
    const rainInterval = setInterval(() => {
        for (let i = 0; i < 5; i++) {
            const raindrop = document.createElement('div');
            raindrop.className = 'raindrop';

            // Random positioning
            const left = Math.random() * 100;

            // Random speed
            const speed = Math.random() * 0.5 + 0.5; // 0.5-1 seconds

            raindrop.style.cssText = `
        left: ${left}%;
        animation-duration: ${speed}s;
        opacity: ${Math.random() * 0.3 + 0.2};
      `;

            rainContainer.appendChild(raindrop);

            // Remove raindrop after animation completes
            setTimeout(() => {
                raindrop.remove();
            }, speed * 1000);
        }
    }, 100);

    // Store interval ID in the container for later cleanup
    rainContainer.dataset.intervalId = rainInterval;
}

/**
 * Stops rain animation and removes raindrops
 * @param {HTMLElement} scene - The scene container
 */
function stopRain(scene) {
    const rainContainer = document.getElementById('rain-container');

    if (rainContainer) {
        // Clear the interval
        clearInterval(parseInt(rainContainer.dataset.intervalId));

        // Remove all raindrops
        while (rainContainer.firstChild) {
            rainContainer.removeChild(rainContainer.firstChild);
        }
    }
}