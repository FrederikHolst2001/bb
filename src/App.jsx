
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';

export default function App(){
  return (
    <>
      <nav>
        <strong>ForexPro</strong>
        <div>
          <Link to="/">Dashboard</Link>{' '}
          <Link to="/analysis">Analysis</Link>{' '}
          <Link to="/calendar">Calendar</Link>{' '}
          <Link to="/news">News</Link>
        </div>
        <Link to="/login">Login</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/login" element={<Login/>} />
      </Routes>
    </>
  );
}
