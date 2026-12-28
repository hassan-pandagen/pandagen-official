/**
 * The language the website assistant answers in (src/lib/assistant/language.ts). Each of these is
 * a message a visitor could type; the short English ones used to come back in French or Spanish.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { detectLanguage } from '../language.ts';

const messages = {
  en: [
    'What does a website cost?', 'site price', 'site migration cost', 'hw much 4 a websit', 'hi', 'Shopify?',
    'Los Angeles web design', 'El Paso web designer', 'La Jolla dental website', 'Las Vegas nonprofit website cost',
    'am i able to edit it myself', 'was that site built by you', "im on wix, am i stuck?", 'Do you take a deposit?',
  ],
  es: [
    '¿Precio?', 'Hola', '¿Cuánto cuesta una tienda en línea?', '¿El hosting está incluido?', '¿Hacen tiendas en Shopify?',
    '¿Cuánto tiempo tarda en hacerse una web?', '¿Trabajan con empresas en México?',
  ],
  fr: [
    'Bonjour', 'Combien coûte un site web ?', "Est-ce que je suis remboursé si je n'aime pas le résultat ?",
    "Proposez-vous l'hébergement ?", 'Est-ce que je peux modifier mon site moi-même ?', 'Vous faites du Shopify ?',
  ],
  de: [
    'Hallo', 'Kosten?', 'Was kostet eine Website?', 'Seid ihr auch am Wochenende erreichbar?', 'Gibt es eine Garantie?',
    'Bietet ihr Hosting an?', 'Haben Sie Referenzen?', 'Können Sie meine Website schneller machen?', 'Ich will eine neue Website',
  ],
};

for (const [code, list] of Object.entries(messages)) {
  test(`${code} messages are answered in ${code}`, () => {
    for (const message of list) assert.equal(detectLanguage(message).code, code, message);
  });
}
