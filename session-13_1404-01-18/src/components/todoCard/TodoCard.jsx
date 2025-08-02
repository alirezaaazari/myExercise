import familyImage from '../../assets/family.svg';
import workImage from '../../assets/work.svg';
import friendImage from '../../assets/friend.svg';
import personalImage from '../../assets/personal.svg';
import tickImage from '../../assets/tick.svg';
import crossImage from '../../assets/cross.svg';
import { toast } from 'react-toastify';

export default function TodoCard(props){

    const getImage = () => {
        if(props.data.category == 'family'){
            return familyImage;
        }else if(props.data.category == 'friends'){
            return friendImage;
        }else if(props.data.category == 'personal'){
            return personalImage;
        }else if(props.data.category == 'occupation'){
            return workImage;
        }
    }

    const copy = () => {
        navigator.clipboard.writeText(props.data.title);
        toast.info('copied on clipboard')
    }

    return (
        <div className="flex items-center bg-slate-200 rounded-md p-6 gap-6 hover:shadow-md mb-4">
            <img src={getImage()} className='w-6' />
            <span onClick={copy} className='font-bold text-lg cursor-pointer hover:text-blue-700'>{props.data.title}</span>
            <img src={props.data.isDone ? tickImage : crossImage} onClick={() => {props.onToggle(props.index)}} className='w-5 ms-auto cursor-pointer hover:scale-150' />
        </div>
    )
}