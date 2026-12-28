import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { clearAuthError, loginUser } from '../../actions/authActions';
import { selectAuthError } from '../../selectors';

import { demoUser } from '../../data/initialData';
import { FaArrowRight, FaEye, FaEyeSlash } from 'react-icons/fa';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const error = useSelector(selectAuthError);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [visible, setVisible] = useState(false);
  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const signIn = (username, password) => {
    const ok = dispatch(loginUser(username, password));
    if (ok) {
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={(event) => { event.preventDefault(); signIn(username, password); }}>
        <h1>Connexion</h1>
        {location.state && location.state.registered && (
          <div className="alert">Compte créé. Vous pouvez vous connecter.</div>
        )}
        {error && <div role="alert" className="alert alert-error">{error}</div>}
        <div className="form-group">
          <label htmlFor="username">Nom d'utilisateur</label>
          <input required id="username" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
        </div>
        <div className="form-group">
          <label htmlFor="password">Mot de passe</label>
          <div className="password-field">
            <input required id="password" type={visible ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            <button type="button" aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              onClick={() => setVisible(!visible)}>{visible ? <FaEyeSlash /> : <FaEye />}</button>
          </div>
        </div>
        <button type="submit" className="btn">Se connecter <FaArrowRight aria-hidden="true" /></button>
        <button type="button" className="btn btn-light" onClick={() => signIn(demoUser.username, demoUser.password)}>
          Essayer la démo
        </button>
        <Link className="auth-link" to="/register">Créer un compte</Link>
      </form>
    </div>
  );
};

export default Login;
