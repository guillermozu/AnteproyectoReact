import "./Item.css";
export const Item = ({ name, price, description, image, children }) => {
  
    console.log("URL de imagen:", image);

  return (
    <article className="card">
      <img src={image} />
      <h3>{name}</h3>
      <p>{description}</p>
      <p>${price}</p>

      
      {children}
    </article>
  );
};