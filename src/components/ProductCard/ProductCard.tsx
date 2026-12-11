import { Link } from 'react-router-dom';
import { Product, useShop } from '../../context/ShopContext';
import { HeartIcon } from '../Header/Header';

const colorMap: Record<string, string> = {
  black: '#1f2024',
  blue: '#215e9e',
  coral: '#f08075',
  gold: '#d5b78b',
  graphite: '#55565b',
  green: '#7b9b80',
  midnight: '#242a38',
  midnightgreen: '#405b53',
  pink: '#e8b8c5',
  purple: '#8b79a8',
  red: '#c83d42',
  'rose gold': '#d9a18b',
  rosegold: '#d9a18b',
  sierrablue: '#9bbbd5',
  silver: '#c7c9cc',
  'sky-blue': '#8bb9df',
  'space gray': '#77787c',
  'space-gray': '#77787c',
  spaceblack: '#343438',
  spacegray: '#77787c',
  starlight: '#e8dfca',
  white: '#f4f4f2',
  yellow: '#f1d45b',
};

export const ProductCard = ({ product }: { product: Product }) => {
  const { cart, favorites, addCart, toggleFavorite } = useShop();

  const added = cart.some(item => item.product.id === product.id);
  const favorite = favorites.some(item => item.id === product.id);
  const image = `/${product.image || 'img/product-not-found.png'}`;
  const id = product.itemId || product.id;
  const color = (product.color || '').toLowerCase();

  return (
    <article className="product-card">
      <Link to={`/product/${id}`} className="product-image">
        <img src={image} alt={product.name} />
      </Link>

      <Link to={`/product/${id}`} className="product-title">
        {product.name}
      </Link>

      <div className="price">
        <b>${product.price}</b>
        {product.fullPrice && product.fullPrice !== product.price && (
          <del>${product.fullPrice}</del>
        )}
      </div>

      {color && (
        <div className="product-colors" aria-label={`Color: ${product.color}`}>
          <span>Color</span>
          <span
            className="product-color"
            style={{ backgroundColor: colorMap[color] || color }}
            title={product.color}
          />
        </div>
      )}

      <hr />

      <div className="spec">
        <span>Screen</span>
        <b>{product.screen || '—'}</b>
      </div>

      <div className="spec">
        <span>Capacity</span>
        <b>{product.capacity || '—'}</b>
      </div>

      <div className="spec">
        <span>RAM</span>
        <b>{product.ram || '—'}</b>
      </div>

      <div className="card-actions">
        <button
          className={added ? 'added' : ''}
          onClick={() => !added && addCart(product)}
        >
          {added ? 'Added to cart' : 'Add to cart'}
        </button>

        <button
          className={`heart ${favorite ? 'selected' : ''}`}
          onClick={() => toggleFavorite(product)}
          aria-label="Toggle favorite"
          aria-pressed={favorite}
        >
          <HeartIcon filled={favorite} />
        </button>
      </div>
    </article>
  );
};
