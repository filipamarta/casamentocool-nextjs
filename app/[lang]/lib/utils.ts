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
  const section = document.querySelector("#portfolio");

  if (!section) return;

  // Anima o título quando a secção entra no ecrã
  const stopTitle = inView("#portfolio h2", (element) => {
    animate(
      element as HTMLElement,
      { opacity: [0, 0.2, 0.8, 1] },
      { duration: 0.8 },
    );
  });

  // Anima cada cartão individualmente
  const cards = section.querySelectorAll<HTMLElement>("[data-portfolio-card]");

  const appeared = new WeakSet<HTMLElement>();

  const stopCards = Array.from(cards).map((card) =>
    inView(
      card,
      (element) => {
        const htmlElement = element as HTMLElement;

        if (appeared.has(htmlElement)) return; // Se já apareceu, não volta a animar

        appeared.add(htmlElement);

        const rotation = Number(htmlElement.dataset.rotation || 0);

        animate(
          htmlElement,
          {
            opacity: [0, 1],
            scale: [0.65, 1.05, 1],
            y: [100, -12, 0],
            rotate: [rotation - 8, rotation + 3, rotation],
          },
          {
            duration: 0.75,
            ease: "easeInOut",
          },
        );
      },
      {
        margin: "0px 0px -10% 0px",
      },
    ),
  );

  return () => {
    stopTitle();
    stopCards.forEach((stop) => stop());
  };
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
