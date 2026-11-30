// step3_1
import React from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addLeague } from '../../actions/leagueActions';
import LeagueForm from '../../components/LeagueForm';

const AddLeague = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (league) => {
    dispatch(addLeague(league));
    navigate('/leagues');
  };

  return (
    <div>
      <h1>Add league</h1>
      <LeagueForm onSubmit={handleSubmit} submitLabel="Add" />
      <Link className="btn secondary" to="/leagues">
        Back
      </Link>
    </div>
  );
};

export default AddLeague;
