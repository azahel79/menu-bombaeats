import type { StaticImageData } from "next/image";
import waffles1 from "../img-template/menu/waffles-1.jpg";
import waffles2 from "../img-template/menu/waffles-2.jpg";
import waffles3 from "../img-template/menu/waffles-3.jpg";
import waffles4 from "../img-template/menu/waffles-4.jpg";
import postres1 from "../img-template/menu/postres-1.jpg";
import postres2 from "../img-template/menu/postres-2.jpg";
import postres3 from "../img-template/menu/postres-3.jpg";
import postres4 from "../img-template/menu/postres-4.jpg";
import sandwiches1 from "../img-template/menu/sandwiches-1.jpg";
import sandwiches2 from "../img-template/menu/sandwiches-2.jpg";
import sandwiches3 from "../img-template/menu/sandwiches-3.jpg";
import sandwiches4 from "../img-template/menu/sandwiches-4.jpg";
import croissant1 from "../img-template/menu/croissant-1.jpg";
import croissant2 from "../img-template/menu/croissant-2.jpg";
import croissant3 from "../img-template/menu/croissant-3.jpg";
import croissant4 from "../img-template/menu/croissant-4.jpg";
import baguettes1 from "../img-template/menu/baguettes-1.jpg";
import baguettes2 from "../img-template/menu/baguettes-2.jpg";
import baguettes3 from "../img-template/menu/baguettes-3.jpg";
import baguettes4 from "../img-template/menu/baguettes-4.jpg";
import frappes1 from "../img-template/menu/frappes-1.jpg";
import frappes2 from "../img-template/menu/frappes-2.jpg";
import frappes3 from "../img-template/menu/frappes-3.jpg";
import frappes4 from "../img-template/menu/frappes-4.jpg";
import smoothies1 from "../img-template/menu/smoothies-1.jpg";
import smoothies2 from "../img-template/menu/smoothies-2.jpg";
import smoothies3 from "../img-template/menu/smoothies-3.jpg";
import smoothies4 from "../img-template/menu/smoothies-4.jpg";
import malteadas1 from "../img-template/menu/malteadas-1.jpg";
import malteadas2 from "../img-template/menu/malteadas-2.jpg";
import malteadas3 from "../img-template/menu/malteadas-3.jpg";
import malteadas4 from "../img-template/menu/malteadas-4.jpg";
import fresasConCrema1 from "../img-template/menu/fresas-con-crema-1.jpg";
import fresasConCrema2 from "../img-template/menu/fresas-con-crema-2.jpg";
import fresasConCrema3 from "../img-template/menu/fresas-con-crema-3.jpg";
import fresasConCrema4 from "../img-template/menu/fresas-con-crema-4.jpg";
import ensaladas1 from "../img-template/menu/ensaladas-1.jpg";
import ensaladas2 from "../img-template/menu/ensaladas-2.jpg";
import ensaladas3 from "../img-template/menu/ensaladas-3.jpg";
import ensaladas4 from "../img-template/menu/ensaladas-4.jpg";
import molletesPizza1 from "../img-template/menu/molletes-pizza-1.jpg";
import molletesPizza2 from "../img-template/menu/molletes-pizza-2.jpg";
import molletesPizza3 from "../img-template/menu/molletes-pizza-3.jpg";
import molletesPizza4 from "../img-template/menu/molletes-pizza-4.jpg";
import papas1 from "../img-template/menu/papas-1.jpg";
import papas2 from "../img-template/menu/papas-2.jpg";
import papas3 from "../img-template/menu/papas-3.jpg";
import papas4 from "../img-template/menu/papas-4.jpg";
import hotDogs1 from "../img-template/menu/hot-dogs-1.jpg";
import hotDogs2 from "../img-template/menu/hot-dogs-2.jpg";
import hotDogs3 from "../img-template/menu/hot-dogs-3.jpg";
import hotDogs4 from "../img-template/menu/hot-dogs-4.jpg";
import botanitas1 from "../img-template/menu/botanitas-1.jpg";
import botanitas2 from "../img-template/menu/botanitas-2.jpg";
import botanitas3 from "../img-template/menu/botanitas-3.jpg";
import botanitas4 from "../img-template/menu/botanitas-4.jpg";
import salchichasBotaneras1 from "../img-template/menu/salchichas-botaneras-1.jpg";
import salchichasBotaneras2 from "../img-template/menu/salchichas-botaneras-2.jpg";
import salchichasBotaneras3 from "../img-template/menu/salchichas-botaneras-3.jpg";
import salchichasBotaneras4 from "../img-template/menu/salchichas-botaneras-4.jpg";
import hamburguesas1 from "../img-template/menu/hamburguesas-1.jpg";
import hamburguesas2 from "../img-template/menu/hamburguesas-2.jpg";
import hamburguesas3 from "../img-template/menu/hamburguesas-3.jpg";
import hamburguesas4 from "../img-template/menu/hamburguesas-4.jpg";
import alitasBoneless1 from "../img-template/menu/alitas-boneless-1.jpg";
import alitasBoneless2 from "../img-template/menu/alitas-boneless-2.jpg";
import alitasBoneless3 from "../img-template/menu/alitas-boneless-3.jpg";
import alitasBoneless4 from "../img-template/menu/alitas-boneless-4.jpg";

/**
 * Stock placeholder photos per category (Pexels, free to use), 4 variants
 * each so items within a category do not all show the identical photo.
 * ProductCard rotates through the array by item index; FeaturedCard always
 * uses the first variant. Replace these files under img-template/menu/ with
 * real product photography once it's available.
 */
export const categoryImages: Record<string, StaticImageData[]> = {
  "waffles": [waffles1, waffles2, waffles3, waffles4],
  "postres": [postres1, postres2, postres3, postres4],
  "sandwiches": [sandwiches1, sandwiches2, sandwiches3, sandwiches4],
  "croissant": [croissant1, croissant2, croissant3, croissant4],
  "baguettes": [baguettes1, baguettes2, baguettes3, baguettes4],
  "frappes": [frappes1, frappes2, frappes3, frappes4],
  "smoothies": [smoothies1, smoothies2, smoothies3, smoothies4],
  "malteadas": [malteadas1, malteadas2, malteadas3, malteadas4],
  "fresas-con-crema": [fresasConCrema1, fresasConCrema2, fresasConCrema3, fresasConCrema4],
  "ensaladas": [ensaladas1, ensaladas2, ensaladas3, ensaladas4],
  "molletes-pizza": [molletesPizza1, molletesPizza2, molletesPizza3, molletesPizza4],
  "papas": [papas1, papas2, papas3, papas4],
  "hot-dogs": [hotDogs1, hotDogs2, hotDogs3, hotDogs4],
  "botanitas": [botanitas1, botanitas2, botanitas3, botanitas4],
  "salchichas-botaneras": [salchichasBotaneras1, salchichasBotaneras2, salchichasBotaneras3, salchichasBotaneras4],
  "hamburguesas": [hamburguesas1, hamburguesas2, hamburguesas3, hamburguesas4],
  "alitas-boneless": [alitasBoneless1, alitasBoneless2, alitasBoneless3, alitasBoneless4],
};
