import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import products from './products.json';
import './script.js';

const images = import.meta.glob('./images/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

function ProductCard({ product }) {
  return (
    <div className="pcard reveal">
      <img src={images['./images/' + product.image]} alt={product.name} />
      <h4>{product.name}</h4>
      <div className="price">
        <span className="old">{product.oldPrice}</span>
        <span className="new">{product.price}</span>
      </div>
      <div className="stars">
        <div className="stars-fill" style={{ width: product.rating }} />
      </div>
    </div>
  );
}

function Catalogue() {
  return products.map(product => (
    <ProductCard key={product.image} product={product} />
  ));
}

const root = createRoot(document.getElementById('product-catalogue'));
flushSync(() => root.render(<Catalogue />));
