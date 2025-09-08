import { ShipWheelIcon } from 'lucide-react';
import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import useLogin from '../hooks/useLogin.js';

function LoginPage() {

  const [loginData ,setLoginData] = useState({
    email:"",
    password:""
  });

  // const queryClient = useQueryClient() ;

  // const {mutate:LoginMutation, isPending, error} = useMutation({
  //   mutationFn: login,
  //   onSuccess:() => queryClient.invalidateQueries({queryKey :["authUser"]}) ,
  //   onError:(error) =>{
  //     toast.error(error.response.data.message) ;
  //   }
  // })

  const {isPending, error, LoginMutation } = useLogin();

  const handleLogin = (e) =>{
    e.preventDefault() ;
    
    LoginMutation(loginData) ;
  }

  return (
    <div className='h-screen flex items-ceter justify-center p-4 sm:p-6 md:p-8' data-theme="forest">
      <div className='border border-primary/25 flex flex-col p-3 lg:flex-col w-full max-w-3xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden'>
        {/* Login Form Section */}
        <div className='w-full lg:w-1/2 p-4 sm:p-8 flex flex-col '>
          {/* LOGO */}
          <div className='mb-4 flex items-center justify-start gap-2 '>
            <ShipWheelIcon className='size-9 text-primary'/>
            <span className='text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking wider'>
              Streamify
            </span>
          </div>
          {/* Error message display */}
          {
            error && (
              <div className='alert alert-error mb-4'>
                <span>{error.response.data.message}</span>
              </div>
            )
          }
        </div>
        <div className='w-full'>
          <form onSubmit={handleLogin}>
              <div className='space-y-4'>
                <div>
                  <h2 className='text-xl font-semibold'>Welcome Back</h2>
                  <p className='text-sm opacity-70'>
                    Sign in to your account to continue your language journey
                  </p>
                </div>
                {/* email */}
                <div className='flex flex-col gap-3'>
                  <div className='form-control w-full space-y-2'>
                    <label className='label'>
                     <span className='text-label'>Email</span>
                    </label>
                    <input
                      type='email'
                      placeholder='hello@gmail.com'
                      className='input input-bordered w-full'
                      value={loginData.email}
                      onChange={(e)=>setLoginData({
                        ...loginData,
                        email:e.target.value
                      })}
                      required
                    />
                  </div>

                  {/* password */}
                  <div className='flex flex-col gap-3'>
                  <div className='form-control w-full space-y-2'>
                    <label className='label'>
                     <span className='text-label'>Password</span>
                    </label>
                    <input
                      type='password'
                      placeholder='**********'
                      className='input input-bordered w-full'
                      value={loginData.password}
                      onChange={(e)=>setLoginData({
                        ...loginData,
                        password:e.target.value
                      })}
                      required
                    />
                  </div>
                </div>

                <button type='submit' className='btn btn-primary w-full' disabled={isPending}>
                     {
                      isPending ? (
                         <>
                          <span className='loading loading-spinner loading-xs'></span>
                          Signing In...
                         </>
                        ):(
                          "Sign In"
                        )
                     }
                </button>

                <div className='text-center mt-4'>
                     <p className='text-sm'>
                      Don't have an account ? {'-'}
                      <Link to='/signup' className='text-primary hover:underline'>
                        Create One
                      </Link>
                     </p>
                </div>
                </div>
              </div>
          </form>
        </div>
      </div>
      
      {/* IMAGE SECTION */}
      <div className='hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center'>
          <div className='max-w-md p-8'>
              {/* Illustration */}
              <div className='relative aspect-square max-w-sm mx-auto'>
                <img src='/i.png' alt='language connection illustration' className='w-full h-full'/>

              </div>
              <div className='text-center space-y-3 mt-6'>
                  <h2 className='text-xl font-semibold'>Connect with language partners worldwide</h2>
                  <p className='opacity-70'>
                    Practice conversation, make friends, and improve your language skills together
                  </p>
              </div>
          </div>

      </div>
    </div>
  )
}

export default LoginPage ;