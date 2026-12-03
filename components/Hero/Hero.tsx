"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { website } from "@/content/website";
import "./Hero.css";

const HEADLINE = "Craving the Real Taste of Malta?";
const COLUMN_COUNT = 7;
const TILES_PER_GROUP = 3;
const MAX_UNIQUE_IMAGES = 8;

type ColumnStyle = CSSProperties & {
  "--tile-speed": string;
  "--tile-delay": string;
};

/** Extract image paths from the gallery content, supporting its current data shape. */
function gallerySources(value: unknown): string[] {
  if (typeof value === "string") return value.trim() ? [value] : [];
  if (Array.isArray(value)) return value.flatMap(gallerySources);
  if (!value || typeof value !== "object") return [];

  const item = value as Record<string, unknown>;
  for (const key of ["src", "image", "url"]) {
    if (typeof item[key] === "string" && item[key].trim()) {
      return [item[key] as string];
    }
  }
  for (const key of ["images", "items", "photos"]) {
    if (Array.isArray(item[key])) return gallerySources(item[key]);
  }
  return [];
}

export default function Hero() {
  const hero = website.hero;
  const sectionRef = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);

  // Reuse existing gallery photography; cap unique sources to keep the hero light.
  const gallery = (website as unknown as { gallery?: unknown }).gallery;
  const sources = gallerySources(gallery);
  const images = [...new Set(sources.length ? sources : [hero.image])].slice(
    0,
    MAX_UNIQUE_IMAGES,
  );

  // Pause decorative movement while the hero is outside the viewport.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setOffscreen(!entry.isIntersecting),
      { rootMargin: "100px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="hero prego-tile-hero"
        id="home"
        aria-labelledby="home-title"
        data-motion-paused={offscreen ? "true" : "false"}
      >
        <div className="prego-tiles" aria-hidden="true">
          <div className="prego-tiles__wall">
            {Array.from({ length: COLUMN_COUNT }, (_, column) => {
              const columnImages = Array.from(
                { length: TILES_PER_GROUP },
                (_, row) => images[(column * 3 + row) % images.length],
              );

              return (
                <div
                  className="prego-tiles__column"
                  key={column}
                  style={
                    {
                      "--tile-speed": `${48 + (column % 4) * 8}s`,
                      "--tile-delay": `${-column * 9 - 15}s`,
                    } as ColumnStyle
                  }
                >
                  <div className="prego-tiles__track">
                    {[0, 1].map((copy) => (
                      <div className="prego-tiles__group" key={copy}>
                        {columnImages.map((src, row) => {
                          // Only a few above-the-fold tiles load eagerly; the rest are lazy.
                          const eager = copy === 0 && row === 0 && column < 3;
                          

                          return (
                            <div
                              className="prego-tiles__tile"
                              key={`${copy}-${row}`}
                            >
                              <Image
                                src={src}
                                alt=""
                                fill
                                sizes="(max-width: 700px) 46vw, 22vw"
                                quality={68}
                                loading={eager ? "eager" : "lazy"}
                                fetchPriority="low"
                                draggable={false}
                              />
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hero-inner">
          <h1 className="prego-hero-title" id="home-title">
            <span>{HEADLINE}</span>
          </h1>

          <div className="hero-cta">
            <a href="#reservations" className="btn btn--gold">
              <span>{hero.reserveButton}</span>
            </a>
            <Link href="/#menu" className="btn">
              <span>{hero.menuButton}</span>
            </Link>
          </div>
        </div>
      </section>

      <div
        className="marquee prego-hero-marquee"
        aria-hidden="true"
        data-motion-paused={offscreen ? "true" : "false"}
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="prego-marquee-group" key={copy}>
              {hero.marquee.map((item, index) => (
                <span
                  key={`${copy}-${index}`}
                  className={
                    index % 3 === 1 ? "out" : index % 3 === 2 ? "gold" : ""
                  }
                >
                  {item}<i> ◆ </i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
