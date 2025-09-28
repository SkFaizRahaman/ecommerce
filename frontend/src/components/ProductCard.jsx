import React, {useState} from 'react';

export default function ProductCard({ product, onAdd }) {
   const [showPopup, setShowPopup] = useState(false);

    const handleAdd = () => {
          onAdd(product);
          setShowPopup(true);
          setTimeout(() => setShowPopup(false), 1200); 
  };
  return (

       <div className="card" style={{display : "flex", flexDirection : "column"}}>
        <div style={{height : "300px"}}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p style={{minHeight: '2.4em'}}>{product.description}</p>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:"center"}}>
        <div style={{fontWeight:700}}>₹{product.price.toFixed(2)}</div>
        <button className="button" onClick={handleAdd}>Add to Cart</button>
      </div>
            {showPopup && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "#00112bd2",
            color: "white",
            padding: "10px 32px",
            borderRadius: 12,
            boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
            fontWeight: 600,
            zIndex: 9999,
            fontSize: "1.2rem",
            transition: "opacity 0.3s"
          }}
        >
          Item added!
        </div>
      )} 
    </div>
  );
}
