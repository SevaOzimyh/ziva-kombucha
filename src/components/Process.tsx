const steps = [
  {
    title: "Завариваем основу",
    description: "Отбираем чайные листья и завариваем чистую основу без ароматизаторов.",
  },
  {
    title: "Живая ферментация",
    description: "Культура SCOBY ферментирует напиток 7–10 дней, формируя вкус и пользу.",
  },
  {
    title: "Добавляем адаптогены",
    description: "На каждый вкус — свой суперфуд: имбирь, куркума, матча или фенхель.",
  },
  {
    title: "Разливаем вручную",
    description: "Небольшими партиями, чтобы культура оставалась живой до самой бутылки.",
  },
];

export function Process() {
  return (
    <section id="process" className="section section--alt">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Как это сделано</span>
          <h2>От чайного листа до живой бутылки</h2>
          <p>Никакой пастеризации и лишних добавок — только время и живая культура.</p>
        </div>

        <div className="process__steps">
          {steps.map((step, i) => (
            <div className="process-step" key={step.title}>
              <span className="process-step__num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
