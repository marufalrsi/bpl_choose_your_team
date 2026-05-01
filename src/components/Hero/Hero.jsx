import 'react';
import heroImg from '../../assets/banner-main.png';
import Button from '../../assets/Frame 45.png';

const Hero = () => {
    return (
        <div className='bg-black rounded-2xl bg-[url(./bg-shadow.png)] bg-cover bg-center p-15 flex items-center justify-center'>
      <div>
        <img className='m-auto' src={heroImg} alt="Hero" />
        <h1 className='font-bold text-4xl text-white my-2'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
        <h1 className='text-[#ffffff70] text-center my-2'>Beyond Boundaries Beyond Limits</h1>
        <img className='m-auto py-3' src={Button} alt="Button" />
        </div>
      </div>
    );
};

export default Hero;