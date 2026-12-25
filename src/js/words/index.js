// Nepali. Each line is the English text and its translation; tests/words.mjs checks that nothing is missing.
import ui from './ui.js';
import story from './story.js';
import levels from './levels.js';
import places from './places.js';
export default { ...ui, ...story, ...levels, ...places };
