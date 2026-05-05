import MealItem from './meal-item';
import classes from './meal-grid.module.css';

export default function MealGrid({ items }) {
  return (
    <section className={classes.meals}>
      {items.map((meal) => (
        <MealItem
          key={meal.slug || meal.id}
          title={meal.title}
          slug={meal.slug}
          image={meal.image}
          summary={meal.summary}
          creator={meal.creator}
        />
      ))}
    </section>
  );
}
