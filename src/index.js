import packageJSON from '../package.json';
import M from './markdown';
const { marked, render, validate } = M;
import { build, getThemes } from './buildStyle';

export default {
  name: 'Legacy',
  version: packageJSON.version,
  engine: {
    marked,
    render,
    validate,
  },
  style: {
    // build,
    getThemes,
  },
};
