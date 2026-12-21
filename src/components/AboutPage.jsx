import { ArrowRight, ExternalLink } from 'lucide-react';
import { BRAND } from '../data/brand';
import SmartImage from './SmartImage';
import GrainCard from './GrainCard';

export default function AboutPage({ shopStatus, onAdd, onNavigate }) {
  return (
    <div className="page-transition container">
      <section className="about-hero">
        <div>
          <span className="eyebrow">О компании</span>
          <h1 className="display-title about-title">
            Тихая привычка начинать утро с хорошего зерна
          </h1>
          <div className="about-story-paragraphs">
            {BRAND.storyParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
          <div style={{ marginTop: '1.8rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('menu')}
            >
              Перейти в меню
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="about-image-card">
          <SmartImage
            src={BRAND.aboutHeroImage}
            alt={BRAND.aboutHeroAlt}
            fallbackLabel="Голландия"
            loading="eager"
            width={960}
            height={1200}
            className="h-full"
          />
        </div>
      </section>

      <section className="section-block">
        <GrainCard onAddFilter={onAdd} />
      </section>

      <section className="section-block about-split-secondary">
        <div className="about-secondary-img">
          <SmartImage
            src={BRAND.aboutCraftImage}
            alt={BRAND.aboutCraftAlt}
            fallbackLabel="Фильтр-кофе"
            width={960}
            height={720}
            className="h-full"
          />
        </div>

        <div>
          <span className="eyebrow">Подход и адрес</span>
          <h2 className="display-title section-title">
            Без лишних украшений — только вкус и прозрачность
          </h2>
          <div className="about-facts-list">
            {BRAND.craftFacts.map((fact) => (
              <div key={fact.label} className="about-fact-row">
                <span>{fact.label}</span>
                <span>{fact.value}</span>
              </div>
            ))}
            <div className="about-fact-row">
              <span>Статус сейчас</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <span
                  className={`status-dot ${shopStatus.isOpen ? 'is-open' : 'is-closed'}`}
                  aria-hidden="true"
                />
                {shopStatus.label} ({shopStatus.detail})
              </span>
            </div>
          </div>

          <div className="map-links-row">
            <a
              className="btn btn-secondary btn-sm"
              href={BRAND.twoGisMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              2ГИС (демо-адрес)
              <ExternalLink size={13} />
            </a>
            <a
              className="btn btn-secondary btn-sm"
              href={BRAND.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Яндекс Карты
              <ExternalLink size={13} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
