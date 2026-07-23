export type Flavor = {
  id: string;
  name: string;
  tag: string;
  blend: string;
  description: string;
  color: string;
};

export const flavors: Flavor[] = [
  {
    id: "zaryad",
    name: "Заряд",
    tag: "Энергия",
    blend: "Имбирь + гуарана",
    description: "Мягкая бодрость без сахарных качелей — натуральная альтернатива кофе и энергетикам.",
    color: "#d98c3f",
  },
  {
    id: "balans",
    name: "Баланс",
    tag: "Кишечник",
    blend: "Мята + фенхель",
    description: "Живые пробиотические культуры поддерживают микробиом и лёгкое пищеварение.",
    color: "#7c9473",
  },
  {
    id: "shchit",
    name: "Щит",
    tag: "Иммунитет",
    blend: "Облепиха + куркума",
    description: "Плотный антиоксидантный состав для защиты организма в любой сезон.",
    color: "#c9622f",
  },
  {
    id: "fokus",
    name: "Фокус",
    tag: "Ясность ума",
    blend: "Матча + лимон",
    description: "Мягкий ноотропный подъём и концентрация без резких скачков и тревожности.",
    color: "#4f6b47",
  },
];
