import 'react';
import userImg from '../../../assets/Group.png';
import flagIcon from '../../../assets/report 1.png';
import { useState } from 'react';
import { toast } from 'react-toastify';

const Player = ({ player, setAvailableBalance, AvailableBalance, choosenPlayers, setChoosenPlayers }) => {
    const [isSelected, setIsSelected] = useState(false);
    return (
             <div className="card bg-base-100 w-96 shadow-sm p-3 my-3">
          <figure className='rounded-2xl'>
            <img className='rounded-2xl h-50 w-full'
              src={player.image}
              alt="Shoes" />
          </figure>
          <div>
            <div className='flex pt-3'>
            <img src={userImg} alt="User" />
            <h2 className="card-title pl-3">{player.name}</h2>
            </div>
            <div className='flex justify-between border-b-2 border-gray-300 pb-5'>
                <div className='flex items-center gap-1'>
                    <img className='h-5 w-5' src={flagIcon} alt="Flag" />
                    <p>{player.country}</p>
                </div>
                <div>
                    <button className="btn btn-sm">All-Rounder</button>
                </div>
            </div>
            <div className='flex justify-between font-bold pt-3'>
                <p>rating</p>
                <p>{player.rating}</p>
            </div>
            <div className='flex justify-between pt-3'>
                <p className='font-bold'>{player.batting_hand}</p>
                <p>{player.bowling_hand}</p>
            </div>
            <div className="card-actions justify-between items-center pt-3">
                <p className='font-bold'>Price:{player.price}</p>
              <button disabled={isSelected} className="btn btn-sm" onClick={() => {
                if (AvailableBalance >= player.price) {
                  if (choosenPlayers.length >= 6) {
                    toast('You can only choose 6 players');
                    return;
                  }
                  setAvailableBalance(AvailableBalance - player.price);
                  setIsSelected(true);
                }else{
                  toast('Not enough balance');
                }
                setChoosenPlayers([...choosenPlayers, player]);
              }}>{isSelected ? 'Selected' : 'Choose player'}</button>
            </div>
          </div>
        </div>
    );
};

export default Player;