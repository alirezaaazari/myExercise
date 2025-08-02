import { useSelector } from "react-redux"

export default function Header(){

    let data = useSelector(state => state.counter);

    return (
        <div className="flex items-center bg-slate-200 justify-between p-5">
            <h2>{data.fullName}</h2>
            <span>{data.value}</span>
        </div>
    )
}