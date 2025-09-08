
import React from 'react';
import { useMutation , useQueryClient } from '@tanstack/react-query';
import { login } from '../Lib/api';

function useLogin() {

  const queryClient = useQueryClient() ;

  
  const {
    mutate, 
    isPending, 
    error } = useMutation({
    mutationFn: login,
    onSuccess:() => queryClient.invalidateQueries({queryKey :["authUser"]}) ,
  })

  return {error, isPending, LoginMutation:mutate}
}

export default useLogin ;