import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const lines = [
  "ELOTE-CHORIZO FRIED RICE (serves 2)",
  "400g cold cooked rice, loosened. Sauce: 1 tbsp minced chipotle in adobo, 2 tsp honey, 1 tbsp lime juice, 1 tsp fish sauce, 1/2 tsp smoked paprika.",
  "150g fresh Mexican chorizo, casing off; 150g corn, patted dry; 1 diced poblano; 1 diced onion; 3 minced garlic cloves; 2 beaten eggs; 1 tsp cumin; 3/4 tsp salt.",
  "Finish: 40g cotija, 2 tbsp cilantro, 1 tbsp pepitas, 1 tbsp crema.",
  "1. Wok on high: chorizo 4 min, crumbled small; lift out, leave 1 tbsp fat.",
  "2. Corn undisturbed 2 min till charred; onion and poblano 2 min; garlic and cumin 30 sec.",
  "3. Rice and salt flat 2 min undisturbed; toss, 2 min. Push aside, eggs 1 min, scramble through.",
  "4. Off heat fold in chorizo, sauce, half cotija. Top crema, rest of cotija, cilantro, pepitas.",
  "Variations: 200g mushrooms seared dry 5 min +1 tsp soy; or 180g shrimp 90 sec +lime zest.",
  "Tips: Separate: cold dry rice, smoking wok. Smoky: char corn first. Never soggy: sauce off heat, serve now.",
];

const text = lines.join("\n");
if (text.length < 1 || text.length > 1000) throw new Error("entry length out of gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
chmodSync("/output/entry.txt", 0o644);
console.log(text.length);
