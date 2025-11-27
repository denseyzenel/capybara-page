/**
 * Creates information cards about capybaras
 */
export function createCards() {
    const cardContainer = document.getElementById('card-container');

    // Card data
    const cards = [
        {
            title: 'Amazing Facts',
            image: 'Capybara Facts',
            content: 'Capybaras can weigh up to 150 pounds and are excellent swimmers. They can hold their breath underwater for up to 5 minutes!',
            buttonText: 'Learn More',
            onClick: () => {
                alert('Capybaras are incredibly vocal animals with a range of sounds including purrs, whistles, clicks, and barks!');
            }
        },
        {
            title: 'Natural Environment',
            image: 'Capybara Habitat',
            content: 'These creatures live in savannas and dense forests, always near bodies of water. They are excellent swimmers with partially webbed feet.',
            buttonText: 'Explore Habitats',
            onClick: () => {
                alert('Capybaras need to live near water to keep their skin moisturized and to escape from predators when needed.');
            }
        },
        {
            title: 'Social Creatures',
            image: 'Capybara Friends',
            content: 'Known as nature\'s most chilled-out animals, capybaras get along with virtually every animal they meet, from birds to crocodiles!',
            buttonText: 'See Friendships',
            onClick: () => {
                alert('Capybaras are so relaxed that many animals, from birds to monkeys, like to use them as chairs or tables!');
            }
        },
        {
            title: 'Diet & Nutrition',
            image: 'Capybara Diet',
            content: 'Capybaras are herbivores that primarily eat grasses and aquatic plants. They can consume 6-8 pounds of vegetation per day!',
            buttonText: 'Feeding Facts',
            onClick: () => {
                alert('Capybaras practice coprophagy - they eat their own droppings to extract maximum nutrition from their food!');
            }
        }
    ];

    // Create each card
    cards.forEach(cardData => {
        const card = createCard(cardData);
        cardContainer.appendChild(card);
    });
}

/**
 * Creates a single card element
 * @param {Object} data - Card data including title, content and callback
 * @returns {HTMLElement} - The created card element
 */
function createCard(data) {
    // Create card container
    const card = document.createElement('div');
    card.className = 'card';

    // Create card image placeholder
    const cardImg = document.createElement('div');
    cardImg.className = 'card-img';
    cardImg.textContent = data.image;

    // Create card content container
    const cardContent = document.createElement('div');
    cardContent.className = 'card-content';

    // Create card title
    const title = document.createElement('h3');
    title.textContent = data.title;

    // Create card text
    const text = document.createElement('p');
    text.textContent = data.content;

    // Create button
    const button = document.createElement('button');
    button.textContent = data.buttonText;
    button.addEventListener('click', data.onClick);

    // Assemble card
    cardContent.appendChild(title);
    cardContent.appendChild(text);
    cardContent.appendChild(button);

    card.appendChild(cardImg);
    card.appendChild(cardContent);

    return card;
}