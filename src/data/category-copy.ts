import type { GeneratedCategory } from "./catalog-types";

type CategoryCopy = Pick<GeneratedCategory, "descriptionEn" | "descriptionFr"> & {
  nameEs: string;
  descriptionEs: string;
};

const copy = new Map<string, CategoryCopy>([
  [
    "cat-fried-chicken",
    {
      nameEs: "Pollo frito",
      descriptionFr: "Repas de poulet frit avec frites, sauce et salade de chou.",
      descriptionEn: "Fried chicken meals with fries, sauce and coleslaw.",
      descriptionEs: "Comidas de pollo frito con papas fritas, salsa y ensalada de col.",
    },
  ],
  [
    "cat-wings-nuggets",
    {
      nameEs: "Alitas y nuggets",
      descriptionFr: "Ailes ou croquettes de poulet avec frites, sauce et boisson.",
      descriptionEn: "Chicken wings or nuggets with fries, sauce and a drink.",
      descriptionEs: "Alitas o nuggets de pollo con papas fritas, salsa y bebida.",
    },
  ],
  [
    "cat-trios",
    {
      nameEs: "Tríos del 1 al 18",
      descriptionFr: "Des trios avec boisson, du burger à la pizza-ghetti.",
      descriptionEn: "Meals with a drink, from burgers to pizza and spaghetti.",
      descriptionEs: "Comidas con bebida, desde hamburguesas hasta pizza con espaguetis.",
    },
  ],
  [
    "cat-family-combos",
    {
      nameEs: "Combos familiares",
      descriptionFr: "Tacos à partager, quatre assiettes ou quatre trios de pitas avec boissons.",
      descriptionEn: "Family tacos, four platters or four pita meals with drinks.",
      descriptionEs: "Tacos para compartir, cuatro platos o cuatro tríos de pitas con bebidas.",
    },
  ],
  [
    "cat-pizza",
    {
      nameEs: "Pizza",
      descriptionFr: "Pizzas de 8, 10, 12 ou 14 po et pains magiques maison.",
      descriptionEn: "Pizzas in 8, 10, 12 or 14 inches and house-made magic bread.",
      descriptionEs: "Pizzas de 8, 10, 12 o 14 pulgadas y pan mágico de la casa.",
    },
  ],
  [
    "cat-double-pizza",
    {
      nameEs: "Dos pizzas",
      descriptionFr: "Deux pizzas du même format avec garnitures au choix.",
      descriptionEn: "Two pizzas of the same size with your choice of toppings.",
      descriptionEs: "Dos pizzas del mismo tamaño con ingredientes a elección.",
    },
  ],
  [
    "cat-promo-pizza",
    {
      nameEs: "Combos de pizza",
      descriptionFr: "Combinez votre pizza avec du poulet, une poutine ou un sous-marin.",
      descriptionEn: "Pair your pizza with chicken, poutine or a sub.",
      descriptionEs: "Combina tu pizza con pollo, poutine o un submarino.",
    },
  ],
  [
    "cat-subs",
    {
      nameEs: "Submarinos",
      descriptionFr: "Sous-marins de 7 ou 14 po avec choix de sauce et de garnitures.",
      descriptionEn: "7- or 14-inch subs with your choice of sauce and toppings.",
      descriptionEs: "Submarinos de 7 o 14 pulgadas con salsa e ingredientes a elección.",
    },
  ],
  [
    "cat-fries-poutine",
    {
      nameEs: "Papas fritas y poutines",
      descriptionFr: "Frites maison et poutines, de la classique à celle au shish taouk.",
      descriptionEn: "House fries and poutines, from classic to shish taouk.",
      descriptionEs: "Papas fritas caseras y poutines, desde la clásica hasta la de shish taouk.",
    },
  ],
  [
    "cat-snack-bar",
    {
      nameEs: "Hamburguesas y antojitos",
      descriptionFr: "Burgers, hot-dogs, rondelles d’oignon et autres classiques du comptoir.",
      descriptionEn: "Burgers, hot dogs, onion rings and other snack bar favourites.",
      descriptionEs: "Hamburguesas, hot dogs, aros de cebolla y otros clásicos.",
    },
  ],
  [
    "cat-pita-plates",
    {
      nameEs: "Pitas, wraps y platos",
      descriptionFr: "Shish taouk, shawarma et gyros en pita, en wrap ou en assiette.",
      descriptionEn: "Shish taouk, shawarma and gyros in a pita, wrap or platter.",
      descriptionEs: "Shish taouk, shawarma y gyros en pita, wrap o plato.",
    },
  ],
  [
    "cat-salads",
    {
      nameEs: "Ensaladas",
      descriptionFr: "Salades maison, grecque ou César et salades-repas au poulet ou au steak.",
      descriptionEn: "House, Greek and Caesar salads, plus chicken and steak salads.",
      descriptionEs:
        "Ensaladas de la casa, griega y César, además de ensaladas con pollo o bistec.",
    },
  ],
  [
    "cat-mexican",
    {
      nameEs: "Comida mexicana",
      descriptionFr: "Tacos, burritos, quesadillas et nachos au choix.",
      descriptionEn: "Tacos, burritos, quesadillas and nachos.",
      descriptionEs: "Tacos, burritos, quesadillas y nachos.",
    },
  ],
  [
    "cat-pasta",
    {
      nameEs: "Espaguetis y lasaña",
      descriptionFr: "Spaghetti classique ou gratiné et lasagne au fromage.",
      descriptionEn: "Classic spaghetti, baked spaghetti and lasagna with cheese.",
      descriptionEs: "Espaguetis clásicos o gratinados y lasaña con queso.",
    },
  ],
  [
    "cat-desserts",
    {
      nameEs: "Postres",
      descriptionFr: "Gâteaux et gâteaux au fromage, à la pointe ou entiers.",
      descriptionEn: "Cakes and cheesecakes by the slice or whole.",
      descriptionEs: "Pasteles y tartas de queso por porción o enteros.",
    },
  ],
  [
    "cat-drinks",
    {
      nameEs: "Bebidas",
      descriptionFr: "Boissons gazeuses et eau embouteillée.",
      descriptionEn: "Soft drinks and bottled water.",
      descriptionEs: "Refrescos y agua embotellada.",
    },
  ],
  [
    "cat-extras",
    {
      nameEs: "Extras",
      descriptionFr: "Ajoutez un pilon, une aile, de la salade de chou ou du feta.",
      descriptionEn: "Add a drumstick, a chicken wing, coleslaw or feta.",
      descriptionEs: "Agrega un muslo, una alita, ensalada de col o queso feta.",
    },
  ],
]);

export function withCategoryCopy(category: GeneratedCategory): GeneratedCategory {
  return { ...category, ...copy.get(category.id) };
}
