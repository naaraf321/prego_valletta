
import ImageWithSkeleton from "@/components/ImageWithSkeleton/ImageWithSkeleton";
import { website } from "@/content/website";
import "./Gallery.css";

export default function Gallery() {
  const images = website.gallery.images;

  if (!images?.length) return null;

  return (
    <section
      id="gallery"
      className="section prego-gallery"
      aria-labelledby="gallery-title"
    >
      <div className="prego-gallery__wrap">

        {/* GALLERY HEADING */}

        <header className="prego-gallery__heading">
          <span className="prego-gallery__eyebrow">
            {website.gallery.label}
          </span>

          <h2 id="gallery-title">
            {website.gallery.title}
          </h2>
        </header>

        {/* MASONRY PHOTO GALLERY */}

        <div
          className="prego-gallery__grid"
          role="list"
          aria-label="Prego Bar and Grill photo gallery"
        >
          {images.map((image, index) => (
            <figure
              className="prego-gallery__item"
              key={`${image.src}-${index}`}
              role="listitem"
            >
              <div className="prego-gallery__image">
                <ImageWithSkeleton
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 560px) 46vw, (max-width: 820px) 30vw, (max-width: 1200px) 23vw, 22vw"
                  loading="lazy"
                  quality={72}
                />
              </div>

              {image.caption && (
                <figcaption className="prego-gallery__caption">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
