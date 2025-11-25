import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGetUserProfileQuery, useLogoutMutation } from '../redux/api/userApi';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetUserProfileQuery();
  const [logout] = useLogoutMutation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const user = data?.user;

  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      navigate('/login');
    } catch (err) {
      console.error('Logout error', err);
    }
  };

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="bg-white border-b border-gray-200 dark:bg-gray-900 py-5 relative">
      <div className="max-w-screen-xl mx-auto px-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img
            src="https://i.pinimg.com/1200x/e6/2c/51/e62c513ea89fe1a701275a8c6cf58118.jpg"
            alt="Logo"
            className="h-20 w-auto"
          />
          <span className="text-2xl font-semibold dark:text-white">Glowing</span>
        </Link>

        {/* MENU LINKS */}
        <ul className="hidden md:flex items-center space-x-6">
          <li><Link to="/" className="hover:text-green-600">Home</Link></li>
          <li><Link to="/about" className="hover:text-green-600">About</Link></li>
          <li><Link to="/store" className="hover:text-green-600">Store</Link></li>
          {user && <li><Link to="/profile" className="hover:text-green-600">Profile</Link></li>}
          <li><Link to="/contact" className="hover:text-green-600">Contact</Link></li>
        </ul>

        {/* RIGHT SIDE: CART + LOGIN / AVATAR */}
        <div className="flex items-center space-x-4 md:space-x-6" ref={dropdownRef}>

          {/* CART */}
          <Link to="/cart" className="relative text-gray-700 dark:text-white">
            <i className="fa fa-shopping-cart text-xl"></i>
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {totalQuantity}
              </span>
            )}
          </Link>

          {/* USER AVATAR OR LOGIN BUTTON */}
          {isLoading ? (
            <div className="w-8 h-8 rounded-full bg-gray-300 animate-pulse" />
          ) : user ? (
            <div className="relative">
              <button
                onClick={toggleDropdown}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-800 focus:ring-2 focus:ring-gray-300"
              >
                <img
                  src="https://static.vecteezy.com/system/resources/previews/026/966/960/non_2x/default-avatar-profile-icon-of-social-media-user-vector.jpg"
                  alt="User Avatar"
                  className="w-8 h-8 rounded-full"
                />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 rounded-lg shadow-lg z-50 divide-y divide-gray-100 dark:divide-gray-600">
                  <div className="px-4 py-3">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                    <p className="text-sm text-gray-500 truncate dark:text-gray-300">{user.email}</p>
                  </div>
                  <ul className="py-2">
                    {user.role === 'admin' && (
                      <li>
                        <Link
                          to="/admin/dashboard"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                        >
                          Dashboard
                        </Link>
                      </li>
                    )}
                    <li>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200"
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="text-white bg-green-600 px-3 py-2 rounded hover:bg-green-700"
            >
              Login
            </button>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;





