import { PreorderForm } from "./PreorderForm";

export function Preorder() {
  return (
    <section id="preorder" className="section">
      <div className="container preorder__inner">
        <div className="preorder__text">
          <span className="eyebrow">Скоро в продаже</span>
          <h2>Попробуйте первыми</h2>
          <p>
            Мы готовим первую партию к выпуску. Оставьте контакты — сообщим о старте
            продаж и дадим специальную цену тем, кто записался заранее.
          </p>
        </div>

        <PreorderForm />
      </div>
    </section>
  );
}
