import { Link, useParams } from "react-router-dom";
import "./ProductSuccess.css";

export const ProductSuccess = () => {

    const {id} = useParams();

    return(

        <section className="success-page">

            <div className="success-icon">✅ </div>
            <h2>Producto cargado con exito</h2>
            <p>Cargue un nuevo producto haciendo click</p>

            <div className="success-actions">
                <Link className="btn bg-success primary" to="/admin">
                    Cargar producto
                </Link>

            </div>


        </section>

    )
}