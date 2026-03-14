import { useLanguage } from '../../context/LanguageContext.jsx'
import './Reviews.css'

const reviewKeys = [
  { key: 'r1', initials: 'AK' },
  { key: 'r2', initials: 'MC' },
  { key: 'r3', initials: 'DV' },
]

export default function Reviews() {
  const { t } = useLanguage()

  return (
    <section className="reviews">
      <div className="container">
        <div className="reviewsHead">
          <h2 className="reviewsTitle">{t('reviews.title')}</h2>
          <p className="reviewsSubtitle">{t('reviews.subtitle')}</p>
        </div>
        <div className="reviewsGrid">
          {reviewKeys.map(({ key, initials }) => (
            <div key={key} className="reviewsCard">
              <div className="reviewsStars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className="reviewsStar">★</span>
                ))}
              </div>
              <p className="reviewsText">{t(`reviews.${key}_text`)}</p>
              <div className="reviewsAuthor">
                <div className="reviewsAvatar">{initials}</div>
                <div>
                  <div className="reviewsName">{t(`reviews.${key}_name`)}</div>
                  <div className="reviewsRole">{t(`reviews.${key}_role`)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
