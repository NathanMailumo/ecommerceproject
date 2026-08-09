import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../components/header.jsx";
import { ProductGrid } from "./productGrid.jsx";
import { useSearchParams } from "react-router";
import "./homepage.css";

export function Homepage({cart, loadCart}) {
  const [products, setProducts] = useState([]);

  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");

  useEffect(() => {
    const getHomeData = async ()=>{
      const url = search ? `/api/products?search=${search}` : "/api/products";
      const response = await axios.get(url);
      setProducts(response.data);
    }
    getHomeData(); 
  }, [search]);



  return (
    <>
      <link
        rel="icon"
        type="image/svg+xml"
        href=".images/favicons/home-favicon.svg"
      />
      <title>Ecommerce Page</title>

      <Header 
        cart = {cart}
      />
      <div className="home-page">
        <ProductGrid products = {products} loadCart = {loadCart}/>
      </div>
    </>
  );
}
