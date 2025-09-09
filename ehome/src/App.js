import { Route,Routes } from 'react-router-dom';
import './App.css';
import AboutUs from './pages/AboutUs';
import Cart from './pages/Cart';
import ContactUs from './pages/ContactUs';
import Login from './pages/Login';
import OrderConfirmation from './pages/OrderConfirmation';
import PlaceOrder from './pages/PlaceOrder';
import Product from './pages/Product';
import ProductList from './pages/ProductList';
import Signup from './pages/Signup';
const App = () => {
  return(
    //PATH--TO SET PATH TO REACH COMPONENT
    //ELEMENT--contains component 
<Routes>
      <Route path='/' element={<ProductList/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/Signup' element={<Signup/>}/>
      <Route path='/Cart' element={<Cart/>}/>
      <Route path='/Products/:id' element={<Product/>}/>
      <Route path='/AboutUs' element={<AboutUs/>}/>
      <Route path='/PlaceOrder' element={<PlaceOrder/>}/>
      <Route path='/OrderConfirmation' element={<OrderConfirmation/>}/>
      <Route path='/ContactUs' element={<ContactUs/>}/>
 </Routes>
  );
}

export default App;
