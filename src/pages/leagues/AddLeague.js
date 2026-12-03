import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addLeague } from '../../actions/leagueActions';
import LeagueForm from '../../components/LeagueForm';

const AddLeague = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    dispatch(addLeague(values));
    navigate('/leagues');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Ajouter un championnat</h1>
        <Link className="btn btn-light" to="/leagues">Retour aux championnats</Link>
      </div>
      <LeagueForm onSubmit={handleSubmit} submitLabel="Enregistrer" />
    </div>
  );
};

export default AddLeague;
