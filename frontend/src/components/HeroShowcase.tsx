
"use client";

import { useRef, useState } from "react";

const cards = [
  {
    number: "01",
    category: "KNOWLEDGE & FOUNDATIONS",
    title: "Build Knowledge That Lasts",
    description:
      "Develop a strong technical foundation through structured learning, essential concepts and expert-guided instruction.",
    icon: "📘",
    tag: "MASTER THE BASICS",
    color: "academic",
    details: [
      "Concept-Driven Learning",
      "Expert Mentorship",
      "Technical Fundamentals",
    ],
  },
  {
    number: "02",
    category: "INDUSTRY & INSIGHTS",
    title: "Experience the Industry",
    description:
      "Bridge the gap between academics and industry by exploring professional tools, emerging technologies and workplace practices.",
    icon: "🏙️",
    tag: "DISCOVER THE INDUSTRY",
    color: "industry",
    details: [
      "Industry Perspectives",
      "Professional Tools",
      "Workplace Exposure",
    ],
  },
  {
    number: "03",
    category: "INNOVATION & APPLICATION",
    title: "Create Beyond the Classroom",
    description:
      "Transform theoretical knowledge into practical skills through guided projects, technical challenges and real-world applications.",
    icon: "⚡",
    tag: "TURN IDEAS INTO ACTION",
    color: "practical",
    details: [
      "Project-Based Learning",
      "Technical Challenges",
      "Practical Applications",
    ],
  },
  {
    number: "04",
    category: "CAREER & PROFESSIONAL GROWTH",
    title: "Shape Your Career Journey",
    description:
      "Prepare for professional opportunities with career guidance, portfolio development and essential workplace skills.",
    icon: "🎯",
    tag: "GET CAREER READY",
    color: "career",
    details: [
      "Portfolio Development",
      "Career Preparation",
      "Professional Skills",
    ],
  },
];

export default function HeroShowcase() {
  const [active, setActive] = useState(0);
  const startX = useRef(0);

  const next = () => {
    setActive((current) => (current + 1) % cards.length);
  };

  const previous = () => {
    setActive((current) => (current - 1 + cards.length) % cards.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const difference = e.clientX - startX.current;

    if (difference < -45) next();
    if (difference > 45) previous();
  };

  return (
    <div className="hero-showcase">
      <div className="showcase-heading">
        <span className="showcase-heading-line" />
        <span>THE AMICS LEARNING JOURNEY</span>
      </div>

      <div
        className="showcase-stage"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div className="showcase-glow" />

        {cards.map((card, index) => {
          const position = (index - active + cards.length) % cards.length;

          const positionClass =
            position === 0
              ? "card-active"
              : position === 1
                ? "card-next"
                : position === cards.length - 1
                  ? "card-prev"
                  : "card-hidden";

          return (
            <article
              key={card.number}
              className={`showcase-card ${positionClass} ${card.color}`}
              aria-hidden={position !== 0}
            >
              <div className="showcase-card-top">
                <span className="showcase-brand">
                  <span className="brand-dot" />
                  AMICS GLOBAL
                </span>
                <span className="showcase-number">
                  {card.number} <span>/ 04</span>
                </span>
              </div>

              <div className="showcase-art">
                <div className="art-ring ring-one" />
                <div className="art-ring ring-two" />
                <div className="art-ring ring-three" />
                <div className="art-orbit-dot" />
                <div className="art-icon">{card.icon}</div>
                <span className="art-spark spark-one">✦</span>
                <span className="art-spark spark-two">✧</span>
              </div>

              <div className="showcase-card-content">
                <span className="showcase-category">{card.category}</span>
                <h2>{card.title}</h2>
                <p>{card.description}</p>

                <div className="showcase-tags">
                  {card.details.map((detail) => (
                    <span key={detail}>{detail}</span>
                  ))}
                </div>
              </div>

              <div className="showcase-card-footer">
                <span>{card.tag}</span>
                <span className="footer-arrow">↗</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="showcase-bottom">
        <div className="showcase-progress">
          <span className="progress-current">
            {String(active + 1).padStart(2, "0")}
          </span>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${((active + 1) / cards.length) * 100}%` }}
            />
          </div>
          <span className="progress-total">04</span>
        </div>

        <div className="showcase-controls">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous card"
          >
            ←
          </button>
          <button type="button" onClick={next} aria-label="Next card">
            →
          </button>
        </div>
      </div>

      <p className="swipe-hint">DRAG OR USE ARROWS TO EXPLORE</p>
    </div>
  );
}
