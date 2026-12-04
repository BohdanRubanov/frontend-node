import {Link} from "react-router"
export function Header() {
	return (
		<header className="header">
			<h1>Shop</h1>
			<Link to="/login">login</Link>
			<Link to="/register">register</Link>
		</header>
	);
}


