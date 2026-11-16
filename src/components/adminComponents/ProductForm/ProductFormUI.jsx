export const ProductFormUI = ({
    product,
    errors,
    loading,
    onChange,
    onSubmit,
    onFileChange

}) =>{
    return(
        <section>

             <form className="product-form" onSubmit={onSubmit}>
                <h2>Agregar producto</h2>
                

                <div>
                    <label> Nombre:</label>
                    <input 
                    type="text"
                    name="name"
                    value={product.name}
                    onChange={onChange}
                    
                    />{error.name && <p className="error" >{errors.name}</p>}
                </div>

                <div>
                    <label >Precio</label>
                    <input  
                    type="number"
                    name="price"
                    value={product.price}
                    onChange={onChange}
                    
                    
                    
                    
                    />
                </div>


        
                
             </form>   



        </section>

    )

}