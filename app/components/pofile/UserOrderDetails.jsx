import { API_CONFIG, getApiUrl } from '@/app/utils/apiConfig';
import { Skeleton } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import React from 'react'

export default function UserOrderDetails() {

    const handleUserOrders = async () => {
        const apiUri = getApiUrl(API_CONFIG.ENDPOINTS.ORDERLIST);
        const requestOptions = API_CONFIG.createRequestOptions(
            API_CONFIG.HTTP_METHODS.GET
        );

        const response = await fetch(apiUri, requestOptions);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch products");
        }

        return data;
    };

    const { data: orders, isLoading, error } = useQuery({
        queryKey: ["orders"],
        queryFn: handleUserOrders,
        staleTime: 1000 * 30,
        refetchOnWindowFocus: false,
    });

    return (
        <div>
            <div className="mb-5">
                <h1 className="text-[25px] font-semibold">All Orders</h1>
            </div>
            <div>
                {
                    isLoading ? (
                        <Skeleton sx={{ mb: 2, borderRadius: 3 }} variant="rectangular" animation="wave" width={`100%`} height={200} />
                    ) : (
                        orders?.orders?.length > 0 ? (
                            orders?.orders?.map((ord, i) => {
                                return (
                                    <div key={i} className='bg-gray-200 my-3 rounded p-3'>
                                        <div>
                                            <p>{ord.status}</p>
                                            {
                                                ord.items.map((item, j) => {
                                                    return (
                                                        <div key={j} className='bg-white p-3 my-3 rounded'>
                                                            <Image src={item.image} alt='' width={100} height={100} />
                                                            <p>{item.name}</p>
                                                        </div>
                                                    )
                                                })
                                            }
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            <p>No Order Found</p>
                        )
                    )
                }
            </div>
        </div>
    )
}
