function LandingPage() {
  return (
    <section className='relative overflow-hidden'>
      <div className='relative overflow-hidden p-12 md:p-24 text-medium-gray space-y-10 h-[600px] md:h-auto'>
        <img
          src='/assets/logo-large.svg'
          alt='big logo'
          className='w-[300px] md:w-auto m-auto md:m-0'
        />
        <p className='text-xl md:text-4xl text-center md:text-left'>
          Play with us, Explore with us
        </p>
        <div className='p-28 flex md:hidden absolute left-0 -bottom-[200px] w-[450px] h-[500px] bg-black rounded-full'>
          <p className='m-auto text-4xl text-white font-bold mt-0'>
            Our mission is to entartain & educate
          </p>
          <img
            src='/assets/landing-page-icon.svg'
            alt='landing-page-icon'
            className='z-10 absolute -top-24 left-[10%] w-80'
          />
        </div>
      </div>
      <div className='p-12 md:p-24 bg-orange h-56 text-white font-extrabold space-y-2 flex flex-col justify-center'>
        <h2 className='text-6xl'>200+</h2>
        <h2 className='text-4xl'>Quiz games</h2>
      </div>
      <div className='p-12 md:p-24 bg-purple h-56 text-white font-extrabold space-y-2 flex flex-col justify-center'>
        <h2 className='text-6xl'>25+</h2>
        <h2 className='text-4xl'>Different genre</h2>
      </div>
      <div className='hidden md:flex absolute bg-black w-[1200px] h-[1200px] rounded-full -bottom-[600px] -right-[300px]'>
        <div className='m-auto mt-56 ml-64'>
          <p className='text-white text-7xl font-bold'>Our mission is</p>
          <p className='text-white text-7xl font-bold'>to entertain</p>
          <p className='text-white text-7xl font-bold'>& educate.</p>
        </div>
        <img
          src='/assets/landing-page-icon.svg'
          alt='landing-page-icon'
          className='z-10 absolute -top-52 left-[20%]'
        />
      </div>
    </section>
  );
}

export default LandingPage;
