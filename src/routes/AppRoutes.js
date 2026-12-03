import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Login from '../pages/auth/Login';
import Logout from '../pages/auth/Logout';
import Register from '../pages/auth/Register';
import LeagueList from '../pages/leagues/LeagueList';
import LeagueDetail from '../pages/leagues/LeagueDetail';
import AddLeague from '../pages/leagues/AddLeague';
import EditLeague from '../pages/leagues/EditLeague';
import ClubList from '../pages/clubs/ClubList';
import ClubDetail from '../pages/clubs/ClubDetail';
import AddClub from '../pages/clubs/AddClub';
import EditClub from '../pages/clubs/EditClub';
import PlayerList from '../pages/players/PlayerList';
import PlayerDetail from '../pages/players/PlayerDetail';
import AddPlayer from '../pages/players/AddPlayer';
import EditPlayer from '../pages/players/EditPlayer';
import MatchList from '../pages/matchs/MatchList';
import MatchDetail from '../pages/matchs/MatchDetail';
import AddMatch from '../pages/matchs/AddMatch';
import EditMatch from '../pages/matchs/EditMatch';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/logout" element={<Logout />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    <Route path="/leagues" element={<LeagueList />} />
    <Route path="/leagues/:id" element={<LeagueDetail />} />
    <Route path="/addLeague" element={<AddLeague />} />
    <Route path="/leagues/:id/edit" element={<EditLeague />} />

    <Route path="/clubs" element={<ClubList />} />
    <Route path="/clubs/:id" element={<ClubDetail />} />
    <Route path="/addclub" element={<AddClub />} />
    <Route path="/clubs/:id/edit" element={<EditClub />} />

    <Route path="/players" element={<PlayerList />} />
    <Route path="/players/:id" element={<PlayerDetail />} />
    <Route path="/addplayer" element={<AddPlayer />} />
    <Route path="/players/:id/edit" element={<EditPlayer />} />

    <Route path="/matchs" element={<MatchList />} />
    <Route path="/matchs/:id" element={<MatchDetail />} />
    <Route path="/addMatch" element={<AddMatch />} />
    <Route path="/matchs/:id/edit" element={<EditMatch />} />

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
