// import React, { createContext, useContext, useState, useEffect } from 'react';

// const ThemeContext = createContext();

// export const useTheme = () => useContext(ThemeContext);

// export const ThemeProvider = ({ children }) => {
//   const [LightMode, setLightMode] = useState(() => {
//     const saved = localStorage.getItem('votesphere_theme');
//     return saved === 'light' || (!saved && !window.matchMedia('(prefers-color-scheme: light)').matches);
//   });

//   useEffect(() => {
//     if (!LightMode) {
//       document.documentElement.classList.add('light');
//       localStorage.setItem('votesphere_theme', 'light');
//     } else {
//       document.documentElement.classList.remove('light');
//       localStorage.setItem('votesphere_theme', 'dark');
//     }
//   }, [LightMode]);

//   const toggleTheme = () => setLightMode(prev => !prev);

//   return (
//     <ThemeContext.Provider value={{ LightMode, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };
// import React, { createContext, useContext, useEffect } from "react";

// const ThemeContext = createContext();

// export const useTheme = () => useContext(ThemeContext);

// export const ThemeProvider = ({ children }) => {
//   // Always apply light mode
//   useEffect(() => {
//     // Remove dark class if it exists
//     document.documentElement.classList.remove("dark");

//     // Save light theme in localStorage
//     localStorage.setItem("votesphere_theme", "light");
//   }, []);

//   // Dummy function so existing components using toggleTheme do not break
//   const toggleTheme = () => {
//     // No action needed because only light mode is allowed
//   };

//   return (
//     <ThemeContext.Provider
//       value={{
//         LightMode: true, // Always true for light mode
//         toggleTheme,     // Empty function
//       }}
//     >
//       {children}
//     </ThemeContext.Provider>
//   );
// // };