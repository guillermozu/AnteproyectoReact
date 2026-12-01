import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import { getProducts, getByCategory } from "../../services/productsService";

export const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("");
  useEffect(() => {
    //Usamos la funcion del productsService.js
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => setErrors(error.message))
      .finally(() => setLoading(false));
  }, []);

  const handleCategoryChange = async (e) => {
  const category = e.target.value;

  setSelectedCategory(category);
  setLoading(true);
  setErrors(null);

  try {
    const data = category
      ? await getByCategory(category)
      : await getProducts();

    setProducts(data);
  } catch (error) {
    setErrors(error.message);
  } finally {
    setLoading(false);
  }
};

  if (loading) return <p>Cargando...</p>;
  if (errors) return <p>{errors}</p>;

  return (
    <section>
      <h1 className="catalog-title">Nuestros Productos</h1>

    <div className="category-filter">
    <label htmlFor="category">Filtrar por categoría:</label>  
    <select
      value={selectedCategory}
      onChange={handleCategoryChange}
>
      <option value="">Todas las categorías</option>
      <option value="Telefonos alta gama">
      Teléfonos alta gama
      </option>
      <option value="memorias">
        Memorias
      </option>
      <option value="Perifericos">Perifericos
      </option>
      <option value="accesorios">accesorios
      </option>
    
    </select>
    </div>
      <ItemList products={products} />
    </section>
  );
};