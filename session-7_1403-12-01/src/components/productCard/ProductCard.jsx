import { useState } from "react";

export default function ProductCard(props){
 
    const [isSelected, setIsSelected] = useState(false);

    return (
        <div className="product-card" onClick={()=>{setIsSelected(!isSelected)}} 
                style={{backgroundColor: isSelected ? 'yellow' : 'white', cursor: 'pointer'}}
            >
            <span>{props.index + 1}</span>
            <span>{props.data.title_fa}</span>
            <span>{props.data.default_variant.price.selling_price.toLocaleString()}</span>
        </div>
    );
}