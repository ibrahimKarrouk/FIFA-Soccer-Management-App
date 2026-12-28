import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MatchCard from '../../components/MatchCard';
import { MATCH_STATUS } from '../../data/initialData';
import { filterAndSortMatchs, selectLeagues, selectMatchs } from '../../selectors';

const defaultFilters = { status: '', leagueId: '', order: 'date-asc' };

const MatchList = () => {
  const matchs = useSelector(selectMatchs);
  const leagues = useSelector(selectLeagues);
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...defaultFilters,
    status: params.has('upcoming') ? MATCH_STATUS.UPCOMING : '',
  }));

  const visible = useMemo(() => filterAndSortMatchs(matchs, filters), [matchs, filters]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'status') setParams({}, { replace: true });
    setFilters((current) => ({ ...current, [name]: value }));
  };

  return (
    <div>
      <div className="page-header">
        <h1>Matchs <span className="count-pill">{matchs.length}</span></h1>
        <Link className="btn" to="/addMatch">Ajouter un match</Link>
      </div>

      <div className="filter-bar">
        <label>Statut
          <select name="status" value={filters.status} onChange={handleChange}>
            <option value="">Tous</option>
            {Object.values(MATCH_STATUS).map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </label>
        <label>Championnat
          <select name="leagueId" value={filters.leagueId} onChange={handleChange}>
            <option value="">Tous</option>
            {leagues.map((league) => <option key={league.id} value={league.id}>{league.name}</option>)}
          </select>
        </label>
        <label>Trier par
          <select name="order" value={filters.order} onChange={handleChange}>
            <option value="date-asc">Date (plus proche d'abord)</option>
            <option value="date-desc">Date (plus lointaine d'abord)</option>
          </select>
        </label>
        <button type="button" className="btn btn-light" onClick={() => { setParams({}, { replace: true }); setFilters(defaultFilters); }}>Réinitialiser</button>
      </div>

      <p className="muted">{visible.length} résultat(s) sur {matchs.length}</p>
      {visible.length === 0 ? (
        <div className="empty-state">{matchs.length === 0 ? 'Aucun match' : 'Aucun résultat'}</div>
      ) : (
        <div className="card-grid">
          {visible.map((match) => <MatchCard key={match.id} match={match} />)}
        </div>
      )}
    </div>
  );
};

export default MatchList;
