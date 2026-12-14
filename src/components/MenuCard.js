import AddToCartButton from "@/components/AddToCartButton";

// Server component: only the button inside needs to be a client component
export default function MenuCard({ product }) {
  return (
    <article className="menu-card reveal">
      <div className="menu-img">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="menu-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <strong>${product.price.toFixed(2)}</strong>
      </div>
      <AddToCartButton product={product} />
    </article>
  );
}
