const chatBox = document.getElementById('chat-box');
const messageInput = document.getElementById('message-input');
const submitButton = document.getElementById('submit-button');
const gridSize = 50;

let buttonPosition = { top: 0, left: 0 };
let dx = gridSize; // Horizontal movement step
let dy = gridSize; // Vertical movement step

submitButton.style.left = buttonPosition.left + 'px';
submitButton.style.top = buttonPosition.top + 'px';


function addMessage(message, sender) {
    const messageElement = document.createElement('div');
    messageElement.textContent = `${sender}: ${message}`;
    messageElement.className = sender === 'Person 1' ? 'message person1' : 'message person2';
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function moveButtonRandomly() {
    const chatBoxRect = chatBox.getBoundingClientRect(); // Get the dimensions of the chat box
    const buttonWidth = submitButton.offsetWidth;
    const buttonHeight = submitButton.offsetHeight;

    // Calculate the maximum position within the chat box
    const maxWidth = chatBoxRect.width - buttonWidth;
    const maxHeight = chatBoxRect.height - buttonHeight;

    // Generate random positions within the chat box
    const randomLeft = Math.floor(Math.random() * maxWidth);
    const randomTop = Math.floor(Math.random() * maxHeight);

    // Update the button's position relative to the chat box
    submitButton.style.left = randomLeft + 'px';
    submitButton.style.top = randomTop + 'px';
}

let speed = 0.03; // Speed of the glide

let collisionCount = 0; // Counter for edge collisions

function glideButtonSmoothly() {
    const chatBoxRect = chatBox.getBoundingClientRect(); // Get the dimensions of the chat box
    const buttonWidth = submitButton.offsetWidth;
    const buttonHeight = submitButton.offsetHeight;

    // Update the button's position
    buttonPosition.left += dx * speed;
    buttonPosition.top += dy * speed;

    // Check for collisions with the edges of the chat box
    if (buttonPosition.left <= 0 || buttonPosition.left + buttonWidth >= chatBoxRect.width) {
        dx = -dx; // Reverse horizontal direction
        buttonPosition.left = Math.max(0, Math.min(buttonPosition.left, chatBoxRect.width - buttonWidth));
        collisionCount++; // Increment collision counter
    }

    if (buttonPosition.top <= 0 || buttonPosition.top + buttonHeight >= chatBoxRect.height) {
        dy = -dy; // Reverse vertical direction
        buttonPosition.top = Math.max(0, Math.min(buttonPosition.top, chatBoxRect.height - buttonHeight));
        collisionCount++; // Increment collision counter
    }

    // Change the chat box background color every 5 collisions
    if (collisionCount >= 5) {
        changeChatBoxColor();
        collisionCount = 0; // Reset the counter
    }

    // Apply the new position relative to the chat box
    submitButton.style.left = buttonPosition.left + 'px';
    submitButton.style.top = buttonPosition.top + 'px';
}

// Function to change the chat box background color
function changeChatBoxColor() {
    const colors = ['#FFDDC1', '#FFABAB', '#FFC3A0', '#D5AAFF', '#85E3FF', '#B9FBC0']; // Array of colors
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    chatBox.style.backgroundColor = randomColor; // Set a random color
}

// Start the smooth gliding motion using `requestAnimationFrame`
function startGliding() {
    glideButtonSmoothly();
    requestAnimationFrame(startGliding);
}

// Start the gliding motion
startGliding();


submitButton.addEventListener('click', () => {
    const message = messageInput.value.trim();
    if (message) {
        const sender = chatBox.children.length % 2 === 0 ? 'Person 1' : 'Person 2';
        addMessage(message, sender);
        messageInput.value = '';
    }
    moveButtonRandomly(); // Move the button randomly even if the text box is empty
    updateGIFs(); // Update the GIFs and their positions
});

function updateGIFs() {
    const gifURLs = [
        'https://media.giphy.com/media/26tn33aiTi1jkl6H6/giphy.gif', // Coding GIF
        'https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif', // Hacking GIF
        'https://media.giphy.com/media/26xBwdIuRJiAIqHwA/giphy.gif', // Matrix GIF
        'https://media.giphy.com/media/l1J9EdzfOSgfyueLm/giphy.gif', // Binary code GIF
        'https://media.giphy.com/media/3o7abldj0b3rxrZUxW/giphy.gif', // Tech animation GIF
        'https://media.giphy.com/media/26AHONQ79FdWZhAI0/giphy.gif', // Party GIF
        'https://media.giphy.com/media/3o7abKhOpu0NwenH3O/giphy.gif', // Funny dancing GIF
        'https://media.giphy.com/media/xT9IgzoKnwFNmISR8I/giphy.gif', // Spinning GIF
        'https://media.giphy.com/media/3o7abldj0b3rxrZUxW/giphy.gif'  // Tech animation GIF
    ];

    // Remove existing boxes
    const existingBoxes = document.querySelectorAll('.box');
    existingBoxes.forEach(box => box.remove());

    // Generate a random number of boxes (3 to 10)
    const numBoxes = Math.floor(Math.random() * (10 - 3 + 1)) + 3;

    for (let i = 0; i < numBoxes; i++) {
        const box = document.createElement('div');
        box.classList.add('box');

        // Assign a random GIF to the box
        const gifURL = gifURLs[i % gifURLs.length];
        box.style.backgroundImage = `url(${gifURL})`;
        box.style.backgroundSize = 'cover'; // Make the GIF cover the box
        box.style.backgroundPosition = 'center'; // Center the GIF in the box
        box.style.backgroundRepeat = 'no-repeat'; // Prevent repeating

        // Randomize size of the box (between 50px and 200px)
        const minSize = 50; // Minimum size (1x grid square)
        const maxSize = 200; // Maximum size (4x grid square)
        const randomSize = Math.floor(Math.random() * (maxSize - minSize + 1)) + minSize;
        box.style.width = randomSize + 'px';
        box.style.height = randomSize + 'px';

        // Randomize position of the box
        const maxWidth = window.innerWidth - randomSize; // Adjust for box width
        const maxHeight = window.innerHeight - randomSize; // Adjust for box height
        const randomLeft = Math.floor(Math.random() * maxWidth);
        const randomTop = Math.floor(Math.random() * maxHeight);

        box.style.position = 'absolute';
        box.style.left = randomLeft + 'px';
        box.style.top = randomTop + 'px';

        // Add the box to the body
        document.body.appendChild(box);
    }
}

// Initialize the GIFs on page load
updateGIFs();