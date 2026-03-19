import { IconButton } from '@mui/material'
import React from 'react'
import RemoveIcon from '@mui/icons-material/Remove';
import { useDispatch, useSelector } from 'react-redux';
import { handleGetCartItems } from '@/app/cart/cartSlice';
import { API_CONFIG, getApiUrl } from '@/app/utils/apiConfig';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useCartItems } from '@/app/cart/useCartItems';
import { showSnackbar } from '../snackbar/snackbarSlice';

function DecrementButton({productSize, productId}) {
  const { data: cart } = useCartItems();
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const handleDecrementApi = async (id) => {
    try {
      const payload = {
        userId: cart?.cart?.userId,
        productId: id,
        productSize: productSize
      }
      const apiUri = getApiUrl(`${API_CONFIG.ENDPOINTS.DECREMENTCARTITEM}`);
      const requestOptions = API_CONFIG.createRequestOptions(
        API_CONFIG.HTTP_METHODS.POST,
        payload
      );
      const response = await fetch(apiUri, requestOptions);
      const data = await response.json();
      if (data.status !== API_CONFIG.STATUS_CODES.SUCCESS) {
        throw new Error(data.message || "Failed to increase quantity");
      }
      return data
    } catch (e) {
      throw e
    }
  }

  const mutation = useMutation({
    mutationFn: handleDecrementApi,
    onSuccess: (data)=>{
        dispatch(showSnackbar({message: data.message, variant: "success"}));
        queryClient.invalidateQueries({queryKey: ["cartItems"]})
    },
    onError:(error)=>{
      dispatch(showSnackbar({message: error.message, variant: "error"}))
    }
  })

  return (
    <IconButton onClick={() => mutation.mutate(productId)}>
      <RemoveIcon sx={{ color: "#9c27b0" }} fontSize="small" />
    </IconButton>
  )
}

export default DecrementButton
