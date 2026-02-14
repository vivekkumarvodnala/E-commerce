// import Carousel from "./Carousel"; // Removed for modern Hero
import GetAllCategories from "../productComponent/GetAllCategories";
import ProductCard from "../productComponent/ProductCard";
import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const HomePage = () => {
  const [products, setProducts] = useState([]);

  const { categoryId } = useParams();

  useEffect(() => {
    const getAllProducts = async () => {
      const allProducts = await retrieveAllProducts();
      if (allProducts) {
        setProducts(allProducts);
      }
    };

    const getProductsByCategory = async () => {
      const allProducts = await retrieveProductsByCategory();
      if (allProducts) {
        setProducts(allProducts);
      }
    };

    if (categoryId == null) {
      console.log("Category Id is null");
      getAllProducts();
    } else {
      console.log("Category Id is NOT null");
      getProductsByCategory();
    }
  }, [categoryId]);

  const retrieveAllProducts = async () => {
    const response = await axios.get("http://localhost:8000/api/product/all");

    return response.data;
  };

  const retrieveProductsByCategory = async () => {
    const response = await axios.get(
      "http://localhost:8000/api/product/category?categoryId=" + categoryId
    );

    return response.data;
  };

  return (
    <div className="container-fluid p-0 mb-5">
      {/* Hero Section */}
      <div
        className="d-flex align-items-center justify-content-center text-center text-white"
        style={{
          background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)',
          minHeight: '400px',
          marginBottom: '3rem',
          borderRadius: '0 0 50px 50px',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div className="p-4">
          <h1 className="display-3 fw-bold mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>Discover Your Style</h1>
          <p className="lead mb-4" style={{ fontWeight: '300', opacity: '0.9' }}>Premium collection at unbeatable prices. Shop the latest trends now.</p>
          <a href="#products" className="btn btn-light btn-lg px-5 py-3 rounded-pill fw-bold hover-lift shadow">
            Shop Now
          </a>
        </div>
      </div>

      <div className="container" id="products">
        <div className="row">
          <div className="col-md-3 mb-4">
            <div className="glass-card p-3 sticky-top" style={{ top: '100px', zIndex: '1' }}>
              <h5 className="fw-bold mb-3 text-secondary">Categories</h5>
              <GetAllCategories />
            </div>
          </div>
          <div className="col-md-9">
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
              {products.map((product) => {
                return (
                  <div className="col" key={product.id}>
                    <ProductCard item={product} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
