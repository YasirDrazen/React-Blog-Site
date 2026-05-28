import React from "react";

// Header component displays the blog name passed from App

function Header(props) {
  return (
    <header>
      <h1>{props.name}</h1>
    </header>
  );
}

export default Header;