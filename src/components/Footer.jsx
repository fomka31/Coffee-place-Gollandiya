import { ExternalLink } from 'lucide-react';
import { BRAND } from '../data/brand';

export default function Footer({ onNavigate, shopStatus }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            <div className="brand-mark">
              <span>{BRAND.name}</span>
              <span className="brand-dot" aria-hidden="true" />
            </div>
            <p className="muted-text" style={{ fontSize: '0.9rem', maxWidth: '34ch' }}>
              Кофейня утреннего ритма в тёплом минимализме. Все заказы готовятся строго на вынос.
            </p>
            <span
              className="muted-text"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem' }}
            >
              <span
                className={`status-dot ${shopStatus.isOpen ? 'is-open' : 'is-closed'}`}
                aria-hidden="true"
              />
              {shopStatus.label} · {shopStatus.detail}
            </span>
          </div>

          <div>
            <h3 className="footer-heading">Разделы</h3>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => onNavigate('home')}>Главная</button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('menu')}>Меню</button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')}>О нас</button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('account')}>Личный кабинет</button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Точка на вынос</h3>
            <ul className="footer-links">
              <li>{BRAND.address}</li>
              <li>{BRAND.hours}</li>
              <li className="muted-text">{BRAND.phone}</li>
              <li style={{ display: 'flex', gap: '0.9rem', paddingTop: '0.2rem' }}>
                <a href={BRAND.twoGisMapsUrl} target="_blank" rel="noopener noreferrer">
                  2ГИС <ExternalLink size={12} />
                </a>
                <a href={BRAND.yandexMapsUrl} target="_blank" rel="noopener noreferrer">
                  Яндекс Карты <ExternalLink size={12} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Кофейня «{BRAND.name}». Демонстрационная версия.</span>
          <span>Заказы, избранное и профиль сохраняются локально в браузере.</span>
        </div>
      </div>
    </footer>
  );
}
