
import './App.css';
import NavBar from './components/Navber/NavBer';
import Hero from './components/Hero/Hero';
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers';
import SelectedPlayer from './components/SlectedPlayers/SlelectedPlayers';
import { Suspense, useState } from 'react';
import { ToastContainer } from 'react-toastify';
  
const AVAILABLE_PLAYERS = async()=>{
        const res = await fetch('./data.json');
        return res.json();
}
const players = AVAILABLE_PLAYERS();

function App() {
  const[selected, setSelected] = useState(true);
  const[AvailableBalance, setAvailableBalance] = useState(600000000);
  const[choosenPlayers, setChoosenPlayers]=useState([]);

  const handleDelete = (id)=>{
  console.log(id);
  const newChoosenPlayers = choosenPlayers.filter(player => player.id !== id);
  setChoosenPlayers(newChoosenPlayers);
  setAvailableBalance(prevBalance => prevBalance + choosenPlayers.find(player => player.id === id).price);
}

  return (
    <>
    <div className='max-w-300 m-auto'>
      <NavBar AvailableBalance={AvailableBalance}></NavBar>
      <Hero></Hero>
      <div className='flex justify-between items-center py-10'>
        <h1  className='text-2xl font-bold'>{selected?'Available Players':`Selected Players(${choosenPlayers.length}/6)`}</h1>
        <div>
          <button onClick={() => setSelected(true)}  className={`btn font-bold rounded-l-2xl border-r-0 ${selected ? 'bg-[#E7FE29]' : ''}`}>Available</button>
          <button onClick={() => setSelected(false)} className={`btn font-bold rounded-r-2xl border-l-0 ${!selected ? 'bg-[#E7FE29]' : ''}`}>Selected ({choosenPlayers.length})</button>
        </div>
      </div>
      {selected===true?<Suspense fallback={<span className="loading loading-spinner loading-xl "></span>}>
        <AvailablePlayers choosenPlayers={choosenPlayers} setChoosenPlayers={setChoosenPlayers} AvailableBalance={AvailableBalance} setAvailableBalance={setAvailableBalance} players={players}></AvailablePlayers>
      </Suspense>: <SelectedPlayer setSelected={setSelected} choosenPlayers={choosenPlayers} handleDelete={handleDelete}></SelectedPlayer>}
      
    </div>


    <ToastContainer />
    </>
  )
}

export default App
