import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { actions } from "../store.js";

export const Navbar = () => {
	const { store, dispatch } = useGlobalReducer();
	const navigate = useNavigate();

	const handleLogout = () => {
		actions.logout(dispatch);
		navigate("/login");
	};

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">React Flask Auth</span>
				</Link>
				<div className="ml-auto">
					{!store.token ? (
						<>
							<Link to="/signup">
								<button className="btn btn-outline-primary me-2">Registrarse</button>
							</Link>
							<Link to="/login">
								<button className="btn btn-primary">Iniciar Sesión</button>
							</Link>
						</>
					) : (
						<button className="btn btn-danger" onClick={handleLogout}>Cerrar Sesión</button>
					)}
				</div>
			</div>
		</nav>
	);
};