// Greeting functionality
const nameInput = document.getElementById('name-input');
const greetBtn = document.getElementById('greet-btn');
const greetingHeader = document.getElementById('greeting-header');

greetBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name) {
        greetingHeader.textContent = `Hello, ${name}`;
    } else {
        greetingHeader.textContent = "Hello";
    }
});

// Box color change functionality
function changeColor(element, color) {
    // Reset all boxes first (optional, based on interpretation, 
    // but usually 'change the background color when clicked' implies the clicked one changes)
    // If the requirement is strict "change to respective color mentioned", 
    // we simply apply the color.

    // Apply the color
    element.style.backgroundColor = color;

    // Adjust text color for better contrast if needed
    if (color === 'yellow') {
        element.style.color = '#333';
    } else {
        element.style.color = 'white';
    }
    element.style.borderColor = color;
}