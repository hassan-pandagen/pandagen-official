// Which language the assistant answers in. Moved out of src/app/api/assistant/route.ts on
// 28 Dec 2026 so it can be tested (__tests__/language.test.mjs): "Seid ihr auch am Wochenende
// erreichbar?" was answered in English, and an English "site price" counted as French.
//
// 29 Sep 2026: "reply in the visitor's language" on its own was ignored for a Spanish question.
// Naming the language in the prompt is more reliable, so it is detected here from common words.
// Spanish, French and German cover the site's /fr and /de pages and the largest US second
// language. For any other language the prompt leaves the choice to the model.

const words = (list: string) => list.split(" ");

const ENGLISH = { code: "en", name: "English" } as const;
const ENGLISH_WORDS = words(
  "the and is are for you your with of to what how do does can my a an it me print ignore i we our this that have has on at be get need want will if or not when where who why about much any from please",
);

// `alone` words settle a message that has no other clue, such as "¿Precio?" or "Bonjour".
// A single "la" or "los" doesn't: "Los Angeles web design" is English.
const LANGUAGES = [
  {
    code: "es",
    name: "Spanish",
    common: words(
      "el la los las que para un una con por es como puedo pueden sitio tiempo tarda pagina necesito tengo quiero esta estan incluido hacen haceis tienen mi mis su sus de del en donde quien cuando ustedes trabajan negocio empresa",
    ),
    alone: words("hola gracias precio precios cuanto cuanta cuesta cobran tienda presupuesto"),
  },
  {
    code: "fr",
    name: "French",
    common: words(
      "le la les des un une est pour vous nous je mon ma mes coute peux faire avec quel quelle du de en et au aux sur dans pas mais votre vos notre nos suis sont ce cette qui que il elle proposez faites avez refonte hebergement",
    ),
    alone: words("bonjour merci combien prix tarif tarifs devis"),
  },
  {
    code: "de",
    name: "German",
    common: words(
      "der die das und ist fur ein eine einen einem wir sie ich mein meine was wie lange dauert konnen kann ihr euch auch seid habt haben gibt es bietet nicht kein keine mit von zu auf wo wer wann machen macht brauche mochte unser unsere den dem bei nach uber oder wenn",
    ),
    alone: words("hallo danke preis preise kostet kosten angebot webseite"),
  },
] as const;

export type Language = (typeof LANGUAGES)[number] | typeof ENGLISH;

export function detectLanguage(text: string): Language {
  const plain = text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  // Distinct words, so "la la land" is not two Spanish words.
  const used = new Set(plain.match(/[a-z]+/g) ?? []);
  const count = (list: readonly string[]) => list.filter((w) => used.has(w)).length;
  const english = count(ENGLISH_WORDS);
  let best: Language = ENGLISH;
  let bestScore = english;
  for (const l of LANGUAGES) {
    const clear = count(l.alone);
    const score = clear + count(l.common);
    if (score > bestScore && (score >= 2 || clear > 0)) {
      best = l;
      bestScore = score;
    }
  }
  return best;
}
