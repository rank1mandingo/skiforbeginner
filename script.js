const startLearningBtn = document.getElementById("startLearningBtn");
const gearGuideBtn = document.getElementById("gearGuideBtn");

if (startLearningBtn) {
  startLearningBtn.addEventListener("click", function () {
    window.location.href = "page2.html";
  });
}

if (gearGuideBtn) {
  gearGuideBtn.addEventListener("click", function () {
    window.location.href = "page3.html";
  });
}
