import type { Product } from "../model/types";


type ProductCardProps = {
	product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
	return (
		<div className="product-card">
			<span className="product-category">{product.category.name}</span>
			<h2>{product.name}</h2>
			<p className="product-price">{product.price} грн</p>
		</div>
	);
}
