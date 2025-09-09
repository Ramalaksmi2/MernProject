import { useState, useEffect, useContext, createContext } from "react";//usestate is used for modifications (like header ) it is a state//
//create initial context value
const AuthContext = createContext();
//state management
const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    token: "",
  });
  //side effect
  useEffect(() => {
    const data = localStorage.getItem("auth");
    if (data) {
      const parseData = JSON.parse(data);//prse method is used for to change the data
      setAuth({
        ...auth,//... rest parameter
        user: parseData.user,
        token: parseData.token,
      });
    }
  }, []);
  return (
    <AuthContext.Provider value={[auth, setAuth]}>
      {children}
    </AuthContext.Provider>
  );
};

// custom hook
const useAuth = () => useContext(AuthContext);

export { useAuth, AuthProvider };
