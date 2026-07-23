import { SparkIcon, DropletIcon, ShieldIcon, LeafIcon } from "../icons/Icons";

const benefits = [
  {
    icon: SparkIcon,
    title: "Энергия и бодрость",
    description: "Натуральный подъём тонуса без резкого спада — здоровая замена кофе и энергетикам.",
  },
  {
    icon: DropletIcon,
    title: "Здоровье кишечника",
    description: "Живые пробиотические культуры поддерживают баланс микробиома каждый день.",
  },
  {
    icon: ShieldIcon,
    title: "Иммунитет и антиоксиданты",
    description: "Плотный состав природных антиоксидантов помогает организму сопротивляться нагрузкам.",
  },
  {
    icon: LeafIcon,
    title: "Фокус и ясность ума",
    description: "Мягкая концентрация и ясность без тревожности и перегрузки нервной системы.",
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Зачем это вам</span>
          <h2>Одна привычка — четыре эффекта</h2>
          <p>Каждый вкус линейки решает свою задачу, но все они начинаются с одной живой культуры.</p>
        </div>

        <div className="benefits__grid">
          {benefits.map((b) => (
            <div className="benefit-card" key={b.title}>
              <div className="benefit-card__icon">
                <b.icon />
              </div>
              <h3>{b.title}</h3>
              <p>{b.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
