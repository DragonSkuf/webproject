import { useState, useEffect } from 'react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { supabase } from '../../lib/supabase.js'
import { useNavigate } from 'react-router-dom'
import PaymentModal from '../PaymentModal/PaymentModal.jsx'
import './Tariffs.css'

const checkIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

// Extra static features per tier (by position: 0=basic, 1=pro, 2=business)
const extraFeatures = [
  [t => t('tariffs.no_logs')],
  [t => t('tariffs.no_logs'), t => t('tariffs.kill_switch'), t => t('tariffs.priority_support')],
  [t => t('tariffs.no_logs'), t => t('tariffs.kill_switch'), t => t('tariffs.dedicated_ip'), t => t('tariffs.support_247')],
]

export default function Tariffs() {
  const { t, lang } = useLanguage()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [tariffs, setTariffs] = useState([])
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [keyPopupOpen, setKeyPopupOpen] = useState(false)

  useEffect(() => {
    supabase.from('tariffs').select('*').order('price').then(({ data }) => {
      setTariffs(data || [])
    })
  }, [])

  const handleChoose = (tariff, isBasic) => {
    if (!user) { navigate('/register'); return }
    if (isBasic) { setKeyPopupOpen(true); return }
    setSelectedPlan({
      ...tariff,
      key: tariff.name.toLowerCase(),
      dbId: tariff.id,
      price: { ru: String(tariff.price), en: String(tariff.price) },
    })
  }

  return (
    <section className="tariffs" id="tariffs">
      <div className="container">
        <div className="tariffsHead">
          <h2 className="tariffsTitle">{t('tariffs.title')}</h2>
          <p className="tariffsSubtitle">{t('tariffs.subtitle')}</p>
        </div>

        <div className="tariffsGrid">
          {tariffs.map((tariff, idx) => {
            const isPopular = idx === 1
            const isBasic = tariff.price === 0 || tariff.price === '0'
            const nameKey = tariff.name.toLowerCase()
            const translatedName = t(`tariffs.${nameKey}_name`) !== `tariffs.${nameKey}_name`
              ? t(`tariffs.${nameKey}_name`)
              : tariff.name
            const translatedDesc = t(`tariffs.${nameKey}_desc`) !== `tariffs.${nameKey}_desc`
              ? t(`tariffs.${nameKey}_desc`)
              : ''

            const features = [
              tariff.devices_limit,
              tariff.speed_limit,
              tariff.data_count,
              ...(extraFeatures[idx] || extraFeatures[extraFeatures.length - 1]),
            ]

            return (
              <div key={tariff.id} className={`tariffsCard ${isPopular ? 'tariffsCardPopular' : ''}`}>
                {isPopular && (
                  <div className="tariffsPopularBadge">{t('tariffs.popular')}</div>
                )}
                <div className="tariffsPlanName">{translatedName}</div>
                <div className="tariffsPlanDesc">{translatedDesc}</div>

                <div className="tariffsPriceWrap">
                  <span className="tariffsCurrency">{lang === 'ru' ? '₽' : '$'}</span>
                  <span className="tariffsPrice">{tariff.price}</span>
                  <span className="tariffsPeriod">{t('tariffs.per_month')}</span>
                </div>

                <ul className="tariffsFeatures">
                  {features.map((f, i) => (
                    <li key={i} className="tariffsFeature">
                      <span className="tariffsCheck">{checkIcon}</span>
                      <span>{typeof f === 'function' ? f(t) : f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`tariffsBtn ${isPopular ? 'tariffsBtnPrimary' : 'tariffsBtnGhost'}`}
                  onClick={() => handleChoose(tariff, isBasic)}
                >
                  {isBasic ? t('tariffs.use_key') : t('tariffs.choose')}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {selectedPlan && (
        <PaymentModal
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
        />
      )}

      {keyPopupOpen && (
        <div className="tariffsKeyOverlay" onClick={() => setKeyPopupOpen(false)}>
          <div className="tariffsKeyPopup" onClick={(e) => e.stopPropagation()}>
            <button className="tariffsKeyClose" onClick={() => setKeyPopupOpen(false)} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <div className="tariffsKeyIcon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
              </svg>
            </div>
            <h3 className="tariffsKeyTitle">{t('tariffs.key_popup_title')}</h3>
            <p className="tariffsKeyText">{t('tariffs.key_popup_text')}</p>
            <button
              className="tariffsKeyBtn"
              onClick={() => { setKeyPopupOpen(false); navigate('/dashboard') }}
            >
              {t('tariffs.key_popup_btn')}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
