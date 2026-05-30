import { useState } from "react";
import { IonButton, IonIcon } from "@ionic/react";
import { chevronBackOutline, chevronForwardOutline, locationOutline, calendarOutline } from "ionicons/icons";
import { BannerSlide } from "../types";

interface FeaturedBannerProps {
  slides: BannerSlide[];
}

const FeaturedBanner: React.FC<FeaturedBannerProps> = ({ slides }) => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setCurrent((i) => (i === slides.length - 1 ? 0 : i + 1));

  if (!slides.length) return null;

  const slide = slides[current];

  return (
    <div className="banner-container">
      {/* Background Image */}
      <div
        className="banner-image"
        style={{ backgroundImage: `url(${slide.image})` }}
      />

      {/* Overlay */}
      <div className="banner-overlay" />

      {/* Content */}
      <div className="banner-content">
        <span className="banner-tag">{slide.tag}</span>
        <h2 className="banner-title">{slide.title}</h2>
        <div className="banner-meta">
          <span className="banner-meta-item">
            <IonIcon icon={calendarOutline} />
            {slide.date}
          </span>
          <span className="banner-meta-item">
            <IonIcon icon={locationOutline} />
            {slide.location}
          </span>
        </div>
        <p className="banner-description">{slide.description}</p>
        <IonButton className="banner-btn" fill="solid">
          Learn More →
        </IonButton>
      </div>

      {/* Prev / Next arrows */}
      <button className="banner-arrow banner-arrow-left" onClick={prev}>
        <IonIcon icon={chevronBackOutline} />
      </button>
      <button className="banner-arrow banner-arrow-right" onClick={next}>
        <IonIcon icon={chevronForwardOutline} />
      </button>

      {/* Dots */}
      <div className="banner-dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`banner-dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedBanner;