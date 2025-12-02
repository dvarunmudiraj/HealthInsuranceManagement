// auth.js
// Shared auth helper for login and registration
// Uses session-based auth (backend expects POST /api/auth/login and POST /api/auth/register)
// Always include credentials to send session cookie.

async function loginHandler(ev) {
  ev.preventDefault();
  const msg = document.getElementById('loginMessage');
  msg.textContent = '';
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;

  if (!username || !password) {
    msg.textContent = 'Please enter username and password.';
    msg.className = 'message error';
    return false;
  }

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password })
    });

    if (!res.ok) {
      const text = await res.text();
      msg.textContent = text || 'Login failed';
      msg.className = 'message error';
      return false;
    }

    const user = await res.json();
    msg.textContent = 'Login successful. Redirecting…';
    msg.className = 'message success';

    // Redirect based on role
    setTimeout(() => {
      if (user.role === 'ADMIN' || user.role === 'AGENT') {
        window.location.href = 'admin-dashboard.html';
      } else {
        window.location.href = 'user-dashboard.html';
      }
    }, 600);

  } catch (err) {
    msg.textContent = 'Network error. Try again.';
    msg.className = 'message error';
  }
  return false;
}

async function registerHandler(ev) {
  ev.preventDefault();
  const msg = document.getElementById('registerMessage');
  msg.textContent = '';
  const username = document.getElementById('r-username').value.trim();
  const email = document.getElementById('r-email').value.trim();
  const password = document.getElementById('r-password').value;
  const confirm = document.getElementById('r-confirm').value;

  if (!username || !email || !password) {
    msg.textContent = 'All fields are required.';
    msg.className = 'message error';
    return false;
  }
  if (password !== confirm) {
    msg.textContent = 'Passwords do not match.';
    msg.className = 'message error';
    return false;
  }

  // The backend will assign role = CUSTOMER. Do not send role from frontend.
  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, email, password })
    });

    if (!res.ok) {
      const text = await res.text();
      msg.textContent = text || 'Registration failed';
      msg.className = 'message error';
      return false;
    }

    const created = await res.json();
    msg.textContent = 'Account created. Redirecting to login…';
    msg.className = 'message success';

    setTimeout(() => window.location.href = 'login.html', 900);

  } catch (err) {
    msg.textContent = 'Network error. Try again.';
    msg.className = 'message error';
  }
  return false;
}
