import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function Product(){

    const [data, setData] = useState(null);
    const [similarProducts, setSimilarProducts] = useState([]);
    const {id} = useParams();

    useEffect(() => {
        axios.get(`https://api.digikala.com/v2/product/${id}/`).then((r) => {
            setData(r.data.data);
        });

        axios.get(`https://api.digikala.com/v1/product/${id}/recommendation/?offset=0`).then((r) => {
            setSimilarProducts(r.data.data.data.products);
        });
        console.log('id : ' + id);
    }, [id]);

    return (
        <>
        <h5>{id}</h5>
        {
            data != null 
            ?
            <>
                <h1 className="">{data.product.title_fa}</h1>
                <img src={data.product.images.main.url[0]} style={{width: '30%'}} />
            </>
            : 
            null
        }
        <hr />
        {
            similarProducts.map((product, index) => {
                return (
                    <div className="product-card">
                        <img src={product.images.main.url[0]} />
                        <Link to={`/product/${product.id}`}><h3>{product.title_fa}</h3></Link>
                        <span>{product.default_variant.price.selling_price.toLocaleString()}</span>
                    </div>
                )
            })
        }
        </>
    );
}