// Header typing animation
const headerText = document.querySelector('header h1');
let text = headerText.textContent;
let splitText = text.split("");
headerText.textContent = "";
splitText.forEach((letter, i) => {
  setTimeout(() => {
    headerText.textContent += letter;
  }, 100 * i);
});
