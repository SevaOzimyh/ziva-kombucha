import { useState } from "react";
import { PlusIcon } from "../icons/Icons";
import { faqItems } from "../data/faq";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Вопросы</span>
          <h2>Частые вопросы о комбуче</h2>
        </div>

        <div className="faq">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div className="faq-item" data-open={isOpen} key={item.question}>
                <button
                  type="button"
                  className="faq-item__question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  {item.question}
                  <PlusIcon className="faq-item__icon" />
                </button>
                <div className="faq-item__answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
