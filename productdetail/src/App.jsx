import React, { useState } from 'react';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Notebook',
    price: '$10',
    shortDesc: 'A small notebook',
    image: 'https://via.placeholder.com/150',
    fullDesc: 'This is a 100-page notebook perfect for daily notes and journaling.'
  },
  {
    id: 2,
    name: 'Pen',
    price: '$2',
    shortDesc: 'Smooth ballpoint pen',
    image: 'https://via.placeholder.com/150',
    fullDesc: 'A smooth ballpoint pen with black ink and comfortable grip.'
  },
  // Add more products as needed
];

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleClose = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="App">
      <h1>KL University Store</h1>
      <div className="product-list">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => handleProductClick(product)}
          >
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <p>{product.shortDesc}</p>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup-content">
            <button className="close-button" onClick={handleClose}>X</button>
            <h2>{selectedProduct.name}</h2>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <p><strong>Price:</strong> {selectedProduct.price}</p>
            <p>{selectedProduct.fullDesc}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
