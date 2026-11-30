// step1_6_b
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../actions/authActions';

const Logout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  dispatch(logout());
  navigate('/login');

  return null;
};

export default Logout;
