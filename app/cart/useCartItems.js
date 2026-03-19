import { useQuery } from "@tanstack/react-query";
import { fetchCartItems } from "@/app/cart/cartApi";

export function useCartItems(user) {
  return useQuery({
    queryKey: ["cartItems"],
    queryFn: fetchCartItems,
    enabled: !!user,              // only fetch if logged in
    refetchOnWindowFocus: false,  // avoid refetch spam
    staleTime: 1000 * 10,         // 10 sec cache
  });
}