import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../../redux-toolkit/slices/counterSlice";

export default function Card() {
  const count = useSelector((state) => state.counter.value);
  let dispatch = useDispatch();

  return (
    <div className="flex items-center bg-blue-300 w-1/5 p-5 rounded-md mt-5 gap-5 justify-between">
      <button onClick={() => {dispatch(decrement())}} className="bg-red-700 text-white font-bold text-2xl cursor-pointer px-6 py-4 rounded-md">
        -
      </button>
      <span>{count}</span>
      <button
        onClick={() => {
          dispatch(increment());
        }}
        className="bg-green-700 text-white font-bold text-2xl cursor-pointer px-6 py-4 rounded-md"
      >
        +
      </button>
    </div>
  );
}
