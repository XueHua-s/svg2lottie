import fixtures from './fixtures.json' with { type: 'json' };
import { probe } from './probe.js';

console.log(JSON.stringify(await probe(fixtures)));
