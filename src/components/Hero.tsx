import { Bottle } from "../icons/Bottle";
import { LeafIcon, DropletIcon, ShieldIcon } from "../icons/Icons";
import { flavors } from "../data/flavors";

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="eyebrow">Функциональная комбуча</span>
          <h1 className="hero__title">
            Живая ферментация. <em>Настоящая</em> польза.
          </h1>
          <p className="hero__subtitle">
            ЖИВА — линейка напитков на основе живой культуры SCOBY. Каждая бутылка
            работает на конкретную задачу: энергию, кишечник, иммунитет или фокус.
          </p>
          <div className="hero__actions">
            <a href="#preorder" className="btn btn--accent">
              Записаться в лист ожидания
            </a>
            <a href="#flavors" className="btn btn--ghost">
              Смотреть вкусы
            </a>
          </div>
          <div className="hero__badges">
            <span className="hero__badge">
              <LeafIcon /> Без добавленного сахара
            </span>
            <span className="hero__badge">
              <DropletIcon /> Живые культуры
            </span>
            <span className="hero__badge">
              <ShieldIcon /> 100% натурально
            </span>
          </div>
        </div>

        <div className="hero__art">
          {flavors.map((flavor, i) => (
            <div
              key={flavor.id}
              className="hero__bottle"
              style={{ marginBottom: i % 2 === 0 ? 0 : 24 }}
            >
              <Bottle liquid={flavor.color} height={i % 2 === 0 ? 220 : 190} />
              <span className="hero__bottle-label">{flavor.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
