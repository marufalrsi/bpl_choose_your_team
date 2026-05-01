import 'react';
import deletPic from '../../assets/Vector.png';



const SlelectedPlayers = ({ choosenPlayers, handleDelete,setSelected }) => {
    
const Delete = (id) => {
        handleDelete(id);
    };

    return (
        <div>
            {choosenPlayers.map(player => (
                <div key={player.id}>
                    <div className='flex justify-between items-center border-1 border-gray-400 p-2 my-3 rounded-xl'>
                    <div className='flex items-center gap-3'>
                    <div>
                    <img className='w-15 h-15 object-cover rounded-xl' src={player.image} alt={player.name} />
                    </div>
                    <div>
                    <h2 className='font-bold'>{player.name}</h2>
                    <h2>{player.batting_hand}</h2>
                    </div>
                    </div>
                    <img onClick={() => Delete(player.id)} src={deletPic} alt="Delete" />
                    </div>
                </div>
            ))}
            <div>
                <button onClick={() => setSelected(true)} className='p-1 border-2 border-gray-400 rounded-2xl'>
                <button className='px-5 py-2 rounded-2xl bg-[#E7FE29]'>Add More Player</button>
                </button>
            </div>
        </div>
    );
};

export default SlelectedPlayers;