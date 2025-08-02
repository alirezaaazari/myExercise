import axios from "axios";
import Link from "next/link";

export default async function ProductPage(props){


    const { productId } = await props.params;

    const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${productId}`);
    console.log(response.data);

    return (
        <div>
            <h1>this is page of the product : {productId}</h1>
            <div className="flex items-center">
                <Link href={`/product/${(parseInt(productId) - 1)}`} className="rounded bg-red-500 px-4 py-2">previous page</Link>
                <Link href={`/product/${(parseInt(productId) + 1)}`} className="ms-4 rounded bg-green-500 px-4 py-2">next page</Link>
            </div>
            <h2>{response.data.title}</h2>
        </div>
    )
}