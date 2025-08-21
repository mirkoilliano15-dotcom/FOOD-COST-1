import React, { useState } from 'react';
import './App.css';

const ingredientsDemo = [
  { id: 1, name: 'Melanzana', price: 2.5, waste: 15, stock: 10 },
  { id: 2, name: 'Pomodoro', price: 1.2, waste: 5, stock: 20 },
  { id: 3, name: 'Mozzarella', price: 6.0, waste: 0, stock: 5 }
];

const dishesDemo = [
  {
    id: 1,
    name: 'Baba Ganoush',
    ingredients: [
      { ingredientId: 1, quantity: 1000, unit: 'g' },
      { ingredientId: 4, quantity: 100, unit: 'g', name: 'Tahini' },
      { ingredientId: 5, quantity: 1, unit: 'pz', name: 'Limone' }
    ],
    waste: 20,
    category: 'Antipasto'
  },
  {
    id: 2,
    name: 'Parmigiana light',
    ingredients: [
      { ingredientId: 1, quantity: 800, unit: 'g' },
      { ingredientId: 3, quantity: 150, unit: 'g' }
    ],
    waste: 18,
    category: 'Secondo'
  }
];

function App() {
  const [ingredients] = useState(ingredientsDemo);
  const [dishes] = useState(dishesDemo);
  const [menu, setMenu] = useState([]);

  const addToMenu = (dish) => {
    if (!menu.find(d => d.id === dish.id)) {
      setMenu([...menu, dish]);
    }
  };

  const calculateDishCost = (dish) => {
    let cost = 0;
    dish.ingredients.forEach(item => {
      const ing = ingredients.find(i => i.id === item.ingredientId);
      const price = ing ? ing.price : item.price || 0;
      cost += (item.quantity / 1000) * price;
    });
    return cost.toFixed(2);
  };

  const totalMenuCost = menu.reduce((acc, dish) => acc + parseFloat(calculateDishCost(dish)), 0).toFixed(2);

  return (
    <div className="App">
      <header>
        <h1>Food Cost App Mockup</h1>
        <h3>Total Menu Cost: €{totalMenuCost}</h3>
      </header>
      <section>
        <h2>Ingredients</h2>
        <div className="card-container">
          {ingredients.map(i => (
            <div className="card" key={i.id}>
              <h4>{i.name}</h4>
              <p>Price: €{i.price}/kg</p>
              <p>Waste: {i.waste}%</p>
              <p>Stock: {i.stock}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Dishes</h2>
        <div className="card-container horizontal-scroll">
          {dishes.map(d => (
            <div className="card" key={d.id}>
              <h4>{d.name}</h4>
              <p>Category: {d.category}</p>
              <p>Waste: {d.waste}%</p>
              <p>Cost: €{calculateDishCost(d)}</p>
              <button onClick={() => addToMenu(d)}>Add to Menu</button>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Menu</h2>
        <div className="card-container">
          {menu.map(d => (
            <div className="card" key={d.id}>
              <h4>{d.name}</h4>
              <p>Cost: €{calculateDishCost(d)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;