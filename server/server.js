const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

const SONGS_DIR = path.join(__dirname, 'songs');

app.use(cors());
app.use('/songs', express.static(SONGS_DIR));

function scanSongs(dir) {
  let results = [];
  const files = fs.readdirSync(dir);

  for (let file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat && stat.isDirectory()) {
      results = results.concat(scanSongs(fullPath));
    } else {
      if (file.endsWith('.mp3') || file.endsWith('.wav') || file.endsWith('.m4a')) {
        results.push({
          name: file,
          path: fullPath.replace(SONGS_DIR, '').replace(/\\/g, '/')
        });
      }
    }
  }

  return results;
}

app.get('/api/songs', (req, res) => {
  const { offset = 0, limit = 20 } = req.query;
  const allSongs = scanSongs(SONGS_DIR);

  const sliced = allSongs.slice(Number(offset), Number(offset) + Number(limit));

  res.json({
    total: allSongs.length,
    songs: sliced
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});