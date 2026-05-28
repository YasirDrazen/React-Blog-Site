import React from "react";

// About component displays blog image and description

function About(props) {
  return (
    <aside>
      <img src={props.image} alt="blog logo" />
      <p>{props.about}</p>
    </aside>
  );
}

export default About;