import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <Link
          to="/"
          className="text-2xl font-bold text-gray-800 hover:text-blue-600"
        >
          1Fi Store
        </Link>
      </div>
    </header>
  );
};

export default Header;
