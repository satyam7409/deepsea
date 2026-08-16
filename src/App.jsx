// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import { SignedIn, SignedOut, useUser } from '@clerk/clerk-react';

// import PremiumLoader from './Component/Loading.jsx';
// import PagePlaceholder from './Component/common/PagePlaceholder.jsx';
// import HomePage from './pages/HomePage.jsx';
// import Result from './pages/result.jsx';
// import SignInPage from './pages/signin.jsx';
// import SignUpPage from './pages/signup.jsx';
// import Dashboard from './pages/Dashboard1.jsx'; // This is the main dashboard
// import AnalysisDashboard from './pages/Dashboard.jsx'; // This is for a single analysis
// import LandingPage1 from './pages/LandingPage1.jsx';
// import DashboardLayout from './Component/layout/DashboardLayout.jsx';

// const AppContent = () => {
//   const { isLoaded } = useUser();

//   if (!isLoaded) {
//     return <PremiumLoader />;
//   }

//   return (
//     <Routes>
//       {/* Root route: conditional */}
//       <Route
//         path="/"
//         element={
//           <>
//             <SignedOut>
//               <LandingPage1 />
//             </SignedOut>
//             <SignedIn>
//               <Navigate to="/dashboard" replace />
//             </SignedIn>
//           </>
//         }
//       />

//       {/* Auth routes */}
//       <Route path="/sign-in/*" element={<SignInPage />} />
//       <Route path="/sign-up/*" element={<SignUpPage />} />

//       {/* Authenticated routes */}
//       <Route element={<DashboardLayout />}>
//         <Route path="/home" element={<HomePage />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/dashboard/:id" element={<AnalysisDashboard />} />
//         <Route path="/results" element={<Result />} />
//         {/* <Route path="/analytics" element={<PagePlaceholder currentPage="Analytics" />} /> */}
//         {/* <Route path="/settings" element={<PagePlaceholder currentPage="Settings" />} /> */}
//       </Route>
//     </Routes>
//   );
// };

// const App = () => (
//   <Router>
//     <AppContent />
//   </Router>
// );

// export default App;


import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut, useUser  } from '@clerk/clerk-react';

import PremiumLoader from './Component/Loading.jsx';
import PagePlaceholder from './Component/common/PagePlaceholder.jsx';
import HomePage from './pages/HomePage.jsx';
import Result from './pages/result.jsx';
// import KnowMore from './pages/knowmore.jsx'; // Import KnowMore component
import KnowMore from './pages/Know_more.jsx';
import SignInPage from './pages/signin.jsx';
import SignUpPage from './pages/signup.jsx';
import Dashboard from './pages/Dashboard1.jsx'; // This is the main dashboard
import AnalysisDashboard from './pages/Dashboard.jsx'; // This is for a single analysis
import LandingPage1 from './pages/LandingPage1.jsx';
import DashboardLayout from './Component/layout/DashboardLayout.jsx';

const AppContent = () => {
  const { isLoaded } = useUser ();

  if (!isLoaded) {
    return <PremiumLoader />;
  }

  return (
    <Routes>
      {/* Root route: conditional */}
      <Route
        path="/"
        element={
          <>
            <SignedOut>
              <LandingPage1 />
            </SignedOut>
            <SignedIn>
              <Navigate to="/dashboard" replace />
            </SignedIn>
          </>
        }
      />

      {/* Auth routes */}
      <Route path="/sign-in/*" element={<SignInPage />} />
      <Route path="/sign-up/*" element={<SignUpPage />} />

      {/* Authenticated routes */}
      <Route element={<DashboardLayout />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/:id" element={<AnalysisDashboard />} />
        <Route path="/results" element={<Result />} />
        <Route path="/knowmore" element={<KnowMore />} /> {/* Added KnowMore route */}
        {/* <Route path="/analytics" element={<PagePlaceholder currentPage="Analytics" />} /> */}
        {/* <Route path="/settings" element={<PagePlaceholder currentPage="Settings" />} /> */}
      </Route>
    </Routes>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;