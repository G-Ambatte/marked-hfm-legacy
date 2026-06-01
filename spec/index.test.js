import { describe, test } from 'node:test';
import Markdown from '../src/markdown.js';
import { build, getThemes } from '../src/buildStyle.js';

const magicNumbers = {
  style: {
    build: {
      uncompressedLength: 11088,
      compressedLength: 9087,
    },
    getThemes: {
      themesLength: 1,
    },
  },
};

describe('Render function checks', () => {
  test('Processes the markdown within an HTML block if its just a class wrapper', function(t) {
    const source = '<div>*Bold text*</div>';
    const rendered = Markdown.render(source);
    t.assert.equal(rendered, '<div> <p><em>Bold text</em></p>\n </div>');
  });
});

describe('Style checks', () => {
  describe('Build CSS checks', async() => {
    const staticBuild = await build();
    test('Build function returns string', async function(t) {
      t.assert.equal(typeof staticBuild, 'string');
    });
    test(`Has correct length when uncompressed - ${magicNumbers.style.build.uncompressedLength}`, async function(t) {
      t.assert.equal((await build({ compress: false })).length, magicNumbers.style.build.uncompressedLength);
    });
    test(`Has correct length when compressed - ${magicNumbers.style.build.compressedLength}`, async function(t) {
      t.assert.equal(staticBuild.length, magicNumbers.style.build.compressedLength);
    });
  });
  describe('Theme checks', () => {
    const result = getThemes();
    test('getThemes returns array of strings', function(t) {
      t.assert.equal(Array.isArray(result), true);
    });
    test('getThemes returns correct length array', function(t) {
      t.assert.equal(result.length, magicNumbers.style.getThemes.themesLength);
    });
    test('First element in the getThemes array is "default"', function(t) {
      t.assert.equal(result[0], 'default');
    });
  });
});
