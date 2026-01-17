import { BrowserRouter, Route, Routes } from "react-router-dom"
import Root from "./routes/Root"
import Home from "./routes/Root/Home"
import Products from "./routes/Root/Products"
import Computers from "./routes/Root/Products/Computers"
import Eletronics from "./routes/Root/Products/Eletronics"
import Books from "./routes/Root/Products/Books"
import About from "./routes/Root/About"
import NotFound from "./routes/Root/NotFound"

function App() {

  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Root />}>
          <Route index element={<Home />} />
          <Route path="/products" element={<Products />}>
            <Route index element={<Computers />}/>
            <Route path="/products/computers" element={<Computers />} />
            <Route path="/products/eletronics" element={<Eletronics />} />
            <Route path="/products/books" element={<Books />} />
          </Route>
          <Route path="/about" element={<About />} />
          <Route path='*' element={<NotFound/>} />
        </Route>
      </Routes>
    </BrowserRouter>
      
 
  )
}

export default App
