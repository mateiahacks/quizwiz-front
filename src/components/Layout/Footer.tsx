import { ConfigContext } from '@/contexts';
import { useContext } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const { email, facebook, linkedin, phone } = useContext(ConfigContext);

  return (
    <section className='relative bottom-0 left-0 w-full border-t border-light-gray px-20 py-10 flex gap-14 md:gap-28 pb-10 md:pb-28 flex-col md:flex-row'>
      <div>
        <img src='/assets/logo.png' alt='quizwiz logo' />
      </div>
      <div className='space-y-3'>
        <h1 className='text-sm text-[#101828] font-bold'>Content</h1>
        <Link
          to={'/quizzes'}
          className='text-xs text-gray hover:underline cursor-pointer'
        >
          Quizzes
        </Link>
      </div>
      <div className='space-y-3'>
        <h1 className='text-sm text-[#101828] font-bold'>Contact us</h1>
        <p className='text-xs text-gray hover:underline cursor-pointer'>
          Email: {email}
        </p>
        <p className='text-xs text-gray hover:underline cursor-pointer'>
          Tel: {phone}
        </p>
      </div>
      <div className='space-y-3 flex flex-col'>
        <h1 className='text-sm text-[#101828] font-bold'>Social media</h1>
        <a
          href={facebook}
          target='_blank'
          className='text-xs text-gray hover:underline cursor-pointer'
        >
          Facbook
        </a>
        <a
          href={linkedin}
          target='_blank'
          className='text-xs text-gray hover:underline cursor-pointer'
        >
          Linkedin
        </a>
      </div>
      <p className='text-xs text-medium-gray static md:absolute right-20 bottom-5'>
        © 2024 QW. All rights reserved
      </p>
    </section>
  );
};

export default Footer;
