// Puts the 3D library inside the game so it works offline, and locks Android to landscape.
const fs = require('fs');
fs.copyFileSync('node_modules/three/build/three.min.js', 'www/three.min.js');
const page = fs.readFileSync('www/index.html', 'utf8')
  .replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'three.min.js');
fs.writeFileSync('www/index.html', page);
const manifest = 'android/app/src/main/AndroidManifest.xml';
if (fs.existsSync(manifest)) {
  const xml = fs.readFileSync(manifest, 'utf8');
  if (!xml.includes('screenOrientation'))
    fs.writeFileSync(manifest, xml.replace('<activity', '<activity android:screenOrientation="sensorLandscape"'));
}
