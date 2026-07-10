import { useState } from "react";
import {
  FaUserCircle,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaEdit,
  FaCamera,
  FaShoppingBag,
  FaHeart,
  FaBox,
  FaCreditCard,
  FaBell,
  FaLock,
  FaSignOutAlt,
  FaChevronRight,
} from "react-icons/fa";

import "../css/profile.css";

function Profile() {

  const [user, setUser] = useState({

    name: "Tanish Gadakh",

    email: "tanish@gmail.com",

    phone: "+91 9876543210",

    city: "Pune",

    state: "Maharashtra",

    joined: "July 2026"

  });

  return (

<section className="profile-page">

<div className="profile-banner">

<div className="profile-banner-overlay">

<h1>My Account</h1>

<p>

Manage your profile, orders, addresses and settings.

</p>

</div>

</div>

<div className="profile-container">

{/* LEFT SIDEBAR */}

<div className="profile-sidebar">

<div className="profile-card">

<div className="profile-image">

<FaUserCircle />

<button>

<FaCamera />

</button>

</div>

<h2>{user.name}</h2>

<p>{user.email}</p>

<span>

Member Since {user.joined}

</span>

<button className="edit-profile-btn">

<FaEdit />

Edit Profile

</button>

</div>

<div className="profile-menu">

<div className="menu-item active">

<FaUser />

<span>Profile</span>

<FaChevronRight />

</div>

<div className="menu-item">

<FaShoppingBag />

<span>My Orders</span>

<FaChevronRight />

</div>

<div className="menu-item">

<FaHeart />

<span>Wishlist</span>

<FaChevronRight />

</div>

<div className="menu-item">

<FaMapMarkerAlt />

<span>Saved Addresses</span>

<FaChevronRight />

</div>

<div className="menu-item">

<FaCreditCard />

<span>Payment Methods</span>

<FaChevronRight />

</div>

<div className="menu-item">

<FaBell />

<span>Notifications</span>

<FaChevronRight />

</div>

<div className="menu-item">

<FaLock />

<span>Security</span>

<FaChevronRight />

</div>

<div className="menu-item logout">

<FaSignOutAlt />

<span>Logout</span>

<FaChevronRight />

</div>

</div>

</div>

{/* RIGHT CONTENT */}

<div className="profile-content">

<div className="profile-section">

<h2>

<FaUser />

Personal Information

</h2>

<div className="profile-grid">

<div className="profile-input">

<label>Full Name</label>

<input
type="text"
value={user.name}
readOnly
/>

</div>

<div className="profile-input">

<label>Email</label>

<input
type="email"
value={user.email}
readOnly
/>

</div>

<div className="profile-input">

<label>Phone</label>

<input
type="text"
value={user.phone}
readOnly
/>

</div>

<div className="profile-input">

<label>City</label>

<input
type="text"
value={user.city}
readOnly
/>

</div>

<div className="profile-input">

<label>State</label>

<input
type="text"
value={user.state}
readOnly
/>

</div>
              <div className="profile-input">

                <label>Member Since</label>

                <input
                  type="text"
                  value={user.joined}
                  readOnly
                />

              </div>

            </div>

          </div>

          {/* ACCOUNT OVERVIEW */}

          <div className="profile-section">

            <h2>

              <FaShoppingBag />

              Account Overview

            </h2>

            <div className="stats-grid">

              <div className="stat-card">

                <FaShoppingBag />

                <h3>18</h3>

                <p>Total Orders</p>

              </div>

              <div className="stat-card">

                <FaHeart />

                <h3>42</h3>

                <p>Wishlist Items</p>

              </div>

              <div className="stat-card">

                <FaBox />

                <h3>7</h3>

                <p>Delivered</p>

              </div>

              <div className="stat-card">

                <FaCreditCard />

                <h3>3</h3>

                <p>Saved Cards</p>

              </div>

            </div>

          </div>

          {/* SAVED ADDRESS */}

          <div className="profile-section">

            <h2>

              <FaMapMarkerAlt />

              Default Address

            </h2>

            <div className="address-card">

              <h4>{user.name}</h4>

              <p>

                123 MG Road,

                Shivaji Nagar,

                Pune,

                Maharashtra,

                411001

              </p>

              <p>

                Mobile : {user.phone}

              </p>

              <button>

                Edit Address

              </button>

            </div>

          </div>

          {/* RECENT ORDERS */}

          <div className="profile-section">

            <h2>

              <FaBox />

              Recent Orders

            </h2>

            <div className="recent-orders">

              <div className="recent-order">

                <img

                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"

                  alt=""

                />

                <div>

                  <h4>Nike Air Max Sneakers</h4>

                  <p>Delivered • 28 June 2026</p>

                </div>

                <span className="delivered">

                  Delivered

                </span>

              </div>

              <div className="recent-order">

                <img

                  src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"

                  alt=""

                />

                <div>

                  <h4>Apple iPhone 16</h4>

                  <p>Processing</p>

                </div>

                <span className="processing">

                  Processing

                </span>

              </div>

            </div>

          </div>

          {/* SETTINGS */}

          <div className="profile-section">

            <h2>

              <FaBell />

              Notification Settings

            </h2>

            <div className="setting-row">

              <span>Email Notifications</span>

              <input type="checkbox" defaultChecked />

            </div>

            <div className="setting-row">

              <span>SMS Notifications</span>

              <input type="checkbox" defaultChecked />

            </div>

            <div className="setting-row">

              <span>Offer Notifications</span>

              <input type="checkbox" />

            </div>

          </div>

          {/* SECURITY */}

          <div className="profile-section">

            <h2>

              <FaLock />

              Security

            </h2>

            <button className="security-btn">

              Change Password

            </button>

            <button className="security-btn">

              Enable Two Factor Authentication

            </button>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Profile;