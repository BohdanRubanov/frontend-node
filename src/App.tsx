import { useGetMeQuery, useGetProductsQuery } from './api/baseApi';
import './App.css';
import { Header } from './components/Header';
import { LoginForm } from './components/LoginForm';
import { ProductList } from './components/ProductList';
import { RegisterForm } from './components/RegisterForm';

function App() {
	const {data, isLoading} = useGetProductsQuery()
	const { data: user, isLoading: isUserLoading } = useGetMeQuery();
	return (
		<main className="container">
			<Header
				title="Product catalog"
				description="Товари нашого магазину"
			/>
			{isLoading && <p>loading</p>}
			{data && !isLoading ? <ProductList products={data} /> 
				: <p>products not found</p>}
			{isUserLoading ? (
				<p>Перевіряємо авторизацію...</p>
			) : user ? (
				<p>Ви авторизовані як {user.email}</p>
			) : (
				<>
					<RegisterForm />
					<LoginForm />
				</>
			)}
		</main>
	);
}

export default App;


// Жизненный цикл компонента 

// Mount - монтирование - добавление компонента в DOM 

// Update - перерендеринг 

// Unmount 