import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  
  const products = [
    { id: 1, name: 'Laptop', price: 12000000, category: 'Electronics', description: 'Laptop gaming dengan spesifikasi tinggi' },
    { id: 2, name: 'Smartphone', price: 5000000, category: 'Electronics', description: 'Smartphone flagship dengan kamera terbaik' },
    { id: 3, name: 'Headphones', price: 800000, category: 'Electronics', description: 'Headphone noise cancelling premium' },
    { id: 4, name: 'Book', price: 150000, category: 'Education', description: 'Buku pembelajaran programming terbaru' },
    { id: 5, name: 'Desk Lamp', price: 300000, category: 'Home', description: 'Lampu meja LED dengan adjustable brightness' },
  ];

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="page">
        <h1>Product Not Found</h1>
        <p>Product dengan ID {id} tidak ditemukan.</p>
        <Link to="/products" className="btn btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>🏗️ {product.name}</h1>
      
      <div className="product-detail">
        <div className="product-info">
          <p><strong>Price:</strong> Rp {product.price.toLocaleString('id-ID')}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Description:</strong> {product.description}</p>
        </div>
        
        <div className="product-actions">
          <Link to="/products" className="btn btn-secondary">
            Back to Products
          </Link>
          <button className="btn btn-primary">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;