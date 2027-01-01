const demoButton = document.querySelector("#demoButton");
const demoMessage = document.querySelector("#demoMessage");

demoButton.addEventListener("click", () => {
  demoMessage.textContent = "Great! Your JavaScript click event is working.";
});
