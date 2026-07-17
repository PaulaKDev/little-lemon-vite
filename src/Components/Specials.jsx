import React from 'react';
import greekSalad from '../assets/GreekSalad.png';
import bruchette from '../assets/Bruchette.png';
import lemonDessert from '../assets/LemonDessert.png';
import deliveryIcon from '../Icons/Delivery.svg';

const specials = [
  { id: 1, name: 'Greek Salad', description: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.', price: '$10', image: greekSalad },
  { id: 2, name: 'Bruchette', description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.', price: '$15', image: bruchette },
  { id: 3, name: 'Lemon Dessert', description: 'This comes straight from grandma’s recipe book, every last ingredient has been sourced and is as authentic as can be imagined.', price: '$20', image: lemonDessert },
];

function Specials() {
  return (
    <section className="specials">
      <div className="specials-header">
        <h2>This Week's Specials!</h2>
        <button className="specials-button">View All Specials</button>
      </div>
      <div className="specials-list">
        {specials.map(special => (
          <div key={special.id} className="special-item">
            <img src={special.image} alt={special.name} className="special-image" />
            <div className="special-text">
            <div className="special-details">
             <div className="special-info">
                <h3 className="special-h3">{special.name}</h3>
                <span className="special-price">{special.price}</span>
              </div>
              <p>{special.description}</p>
            </div>
              <nav className="special-nav">Order Online <img src={deliveryIcon} alt="Delivery Icon" className="icon" />
              </nav>
            </div>
            </div>
          ))}
        </div>
      </section>
    );
}

export default Specials;