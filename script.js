function normalize(str) {
  return str.trim().toUpperCase();
}

function showStage(stageId) {
  document.querySelectorAll(".stage").forEach(stage => {
    stage.classList.remove("active");
  });

  document.getElementById(stageId).classList.add("active");
}

/* Stage 1 → Stage 2 */
function check() {
  const input = document.getElementById("input").value;
  const message = document.getElementById("message");

  const expected = "PLACEHOLDER";

  if (normalize(input) === expected) {
    showStage("stage2");
  } else {
    message.textContent = "Not correct.";
  }
}

/* Stage 2 → Stage 3 (fade + reveal) */
function revealFinal() {
  const stage2 = document.getElementById("stage2");
  const stage3 = document.getElementById("stage3");

  // fade out stage 2
  stage2.classList.add("fade-out");

  // reveal stage 3 behind transition
  stage3.classList.add("show");

  setTimeout(() => {
    showStage("stage3");
  }, 1000);
}