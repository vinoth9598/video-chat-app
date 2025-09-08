import React from 'react' ;
import { signup } from '../Lib/api';
import { useMutation,  useQueryClient } from '@tanstack/react-query';

function useSignup() {
  
    const queryClient = useQueryClient() ;

     const {
        mutate, 
        isPending, 
        error} = useMutation({
        mutationFn: signup,
        onSuccess:() =>queryClient.invalidateQueries({queryKey:["authUser"]}),
    });

    return{error, isPending, signupMutation:mutate} ;
}

export default useSignup ;