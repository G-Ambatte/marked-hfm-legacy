import less from 'less';
import fs from 'fs';

const themes = {
  default: './src/style/style.less',
};

// async function build(options = {}) {
//   // Async function that builds the CSS file
//   // - Options are passed directly to the LESS renderer
//   const opts = { compress: true, theme: 'default' };
//   Object.assign(opts, options);
//   return less.render(fs.readFileSync(themes[opts.theme], 'utf8'), opts)
//     .then((output) => {
//       return output.css;
//     }, (err) => {
//       throw err;
//     });
// }

function getThemes() {
  // This returns an array of strings - the names of the available themes.
  // At a minimum, this array should contain the string 'default'
  return Object.keys(themes);
}

export {
  // build,
  getThemes
};
