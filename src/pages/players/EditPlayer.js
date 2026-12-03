import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updatePlayer } from '../../actions/playerActions';
import PlayerForm from '../../components/PlayerForm';
import { selectPlayerById } from '../../selectors';

const EditPlayer = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const player = useSelector((state) => selectPlayerById(state, Number(id)));

  if (!player) {
    return (
      <div>
        <div className="empty-state">Joueur introuvable</div>
        <p><Link className="btn btn-light" to="/players">Retour</Link></p>
      </div>
    );
  }

  const handleSubmit = (values) => {
    dispatch(updatePlayer({ ...player, ...values }));
    navigate('/players');
  };

  return (
    <div>
      <div className="page-header">
        <h1>Modifier le joueur</h1>
        <Link className="btn btn-light" to="/players">Retour aux joueurs</Link>
      </div>
      <PlayerForm key={player.id} initialValues={player} onSubmit={handleSubmit} submitLabel="Enregistrer les modifications" />
    </div>
  );
};

export default EditPlayer;
