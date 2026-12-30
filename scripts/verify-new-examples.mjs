import fs from 'node:fs';
import {load} from 'cheerio';

const pages = ['optimization','examples/hello','examples/buttons','examples/duration','examples/photo-buttons',
  'examples/answer','examples/rich-help','examples/database-counter','examples/multiple-files',
  'examples/worker','examples/temporary-storage','examples/error-handling','examples/filtered-handler'];
for (const locale of ['', 'ru/']) {
  for (const page of pages) {
    const file = `build/${locale}docs/${page}/index.html`;
    if (!fs.existsSync(file)) throw new Error(`Missing page: ${file}`);
    const $ = load(fs.readFileSync(file, 'utf8'));
    const blocks = $('article .theme-code-block');
    const numbered = blocks.filter((_i, block) => $(block).find('code[class*="codeBlockLinesWithNumbering"]').length > 0);
    const highlighted = blocks.filter((_i, block) => $(block).find('.theme-code-block-highlighted-line').length > 0);
    if (!numbered.length || !highlighted.length) {
      throw new Error(`Code rendering missing in ${locale}${page}: ${numbered.length} numbered, ${highlighted.length} highlighted`);
    }
    console.log(`${locale || 'en/'}${page}: ${numbered.length} numbered, ${highlighted.length} highlighted`);
  }
}
