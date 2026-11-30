import { createContext, useContext, useState } from 'react'

const LoginContext = createContext();

export const useLogin = () => useContext(LoginContext);

export function LoginProvider({ children }) {
    const [login, setLogin] = useState({
        username: '',
        password: '',
    });

    const availableUsers = [{username: 'johnny', password: 'Ronald'},{username: 'admin', password: 'root'},{username:'justin', password: 'password'}];

    const loginHere = (username, password) => {
        if (availableUsers.find((user) => user.username === username && user.password === password)) {
            setLogin({username, password});
            return true;
        } else {
            return false;
        }
    }

    const authenticate = () => {
        return login.username !== ''; // Is only either '' or a correct username.
    }

    const logout = () => {
        if (login.username !== '') {
            alert("Logging "+login.username+" out.");
        } else {
            alert("You are not logged in.")
        }

        setLogin({username:'',password:''});
    }

    return <LoginContext.Provider value={{ login, loginHere, authenticate, logout }}>{children}</LoginContext.Provider>;
}