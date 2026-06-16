import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop.jsx";

import { Home } from "./pages/Home.jsx";
import { Demo } from "./pages/Demo.jsx";
import { Single } from "./pages/Single.jsx";
import { Signup } from "./pages/Signup.jsx";
import { Login } from "./pages/Login.jsx";
import { Private } from "./pages/Private.jsx";

import { Navbar } from "./components/Navbar.jsx";
import { Footer } from "./components/Footer.jsx";

import { StoreProvider } from "./hooks/useGlobalReducer.jsx";

const Layout = ({ children }) => {
    return (
        <ScrollToTop>
            <Navbar />
            {children}
            <Footer />
        </ScrollToTop>
    );
};

export const router = createBrowserRouter([
    {
        path: "/",
        element: (
            <StoreProvider>
                <Layout>
                    <Home />
                </Layout>
            </StoreProvider>
        ),
    },
    {
        path: "/demo",
        element: (
            <StoreProvider>
                <Layout>
                    <Demo />
                </Layout>
            </StoreProvider>
        ),
    },
    {
        path: "/single/:theid",
        element: (
            <StoreProvider>
                <Layout>
                    <Single />
                </Layout>
            </StoreProvider>
        ),
    },
    {
        path: "/signup",
        element: (
            <StoreProvider>
                <Layout>
                    <Signup />
                </Layout>
            </StoreProvider>
        ),
    },
    {
        path: "/login",
        element: (
            <StoreProvider>
                <Layout>
                    <Login />
                </Layout>
            </StoreProvider>
        ),
    },
    {
        path: "/private",
        element: (
            <StoreProvider>
                <Layout>
                    <Private />
                </Layout>
            </StoreProvider>
        ),
    },
    {
        path: "*",
        element: <h1>Not found!</h1>
    }
]);