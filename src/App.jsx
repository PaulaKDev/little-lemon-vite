import './App.css';
import { BrowserRouter as Router } from 'react-router-dom';
import MainRoutes from './MainRoutes.jsx';
import Nav from './Components/Nav.jsx';
import Header from './Components/Header.jsx';
import Footer from './Components/Footer.jsx';

function App() {
  return (
    <Router>
      <Nav />
      <Header />
      <MainRoutes />
      <Footer />
    </Router>
  );
}

export default App;