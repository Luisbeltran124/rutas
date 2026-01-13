import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <Router>
      <nav style={{ padding: '20px', background: '#282c34', color: 'white' }}>
        <Link to="/" style={{ color: 'white', marginRight: '15px' }}>Inicio</Link>
        <Link to="/servicios" style={{ color: 'white', marginRight: '15px' }}>Servicios</Link>
        <Link to="/contacto" style={{ color: 'white' }}>Contacto</Link>
      </nav>

      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<h1>🏠 Bienvenida a la Tarea</h1>} />
          <Route path="/servicios" element={<h1>🛠️ Nuestros Servicios</h1>} />
          <Route path="/contacto" element={<h1>📞 Página de Contacto</h1>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;