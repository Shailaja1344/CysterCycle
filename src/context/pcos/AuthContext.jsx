import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize Auth state & seed user database
  useEffect(() => {
    // Get logged in user if any
    const storedUser = localStorage.getItem('cyster_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    // Initialize registered users database in localStorage if empty
    const registeredUsers = localStorage.getItem('cyster_registered_users');
    if (!registeredUsers) {
      const defaultUsers = [
        {
          username: 'JaneDoe',
          email: 'jane@example.com',
          password: 'password123',
          avatarColor: '#ec4899', // rose
          joinedAt: new Date().toISOString()
        },
        {
          username: 'CysterWarrior',
          email: 'warrior@example.com',
          password: 'password123',
          avatarColor: '#a855f7', // purple
          joinedAt: new Date().toISOString()
        }
      ];
      localStorage.setItem('cyster_registered_users', JSON.stringify(defaultUsers));
    }
    
    setLoading(false);
  }, []);

  // Login Function
  const login = (email, password) => {
    const registered = JSON.parse(localStorage.getItem('cyster_registered_users') || '[]');
    const foundUser = registered.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (foundUser) {
      const sessionUser = {
        username: foundUser.username,
        email: foundUser.email,
        avatarColor: foundUser.avatarColor || '#a855f7',
        joinedAt: foundUser.joinedAt
      };
      setUser(sessionUser);
      localStorage.setItem('cyster_user', JSON.stringify(sessionUser));
      return { success: true };
    } else {
      return { success: false, message: 'Invalid email or password.' };
    }
  };

  // Register Function
  const register = (username, email, password) => {
    const registered = JSON.parse(localStorage.getItem('cyster_registered_users') || '[]');
    
    // Check if email or username already exists
    const emailExists = registered.some((u) => u.email.toLowerCase() === email.toLowerCase());
    const usernameExists = registered.some((u) => u.username.toLowerCase() === username.toLowerCase());

    if (usernameExists) {
      return { success: false, message: 'Username is already taken.' };
    }
    if (emailExists) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    // Color options for user profile avatar bubble
    const colors = ['#ec4899', '#a855f7', '#06b6d4', '#10b981', '#f59e0b', '#3b82f6'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newUser = {
      username: username.trim(),
      email: email.toLowerCase().trim(),
      password,
      avatarColor: randomColor,
      joinedAt: new Date().toISOString()
    };

    registered.push(newUser);
    localStorage.setItem('cyster_registered_users', JSON.stringify(registered));

    // Log the user in automatically after registration
    const sessionUser = {
      username: newUser.username,
      email: newUser.email,
      avatarColor: newUser.avatarColor,
      joinedAt: newUser.joinedAt
    };
    setUser(sessionUser);
    localStorage.setItem('cyster_user', JSON.stringify(sessionUser));

    return { success: true };
  };

  // Logout Function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('cyster_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
