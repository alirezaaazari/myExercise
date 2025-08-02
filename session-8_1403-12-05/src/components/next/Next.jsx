export default function Next(props){

    return (
        <>
        <h2>next : {props.m + 1}</h2>
        <button onClick={() => {props.h(100)}}>make it 100 from next</button>
        </>
    );
}