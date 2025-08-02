import axios from "axios";
import { useState } from "react";
import { useEffect } from "react"
import ProductCard from "../../components/productCard/ProductCard";

export default function Phones (){

    const apiDomain = 'https://api.digikala.com';

    const [page, setPage] = useState(1);
    const [products, setProducts] = useState([]);

    useEffect(() =>{
        getData(page);
    }, []);

    const getData = (pageNumber) => {
        axios.get(`${apiDomain}/v1/categories/mobile-phone/search/?sort=1&page=${pageNumber}`).then((r) => {
            // console.log(r.data.data.products);
            setProducts([...products, ...r.data.data.products]);
        });
    }

    function loadMore(){
        getData(page+1);
        setPage(page + 1);
    }

    return (
        <>
        <h1>phones</h1>
        <h2>products count : {products.length}</h2>
        {
            products.map((item, key) => {
                return (
                    <ProductCard data={item} index={key} />
                )
            })
        }
        <button onClick={loadMore} style={{display: 'block', width: '100px', margin: '30px auto', cursor: 'pointer', padding: '10px'}}>load page {page + 1}</button>
        </>
    )
}