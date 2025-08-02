export default function ProductCard(props){


    return (
        <div className="w-1/5 p-2">
            <div className="flex flex-col p-3 bg-blue-100 rounded-2xl hover:outline-1 hover:outline-blue-400 cursor-pointer h-full">
                <img src={props.data.images.main.url[0]} className="w-full rounded-2xl"/>
                <h3 className="my-5">{props.data.title_fa}</h3>
                <h4 className="text-rose-800 font-bold mt-auto">{props.data.default_variant.price?.selling_price.toLocaleString()} <span className="text-yellow-600">ریال</span></h4>
            </div>
        </div>
    )
} 