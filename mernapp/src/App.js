import Home from './Screens/Home'
import Login from './Screens/Login'
import Sign from './Screens/Sign'
import MyOrders from './Screens/MyOrder'
import {
  BrowserRouter as Router,
  Route,
  Routes
} from 'react-router-dom'
import { CartProvider } from "./components/ContextReducer";

function App() {
  return (
    <CartProvider>
      <Router>
        <div>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/login" element={<Login />} />
            <Route exact path="/signup" element={<Sign />} />
            <Route exact path="/myorders" element={<MyOrders />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>

  );
}

export default App;
