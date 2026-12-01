
export const ProductFormUI = ({
  product,
  errors,
  loading,
  onChange,
  onFileChange,
  onSubmit,
  isEditing,
  onBack,
}) => {
  return (
    <section>
      <button

          type="button"
          className="btn btn-secondary"
          onClick={onBack}>
              ← Volver al listado
        </button>
      <form className="product-form" onSubmit={onSubmit}>
        <h2>
          {isEditing ? "Modificar producto" : "Agregar nuevo producto"}
        </h2>

        <div>
          <label>Nombre:</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={onChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div>
          <label>Precio:</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={onChange}
            min="0"
          />
          {errors.price && <p className="error">{errors.price}</p>}
        </div>

        <div>
          <label>Categoría:</label>
          <input
            type="text"
            name="category"
            value={product.category}
            onChange={onChange}
          />
          {errors.category && <p className="error">{errors.category}</p>}
        </div>

        <div>
          <label>Descripción:</label>
          <textarea
            name="description"
            value={product.description}
            onChange={onChange}
          />
          {errors.description && <p className="error">{errors.description}</p>}
        </div>

        <div>
          <label>Imagen:</label>
          <input
            type="file"
            accept="image/*"
            onChange={onFileChange}
          />

          {product.image && (
            <div className="current-image">
              <p>Imagen actual:</p>
              <img
                src={product.image}
                alt={product.name}
                width="150"
              />
            </div>
          )}

          {errors.file && <p className="error">{errors.file}</p>}
        </div>
        
        <button className="btn bg-primary" type="submit" disabled={loading}>
          {loading
            ? "Guardando..."
            : isEditing
              ? "Guardar cambios"
              : "Crear producto"}
        </button>

        {errors.general && <p className="error">{errors.general}</p>}
      </form>
      
    </section>
  );
};
