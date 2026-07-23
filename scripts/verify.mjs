import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const readJson = path => JSON.parse(readFileSync(path, 'utf8'));
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = readJson(join(root, 'manifest.json'));
const compatibility = readJson(join(root, 'agid-core-compatibility.json'));
const qualityGates = readJson(join(root, 'quality-gates.json'));
const pack = readJson(join(root, 'data', 'agid-postal-country-pack.json'));
const fixtures = readJson(join(root, 'fixtures', 'conformance.json'));

if (!manifest.countryCode || manifest.repository !== `agid-country-${manifest.countryCode.toLowerCase()}`) throw new Error('country repository identity is invalid');
if (manifest.privacy.containsPersonalData || manifest.privacy.containsRawThirdPartyData) throw new Error('publication boundary permits prohibited data');
if (manifest.privacy.realPostalLookupEnabled || manifest.privacy.deliveryClaimEnabled) throw new Error('publication boundary enables a postal lookup or delivery claim');
if (compatibility.parentRepository !== 'AGID' || compatibility.countryPackSchemaId !== pack.manifest.schemaId) throw new Error('AGID compatibility contract is invalid');
if (!qualityGates.gates.every(gate => gate.required)) throw new Error('a required quality gate is missing');
if (!fixtures.vectors.every(vector => vector.expected.containsPersonalData === false)) throw new Error('conformance fixtures are not synthetic-safe');
console.log(JSON.stringify({ repository: manifest.repository, countryCode: manifest.countryCode, valid: true }));
