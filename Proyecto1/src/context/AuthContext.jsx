import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [usuario, setUsuario] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const token = localStorage.getItem('token');

    const usuarioGuardado =
      localStorage.getItem('usuario');

    if (token && usuarioGuardado) {

      setUsuario(
        JSON.parse(usuarioGuardado)
      );
    }

    setLoading(false);

  }, []);

  const login = (token, usuarioData) => {

    localStorage.setItem(
      'token',
      token
    );

    localStorage.setItem(
      'usuario',
      JSON.stringify(usuarioData)
    );

    setUsuario(usuarioData);
  };

  const logout = () => {

    localStorage.removeItem('token');

    localStorage.removeItem('usuario');

    setUsuario(null);
  };

  return (
    <AuthContext.Provider
      value={{
        usuario,
        login,
        logout,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};