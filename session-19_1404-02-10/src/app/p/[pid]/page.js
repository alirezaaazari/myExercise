import axios from "axios"
import React from "react";

export default async function Practice({params}){
    const{pid}=await params;
    let response=await axios.get(`https://api.digikala.com/v2/product/${pid}/`);

return(
    <div>
    <h1>{pid}</h1>
    <h2>{response.data.data.product.title_fa}</h2>
    <div className="flex flex-row-reverse gap-2 flex-wrap items-center">
        {
            response.data.data.product.breadcrumb.map((item,key)=>{
                if(key < response.data.data.product.breadcrumb.length-1){
                    return (
                        <React.Fragment key={key}>
                        <a href={'https://digikala.com' + item.url.uri}  className="text-xs hover:font-bold hover:text-blue-800 cursor-pointer">{item.title}</a>
                        <span className="text-gray-400">/</span>
                        </React.Fragment>
                    );
                }
            })
        }
    </div>
    </div>

)
}

