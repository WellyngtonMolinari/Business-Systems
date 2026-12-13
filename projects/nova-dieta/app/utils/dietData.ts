export interface Food {
  name: string;
  protein: number;
  quantity?: string;
}

export interface Meal {
  id: string;
  time: string;
  title: string;
  foods: Food[];
  totalProtein: number;
  emoji: string;
}

export const dietData: Meal[] = [
  {
    id: "breakfast",
    time: "05:30",
    title: "Café da Manhã (ao acordar)",
    emoji: "🌅",
    foods: [
      { name: "2 ovos inteiros + 4 claras", protein: 26 },
      { name: "1 copo de leite desnatado (200ml)", protein: 8 },
      { name: "1 fatia de pão integral ou 3 colheres de aveia", protein: 0 }
    ],
    totalProtein: 34
  },
  {
    id: "morning-snack",
    time: "09:00",
    title: "Lanche da Manhã (no trabalho)",
    emoji: "☕",
    foods: [
      { name: "1 sanduíche com 2 fatias de pão integral + 80g de frango desfiado", protein: 25 },
      { name: "1 colher de sopa de pasta de amendoim", protein: 4 }
    ],
    totalProtein: 29
  },
  {
    id: "lunch",
    time: "12:00",
    title: "Almoço",
    emoji: "🍽️",
    foods: [
      { name: "150g de peito de frango grelhado", protein: 45 },
      { name: "Arroz integral + feijão ou legumes", protein: 0 },
      { name: "1 ovo cozido ou frito com pouco óleo", protein: 6 }
    ],
    totalProtein: 51
  },
  {
    id: "afternoon-snack",
    time: "16:00",
    title: "Lanche da Tarde",
    emoji: "🍌",
    foods: [
      { name: "4 claras de ovo + 1 ovo inteiro (omelete)", protein: 22 },
      { name: "1 banana ou outra fruta", protein: 0 },
      { name: "1 colher de pasta de amendoim", protein: 4 }
    ],
    totalProtein: 26
  },
  {
    id: "dinner",
    time: "19:30",
    title: "Pós-treino / Jantar",
    emoji: "🏋️‍♂️",
    foods: [
      { name: "120g de frango grelhado ou cozido", protein: 36 },
      { name: "Vegetais + arroz ou batata-doce", protein: 0 }
    ],
    totalProtein: 36
  },
  {
    id: "evening-snack",
    time: "21:00",
    title: "Ceia Leve (antes de dormir)",
    emoji: "🌙",
    foods: [
      { name: "1 copo de leite desnatado (200ml)", protein: 8 },
      { name: "1 colher de pasta de amendoim", protein: 4 }
    ],
    totalProtein: 12
  }
];

export const totalDailyProtein = dietData.reduce((total, meal) => total + meal.totalProtein, 0);