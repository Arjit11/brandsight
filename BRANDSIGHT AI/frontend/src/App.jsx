import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "font-awesome/css/font-awesome.min.css";

import Header from "./components/Header";
import Goals from "./goals/Goals";
import Testiminials from "./testimonials/Testiminials";
import You from "./you/You";
import Footer from "./components/Footer";
import MarketingHead from "./pages/Marketing-head";
import AnalyticsTracker from "./components/AnalyticsTracker"; // NEW
import Login from "./components/Login"; // Firebase login
import { useAuth } from "./context/AuthContext"; // Firebase auth context

const App = () => {
  const { user } = useAuth();

  return (
    <Router>
      {/* Analytics must live inside Router */}
      <AnalyticsTracker />

      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <>
                <Header />
                <MarketingHead />
                <Goals />
                <You />
                <Testiminials />
                <Footer />
              </>
            ) : (
              <Login />
            )
          }
        />
        <Route path="/about" element={<h1>About Page</h1>} />
      </Routes>
    </Router>
  );
};

export default App;
