import { BrowserRouter,Routes,Route }
from 'react-router-dom';

import Navbar from './component/Navbar';
import Home from './page/Home';
import Login from './page/Login';
import Register from './page/Register';
import Dashboard from './page/Dashboard';
import ProtectedRoute from './component/ProtectedRoute';

function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route
path="/"
element={<Home/>}
/>

<Route
path="/login"
element={<Login/>}
/>

<Route
path="/register"
element={<Register/>}
/>

<Route
path="/dashboard"

element={

<ProtectedRoute>

<Dashboard/>

</ProtectedRoute>

}
/>

</Routes>

</BrowserRouter>

)

}

export default App;