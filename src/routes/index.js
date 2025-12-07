import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
const Products = lazy(() => import("../pages/lazy/Products"));
const Home = lazy(() => import("../pages/lazy/Home"));
const About = lazy(() => import("../pages/lazy/About"));
const Customers = lazy(() => import("../pages/lazy/Customers"));
const NotFound = lazy(() => import("../pages/lazy/NotFound"));

export const AppRoutes = () => (
    <Suspense fallback={<div>Loading...</div>}>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/products" element={<Products />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </Suspense>
);
