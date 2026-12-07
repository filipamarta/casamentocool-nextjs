import { animate, inView } from "motion";

export const headerAnimations = () => {
  animate(
    "header",
    {
      opacity: [0, 0.2, 0.8, 1],
      transform: ["translateY(-100px)", "none"],
    },
    { duration: 0.5, delay: 1 },
  );
};

export const topCarouselAnimations = () => {
  inView("#top-carousel", (info) => {
    const titles = info.firstElementChild;

    if (titles) {
      animate(
        titles,
        {
          opacity: [0, 0.2, 0.8, 1],
          transform: ["translateX(-100px)", "none"],
        },
        { duration: 1, ease: "easeInOut" },
      );
    }
  });
};

export const aboutAnimations = () => {
  inView("#about", (info) => {
    animate(
      info.querySelectorAll("p"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8, delay: 1 },
    );
  });
};

export const contactsAnimations = () => {
  inView("#contacts", (info) => {
    animate(
      info.querySelectorAll("h2, img"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8 },
    );
    animate(
      info.querySelectorAll("p, h4"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8, delay: 0.5 },
    );
    animate(
      info.querySelectorAll("a"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8, delay: 0.8 },
    );
  });
};

export const packsAnimations = () => {
  inView("#packs", (info) => {
    animate(
      info.querySelectorAll("h2, h3"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8 },
    );
    animate(
      info.querySelectorAll("ul"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8, delay: 0.5 },
    );
  });
};

export const portfolioAnimations = () => {
  inView("#portfolio", (info) => {
    animate(
      info.querySelectorAll("h2"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8 },
    );
    animate(
      info.querySelectorAll("ul"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8, delay: 0.8 },
    );
  });
};

export const servicesAnimations = () => {
  inView("#services", (info) => {
    animate(
      info.querySelectorAll("h2"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8 },
    );
    animate(
      info.querySelectorAll("img, p"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8, delay: 0.5 },
    );
  });
};

export const teamAnimations = () => {
  inView("#team", (info) => {
    animate(
      info.querySelectorAll("h2"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8 },
    );
    animate(
      info.querySelectorAll("ul"),
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8, delay: 0.5 },
    );
  });
};
