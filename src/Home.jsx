import React from "react";
import "./Home.css"; // Import the CSS file for styling

export default function Home() {
  return (
    <div className="home-container">
      <div className="overlay">
        <h1 className="title">Welcome to Todos App</h1>
        <p className="description">
          Organize your tasks, stay productive, and never miss a deadline. Todos
          App helps you manage your daily activities with ease and efficiency.
        </p>
      </div>
    </div>
  );
}
