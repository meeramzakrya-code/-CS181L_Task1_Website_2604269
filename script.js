const themeButton = document.getElementById("themeButton");
const messageButton = document.getElementById("messageButton");
const motto = document.getElementById("motto");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkModeIsOn = document.body.classList.contains("dark");
  themeButton.textContent = darkModeIsOn ? "☀️ Light mode" : "🌙 Dark mode";
});

messageButton.addEventListener("click", () => {
  motto.textContent = "Learn, practise, improve, and always use technology responsibly.";
});
