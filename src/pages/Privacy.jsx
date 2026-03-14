import { useLanguage } from '../context/LanguageContext.jsx'
import './Legal.css'

export default function Privacy() {
  const { lang } = useLanguage()

  if (lang === 'en') {
    return (
      <div className="legalPage">
        <div className="legalContainer">
          <h1>Privacy Policy</h1>
          <p className="legalDate">Last updated: March 1, 2026</p>

          <section>
            <h2>1. General Provisions</h2>
            <p>This Privacy Policy describes how SecureNet ("we", "us", "our") collects, uses, and protects the personal data of service users.</p>
          </section>

          <section>
            <h2>2. Data We Collect</h2>
            <p>When registering and using the service, we may collect the following data:</p>
            <ul>
              <li>Email address</li>
              <li>Username</li>
              <li>Payment data (processed by a payment operator; we do not store card details)</li>
              <li>Technical data: IP address at registration, device type, app version</li>
            </ul>
          </section>

          <section>
            <h2>3. No-Logs Policy</h2>
            <p>SecureNet strictly adheres to a No-Logs policy. We do not record, store, or share with third parties:</p>
            <ul>
              <li>Browsing history</li>
              <li>DNS queries</li>
              <li>IP addresses when connecting to servers</li>
              <li>Traffic data and its content</li>
              <li>Session timestamps</li>
            </ul>
          </section>

          <section>
            <h2>4. How We Use Data</h2>
            <p>Collected data is used exclusively for:</p>
            <ul>
              <li>Creating and managing your account</li>
              <li>Processing payments and managing subscriptions</li>
              <li>Providing technical support</li>
              <li>Improving service quality</li>
            </ul>
          </section>

          <section>
            <h2>5. Sharing Data with Third Parties</h2>
            <p>We do not sell or share personal data with third parties, except as required by law or with explicit user consent.</p>
          </section>

          <section>
            <h2>6. Data Security</h2>
            <p>All data is transmitted over the secure HTTPS protocol. Passwords are stored in encrypted form. Access to databases is restricted and protected.</p>
          </section>

          <section>
            <h2>7. User Rights</h2>
            <p>You may at any time:</p>
            <ul>
              <li>Request information about stored data</li>
              <li>Update personal data in your dashboard</li>
              <li>Delete your account and all associated data</li>
            </ul>
          </section>

          <section>
            <h2>8. Cookies</h2>
            <p>The site uses only technical cookies required for authentication. We do not use advertising or analytics cookies without your consent.</p>
          </section>

          <section>
            <h2>9. Policy Changes</h2>
            <p>We reserve the right to modify this policy. Users will be notified of significant changes by email.</p>
          </section>

          <section>
            <h2>10. Contact</h2>
            <p>For privacy-related inquiries, please contact support through your dashboard or via the contact information listed on the site.</p>
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className="legalPage">
      <div className="legalContainer">
        <h1>Политика конфиденциальности</h1>
        <p className="legalDate">Последнее обновление: 1 марта 2026 г.</p>

        <section>
          <h2>1. Общие положения</h2>
          <p>Настоящая Политика конфиденциальности описывает, как SecureNet («мы», «нас», «наш») собирает, использует и защищает персональные данные пользователей сервиса.</p>
        </section>

        <section>
          <h2>2. Какие данные мы собираем</h2>
          <p>При регистрации и использовании сервиса мы можем собирать следующие данные:</p>
          <ul>
            <li>Адрес электронной почты</li>
            <li>Имя пользователя</li>
            <li>Данные об оплате (обрабатываются платёжным оператором, мы не храним реквизиты карт)</li>
            <li>Технические данные: IP-адрес при регистрации, тип устройства, версия приложения</li>
          </ul>
        </section>

        <section>
          <h2>3. Политика No-Logs</h2>
          <p>SecureNet строго придерживается политики No-Logs. Мы не записываем, не храним и не передаём третьим лицам:</p>
          <ul>
            <li>Историю посещённых сайтов</li>
            <li>DNS-запросы</li>
            <li>IP-адреса при подключении к серверам</li>
            <li>Данные о трафике и его содержимое</li>
            <li>Временны́е метки сессий</li>
          </ul>
        </section>

        <section>
          <h2>4. Как мы используем данные</h2>
          <p>Собранные данные используются исключительно для:</p>
          <ul>
            <li>Создания и управления учётной записью</li>
            <li>Обработки платежей и управления подпиской</li>
            <li>Технической поддержки пользователей</li>
            <li>Улучшения качества сервиса</li>
          </ul>
        </section>

        <section>
          <h2>5. Передача данных третьим лицам</h2>
          <p>Мы не продаём и не передаём персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством, или с явного согласия пользователя.</p>
        </section>

        <section>
          <h2>6. Защита данных</h2>
          <p>Все данные передаются по защищённому протоколу HTTPS. Пароли хранятся в зашифрованном виде. Доступ к базам данных ограничен и защищён.</p>
        </section>

        <section>
          <h2>7. Права пользователя</h2>
          <p>Вы вправе в любой момент:</p>
          <ul>
            <li>Запросить информацию о хранимых данных</li>
            <li>Изменить персональные данные в личном кабинете</li>
            <li>Удалить учётную запись и все связанные данные</li>
          </ul>
        </section>

        <section>
          <h2>8. Файлы cookie</h2>
          <p>Сайт использует только технические файлы cookie, необходимые для работы авторизации. Мы не используем рекламные или аналитические cookie без вашего согласия.</p>
        </section>

        <section>
          <h2>9. Изменения политики</h2>
          <p>Мы оставляем за собой право изменять данную политику. О существенных изменениях пользователи будут уведомлены по электронной почте.</p>
        </section>

        <section>
          <h2>10. Контакты</h2>
          <p>По вопросам конфиденциальности обращайтесь в службу поддержки через личный кабинет или через контакты, указанные на сайте.</p>
        </section>
      </div>
    </div>
  )
}
