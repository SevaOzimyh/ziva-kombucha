export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="logo">
              ЖИВ<span>А</span>
            </span>
            <p>Функциональные напитки на основе живой ферментации комбучи.</p>
          </div>

          <div className="footer__col">
            <h4>Навигация</h4>
            <ul>
              <li><a href="#benefits">Польза</a></li>
              <li><a href="#flavors">Вкусы</a></li>
              <li><a href="#faq">Вопросы</a></li>
              <li><a href="#preorder">Записаться</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Контакты</h4>
            <ul>
              <li><a href="mailto:hello@ziva-drink.ru">hello@ziva-drink.ru</a></li>
              <li><a href="#preorder">Оптовые закупки</a></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {year} ЖИВА. Все права защищены.</span>
          <span>Название и дизайн — рабочий вариант.</span>
        </div>
      </div>
    </footer>
  );
}
