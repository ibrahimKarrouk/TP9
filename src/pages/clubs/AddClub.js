// step4_1
import React from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addClub } from '../../actions/clubActions';
import ClubForm from '../../components/ClubForm';

const AddClub = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (club) => {
    dispatch(addClub(club));
    navigate('/clubs');
  };

  return (
    <div>
      <h1>Add club</h1>
      <ClubForm onSubmit={handleSubmit} submitLabel="Add" />
      <Link className="btn secondary" to="/clubs">
        Back
      </Link>
    </div>
  );
};

export default AddClub;
