import { ProductList } from "../../features/product/ui/ProductList";
import { useGetProductsQuery } from '../../entities/product/api/productApi';


export function CatalogPage(){
    const {data} = useGetProductsQuery()
    return(
        <div>
            {data ? <ProductList products={data}/> : <p>Product not found</p>}
        </div>
    )
}