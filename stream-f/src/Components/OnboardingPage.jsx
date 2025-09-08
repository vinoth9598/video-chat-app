import React, { useState } from 'react';
import UseAuthUser from '../hooks/UseAuthUser';
import { QueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { completeOnboarding } from '../Lib/api.js';
import { CameraIcon, MapPinIcon, ShipWheelIcon, ShuffleIcon, LoaderIcon } from 'lucide-react';
import { LANGUAGES } from '../Constants';

function OnboardingPage() {
  const { authUser } = UseAuthUser() ;

  const [ formState, setFormState ] = useState({
    fullName:authUser?.fullName || "",
    bio:authUser?.bio || "",
    nativeLanguage:authUser?.nativeLanguage || "",
    learningLanguage:authUser?.learningLanguage || "",
    location:authUser?.location || "",
    profilePic:authUser?.profilePic || ""
  });

  const { mutate:OnboardingMutation, isPending } = useMutation({
    mutationFn :completeOnboarding,
    onSuccess:() =>{
      toast.success("profile onboarded successfully") ;
      QueryClient.invalidateQueries({queryKey : ["authUser"]})
    },
    onError: (error)=>{
      toast.error(error.response.data.message) ;
    }
  });

  const handleSubmitNew = (e) =>{
    e.preventDefault() ;

    OnboardingMutation(formState)
  }

  const handleRandomAvatar = () =>{
    const idx = Math.floor(Math.random() * 100) + 1 ;
    const randomAvatar = `https://avatar.iran.liara.run/public/${idx}.png` ;

    setFormState({
      ...formState, 
      profilePic:randomAvatar
    });

    toast.success("Avatar Changed successfully") ;
  }
  return (
    <div className='min-h-screen bg-base-100 flex items-center justify-center p-4'>
      <div className='card bg-base-200 w-full max-w-3xl shadow-xl'>
        <div className='card-body p-6 sm:p-8'>
          <h1 className='text-2xl sm:text-3xl font-bold text-center mb-6'>Complete Your Profile</h1>

          <form onSubmit={handleSubmitNew} className='space-y-6'>
            {/* profile pic container */}

            <div className='flex flex-col items-center justify-center space-y-4'>
              {/* image preview */}
              <div className='size-32 rounded-full bg-base-300 overflow-hidden'>
                  {
                    formState.profilePic ? (
                      <img
                        src={formState.profilePic}
                        alt="Profile Preview"
                        className='w-full h-full object-cover'
                      />
                    ):(
                      <div className='flex items-center justify-center h-full'>
                        <CameraIcon className='size-12 text-base-content opacity-40'/>
                      </div>
                    )
                  }
              </div>

              {/* Generate Random Avatar BTN */}
              <div className='flex items-center gap-2'>
                  <button type='button' onClick={handleRandomAvatar} className='btn btn-accent'>
                    <ShuffleIcon className='size-4 mr-2'/>
                    Generate Random Avatar
                  </button>
              </div>
            </div>
              {/* Full-Name */}
              <div className='form-control'>
                  <label className='label'>
                    <span className='label-text'>Full Name</span>
                  </label>
                  <input
                    type='text'
                    name='fullname'
                    value={formState.fullName}
                    onChange={(e)=>setFormState({
                      ...formState, fullName:e.target.value
                    })}
                    className='input input-bordered w-full'
                    placeholder='Your full name'
                  />
              </div>
              {/* Bio */}
              <div className='form-control'>
                  <label className='label'> 
                    <span className='label-text'>Bio</span>
                  </label>
                  <textarea
                    name="bio"
                    value={formState.bio}
                    onChange={(e)=>setFormState({
                      ...formState,
                      bio:e.target.value
                    })}
                    className='textarea textarea-bordered h-24'
                    placeholder='Tell others about yourself and your language learning goals'
                  />
              </div>
              {/* Languages */}
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    {/* Native languages */}
                    <div className='form-control'>
                      <label className='label'>
                        <span className='label-text'>Native Languages</span>
                      </label>
                      <select
                        name='nativeLanguage'
                        value={formState.nativeLanguage}
                        onChange={(e)=>setFormState({
                          ...formState,
                          nativeLanguage:e.target.value 
                        })}
                        className='select select-bordered w-full'
                      >
                       <option value="">Select your native Language</option>
                       {
                        LANGUAGES.map((lang)=>
                          <option key={`native-${lang}`} value={lang.toLowerCase()}>
                            {lang}
                          </option>
                        )
                       }
                      </select>
                    </div>
                    {/* learn languages */}
                    <div className='form-control'>
                       <label className='label'>
                          <span className='label-text'>Learning Languages</span>
                       </label>
                       <select 
                        name='learningLanguage'
                        value={formState.learningLanguage}
                        onChange={(e)=>setFormState({
                          ...formState,
                          learningLanguage:e.target.value
                        })}
                        className='select select-bordered w-full'
                       >
                        <option value="">Select Language Your Learning</option>
                        {
                          LANGUAGES.map((lange)=>
                            <option key={`learn-${lange}`} value={lange.toLowerCase()}>
                              {lange}
                            </option>
                        )
                       }
                       
                       </select>
                    </div>
              </div>
              {/* location */}
              <div className='form-control'>
                  <label className='label'>
                      <span className='label-text'>Location</span>
                  </label>
                  <div className='relative'>
                       <MapPinIcon className='absolute top-6 transform -translate-y-1/2 left-3 size-4 text-base-content opacity-70'/>
                  </div>
                  <input
                    type='text'
                    name='location'
                    value={formState.location}
                    onChange={(e)=>setFormState({
                      ...formState,
                      location:e.target.value
                    })}
                    className='input input-bordered w-full pl-10'
                    placeholder='City, Country'
                  />
              </div>
              {/* submit button */}
              <button className='btn btn-primary w-full' type="submit" disabled={isPending}>
                    {
                      !isPending ? (
                        <>
                          <ShipWheelIcon className='size-5 mr-2'/>
                          Complete Onboarding
                        </>
                      ):(
                        <>
                          <LoaderIcon className="animate-spin size-5 mr-2"/>
                          Onboarding...
                        </>
                      )
                    }
              </button>
          </form>
        </div>
      </div>

    </div>
  )
}

export default OnboardingPage ;