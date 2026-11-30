import { render, createContext } from "preact";
import { useContext, useEffect, useState } from "preact/hooks";
import { App } from "./App.jsx";
import "./styles/index.css";
import "./styles/themes.css";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://api.lanyard.rest/v1/users/694587798598058004")
      .then((res) => res.json())
      .then(i => setData(i?.data))
      .catch(console.error);
  }, []);

  return (
    <AppContext.Provider value={{ data, setData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

render(
  <AppProvider>
    <App />
  </AppProvider>,
  document.body
);
