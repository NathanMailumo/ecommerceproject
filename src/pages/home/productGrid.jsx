import {Product} from "./product.jsx"


export function ProductGrid({products, loadCart}) {
  

  return (
    <div className="products-grid">
      {products.map((product) => {
        return (
          <Product product={product} key={product.id} loadCart = {loadCart}/>
        );
      })}
    </div>
  );
}
