import React from 'react'
import { IconButton } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';
import { API_CONFIG, getApiUrl } from '@/app/utils/apiConfig';
import { useDispatch } from 'react-redux';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { showSnackbar } from '../snackbar/snackbarSlice';
import { useCartItems } from '@/app/cart/useCartItems';

function IncrementButton({ productId, productSize }) {
  const dispatch = useDispatch();
  const { data: cart } = useCartItems();
  const queryClient = useQueryClient();
  const handleIncrementApi = async (id) => {
    try {
      const payload = {
        userId: cart?.cart?.userId,
        productId: id,
        productSize: productSize
      }
      const apiUri = getApiUrl(`${API_CONFIG.ENDPOINTS.INCREMENTCARTITEM}`);
      const requestOptions = API_CONFIG.createRequestOptions(
        API_CONFIG.HTTP_METHODS.POST,
        payload
      );
      const response = await fetch(apiUri, requestOptions);
      const data = await response.json();
      if (data.status !== API_CONFIG.STATUS_CODES.SUCCESS) {
        throw new Error(data.message || "Failed to increase quantity");
      }
      return data;
    } catch (e) {
      throw e;
    }
  }

  const mutation = useMutation({
    mutationFn: handleIncrementApi,
    onSuccess: (data) => {
      dispatch(showSnackbar({ message: data.message, variant: "success" }));
      queryClient.invalidateQueries({ queryKey: ["cartItems"] });
    },
    onError: (error) => {
      dispatch(showSnackbar({ message: error.message, variant: "error" }));
    },
  });

  return (
    <IconButton onClick={() => mutation.mutate(productId)}>
      <AddIcon sx={{ color: "#9c27b0" }} fontSize="small" />
    </IconButton>
  )
}

export default IncrementButton
