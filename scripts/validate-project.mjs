import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const currentFile = fileURLToPath(import.meta.url);
const projectRoot = path.resolve(path.dirname(currentFile), '..');

const requiredFiles = [
  'App.js',
  'app.json',
  'package.json',
  'README.md',
  'RELATORIO.md',
  'ROTEIRO_VIDEO.md',
  'IMAGENS_E_CREDITOS.md',
  'src/data/places.js',
  'src/components/PlaceCard/index.js',
  'src/pages/Home/index.js',
  'src/pages/Details/index.js',
];

const requiredAssets = [
  'assets/icon.png',
  'assets/splash.png',
];

const missing = [...requiredFiles, ...requiredAssets].filter(
  (relativePath) => !fs.existsSync(path.join(projectRoot, relativePath)),
);

if (missing.length > 0) {
  console.error('Arquivos ausentes:');
  missing.forEach((file) => console.error(`- ${file}`));
  process.exit(1);
}

const placesSource = fs.readFileSync(path.join(projectRoot, 'src/data/places.js'), 'utf8');
const placeCount = (placesSource.match(/\n\s*id:\s*'/g) || []).length;

if (placeCount < 8) {
  console.error(`O projeto possui apenas ${placeCount} locais. São necessários pelo menos 8.`);
  process.exit(1);
}

const requiredFields = [
  'name',
  'category',
  'neighborhood',
  'address',
  'openingHours',
  'image',
  'summary',
  'description',
  'admission',
  'accessibility',
  'visitTip',
  'imageCredit',
  'imageLicense',
  'imageSourceUrl',
];

for (const field of requiredFields) {
  const occurrences = (placesSource.match(new RegExp(`\\n\\s*${field}:`, 'g')) || []).length;
  if (occurrences < placeCount) {
    console.error(`O campo "${field}" aparece em ${occurrences} de ${placeCount} locais.`);
    process.exit(1);
  }
}


const remoteImageCount = (placesSource.match(/image:\s*\{\s*uri:\s*'https:\/\//g) || []).length;
if (remoteImageCount < placeCount) {
  console.error(`Apenas ${remoteImageCount} de ${placeCount} locais utilizam fotos reais remotas.`);
  process.exit(1);
}

console.log('Validação estrutural concluída com sucesso.');
console.log(`Locais cadastrados: ${placeCount}`);
console.log('Arquivos obrigatórios e fotos reais remotas: OK');
