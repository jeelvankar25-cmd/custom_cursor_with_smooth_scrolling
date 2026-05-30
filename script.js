// const scroll = new LocomotiveScroll({
//   el: document.querySelector("main"),
//   smooth: true,
// });

const lenis = new Lenis();
lenis.on("scroll", (e) => {
  console.log(e);
});
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

let cursor = document.querySelector(".cursor");
document.querySelector("main").addEventListener("mousemove", function (info) {
  gsap.to(cursor, {
    left: info.x,
    top: info.y,
  });
});
