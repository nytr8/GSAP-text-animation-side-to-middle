function textSplit() {
  let h1 = document.querySelector("h1");

  let text = h1.textContent;

  let midText = text.length / 2;
  console.log(midText);

  let cluster = "";

  text.split("").forEach((elem, idx) => {
    if (idx < midText) {
      // console.log(elem);
      cluster += `<span class="left">${elem}</span>`;
    } else {
      cluster += `<span class="right">${elem}</span>`;
    }
  });
  console.log(cluster);
  h1.innerHTML = cluster;
}
textSplit();

gsap.from(".left", {
  y: 70,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
});
gsap.from(".right", {
  y: 70,
  opacity: 0,
  duration: 0.8,
  stagger: -0.2,
});
