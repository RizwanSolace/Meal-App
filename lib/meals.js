import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sql from 'better-sqlite3';
import slugify from 'slugify';
import xss from 'xss';
const db = sql("meals.db")

export async function getMeals() {
   await new Promise((resolve) => setTimeout(resolve, 2000));
   return db.prepare('Select * from meals').all();
}

export function getMeal(slug) {
   return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}
export async function savemeal(meal) {
   meal.slug = `${slugify(meal.title, { lower: true })}-${Date.now()}`
   meal.instructions = xss(meal.instructions)
   const extension = meal.image.name.split('.').pop();
   const filename = `${meal.slug}.${extension}`;
   const imageDir = path.join(process.cwd(), 'public', 'assets');
   const imagePath = path.join(imageDir, filename);
   const bufferedImage = await meal.image.arrayBuffer();
   await mkdir(imageDir, { recursive: true });
   await writeFile(imagePath, Buffer.from(bufferedImage));
   meal.image = `/assets/${filename}`
   db.prepare(`
   INSERT INTO meals (title,summary,instructions,creator,creator_email,image,slug)
    VALUES(
         
         @title,
          @summary,
           @instructions,
        
        
         @creator,
         @creator_email,
          @image,
        
          @slug
   )
   `).run(meal)
}
