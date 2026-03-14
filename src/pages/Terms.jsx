import { useLanguage } from '../context/LanguageContext.jsx'
import './Legal.css'

export default function Terms() {
  const { lang } = useLanguage()

  if (lang === 'en') {
    return (
      <div className="legalPage">
        <div className="legalContainer">
          <h1>Terms of Service</h1>
          <p className="legalDate">Last updated: March 1, 2026</p>

          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>By using the SecureNet service, you agree to these Terms of Service. If you do not agree, please do not use the service.</p>
          </section>

          <section>
            <h2>2. Service Description</h2>
            <p>SecureNet provides a secure network connection service (VPN) that encrypts internet traffic and protects user privacy.</p>
          </section>

          <section>
            <h2>3. Registration and Account</h2>
            <p>Registration is required to use the service. Users must:</p>
            <ul>
              <li>Provide accurate information during registration</li>
              <li>Keep their account and password secure</li>
              <li>Notify us immediately of any unauthorized account use</li>
            </ul>
          </section>

          <section>
            <h2>4. Acceptable Use</h2>
            <p>Users agree not to use the service for:</p>
            <ul>
              <li>Any illegal activity</li>
              <li>Distributing malicious software</li>
              <li>Infringing copyrights or intellectual property rights</li>
              <li>Sending spam or unsolicited messages</li>
              <li>Attacking computer systems or networks</li>
            </ul>
          </section>

          <section>
            <h2>5. Pricing and Payment</h2>
            <p>Subscription prices are listed on the pricing page. Payment is made in advance for the selected period. Refunds are available within 7 days of payment by contacting support.</p>
          </section>

          <section>
            <h2>6. Limitation of Liability</h2>
            <p>SecureNet is not liable for:</p>
            <ul>
              <li>Temporary service unavailability due to technical issues</li>
              <li>Actions of users who violate these terms</li>
              <li>Indirect damages arising from use of the service</li>
            </ul>
          </section>

          <section>
            <h2>7. Termination of Access</h2>
            <p>We reserve the right to suspend or terminate access to the service in case of a violation of these terms without refund.</p>
          </section>

          <section>
            <h2>8. Intellectual Property</h2>
            <p>All rights to the SecureNet software, design, and trademarks belong to the rights holder. Copying or use without permission is prohibited.</p>
          </section>

          <section>
            <h2>9. Changes to Terms</h2>
            <p>We may modify these terms. Continued use of the service after notification of changes constitutes acceptance of the new terms.</p>
          </section>

          <section>
            <h2>10. Governing Law</h2>
            <p>These terms are governed by applicable law. Disputes shall be resolved through negotiation, and if no agreement is reached, through the courts.</p>
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className="legalPage">
      <div className="legalContainer">
        <h1>Условия использования</h1>
        <p className="legalDate">Последнее обновление: 1 марта 2026 г.</p>

        <section>
          <h2>1. Принятие условий</h2>
          <p>Используя сервис SecureNet, вы соглашаетесь с настоящими Условиями использования. Если вы не согласны с условиями, пожалуйста, не используйте сервис.</p>
        </section>

        <section>
          <h2>2. Описание сервиса</h2>
          <p>SecureNet предоставляет услугу защищённого сетевого подключения (VPN), обеспечивающую шифрование интернет-трафика и защиту конфиденциальности пользователей.</p>
        </section>

        <section>
          <h2>3. Регистрация и учётная запись</h2>
          <p>Для использования сервиса необходима регистрация. Пользователь обязан:</p>
          <ul>
            <li>Предоставить достоверные данные при регистрации</li>
            <li>Обеспечить безопасность своей учётной записи и пароля</li>
            <li>Немедленно уведомить нас о несанкционированном использовании аккаунта</li>
          </ul>
        </section>

        <section>
          <h2>4. Допустимое использование</h2>
          <p>Пользователь обязуется не использовать сервис для:</p>
          <ul>
            <li>Незаконной деятельности любого рода</li>
            <li>Распространения вредоносного программного обеспечения</li>
            <li>Нарушения авторских прав и прав интеллектуальной собственности</li>
            <li>Рассылки спама и нежелательных сообщений</li>
            <li>Атак на компьютерные системы и сети</li>
          </ul>
        </section>

        <section>
          <h2>5. Тарифы и оплата</h2>
          <p>Стоимость подписки указана на странице тарифов. Оплата производится авансом за выбранный период. Возврат средств осуществляется в течение 7 дней с момента оплаты при обращении в поддержку.</p>
        </section>

        <section>
          <h2>6. Ограничение ответственности</h2>
          <p>SecureNet не несёт ответственности за:</p>
          <ul>
            <li>Временную недоступность сервиса по техническим причинам</li>
            <li>Действия пользователей, нарушающих данные условия</li>
            <li>Косвенные убытки, возникшие в связи с использованием сервиса</li>
          </ul>
        </section>

        <section>
          <h2>7. Прекращение доступа</h2>
          <p>Мы оставляем за собой право приостановить или прекратить доступ к сервису при нарушении настоящих условий без возврата оплаченных средств.</p>
        </section>

        <section>
          <h2>8. Интеллектуальная собственность</h2>
          <p>Все права на программное обеспечение, дизайн и торговые марки SecureNet принадлежат правообладателю. Копирование и использование без разрешения запрещено.</p>
        </section>

        <section>
          <h2>9. Изменения условий</h2>
          <p>Мы вправе изменять настоящие условия. Продолжение использования сервиса после уведомления об изменениях означает согласие с новыми условиями.</p>
        </section>

        <section>
          <h2>10. Применимое право</h2>
          <p>Настоящие условия регулируются действующим законодательством. Споры решаются путём переговоров, а при недостижении соглашения — в судебном порядке.</p>
        </section>
      </div>
    </div>
  )
}
