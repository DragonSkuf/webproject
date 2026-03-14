import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './FAQ.css'

const questions = ['q1', 'q2', 'q3', 'q4', 'q5']

export default function FAQ() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(null)

  const toggle = (i) => setOpen(open === i ? null : i)

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faqHead">
          <h2 className="faqTitle">{t('faq.title')}</h2>
          <p className="faqSubtitle">{t('faq.subtitle')}</p>
        </div>

        <div className="faqList">
          {questions.map((q, i) => (
            <div
              key={q}
              className={`faqItem ${open === i ? 'faqItemOpen' : ''}`}
            >
              <button className="faqQuestion" onClick={() => toggle(i)}>
                <span>{t(`faq.${q}`)}</span>
                <span className="faqChevron">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </span>
              </button>
              <div className="faqAnswer">
                <p>{t(`faq.${q.replace('q', 'a')}`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
