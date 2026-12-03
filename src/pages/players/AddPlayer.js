import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addPlayer } from '../../actions/playerActions';
import PlayerForm from '../../components/PlayerForm';

const AddPlayer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    dispatch(addPlayer(values));
    navigate('/players');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Ajouter un joueur</h1>
        <Link className="btn btn-light" to="/players">Retour aux joueurs</Link>
      </div>
      <PlayerForm onSubmit={handleSubmit} submitLabel="Enregistrer" />
    </div>
  );
};

export default AddPlayer;
