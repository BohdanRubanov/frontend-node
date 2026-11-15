import { useGetProductsQuery } from './api/baseApi';
import './App.css';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';
import { RegisterForm } from './components/RegisterForm';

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
			<RegisterForm></RegisterForm>
		</main>
	);
}

export default App;


// Жизненный цикл компонента 

// Mount - монтирование - добавление компонента в DOM 

// Update - перерендеринг 

// Unmount 