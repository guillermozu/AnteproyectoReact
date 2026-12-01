import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";
import { useAuth } from "../../../context/AuthContext";

export const Dashboard = () => {
  const { logout } = useAuth();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h2>PANEL </h2>

        <div className="header-actions">
          <Link className="btn btn-secondary" to="/">
            Volver a la tienda
          </Link>
          <button className="btn bg-delete primary" onClick={logout}>
            Cerrar 
          </button>
        </div>
      </header>

      <section className="dashboard-actions">
        <h3>Acciones rápidas</h3>

        <div className="actions-grid">
          <Link to="/admin/products/new" className="action-card">
            ➕ Cargar
          </Link>

          <Link to="/admin/products" className="action-card ">
            ✏️ Modificar
          </Link>

          <Link to="/admin/products" className="action-card ">
            🗑️ Eliminar
          </Link>
        </div>
      </section>

      <section className="dashboard-help">
        
        <h4>GESTON DE PRODUCTOS DE LA TIENDA</h4>
      </section>
    </div>
  );
};