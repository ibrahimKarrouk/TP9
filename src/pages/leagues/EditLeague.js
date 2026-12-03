import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateLeague } from '../../actions/leagueActions';
import LeagueForm from '../../components/LeagueForm';
import { selectLeagueById } from '../../selectors';

const EditLeague = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const league = useSelector((state) => selectLeagueById(state, Number(id)));

  if (!league) {
    return (
      <div>
        <div className="empty-state">Championnat introuvable</div>
        <p><Link className="btn btn-light" to="/leagues">Retour</Link></p>
      </div>
    );
  }

  const handleSubmit = (values) => {
    dispatch(updateLeague({ ...league, ...values }));
    navigate('/leagues');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Modifier le championnat</h1>
        <Link className="btn btn-light" to="/leagues">Retour aux championnats</Link>
      </div>
      <LeagueForm key={league.id} initialValues={league} onSubmit={handleSubmit} submitLabel="Enregistrer les modifications" />
    </div>
  );
};

export default EditLeague;
