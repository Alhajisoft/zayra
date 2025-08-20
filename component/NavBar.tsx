"use client";
import React, { useState } from "react";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery);
    }
  };

  return (
    <>
      {/* Top Banner */}
      <div className="bg-black text-white text-center py-2 px-4 text-sm">
        <span>Sign up and get 20% off your first order. </span>
        <button className="underline hover:no-underline">Sign Up Now</button>
        <button className="absolute right-4 top-2 text-white hover:text-gray-300">
          <X size={16} />
        </button>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <img src="/logo.png" alt="SHOP.CO" className="h-8 w-24" />
              <h1 className="text-2xl font-bold text-black hidden">SHOP.CO</h1>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="relative group">
                <button className="text-gray-700 hover:text-black flex items-center">
                  Shop
                  <svg
                    className="ml-1 w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </div>
              <Link href="#" className="text-gray-700 hover:text-black">
                On Sale
              </Link>
              <Link href="#" className="text-gray-700 hover:text-black">
                New Arrivals
              </Link>
              <Link href="#" className="text-gray-700 hover:text-black">
                Brands
              </Link>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <form onSubmit={handleSearch} className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-black-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </form>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              {/* Mobile Search Icon */}
              <button className="md:hidden p-2 text-gray-600 hover:text-gray-900">
                <Search size={20} />
              </button>

              {/* Cart */}
              <button className="p-2 text-gray-600 hover:text-gray-900 relative">
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-1  text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"></span>
              </button>

              {/* User Account */}
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="p-2 text-gray-600 rounded hover:text-gray-900"
                >
                  <User size={20} />
                </button>

                {/* User Dropdown Menu */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                    <div className="py-1">
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        My Account
                      </a>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Sign In
                      </a>
                      <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        Sign Out
                      </a>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile menu button - moved to right */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-2">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="relative mb-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-black-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                />
              </form>

              {/* Mobile Navigation Links */}
              <a
                href="#"
                className="block py-2 text-gray-700 hover:text-black border-b border-gray-100"
              >
                Shop
              </a>
              <a
                href="#"
                className="block py-2 text-gray-700 hover:text-black border-b border-gray-100"
              >
                On Sale
              </a>
              <a
                href="#"
                className="block py-2 text-gray-700 hover:text-black border-b border-gray-100"
              >
                New Arrivals
              </a>
              <a href="#" className="block py-2 text-gray-700 hover:text-black">
                Brands
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
