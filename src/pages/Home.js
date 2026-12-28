import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  findById,
  getUpcomingMatchs,
  selectClubs,
  selectLeagues,
  selectMatchs,
  selectPlayers,
} from '../selectors';

const Home = () => {
  const leagues = useSelector(selectLeagues);
  const clubs = useSelector(selectClubs);
  const players = useSelector(selectPlayers);
  const matchs = useSelector(selectMatchs);

  const upcoming = useMemo(() => getUpcomingMatchs(matchs), [matchs]);
  const nextFive = upcoming.slice(0, 5);

  const clubName = (id) => {
    const club = findById(clubs, id);
    return club ? club.name : '?';
  };

  return (
    <div>
      <div className="page-header">
        <h1>Tableau de bord</h1>
      </div>

      <div className="stats-grid">
        {[
          ['/leagues', leagues.length, 'Championnats'],
          ['/clubs', clubs.length, 'Clubs'],
          ['/players', players.length, 'Joueurs'],
          ['/matchs?upcoming=1', upcoming.length, 'Matchs à venir'],
        ].map(([to, total, label]) => (
          <Link key={to} to={to}><strong>{total}</strong>{label}</Link>
        ))}
      </div>

      <div className="page-header">
        <h2>Prochains matchs</h2>
        <Link to="/matchs">Voir tous les matchs →</Link>
      </div>
      {nextFive.length === 0 ? (
        <div className="empty-state">Aucun match à venir</div>
      ) : (
        nextFive.map((match) => (
          <Link key={match.id} className="match-row" to={`/matchs/${match.id}`}>
            <time dateTime={match.date + 'T' + match.time}>
              {new Date(match.date + 'T' + match.time).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
            </time>
            <strong>{clubName(match.homeClubId)}</strong>
            <span>{match.time}</span>
            <strong>{clubName(match.awayClubId)}</strong>
            <small>{findById(leagues, match.leagueId)?.name}</small>
          </Link>
        ))
      )}
    </div>
  );
};

export default Home;
