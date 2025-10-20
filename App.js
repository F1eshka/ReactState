// App.js
import { useState } from 'react';
import Home from './components/Home'; 
import About from './components/About';
import { Routes, Route, Link } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0);
  const handleIncrement = () => {
    setCount(currentCount => currentCount + 1);
  };

  return (
    <div className="App">
    <header>
      <nav>
        <Link to="/" style={{ marginRight: '10px' }}>Головна</Link>
        <Link to="/about">Про нас</Link>
      </nav>
      {}
      <h3>Підсумок: {count}</h3> 
    </header>
    <hr />
      <Routes>
<Route path="/" element={ <Home onButtonClick={handleIncrement} /> } /> {}        <Route path="/about" element={ <About /> } />
      </Routes>
    </div>
  );
}

export default App;