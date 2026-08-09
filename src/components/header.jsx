import {NavLink, useNavigate, useSearchParams} from 'react-router'
import {useState} from 'react'
import './header.css'

export function Header({cart}) {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search");
  const [search, setSearch] = useState(searchQuery || "");

  let totalQuantity = 0;
  cart.forEach((item) => {
    totalQuantity += item.quantity;
  })

  const HandleSeacrchChange = (event)=>{
    setSearch(event.target.value);
  }

  const navigateSearchButton = ()=> {
    navigate(`/search?search=${search}`);
  }

  return (
    <>
      <div className="header">
        <div className="left-section">
          <NavLink to="/" className="header-link">
            <img className="logo" src="images/logo-white.png" />
            <img className="mobile-logo" src="images/mobile-logo-white.png" />
          </NavLink>
        </div>

        <div className="middle-section">
          <input className="search-bar" type="text" placeholder="Search"  onChange={HandleSeacrchChange} />

          <button className="search-button" onClick = {navigateSearchButton}>
            <img className="search-icon" src="images/icons/search-icon.png" />
          </button>
        </div>

        <div className="right-section">
          <NavLink to="/orders" className={({ isActive }) =>isActive ? "orders-link header-link active": "orders-link header-link"}>
            <span className="orders-text">Orders</span>
          </NavLink>

          <NavLink to="/checkout" className="cart-link header-link">
            <img className="cart-icon" src="images/icons/cart-icon.png" />
            <div className="cart-quantity">{totalQuantity}</div>
            <div className="cart-text">Cart</div>
          </NavLink>
        </div>
      </div>
    </>
  );
}
