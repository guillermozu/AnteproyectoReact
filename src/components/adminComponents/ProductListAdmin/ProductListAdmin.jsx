
import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../../../services/productsService";
import "./ProductListAdmin.css";
import { Link } from "react-router-dom";

export const ProductListAdmin = () => {
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(true);

  // TRAER PRODUCTOS
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => setErrors(error.message))
      .finally(() => setLoading(false));
  }, []);

  // ELIMINAR PRODUCTO
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "¿Estás seguro de que querés eliminar el producto?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProduct(id);

      setProducts((prevProducts) =>
        prevProducts.filter((product) => product.id !== id)
      );
    } catch (error) {
      setErrors(error.message);
    }
  };

  // ESTADOS DE CARGA Y ERROR
  if (loading) return <p>Cargando productos...</p>;

  if (errors) return <p>Error: {errors}</p>;

  // MOSTRAR PRODUCTOS
  return (
    <div className="product-admin">

      <div className="product-admin-header">
        <Link to="/admin/dashboard" className="btn btn-secondary">
        
            ← Volver al Dashboard

        </Link>
        <h2>Administración de productos</h2>

        <Link to="/admin/products/new" className="btn btn-primary">
          + Nuevo producto
        </Link>
      </div>

      {products.length === 0 ? (
        <p>No hay productos cargados.</p>
      ) : (
        <div className="table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Categoría</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>${product.price}</td>
                  <td>{product.category}</td>

                  <td className="product-actions">
                    <Link
                      to={`/admin/products/edit/${product.id}`}
                      className="btn-edit"
                    >
                      ✏️ Editar
                    </Link>

                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(product.id)}
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};




