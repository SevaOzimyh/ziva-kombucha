import { Bottle } from "../icons/Bottle";
import { flavors } from "../data/flavors";

export function Flavors() {
  return (
    <section id="flavors" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Линейка</span>
          <h2>4 вкуса, 4 задачи</h2>
          <p>Выбирайте по цели или собирайте пробный набор из всей линейки.</p>
        </div>

        <div className="flavors__grid">
          {flavors.map((flavor) => (
            <div className="flavor-card" key={flavor.id}>
              <div className="flavor-card__art" style={{ background: `${flavor.color}1a` }}>
                <Bottle liquid={flavor.color} height={150} />
              </div>
              <div className="flavor-card__body">
                <span className="flavor-card__tag">{flavor.tag}</span>
                <h3>{flavor.name}</h3>
                <p className="flavor-card__blend">{flavor.blend}</p>
                <p className="flavor-card__desc">{flavor.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
