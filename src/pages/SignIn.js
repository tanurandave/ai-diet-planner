// import React, { useState } from 'react';
// import axios from 'axios';
// import '../styles/SignIn.css';

// const Signup = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [msg, setMsg] = useState('');

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post('http://localhost:5000/users', {
//         username,
//         password
//       });
//       setMsg(res.data.message);
//     } catch (err) {
//       setMsg(err.response?.data?.message || 'Signup failed');
//     }
//   };

//   return (
//     <div className="signin-container">
//       <h2>Signup</h2>
//       <form onSubmit={handleSignup}>
//         <input
//           type="text"
//           placeholder="Username"
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         {msg && <p>{msg}</p>}
//         <button type="submit">Signup</button>
//       </form>
//     </div>
//   );
// };

// export default Signup;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/SignIn.css';

const SignIn = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    // No validation – directly go to NHome.js
    navigate('/nhome');
  };

  const handleRegister = () => {
    navigate('/register'); // Or whatever your register route is
  };
  return (
    
<div className='body-form'>
    <div className="signin-container">
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
      <p>
        Don't have an account?{' '}
        <span className="register-link" onClick={handleRegister}>
          Register here
        </span>
      </p>
    </div>
    
  </div>
  );
};

export default SignIn;
