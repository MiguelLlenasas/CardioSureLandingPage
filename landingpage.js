// Smooth scrolling for buttons
document.addEventListener("DOMContentLoaded", () => {
  const learnMoreBtn = document.querySelector(".btn-secondary");
  const getStartedBtn = document.querySelector(".btn-primary");
  const joinBtn = document.querySelector(".cta-box button");

  if (learnMoreBtn) {
    learnMoreBtn.addEventListener("click", () => {
      document.querySelector(".features").scrollIntoView({
        behavior: "smooth"
      });
    });
  }

  if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
      alert("Welcome to CardioSure! Get started with our health solutions.");
    });
  }

  if (joinBtn) {
    joinBtn.addEventListener("click", () => {
      alert("Thank you for joining CardioSure! More updates coming soon.");
    });
  }
});