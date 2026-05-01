import 'react';
import logoImg from '../../assets/logo.png' ;
import coin from '../../assets/Currency.png' ;

const NavBer = ({ AvailableBalance }) => {
    return (
        <div className="navbar ">
  <div className="flex-1">
    <a><img src={logoImg} alt="Logo" /></a>
  </div>
  <div className="flex items-center gap-10">
    <div>Home</div>
    <div>Fixture</div>
    <div>Teams</div>
    <div>Schedules</div>
    <button className="btn">
      <p><span>{AvailableBalance}</span> Coin</p>
      <img src={coin} alt="Coin" />
    </button>
  </div>
 </div>
    );
};

export default NavBer;