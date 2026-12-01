
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProduct";
import { uploadImage } from "../../../services/uploadImage";
import {
  createProduct,
  getProductById,
  updateProduct,
} from "../../../services/productsService";
import "./ProductFormContainer.css";

export const ProductFormContainer = () => {
  const navigate = useNavigate();
  const handleBack = () =>{
    
    navigate("/admin/products")

  }
  const { id } = useParams();

  const isEditing = Boolean(id);
  console.log("FORMULARIO ABIERTO", {
  id,
  isEditing,
});
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [file, setFile] = useState(null);
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  // Cargar producto cuando estamos editando
  useEffect(() => {
    if (!isEditing) return;

    const loadProduct = async () => {
      try {
        setLoading(true);

        const productData = await getProductById(id);

        if (!productData) {
          setErrors({ general: "No se encontró el producto." });
          return;
        }

        setProduct({
          name: productData.name || "",
          price: productData.price || "",
          category: productData.category || "",
          description: productData.description || "",
          image: productData.image || "",
        });
      } catch (error) {
        setErrors({ general: error.message });
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0] || null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});
    setLoading(true);

    const newErrors = validateProduct(
      { ...product, file },
      isEditing
    );

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      // Si seleccionamos otra imagen, la subimos.
      // Si no, conservamos la imagen existente.
      let imageUrl = product.image;

      if (file) {
        imageUrl = await uploadImage(file);
      }

      const productData = {
        ...product,
        price: Number(product.price),
        image: imageUrl,
      };
      console.log(" Datos agregados:", productData)
      if (isEditing) {
        await updateProduct(id, productData);
        navigate("/admin/products", { replace: true });
      } else {
        const newId = await createProduct(productData);
        navigate(`/admin/products/success/${newId}`, {
          replace: true,
        });
      }
    } catch (error) {
      setErrors({ general: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProductFormUI
      product={product}
      errors={errors}
      loading={loading}
      onChange={handleChange}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
      isEditing={isEditing}
      onBack={handleBack}
    />
  );
};
