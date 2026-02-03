/*
 * script.js
 * Contains the logic for handling clicks on the Yes and No buttons.
 * The No button cycles through a series of playful messages and enlarges
 * the Yes button when clicked. The Yes button redirects to the success page.
 */

// Messages displayed when the visitor clicks the "No" button repeatedly.
const messages = [
  'Are you sure?',
  'Really sure??',
  'Are you positive?',
  'Pookie please...',
  'Just think about it!',
  'If you say no, I will be really sad...',
  'I will be very sad...',
  'I will be very very very sad...',
  'Ok fine, I will stop asking...',
  'Just kidding, say yes please! ❤️'
];

// Index used to rotate through the messages array
let messageIndex = 0;

/**
 * Called when the "No" button is clicked. Updates the text of the
 * button with a new message and increases the size of the "Yes" button.
 */
function handleNoClick() {
  const noButton = document.querySelector('.no-button');
  const yesButton = document.querySelector('.yes-button');
  // Update the no button text
  noButton.textContent = messages[messageIndex];
  // Advance to the next message in a circular fashion
  messageIndex = (messageIndex + 1) % messages.length;
  // Enlarge the yes button to make it more tempting
  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

/**
 * Called when the "Yes" button is clicked. Navigates to the success page.
 */
function handleYesClick() {
  window.location.href = 'yes_page.html';
}