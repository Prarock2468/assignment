document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(SplitText, TextPlugin);

  let split1 = SplitText.create("#heading", { type: "chars" }); // First line
  let split2 = SplitText.create(".herocontent__flextitle h1:first-child", {
    type: "chars",
  });
  let split3 = SplitText.create(".herocontent__flextitle h1:last-child", {
    type: "chars",
  });

  let tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.from(split1.chars, {
    y: 20,
    autoAlpha: 0,
    stagger: 0.05,
    duration: 0.6,
  })

    .from(
      split2.chars,
      {
        y: 20,
        autoAlpha: 0,
        stagger: 0.04,
        duration: 0.5,
      },
      "+=0.05"
    )

    .from(
      ".playbtn",
      {
        scale: 0,
        ease: "bounce.out",
        duration: 0.8,
      },
      "-=0.3"
    )

    .from(
      split3.chars,
      {
        y: 20,
        autoAlpha: 0,
        stagger: 0.04,
        duration: 0.5,
      },
      "-=0.5"
    )

    .from(
      ".herocontent__text",
      {
        y: 30,
        autoAlpha: 0,
        duration: 0.8,
      },
      "+=0.2"
    );
});

// section Upcoming

gsap.utils
  .toArray(".upcomingEvent__left > *, .upcomingEvent__content > *")
  .forEach((el) => {
    gsap.set(el, {
      opacity: 0,
      y: 40,
    });

    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%", // jab element 85% viewport pe aaye
        toggleActions: "play none none reverse",
      },
      opacity: 1,
      y: 0,
      ease: "power3.out",
      duration: 0.8,
    });
  });

// Step 1: Set initial state
gsap.set(".eventListWrap__rightTitle > *, .eventCard", {
  opacity: 0,
  y: 40,
});

// Step 2: Timeline with ScrollTrigger
let tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".eventListWrap",
    start: "top 80%", // when section hits 80% viewport
    toggleActions: "play none none none",
  },
});

// Animate title first
tl.to(".eventListWrap__rightTitle > *", {
  opacity: 1,
  y: 0,
  ease: "power3.out",
  duration: 0.6,
  stagger: 0.1,
})

  // Then animate event cards
  .to(
    ".eventCard",
    {
      opacity: 1,
      y: 0,
      ease: "power3.out",
      duration: 0.6,
      stagger: 0.2,
    },
    "+=0.2"
  ); // little delay after title

// =========================================================

// Animate labels with a float-in effect
// Bounce-in at the same position
gsap.registerPlugin(ScrollTrigger, SplitText, TextPlugin);
// Bounce-in labels on scroll
gsap.utils.toArray(".label").forEach((label) => {
  gsap.from(label, {
    scale: 0,
    opacity: 0,
    duration: 1,
    ease: "bounce.out",
    scrollTrigger: {
      trigger: label,
      start: "top 80%", // start animating when 80% of viewport height is reached
      toggleActions: "play none none reverse",
    },
  });
});

document.querySelectorAll(".side-text").forEach((el) => {
  // Split into characters
  let split = new SplitText(el, { type: "chars" });

  gsap.from(split.chars, {
    y: 20,
    opacity: 0,
    stagger: 0.05,
    ease: "back.out(1.7)",
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
  });
});
