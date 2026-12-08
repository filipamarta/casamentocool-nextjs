"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import styles from "./portfolio.module.css";
import PortfolioCard from "./portfoliocard";
import { portfolioList } from "../lib/placeholder-data";
import type { getDictionary } from "@/get-dictionary";
import { portfolioAnimations } from "../lib/utils";

const rotations = [-7, 5, -4, 8, -6, 4, -3, 7];

export default function Portfolio({
  dictionary,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["portfolio"];
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    return portfolioAnimations();
  }, []);

  return (
    <section id="portfolio" className={styles.portfolio}>
      <h2>{dictionary.subtitle}</h2>

      <div ref={stageRef} className={styles.portfolioWrapper}>
        {portfolioList.map((item, index) => (
          <div
            key={item.id}
            className={styles.portfolioCard}
            data-portfolio-card
            data-rotation={rotations[index % rotations.length]}
            style={{
              zIndex:
                activeCard === index ? portfolioList.length + 1 : index + 1,
            }}
          >
            <motion.div
              className={styles.draggableCard}
              drag
              dragConstraints={stageRef}
              dragMomentum={false}
              dragElastic={0.12}
              whileDrag={{
                scale: 1.04,
                cursor: "grabbing",
              }}
              onDragStart={() => setActiveCard(index)}
            >
              <PortfolioCard {...item} />
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
