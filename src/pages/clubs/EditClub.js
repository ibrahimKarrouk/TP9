import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateClub } from '../../actions/clubActions';
import ClubForm from '../../components/ClubForm';
import { selectClubById } from '../../selectors';

const EditClub = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const club = useSelector((state) => selectClubById(state, Number(id)));

  if (!club) {
    return (
      <div>
        <div className="empty-state">Club introuvable</div>
        <p><Link className="btn btn-light" to="/clubs">Retour</Link></p>
      </div>
    );
  }

  const handleSubmit = (values) => {
    dispatch(updateClub({ ...club, ...values }));
    navigate('/clubs');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Modifier le club</h1>
        <Link className="btn btn-light" to="/clubs">Retour aux clubs</Link>
      </div>
      <ClubForm key={club.id} initialValues={club} onSubmit={handleSubmit} submitLabel="Enregistrer les modifications" />
    </div>
  );
};

export default EditClub;
