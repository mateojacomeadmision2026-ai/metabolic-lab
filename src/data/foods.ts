/**
 * Composición aproximada por 100 g de porción comestible. Valores redondeados a partir de tablas
 * de composición (orientación: USDA FoodData Central). La composición real varía con la variedad,
 * la cocción y la marca: son datos didácticos, no para planificación dietética clínica.
 */
export interface Food {
  id: string;
  name: string;
  group: 'cereales' | 'legumbres' | 'frutas' | 'verduras' | 'lácteos' | 'proteicos' | 'grasas' | 'dulces' | 'bebidas';
  carbs: number; // carbohidratos disponibles (g)
  fiber: number; // g
  protein: number; // g
  fat: number; // g
  sugars: number; // g (incluidos en carbs)
  defaultPortion: number; // g
}

export const FOODS: Food[] = [
  { id: 'pan-blanco', name: 'Pan blanco', group: 'cereales', carbs: 49, fiber: 2.7, protein: 9, fat: 3.2, sugars: 5, defaultPortion: 60 },
  { id: 'pan-integral', name: 'Pan integral', group: 'cereales', carbs: 41, fiber: 6.8, protein: 12, fat: 3.5, sugars: 6, defaultPortion: 60 },
  { id: 'arroz', name: 'Arroz blanco cocido', group: 'cereales', carbs: 28, fiber: 0.4, protein: 2.7, fat: 0.3, sugars: 0.1, defaultPortion: 150 },
  { id: 'avena', name: 'Copos de avena', group: 'cereales', carbs: 57, fiber: 10, protein: 13, fat: 6.5, sugars: 1, defaultPortion: 40 },
  { id: 'pasta', name: 'Pasta cocida', group: 'cereales', carbs: 30, fiber: 1.8, protein: 5.8, fat: 0.9, sugars: 0.6, defaultPortion: 180 },
  { id: 'papa', name: 'Papa cocida', group: 'verduras', carbs: 18, fiber: 1.8, protein: 1.9, fat: 0.1, sugars: 0.9, defaultPortion: 200 },
  { id: 'lentejas', name: 'Lentejas cocidas', group: 'legumbres', carbs: 12, fiber: 7.9, protein: 9, fat: 0.4, sugars: 1.8, defaultPortion: 180 },
  { id: 'frijoles', name: 'Frijoles cocidos', group: 'legumbres', carbs: 15, fiber: 6.4, protein: 8.7, fat: 0.5, sugars: 0.3, defaultPortion: 180 },
  { id: 'manzana', name: 'Manzana', group: 'frutas', carbs: 11.5, fiber: 2.4, protein: 0.3, fat: 0.2, sugars: 10, defaultPortion: 180 },
  { id: 'platano', name: 'Plátano / banano', group: 'frutas', carbs: 20, fiber: 2.6, protein: 1.1, fat: 0.3, sugars: 12, defaultPortion: 120 },
  { id: 'naranja', name: 'Naranja', group: 'frutas', carbs: 9.4, fiber: 2.4, protein: 0.9, fat: 0.1, sugars: 9, defaultPortion: 150 },
  { id: 'brocoli', name: 'Brócoli cocido', group: 'verduras', carbs: 4, fiber: 3.3, protein: 2.4, fat: 0.4, sugars: 1.4, defaultPortion: 150 },
  { id: 'ensalada', name: 'Lechuga y tomate', group: 'verduras', carbs: 2.5, fiber: 1.3, protein: 1, fat: 0.2, sugars: 2, defaultPortion: 150 },
  { id: 'leche', name: 'Leche entera', group: 'lácteos', carbs: 4.8, fiber: 0, protein: 3.3, fat: 3.3, sugars: 4.8, defaultPortion: 250 },
  { id: 'yogur', name: 'Yogur natural', group: 'lácteos', carbs: 4.7, fiber: 0, protein: 3.5, fat: 3.3, sugars: 4.7, defaultPortion: 125 },
  { id: 'queso', name: 'Queso curado', group: 'lácteos', carbs: 1.3, fiber: 0, protein: 25, fat: 33, sugars: 0.5, defaultPortion: 30 },
  { id: 'huevo', name: 'Huevo', group: 'proteicos', carbs: 0.7, fiber: 0, protein: 12.6, fat: 9.5, sugars: 0.4, defaultPortion: 60 },
  { id: 'pollo', name: 'Pechuga de pollo cocinada', group: 'proteicos', carbs: 0, fiber: 0, protein: 31, fat: 3.6, sugars: 0, defaultPortion: 120 },
  { id: 'pescado', name: 'Pescado blanco cocinado', group: 'proteicos', carbs: 0, fiber: 0, protein: 23, fat: 1.5, sugars: 0, defaultPortion: 150 },
  { id: 'salmon', name: 'Salmón cocinado', group: 'proteicos', carbs: 0, fiber: 0, protein: 25, fat: 12, sugars: 0, defaultPortion: 120 },
  { id: 'aceite', name: 'Aceite de oliva', group: 'grasas', carbs: 0, fiber: 0, protein: 0, fat: 100, sugars: 0, defaultPortion: 10 },
  { id: 'aguacate', name: 'Aguacate', group: 'grasas', carbs: 1.8, fiber: 6.7, protein: 2, fat: 15, sugars: 0.7, defaultPortion: 80 },
  { id: 'nueces', name: 'Nueces', group: 'grasas', carbs: 7, fiber: 6.7, protein: 15, fat: 65, sugars: 2.6, defaultPortion: 30 },
  { id: 'azucar', name: 'Azúcar de mesa', group: 'dulces', carbs: 100, fiber: 0, protein: 0, fat: 0, sugars: 100, defaultPortion: 10 },
  { id: 'galletas', name: 'Galletas', group: 'dulces', carbs: 68, fiber: 2, protein: 6, fat: 20, sugars: 25, defaultPortion: 30 },
  { id: 'refresco', name: 'Refresco azucarado', group: 'bebidas', carbs: 10.6, fiber: 0, protein: 0, fat: 0, sugars: 10.6, defaultPortion: 330 },
  { id: 'zumo', name: 'Zumo de naranja', group: 'bebidas', carbs: 10, fiber: 0.2, protein: 0.7, fat: 0.2, sugars: 8.4, defaultPortion: 200 },
];

export const FOOD_BY_ID: Record<string, Food> = Object.fromEntries(FOODS.map((f) => [f.id, f]));
