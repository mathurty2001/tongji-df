const sheet = document.querySelector("#mapSheet");

if (sheet) {
  let frame = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener("pointermove", (event) => {
    targetX = (event.clientX / window.innerWidth - 0.5) * 2;
    targetY = (event.clientY / window.innerHeight - 0.5) * 2;

    if (frame) return;

    frame = requestAnimationFrame(() => {
      sheet.style.transform = `rotate(${8 + targetX * 1.5}deg) perspective(1200px) rotateX(${6 - targetY * 3}deg) rotateY(${-8 + targetX * 5}deg) translateY(${targetY * -4}px)`;
      frame = 0;
    });
  });
}

document.querySelectorAll(".join-form input, .join-form select").forEach((control) => {
  control.addEventListener("focus", () => {
    document.body.style.setProperty("--signal", "#ffc65c");
  });

  control.addEventListener("blur", () => {
    document.body.style.removeProperty("--signal");
  });
});
