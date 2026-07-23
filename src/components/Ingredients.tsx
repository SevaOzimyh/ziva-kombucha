import { LeafIcon, DropletIcon, ShieldIcon, SparkIcon, CheckIcon } from "../icons/Icons";

const badges = [
  { icon: LeafIcon, label: "Без добавленного сахара" },
  { icon: DropletIcon, label: "Живые пробиотические культуры" },
  { icon: ShieldIcon, label: "100% натуральные ингредиенты" },
  { icon: CheckIcon, label: "Веганский продукт" },
  { icon: SparkIcon, label: "Без глютена" },
];

export function Ingredients() {
  return (
    <section id="ingredients" className="section section--alt">
      <div className="container ingredients__inner">
        <div>
          <span className="eyebrow">Состав</span>
          <h2 style={{ fontSize: "clamp(1.75rem, 1.4rem + 1.5vw, 2.25rem)", marginBottom: "1rem" }}>
            Только то, что нужно культуре
          </h2>
          <p style={{ color: "var(--color-text-muted)" }}>
            Мы не добавляем консерванты, ароматизаторы и лишний сахар — вкус и польза
            рождаются в процессе живой ферментации.
          </p>
        </div>

        <div className="ingredients__badges">
          {badges.map((b) => (
            <span className="ingredient-badge" key={b.label}>
              <b.icon /> {b.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
