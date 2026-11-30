// step6_2
import React from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
// import { useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-d

const EditMatch = () => {
  const { id } = useParams();
  const matchs = useSelector((state) => state.match.matchs);
  const match = matchs.find((m) => m.id === Number(id));

  if (!match) return <p>Match not found</p>;

  // step6_2_a_i
  // const [homeScore, setHomeScore] = useState(match.homeScore);
  // const [awayScore, setAwa

  // step6_2_a_ii

  // step6_2_a_iii

  // step6_2_a_iv

  // <form onSubmit={handleSubmit}>
  //   <input type="number" value={homeSc

  return (
    <div>
      <h1>Edit match #{match.id}</h1>
      <p>TODO</p>
      <Link className="btn secondary" to="/matchs">
        Back
      </Link>
    </div>
  );
};

export default EditMatch;
