import { useState, type FormEvent } from "react";
import { CheckIcon } from "../icons/Icons";
import { flavors } from "../data/flavors";

type Status = "idle" | "submitting" | "success" | "error";

export function PreorderForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const data = Object.fromEntries(new FormData(event.currentTarget));

    try {
      // TODO: подключить реальный приём заявок — например, Formspree,
      // Google Sheets через Apps Script, или собственный API-эндпоинт.
      // Сейчас форма не отправляет данные никуда, только проверяет UX.
      await new Promise((resolve) => setTimeout(resolve, 600));
      console.log("Заявка на предзаказ:", data);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="preorder-form">
        <div className="form-success">
          <CheckIcon className="form-success__icon" />
          <h3>Вы в списке!</h3>
          <p>Сообщим о старте продаж и дадим специальную цену первым подписчикам.</p>
        </div>
      </div>
    );
  }

  return (
    <form className="preorder-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Имя</label>
          <input id="name" name="name" type="text" placeholder="Как к вам обращаться" required />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@mail.com" required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="phone">Телефон (необязательно)</label>
          <input id="phone" name="phone" type="tel" placeholder="+7 900 000-00-00" />
        </div>
        <div className="form-field">
          <label htmlFor="flavor">Любимый вкус</label>
          <select id="flavor" name="flavor" defaultValue="">
            <option value="" disabled>
              Выберите вкус
            </option>
            {flavors.map((f) => (
              <option key={f.id} value={f.name}>
                {f.name} — {f.tag}
              </option>
            ))}
            <option value="Не определился">Не определился(-ась)</option>
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn--accent btn--block" disabled={status === "submitting"}>
        {status === "submitting" ? "Отправляем…" : "Записаться в лист ожидания"}
      </button>

      {status === "error" ? <p className="form-error">Что-то пошло не так, попробуйте ещё раз.</p> : null}

      <p className="form-note">
        Нажимая кнопку, вы соглашаетесь на получение новостей о запуске. Без спама.
      </p>
    </form>
  );
}
