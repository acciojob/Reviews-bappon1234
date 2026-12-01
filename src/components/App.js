import React from "react";
import Review from "./Review";

const App = () => {
  return (
    <main>
      <section className="container">
        <h2 id="review-heading">Our Reviews</h2>
        <Review />
      </section>
    </main>
  );
};

export default App;
<p>Now I can render any React component on any DOM node I want using ReactDOM.render</p>

