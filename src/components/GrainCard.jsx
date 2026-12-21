import { Coffee, Plus } from 'lucide-react';
import { GRAIN_OF_THE_WEEK } from '../data/brand';

export default function GrainCard({ compact = false, onAddFilter }) {
  if (compact) {
    return (
      <div className="grain-card grain-card-compact" aria-label="Зерно недели">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxWidth: '58ch' }}>
          <span className="eyebrow">
            <Coffee size={13} strokeWidth={2} />
            {GRAIN_OF_THE_WEEK.label}
          </span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
            <strong className="display-title" style={{ fontSize: '1.55rem' }}>
              {GRAIN_OF_THE_WEEK.title}
            </strong>
            <span className="muted-text" style={{ fontSize: '0.84rem' }}>
              {GRAIN_OF_THE_WEEK.process} · {GRAIN_OF_THE_WEEK.descriptors.join(', ')}
            </span>
          </div>
        </div>

        {onAddFilter && (
          <button
            type="button"
            className="btn btn-subtle btn-sm"
            onClick={() => onAddFilter(GRAIN_OF_THE_WEEK.recommendedItemId)}
          >
            <Plus size={14} />
            Фильтр на этом зерне
          </button>
        )}
      </div>
    );
  }

  return (
    <article className="grain-card">
      <span className="eyebrow">
        <Coffee size={13} strokeWidth={2} />
        {GRAIN_OF_THE_WEEK.label}
      </span>
      <h2 className="display-title section-title" style={{ marginTop: 0 }}>
        {GRAIN_OF_THE_WEEK.title}
      </h2>
      <p className="muted-text" style={{ maxWidth: '58ch', lineHeight: 1.65 }}>
        {GRAIN_OF_THE_WEEK.summary}
      </p>

      <div className="grain-meta-row">
        {GRAIN_OF_THE_WEEK.descriptors.map((desc) => (
          <span key={desc} className="grain-tag">
            {desc}
          </span>
        ))}
      </div>

      <div className="grain-facts-grid">
        <div>
          <span className="grain-fact-label">Регион</span>
          <strong>{GRAIN_OF_THE_WEEK.region}</strong>
        </div>
        <div>
          <span className="grain-fact-label">Обработка</span>
          <strong>{GRAIN_OF_THE_WEEK.process}</strong>
        </div>
        <div>
          <span className="grain-fact-label">Обжарка</span>
          <strong>{GRAIN_OF_THE_WEEK.roast}</strong>
        </div>
      </div>

      {onAddFilter && (
        <div style={{ paddingTop: '0.35rem' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onAddFilter(GRAIN_OF_THE_WEEK.recommendedItemId)}
          >
            <Plus size={14} />
            Попробовать фильтр-кофе
          </button>
        </div>
      )}
    </article>
  );
}
