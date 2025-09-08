import React from 'react'
import { useQueryClient, useMutation } from '@tanstack/react-query';
import { logout } from '../Lib/api';

function useLogout() {
    
    const queryClient = useQueryClient() ;

    const {mutate, isPending, error} = useMutation({
        mutationFn:logout ,
        onSuccess:() => queryClient.invalidateQueries({
        queryKey:["authUser"]
        }) 
    });

  return {logoutMutation:mutate, isPending, error} ;
}

export default useLogout ;