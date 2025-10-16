import React from "react";
import "./App.css";
import Dashboard from "./Dashboard";
import ProductCard from "./ProductCard";

function App() {
  // Sample data for the dashboard
  const studentName = "John Doe";
  const coursesData = [
    { name: "React Basics", progress: 75 },
    { name: "JavaScript Fundamentals", progress: 90 },
    { name: "Web Development", progress: 60 },
  ];

  // Sample product data
  const productData = {
    name: "Premium Course Bundle",
    price: 9999,
    discount: 20,
  };

  return (
    <div className="App">
      <Dashboard student={studentName} courses={coursesData} />
      <ProductCard {...productData} />
    </div>
  );
}

export default App;
