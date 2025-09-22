import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './redux/cartSlice';
import './ProductListingPage.css';
import monstera from './images/monstera.jpeg';
import snakeplant from './images/snakeplant.jpeg';
import fiddlefig from './images/fiddlefig.jpeg';
import zzplant from './images/zzplant.jpeg';
import aloevera from './images/aloevera.jpeg';
import pothos from './images/pothos.jpeg';

const plants = [
  { id: 1, name: 'Monstera Deliciosa', price: 25.00, category: 'Tropical', image: monstera },
  { id: 2, name: 'Snake Plant', price: 18.50, category: 'Succulents', image: snakeplant },
  { id: 3, name: 'Fiddle Leaf Fig', price: 45.00, category: 'Foliage Plants', image: fiddlefig },
  { id: 4, name: 'ZZ Plant', price: 22.00, category: 'Tropical', image: zzplant },
  { id: 5, name: 'Aloe Vera', price: 12.00, category: 'Succulents', image: aloevera },
  { id: 6, name: 'Pothos', price: 15.00, category: 'Foliage Plants', image: pothos },
];

const categories = [...new Set(plants.map(plant => plant.category))];

function ProductListingPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-listing">
      <h1>Our Houseplants</h1>
      {categories.map(category => (
        <div key={category}>
          <h2>{category}</h2>
          <div className="plant-grid">
            {plants
              .filter(plant => plant.category === category)
              .map(plant => {
                const isAdded = cartItems.find(item => item.id === plant.id);
                return (
                  <div key={plant.id} className="plant-card">
                    <img src={plant.image} alt={plant.name} className="plant-thumbnail" />
                    <div className="plant-details">
                      <h3>{plant.name}</h3>
                      <p>${plant.price.toFixed(2)}</p>
                      <button
                        onClick={() => handleAddToCart(plant)}
                        disabled={isAdded}
                      >
                        {isAdded ? 'Added' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductListingPage;