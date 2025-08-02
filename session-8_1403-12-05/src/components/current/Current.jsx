export default function Current(props){


    return (
        <>
        <hr />
        <h2 >current : {props.n}</h2>
        <button onClick={props.r}>reset from current</button>
        <hr />
        </>
    );
}