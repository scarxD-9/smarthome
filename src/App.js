import logo from './logo.svg';
import './App.css';
import'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import{BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Getfurniture from './components/Getfurniture';
import Addfurniture from './components/Addfurniture';
import Mpesapayment from './components/Mpesapayment';
import Footer from './components/Footer';
function App() {
  return (
    <Router>
    <div className="App">
      <div className='App-header'>
        <h1 className='text-info'>SMART HOME FURNITURES</h1>
      </div><br/>
      {/* linking navs */}
      <nav>
        <Link to="/signup" className='btn btn-outline-primary ms-2' >Sign up</Link> &nbsp;&nbsp;&nbsp;
        <Link to="/signin" className='btn btn-outline-primary ms-2'>Sign in</Link>&nbsp;&nbsp;&nbsp;
        <Link to="/" className='btn btn-outline-primary ms-2'>Get Furniture</Link>
        <Link to="/addfurniture" className='btn btn-outline-primary ms-2'>Add Furniture</Link>&nbsp;&nbsp;&nbsp;
      </nav>
      <Routes>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/' element={<Getfurniture/>}/>
        <Route path='/addfurniture' element={<Addfurniture/>}/>
        <Route path='/makepayment' element={<Mpesapayment/>}/>
      </Routes>
      <Footer/>
    </div>
    </Router>
  );
  
}

export default App;
