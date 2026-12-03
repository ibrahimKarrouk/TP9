import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addClub } from '../../actions/clubActions';
import ClubForm from '../../components/ClubForm';

const AddClub = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    dispatch(addClub(values));
    navigate('/clubs');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Ajouter un club</h1>
        <Link className="btn btn-light" to="/clubs">Retour aux clubs</Link>
      </div>
      <ClubForm onSubmit={handleSubmit} submitLabel="Enregistrer" />
    </div>
  );
};

export default AddClub;
