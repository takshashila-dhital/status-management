// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )



import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router'
import ProductList from './components/productList.jsx'
import { Home } from './pages/home.jsx'
import { About } from './pages/about.jsx'
import Contact from './pages/contact.jsx'
import { PageNotFound } from './pages/PageNotFound.jsx'
import ProductForm from './components/productForm.jsx'
import ProductDetails from './components/productDetails.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
   <BrowserRouter>
      <nav>
        <ul>
          <NavLink to="/"><li>Home</li></NavLink>
          <NavLink to="/about"><li>About</li></NavLink>
          <NavLink to="/contact"><li>Contact</li></NavLink>
          <NavLink to="/productList"><li>ProductList</li></NavLink>
        </ul>
      </nav>

    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path='/contact' element={<Contact />} />

      <Route path="/productList" element={<ProductList />} />
      <Route path="/productForm" element={<ProductForm />} />

      {/* // dynamic routing */}
      <Route path="/productDetails/:id" element={<ProductDetails />} />

      <Route path="*" element={<PageNotFound />} />
    </Routes>
   </BrowserRouter>
  // </StrictMode>,
)