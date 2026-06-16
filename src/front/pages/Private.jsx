import React, { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useNavigate } from "react-router-dom";

export const Private = () => {
    const { store } = useGlobalReducer();
    const navigate = useNavigate();

    useEffect(() => {
        if (!store.token) {
            navigate("/login");
        }
    }, [store.token]);

    return (
        <div className="container text-center mt-5">
            <div className="alert alert-info py-5">
                <h1 className="display-4">🔒 Zona Privada</h1>
                <p className="lead mt-3">Si estás viendo esto, es porque te has autenticado correctamente con un token JWT.</p>
                <hr className="my-4" />
                <p>Tu sesión está activa y protegida en el sessionStorage del navegador.</p>
            </div>
        </div>
    );
};