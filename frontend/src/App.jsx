import ProductCard from "./components/ProductCard";

function App() {
    return (
        <div>
            <h1>Vendsys</h1>
            <ProductCard
             name="iPhone" 
             price = {999}
            />
        </div>
    );
}

export default App;