export interface Meal {
  id: string;
  time: string;
  title: string;
  foods: Food[];
  totalProtein: number;
}

export interface Food {
  name: string;
  protein: number;
  description?: string;
}

export const dietData: Meal[] = [
  {
    id: "breakfast",
    time: "5h30",
    title: "Ao acordar",
    foods: [
      { name: "2 ovos inteiros + 4 claras", protein: 26 },
      { name: "1 copo de leite desnatado (200ml)", protein: 8 },
      { name: "1 fatia de pão integral ou 3 colheres de aveia", protein: 0 }
    ],
    totalProtein: 34
  },
  {
    id: "morning-snack",
    time: "9h",
    title: "Lanche no trabalho",
    foods: [
      { name: "1 sanduíche com 2 fatias de pão integral + 80g de frango desfiado", protein: 25 },
      { name: "1 colher de sopa de pasta de amendoim", protein: 4 }
    ],
    totalProtein: 29
  },
  {
    id: "lunch",
    time: "12h",
    title: "Almoço",
    foods: [
      { name: "150g de peito de frango grelhado", protein: 45 },
      { name: "Arroz integral + feijão ou legumes", protein: 0 },
      { name: "1 ovo cozido ou frito com pouco óleo", protein: 6 }
    ],
    totalProtein: 51
  },
  {
    id: "afternoon-snack",
    time: "16h",
    title: "Lanche da tarde",
    foods: [
      { name: "4 claras de ovo + 1 ovo inteiro (omelete)", protein: 22 },
      { name: "1 banana ou outra fruta", protein: 0 },
      { name: "1 colher de pasta de amendoim", protein: 4 }
    ],
    totalProtein: 26
  },
  {
    id: "dinner",
    time: "19h30",
    title: "Pós-treino / Jantar",
    foods: [
      { name: "120g de frango grelhado ou cozido", protein: 36 },
      { name: "Vegetais + arroz ou batata-doce", protein: 0 }
    ],
    totalProtein: 36
  },
  {
    id: "night-snack",
    time: "21h",
    title: "Ceia leve antes de dormir",
    foods: [
      { name: "1 copo de leite desnatado (200ml)", protein: 8 },
      { name: "1 colher de pasta de amendoim", protein: 4 }
    ],
    totalProtein: 12
  }
];

export const totalDailyProtein = dietData.reduce((sum, meal) => sum + meal.totalProtein, 0);
export const proteinGoal = { min: 170, max: 200 };