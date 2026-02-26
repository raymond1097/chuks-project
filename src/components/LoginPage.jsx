import Footer from './Footer';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { EyeIcon, LockIcon, MailIcon } from 'lucide-react';

const LoginPage = () => {
  useEffect(() => {
    // Check if there is a hash in the URL
    if (location.hash === "#login") {
      const el = document.getElementById("login");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);
  return (
    <>
      <section id='login' className="flex flex-col md:flex-row min-h-screen bg-white">
        <div className="hidden md:flex relative w-full md:w-1/2 items-center justify-center p-12 md:p-18 overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('/welcome.png')` }}/>
          <div className="absolute inset-0 bg-[#FF7A18] opacity-70" />

          <div className="relative z-10 text-center text-white max-w-md">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Chuks Kitchen</h1>
            <p className="text-lg md:text-xl leading-relaxed">
            Your journey to delicious, authentic Nigerian meals starts here. 
            Sign up or log in to order your favorites today!
            </p>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-16">
          <div className="w-full max-w-md space-y-8">
            <div className="flex flex-col items-center justify-center">
                <Link to="/welcome" className="z-50 shrink-0">
                  <img src="/chuksLogo.png" alt="Chuks Logo" />
                </Link>
              <h3 className="text-2xl font-semibold text-gray-900">Login your Account</h3>
            </div>

            <form className="mt-8 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email or phone number</label>
                  <div className="relative">
                    <MailIcon size={32} className="absolute inset-y-3 left-0 pl-3 flex items-center text-gray-400" />
                    <input type="text" placeholder="name@gmail.com" className="block w-full pl-10 pr-3 py-3 text-neutral-900  border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FF7A18] focus:border-transparent"/>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
                  <div className="relative">
                    <LockIcon size={32} className="absolute inset-y-3 left-0 pl-3 flex items-center text-neutral-400" />
                    <input type="password" placeholder="******" className="block w-full pl-10 pr-10 py-3 text-neutral-900 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FF7A18] focus:border-transparent"/>
                    <button type="button" className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-400 hover:text-gray-600">
                      <EyeIcon />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <a href="#" className="text-sm font-medium text-[#1C7FF9] hover:underline">Forgot Password?</a>
              </div>

              <Link to="/" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-semibold text-white bg-[#FF7A18] hover:bg-[#FF7A18] focus:outline-none transition duration-150 cursor-pointer">
                Continue
              </Link> 

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full flex items-center justify-center py-2.5 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition">
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="h-5 w-5 mr-2" alt="Google" />
                  Continue with Google
                </button>
                <button className="w-full flex items-center justify-center py-2.5 px-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition">
                  <svg className="h-5 w-5 mr-2 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/></svg>
                  Continue with Apple
                </button>
              </div>

              <div className='flex gap-2 items-center justify-center'>
                <p className="text-center text-sm text-gray-600">Don't have an account?</p>
                <Link to="/signUp" className="font-medium text-[#1C7FF9] hover:underline">
                  Create an account
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default LoginPage;