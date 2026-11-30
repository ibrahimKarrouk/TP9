// step5_1
import React from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { addPlayer } from '../../actions/playerActions';
import PlayerForm from '../../components/PlayerForm';

const AddPlayer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (player) => {
    dispatch(addPlayer(player));
    navigate('/players');
  };

  return (
    <div>
      <h1>Add player</h1>
      <PlayerForm onSubmit={handleSubmit} submitLabel="Add" />
      <Link className="btn secondary" to="/players">
        Back
      </Link>
    </div>
  );
};

export default AddPlayer;
