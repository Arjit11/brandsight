import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);


// import { BrowserRouter as Router } from "react-router-dom";
// import useAnalytics from "./useAnalytics";

// function App() {
//   useAnalytics();

//   return (
//     <Router>
//       {/* your routes here */}
//     </Router>
//   );
// }

// export default App;
