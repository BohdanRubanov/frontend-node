import { useGetProductsQuery } from './api/baseApi';
import './App.css';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';

function App() {
	const {data, isLoading} = useGetProductsQuery()
	return (
		<main className="container">
			<Header
				title="Product catalog"
				description="Товари нашого магазину"
			/>
			{isLoading && <p>loading</p>}
			{data && !isLoading ? <ProductList products={data} /> 
				: <p>products not found</p>}
			
		</main>
	);
}

export default App;

