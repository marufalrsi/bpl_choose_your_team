import  'react';
import { use } from 'react';
import Player from './Player/Player';



const AvailablePlayers = ({ setAvailableBalance, players, AvailableBalance, choosenPlayers, setChoosenPlayers }) => {
    
    const playersData = use(players);
  
    return (
        <div className='sm: md:grid grid-cols-3 gap-5'>
            {playersData.map(player => (
                <Player key={player.id} player={player} setAvailableBalance={setAvailableBalance} AvailableBalance={AvailableBalance} choosenPlayers={choosenPlayers} setChoosenPlayers={setChoosenPlayers} />
            ))}
        </div>
    );
};

export default AvailablePlayers;