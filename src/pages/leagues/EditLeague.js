// step3_2
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { updateLeague } from '../../actions/leagueActions';
import LeagueForm from '../../components/LeagueForm';

const EditLeague = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const leagues = useSelector((state) => state.league.leagues);
  const league = leagues.find((l) => l.id === Number(id));

  if (!league) return <p>League not found</p>;

  const handleSubmit = (values) => {
    dispatch(updateLeague(values));
    navigate('/leagues');
  };

  return (
    <div>
      <h1>Edit league</h1>
      <LeagueForm
        initialValues={league}
        onSubmit={handleSubmit}
        submitLabel="Save"
      />
      <Link className="btn secondary" to="/leagues">
        Back
      </Link>
    </div>
  );
};

export default EditLeague;
