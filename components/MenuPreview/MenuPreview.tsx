
import { menu, siteConfig, website } from "@/content/website";
import "./MenuPreview.css";

// ============================================================
// 1. DISH LABELS
// ============================================================

// Displays:
// ◆ Chef's Choice
// ★ Popular
// ▲ Vegetarian
// ● Spicy

type MenuItem = (typeof menu)[number]["items"][number];

function DishMarks({ item }: { item: MenuItem }) {
  const labels = website.menuSection.legend;

  const marks = [
    {
      show: item.chefChoice,
      symbol: "◆",
      css: "mark--chef",
      label: labels.chefChoice,
    },
    {
      show: item.popular,
      symbol: "★",
      css: "mark--popular",
      label: labels.popular,
    },
    {
      show: item.vegetarian,
      symbol: "▲",
      css: "mark--veg",
      label: labels.vegetarian,
    },
    {
      show: item.spicy,
      symbol: "●",
      css: "mark--spicy",
      label: labels.spicy,
    },
  ];

  return (
    <span className="dish-marks" aria-label="Dish labels">
      {marks
        .filter((mark) => mark.show)
        .map((mark) => (
          <span
            key={mark.css}
            className={`mark ${mark.css}`}
            title={mark.label}
            aria-label={mark.label}
          >
            {mark.symbol}
          </span>
        ))}
    </span>
  );
}

// ============================================================
// 2. FULL RESTAURANT MENU
// ============================================================

// Displays the complete restaurant menu.
// All data comes from website.ts.

function FullMenu() {
  const section = website.menuSection;

  // Symbols displayed above the menu.
  const legend = [
    {
      symbol: "◆",
      css: "mark--chef",
      label: section.legend.chefChoice,
    },
    {
      symbol: "★",
      css: "mark--popular",
      label: section.legend.popular,
    },
    {
      symbol: "▲",
      css: "mark--veg",
      label: section.legend.vegetarian,
    },
    {
      symbol: "●",
      css: "mark--spicy",
      label: section.legend.spicy,
    },
  ];

  return (
    <>
      {/* FULL MENU TITLE */}

      <div
        className="sec-head home-menu-head"
        id="full-menu"
      >
        <div className="home-menu-heading-copy">
          <span className="label reveal">
            {section.label}
          </span>

          <h2
            className="home-menu-title reveal"
            id="menu-title"
          >
            {section.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        </div>

        {/* <p className="side reveal">
          {section.description}
        </p> */}
      </div>

      {/* MENU LABEL LEGEND */}

      <div
        className="home-menu-legend reveal"
        aria-label="Menu legend"
      >
        {legend.map((mark) => (
          <span key={mark.css}>
            <i className={`mark ${mark.css}`}>
              {mark.symbol}
            </i>

            {" "}
            {mark.label}
          </span>
        ))}
      </div>

      {/* ALL MENU CATEGORIES */}

      <div
        className="home-menu-categories"
        aria-label={`${siteConfig.name} food menu`}
      >
        {menu.map((category) => {
          // Create a unique ID for each category.
          const categoryId = `category-${category.title
            .toLowerCase()
            .replace(/\s+/g, "-")}`;

          return (
            <section
              className="editorial-category reveal"
              key={category.title}
              aria-labelledby={categoryId}
            >
              {/* CATEGORY NAME */}

              <header className="editorial-category-head">
                <h3 id={categoryId}>
                  {category.title}
                </h3>

                <p>{category.description}</p>
              </header>

              {/* DISHES INSIDE CATEGORY */}

              <div className="editorial-items">
                {category.items.map((item) => (
                  <article
                    className="editorial-item"
                    key={item.name}
                  >
                    <div className="editorial-item-top">
                      {/* DISH NAME */}

                      <h4>{item.name}</h4>

                      {/* DISH LABELS */}

                      <DishMarks item={item} />

                      {/* DOTTED SEPARATOR */}

                      <span
                        className="editorial-dots"
                        aria-hidden="true"
                      />

                      {/* DISH PRICE */}

                      <strong>{item.price}</strong>
                    </div>

                    {/* DISH DESCRIPTION */}

                    <p>{item.description}</p>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* BOTTOM RESERVATION BUTTON */}

      <div className="home-menu-footer reveal">
        <p>{section.note}</p>

        <a
          href="#reservations"
          className="btn btn--gold"
        >
          <span>{section.reserveButton}</span>
        </a>
      </div>
    </>
  );
}

// ============================================================
// 3. SIGNATURE SECTION HEADING
// ============================================================

function SignatureHeading() {
  return (
    <header className="signature-intro">

      {/* SMALL BRAND LABEL */}

      <span className="signature-eyebrow">
        PREGO BAR & GRILL · VALLETTA
      </span>

      {/* LARGE MAIN HEADING */}

      <h2
        id="signature-title"
        className="signature-intro__headline"
      >
        MEDITERRANEAN
        <span>GRILL.</span>
      </h2>

      {/* HANDWRITTEN-STYLE SUBTITLE */}

      <p className="signature-intro__script">
        where Maltese tradition meets good food
      </p>

      {/* RESTAURANT DESCRIPTION */}

      <p className="signature-intro__description">
        At Prego, we celebrate the flavours of Malta
        and the Mediterranean. From traditional
        Maltese rabbit to delicious seafood, fresh
        pasta and dishes made for sharing, every
        meal is an invitation to enjoy good food
        and great company.
      </p>

      {/* ACTION BUTTONS */}

      <div className="signature-intro__actions">

        <a
          href="#full-menu"
          className="signature-intro__button signature-intro__button--primary"
        >
          Explore Our Menu
          <span aria-hidden="true">↓</span>
        </a>

        <a
          href="#reservations"
          className="signature-intro__button signature-intro__button--outline"
        >
          Reserve a Table
          <span aria-hidden="true">↗</span>
        </a>

      </div>

      {/* FEATURE LABELS */}

      <div className="signature-intro__features">

        <span>
          <span className="signature-feature-icon">◆</span>
          TRADITIONAL MALTESE FLAVOURS
        </span>

        <span>
          <span className="signature-feature-icon">✦</span>
          SEAFOOD & MEDITERRANEAN GRILL
        </span>

      </div>

    </header>
  );
}

// ============================================================
// 4. MAIN MENU PREVIEW
// ============================================================

// Final section order:
//
// 1. Restaurant Introduction
// 2. Full Restaurant Menu
//
// Signature Dishes and GSAP animation removed.

export default function MenuPreview() {
  return (
    <section
      className="section home-menu"
      id="menu"
      aria-labelledby="signature-title"
    >
      <div className="wrap">

        {/* PART 1: RESTAURANT INTRODUCTION */}

        <SignatureHeading />

        {/* PART 2: FULL RESTAURANT MENU */}

        <FullMenu />

      </div>
    </section>
  );
}
