const sql = require('better-sqlite3');
const db = sql('meals.db');
const rows = db.prepare('select id,title,image from meals limit 5').all();
console.log(JSON.stringify(rows, null, 2));
