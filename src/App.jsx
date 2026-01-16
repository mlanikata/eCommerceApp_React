import Header from "./components/Header";
import Nav from "./components/Nav";
import Products from "./components/Products";
import ProductSkeleton from "./components/ui/ProductSkeleton";


function App() {
  return (
  <>
  <Nav />
  <Header />
  <Products />
  <ProductSkeleton />
  </>
)
  
}

export default App;
