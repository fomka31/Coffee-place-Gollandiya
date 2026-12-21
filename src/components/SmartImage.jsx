import { useMemo, useState } from 'react';
import { createWarmFallbackDataUri } from '../utils/media';

export default function SmartImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  loading = 'lazy',
  fetchPriority,
  width = 800,
  height = 600
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const fallbackSrc = useMemo(
    () => createWarmFallbackDataUri(fallbackLabel || alt || 'Голландия'),
    [fallbackLabel, alt]
  );

  return (
    <div className={`smart-image-wrap ${className}`}>
      <img
        src={failed ? fallbackSrc : src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className={`smart-image ${loaded || failed ? 'is-loaded' : 'is-loading'}`}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
      />
    </div>
  );
}
