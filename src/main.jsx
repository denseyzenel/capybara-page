import './main.css';
import { createCapybara } from './components/Capybara.jsx';
import { initScene } from './components/Scene.jsx';
import { createCards } from './components/Cards.jsx';
import { setupScrollReveal, animateWater } from './utils/animations.jsx';
import { gsap } from 'gsap';

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main components


    // Initialize scene (day/night toggle, environment effects)
    initScene();

    // Create information cards
    createCards();

    // Initialize scroll reveal animations for cards
    setupScrollReveal('.card');

    // Animate water element
    const waterElement = document.getElementById('water');
    animateWater(waterElement);

    // Create intro animation with GSAP
    createIntroAnimation();

    console.log('Capybara Paradise initialized successfully! 🦫');
});

/**
 * Creates intro animation sequence using GSAP
 */
function createIntroAnimation() {
    // Create a timeline
    const tl = gsap.timeline();

    // Animate header
    tl.from('header h1', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.7)'
    });

    tl.from('header .subtitle', {
        y: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5');

    // Animate scene elements
    tl.from('.scene', {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
    }, '-=0.3');

    tl.from('.sun', {
        scale: 0,
        opacity: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.3)'
    }, '-=0.5');

    tl.from('.cloud', {
        x: -100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power1.out'
    }, '-=0.7');

    tl.from('#capybara', {
        scale: 0,
        y: 50,
        duration: 0.8,
        ease: 'back.out(1.7)'
    }, '-=0.5');

    tl.from('.content h2', {
        opacity: 0,
        y: 30,
        duration: 0.8
    }, '-=0.3');

    tl.from('.content > p', {
        opacity: 0,
        y: 20,
        duration: 0.5
    }, '-=0.5');

    // Add interactive elements after animation completes
    tl.call(() => {
        // Add a floating hint for the capybara
        const hint = document.createElement('div');
        hint.textContent = 'Click me!';
        hint.className = 'hint';
        hint.style.cssText = `
      position: absolute;
      top: -20px;
      left: 50%;
      transform: translateX(-50%);
      background: white;
      padding: 5px 10px;
      border-radius: 15px;
      font-size: 14px;
      opacity: 0;
      pointer-events: none;
    `;

        document.getElementById('capybara').appendChild(hint);

        // Show/hide hint on hover
        const capybara = document.getElementById('capybara');
        capybara.addEventListener('mouseenter', () => {
            gsap.to(hint, { opacity: 1, y: -10, duration: 0.3 });
        });

        capybara.addEventListener('mouseleave', () => {
            gsap.to(hint, { opacity: 0, y: 0, duration: 0.3 });
        });
    });
}