import { toastSuccess, toastWarning } from '@/helpers';
import { verifyEmail } from '@/services/auth';
import { useQuery } from 'react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';

function VerifyPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  useQuery({
    queryFn: () => verifyEmail(params.get('url') ?? ''),
    onSuccess: () => {
      navigate('/');
      toastSuccess('Verified', 'Your account is verified!');
    },
    onError: () => {
      navigate('/login');
      toastWarning('Token expired', 'Verification maximum time is expired');
    },
  });

  return <div>...Loading</div>;
}

export default VerifyPage;
