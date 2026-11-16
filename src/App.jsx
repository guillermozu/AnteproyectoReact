import { Navigate,Route, Routes } from "react-router-dom";
import "./App.css";
//import { Footer } from "./components/Footer/Footer";
//import { Header } from "./components/Header/Header";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./components/Cart/CartView";
//import { FormContainer } from "./components/Form/FormContainer";
//import { FormUI } from "./components/Form/FormUI";
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";
import { ProductSuccess } from "./components/adminComponents/ProductSuccess";
import { PublicLayout } from "./layout/PublicLayout";
import { AdminLayout } from "./layout/AdminLayout";
import { Login } from "./Login/Login";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { Dashboard } from "./components/adminComponents/Dashboard/Dashboard";


function App() {
  return (
    <>
    //rutas publicas
    <Routes>

     <Route  element={<PublicLayout/>} />

      <Route path="/" element={<ItemListContainer/>}   />
      //ruta opcional para categorias
      <Route path="/category/:category" element={<ItemListContainer/>} />
      <Route path="/product/:id" element={ <ItemDetailContainer/>} />
      <Route path="cart" element= {<CartView/>} />
     <Route/>

     //por fuera de adminLouyout por si no estamos logueados

     <Route path="/admin/login" element= {<Login />} /> 

//admin

     <Route
      path="/admin"
      element={
         <ProtectedRoute>
         <AdminLayout />
         </ProtectedRoute>
        
      }
      >
//rutas admin
       <Route index element={<Navigate to={"dashboard"} />} />
        <Route path="dashboard" element={<dashboard />} />
        <Route path="products/new" element={<ProductFormContainer/>}/>
        <Route path="product/success/:id" element={<ProductSuccess/>}/>
     
     </Route>



    </Routes>

      

        
    </>
  );
}

export default App;
