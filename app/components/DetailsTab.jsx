import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { Avatar, IconButton, Rating } from '@mui/material';
import Image from 'next/image';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbDownOffAltIcon from '@mui/icons-material/ThumbDownOffAlt';
import { useMutation, useQuery } from '@tanstack/react-query';
import { showSnackbar } from './snackbar/snackbarSlice';
import { useDispatch } from 'react-redux';
import { API_CONFIG, getApiUrl } from '../utils/apiConfig';

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const DetailsTab = ({ bodyHtml, features, review }) => {
  const [value, setValue] = React.useState(0);
  const dispatch = useDispatch()
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  //console.log(review, 'review')

  const handleReviewLike = async (reviewId) => {
    const apiUri = getApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWLIKE}/${reviewId}/helpful`);
    const requestOptions = API_CONFIG.createRequestOptions(
      API_CONFIG.HTTP_METHODS.POST
    );

    const response = await fetch(apiUri, requestOptions);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch products");
    }

    return data;
  };

  const handleReviewDislike = async (reviewId) => {
    const apiUri = getApiUrl(`${API_CONFIG.ENDPOINTS.REVIEWLIKE}/${reviewId}/dislike`);
    const requestOptions = API_CONFIG.createRequestOptions(
      API_CONFIG.HTTP_METHODS.POST
    );

    const response = await fetch(apiUri, requestOptions);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch products");
    }

    return data;
  };

  const mutationLike = useMutation({
    mutationFn: handleReviewLike,
    onSuccess: (data) => {
      dispatch(showSnackbar({
        message: data?.message || "Helpfull Review",
        variant: "success"
      }));
    },
    onError: (error) => {
      dispatch(showSnackbar({
        message: error?.message || "Failed to submit review",
        variant: "error"
      }));
    }
  })

  const mutationDislike = useMutation({
    mutationFn: handleReviewDislike,
    onSuccess: (data) => {
      dispatch(showSnackbar({
        message: data?.message || "Marked as not helpful",
        variant: "success"
      }));
    },
    onError: (error) => {
      dispatch(showSnackbar({
        message: error?.message || "Failed to submit review",
        variant: "error"
      }));
    }
  })

  const ratingBars = React.useMemo(() => {
    return [5, 4, 3, 2, 1].map((star) => (
      <div key={star} className="flex items-center gap-3">
        <span className="w-6">{star}⭐</span>
        <div className="flex-1 bg-gray-200 h-2 rounded">
          <div
            className="bg-blue-500 h-2 rounded"
            style={{ width: `${review?.ratingSummary?.percentageBreakdown[star]}%` }}
          />
        </div>
        <span className="w-10 text-sm">
          {review?.ratingSummary?.percentageBreakdown[star]}%
        </span>
      </div>
    ));
  }, [review]);

  const reviewList = React.useMemo(() => {
    return review?.reviews?.length > 0 ? (
      review?.reviews?.map((rev, i) => {
        return (
          <div key={rev._id} className='shadow p-5 rounded-2xl mb-3'>
            <div className='flex items-center gap-x-3 mb-3'>
              <div>
                <Avatar>{rev.userId.name.slice(0, 1)}</Avatar>
              </div>
              <div>
                <h4 className='font-semibold'>{rev.userId.name}</h4>
                <Rating name="read-only" value={rev.rating} size="small" readOnly />
              </div>
            </div>
            <div className='mb-3'>
              <p className='text-gray-500'>{rev.comment}</p>
            </div>
            {
              rev?.images.length > 0 && (
                <div className='flex flex-wrap gap-x-2'>
                  {
                    rev?.images.map((img, i) => {
                      return (
                        <Image key={i} className='h-20 w-20 object-cover object-center rounded' src={img} alt='reviews' width={100} height={100} />
                      )
                    })
                  }
                </div>
              )
            }
            <div>
              <p className='font-semibold'>Was this helpful?</p>
              <div className='flex items-center gap-x-3'>
                <div className='flex items-center'>
                  <IconButton onClick={() => mutationLike.mutate(rev._id)}>
                    <ThumbUpOutlinedIcon />
                  </IconButton>
                  <span className='text-[16px]'>1</span>
                </div>
                <div className='flex items-center'>
                  <IconButton onClick={() => mutationDislike.mutate(rev._id)}>
                    <ThumbDownOffAltIcon />
                  </IconButton>
                  <span className='text-[16px]'>1</span>
                </div>
              </div>
            </div>
          </div>
        )
      })
    ) : (
      <p>No Reviews</p>
    )
  }, [review])

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab sx={{ textTransform: 'capitalize' }} label="Description" {...a11yProps(0)} />
          <Tab sx={{ textTransform: 'capitalize' }} label="Additional information" {...a11yProps(1)} />
          <Tab sx={{ textTransform: 'capitalize' }} label="Reviews" {...a11yProps(2)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <div
          className="text-[15px] text-gray-500 line-clamp-2 prose prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <div className="overflow-x-auto ">
          <table className="min-w-200 lg:max-w-200 border-separate border-spacing-1">
            <tbody className="divide-y divide-gray-200">
              {
                features?.length > 0 ? (
                  features?.map((el, i) => {
                    return (
                      <tr key={i} className="odd:bg-neutral-200 even:bg-neutral-50">
                        <th className="px-6 py-4 w-50 text-start">{el.title}</th>
                        <td className="px-6 py-4 text-end">{el.desc}</td>
                      </tr>
                    )
                  })

                ) : (
                  <tr>
                    <td>Oops No Additional Information Available</td>
                  </tr>
                )
              }
            </tbody>
          </table>
        </div>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <div className='flex flex-col gap-y-8'>
          <div>
            <h3 className='text-[25px] font-semibold'>Customer Feedback</h3>
          </div>
          <div className='flex flex-wrap gap-y-3'>
            <div className='w-full lg:w-[40%] px-5 lg:px-0 lg:pe-10 lg:border-r-2 border-gray-200'>
              <div className='w-full'>
                <div className="space-y-2">{ratingBars}</div>
              </div>
            </div>
            <div className='w-full md:w-[50%] lg:w-[30%] flex justify-center flex-col lg:border-r-2 border-gray-200'>
              <div className='text-center py-4 md:py-8'>
                <h3 className='text-[25px]'>Total Reviews</h3>
                <div className='flex justify-center items-center gap-x-2'>
                  <h4 className='text-gray-600 text-[40px]'>{review?.ratingSummary?.totalReviews}</h4>
                  <span>Reviews</span>
                </div>
              </div>
            </div>
            <div className='w-full md:w-[50%] lg:w-[30%] flex justify-center flex-col'>
              <div className='text-center py-4 md:py-8'>
                <h3 className='text-[25px]'>Average Ratings</h3>
                <div className='flex justify-center items-center'>
                  <h4 className='text-gray-600 text-[40px]'>{review?.ratingSummary?.averageRating}</h4>
                  <span className="w-6">⭐</span>
                </div>
              </div>
            </div>
          </div>
          <div>{reviewList}</div>
        </div>
      </CustomTabPanel>
    </Box>
  );
}


export default React.memo(DetailsTab);