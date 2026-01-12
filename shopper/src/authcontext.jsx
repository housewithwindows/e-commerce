import { createContext, useContext, useState } from "react";
import {toast} from 'react-toastify'

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

const API_URL = "http://localhost:3000/api";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const signup = async (formObj) => {
    const note = () => toast.success('this is a success message')
    try {
      
      const res = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formObj),
        credentials: "include",
      });
      
      const result = await res.json();
      console.log("Signup response from backend:", result);
      
      
      if (!result.data.user) {
        throw new Error("Unexpected response format: user not found");
      }
      
      setUser(result.data.user);
      toast.update(note, {
        render: "მოქმედება წარმატებით დასრულდა! ✅",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      return result.data.user;
    } catch (err) {
      alert(err.message);
      return null;
    }
  };

  
  
  return (
    <AuthContext.Provider value={{signup,user}}>
      {children}
    </AuthContext.Provider>
  );
};