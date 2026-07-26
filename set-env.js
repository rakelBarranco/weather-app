const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, './src/environments');
const targetPath = path.join(targetDir, 'environment.ts');

const content = `export const environment = {
  production: true,
  openWeather: {
    apiKey: '${process.env['OPEN_WEATHER_API_KEY']}',
    baseUrl: 'https://api.openweathermap.org/data/2.5',
    geoUrl: 'https://api.openweathermap.org/geo/1.0'
  }
};
`;

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(targetPath, content);
console.log('environment.ts generado correctamente');
