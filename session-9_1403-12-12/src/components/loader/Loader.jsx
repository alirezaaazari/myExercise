import LoaderGif from '../../../public/gifs/loading.gif';

export default function Loader(){
    return (
        <div className='fixed top-1/2 left-1/2 w-1/5 rounded-full p-4' style={{transform: 'translate(-50%, -50%)'}}>
            <img src={LoaderGif} className='w-full' />
        </div>
    )
    
}