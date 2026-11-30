// step6_2
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { updateMatch } from '../../actions/matchActions';
import { getPlayersOfClub } from '../../selectors';

const EditMatch = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const matchs = useSelector((state) => state.match.matchs);
  const players = useSelector((state) => state.player.players);
  const match = matchs.find((m) => Number(m.id) === Number(id));

  // step6_2_a_i
  const [homeScore, setHomeScore] = useState(match?.homeScore ?? 0);
  const [awayScore, setAwayScore] = useState(match?.awayScore ?? 0);
  const [duration, setDuration] = useState(match?.duration || 90);
  const [status, setStatus] = useState(match?.status || 'Upcoming');
  const [scorers, setScorers] = useState(match?.scorers || []);

  if (!match) return <p>Match not found</p>;

  // step6_2_a_ii
  const squad = [
    ...getPlayersOfClub(players, match.homeClubId),
    ...getPlayersOfClub(players, match.awayClubId),
  ];

  // step6_2_a_iii
  const updateScorer = (index, name, value) =>
    setScorers(scorers.map((s, i) => (i === index ? { ...s, [name]: value } : s)));

  // step6_2_a_iv
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(
      updateMatch({
        ...match,
        homeScore: Number(homeScore),
        awayScore: Number(awayScore),
        duration: Number(duration),
        status,
        scorers: scorers
          .filter((s) => s.playerId !== '' && Number(s.goals) > 0)
          .map((s) => ({ playerId: Number(s.playerId), goals: Number(s.goals) })),
      })
    );
    navigate('/matchs');
  };

  return (
    <div>
      <h1>Edit match #{match.id}</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Home score
          <input
            type="number"
            min="0"
            value={homeScore}
            onChange={(e) => setHomeScore(e.target.value)}
            required
          />
        </label>
        <label>
          Away score
          <input
            type="number"
            min="0"
            value={awayScore}
            onChange={(e) => setAwayScore(e.target.value)}
            required
          />
        </label>
        <label>
          Duration (minutes)
          <input
            type="number"
            min="0"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
          />
        </label>
        <label>
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Upcoming">Upcoming</option>
            <option value="Finished">Finished</option>
          </select>
        </label>

        <h2>Scorers</h2>
        {scorers.map((scorer, index) => (
          <div className="toolbar" key={index}>
            <select
              value={scorer.playerId}
              onChange={(e) => updateScorer(index, 'playerId', e.target.value)}
              required
            >
              <option value="">-- player --</option>
              {squad.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              value={scorer.goals}
              onChange={(e) => updateScorer(index, 'goals', e.target.value)}
              required
            />
            <button
              type="button"
              className="btn secondary"
              onClick={() => setScorers(scorers.filter((s, i) => i !== index))}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn secondary"
          onClick={() => setScorers([...scorers, { playerId: '', goals: 1 }])}
        >
          Add scorer
        </button>
        <button className="btn" type="submit">Save</button>
      </form>
      <Link className="btn secondary" to="/matchs">
        Back
      </Link>
    </div>
  );
};

export default EditMatch;
