const fs = require('fs');
const path = require('path');
const heicConvert = require('heic-convert');

const publicDir = path.join(__dirname, '../public');

async function convertHeicImages() {
  console.log('Scanning public directory for HEIC images...');
  
  try {
    const files = fs.readdirSync(publicDir);
    const heicFiles = files.filter(file => file.toLowerCase().endsWith('.heic'));
    
    if (heicFiles.length === 0) {
      console.log('No HEIC images found.');
      return;
    }

    for (const file of heicFiles) {
      const inputPath = path.join(publicDir, file);
      const parsedPath = path.parse(file);
      const outputPath = path.join(publicDir, `${parsedPath.name}.JPG`);
      
      // Skip if the JPG already exists
      if (fs.existsSync(outputPath)) {
        console.log(`Skipping ${file} - ${parsedPath.name}.JPG already exists.`);
        continue;
      }
      
      console.log(`Converting ${file} to JPG...`);
      
      const inputBuffer = fs.readFileSync(inputPath);
      const outputBuffer = await heicConvert({
        buffer: inputBuffer, // the HEIC file buffer
        format: 'JPEG',      // output format
        quality: 1           // the jpeg compression quality, between 0 and 1
      });

      fs.writeFileSync(outputPath, outputBuffer);
      console.log(`Successfully converted ${file} -> ${parsedPath.name}.JPG`);
    }
    
    console.log('All conversions complete!');
  } catch (error) {
    console.error('Error converting images:', error);
  }
}

convertHeicImages();
