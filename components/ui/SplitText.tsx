"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } },
};

const word: Variants = {
  hidden: { y: "120%" },
  visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
};

type SplitTextProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
};

/**
 * Splits a heading into word tokens and reveals them one by one.
 * Element children (e.g. <em> highlight) are kept as single tokens.
 */
export default function SplitText({ children, className, delay = 0, as = "h2" }: SplitTextProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  const tokens: React.ReactNode[] = [];
  let i = 0;
  const pushWord = (content: React.ReactNode) => {
    tokens.push(
      <span key={i++} className="inline-block overflow-hidden pb-[.1em] -mb-[.1em] align-bottom">
        <motion.span className="inline-block" variants={reduce ? undefined : word}>
          {content}
        </motion.span>
      </span>
    );
    tokens.push(<span key={`s${i}`}> </span>);
  };

  const walk = (nodes: React.ReactNode) => {
    const arr = Array.isArray(nodes) ? nodes : [nodes];
    arr.forEach((node) => {
      if (typeof node === "string") {
        node.split(/\s+/).filter(Boolean).forEach(pushWord);
      } else if (typeof node === "number") {
        pushWord(String(node));
      } else if (node && typeof node === "object" && "props" in (node as React.ReactElement)) {
        walk((node as React.ReactElement<{ children?: React.ReactNode }>).props.children);
      }
    });
  };
  walk(children);

  return (
    <Tag
      className={className}
      variants={container}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ delayChildren: delay }}
    >
      {tokens}
    </Tag>
  );
}
