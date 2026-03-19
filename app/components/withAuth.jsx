// components/withAuth.jsx
/* import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const withAuth = (WrappedComponent) => {
  return function AuthWrapper(props) {
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
      // Run only on client
      const token = typeof window !== 'undefined' ? localStorage.getItem('logData') : null;
      if (!token) {
        router.replace('/');
        setIsAuthenticated(false);
      } else {
        setIsAuthenticated(true);
      }
    }, []);

    // While checking, render nothing (prevents flash)
    if (isAuthenticated === null) {
      return null; // or a spinner
    }

    return isAuthenticated ? <WrappedComponent {...props} /> : null;
  };
};

export default withAuth; */