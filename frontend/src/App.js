import Home from './components/Home'
import Products from './components/Products'
import Category from './components/Category';
import Login from './components/Login'
import Register from './components/Register'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App(){
  return(
<BrowserRouter>
      <Routes>
        <Route index path='/' element={<Home/>}/>
        <Route  path='/category' element={<Category/>}/>
        <Route  path='/Products' element={<Products/>}/>
        <Route  path='/register' element={<Register/>}/>
        <Route  path='/login' element={<Login/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
