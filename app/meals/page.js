import classes from './page.module.css';
import Link from 'next/link';
import { getMeals } from '@/lib/meals';
import MealGrid from '@/components/meals/meal-grid';
import { Suspense } from 'react';

async function Meals(){
   const meals = await getMeals();
   return  <MealGrid items={meals} />
}
export default async function MealsPage() {
 

  return (
    <>
      <header className={classes.header}>
        <h1>
          Delicious Meals, created{' '}
          <span className={classes.highlight}>by you</span>
        </h1>
        <p>
          Choose your favorite recipe and cook it by yourself. It is easy.
        </p>
        <p className={classes.cta}>
          <Link href="/meals/share">Share your favorite recipe</Link>
        </p>
      </header>
      <main className={classes.main}>
        <Suspense fallback={<p className={classes.loading}>Loading...</p>}>
             <Meals/>
        </Suspense>
       
      </main>
    </>
  );
}
