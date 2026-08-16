import React from 'react';
import { Link } from 'react-router-dom';
import { SignedIn, SignedOut, UserButton, useUser } from '@clerk/clerk-react';

const DashboardHeader = () => {
  const { user } = useUser();

  return (
    <header className="flex-shrink-0 flex items-center justify-end px-6 lg:px-10 py-3 border-b border-slate-200 bg-white">
      {/* User menu */}
      <div className="flex items-center gap-3">
        <SignedIn>
          <span className="font-semibold text-slate-700 hidden sm:inline text-sm">
            {user ? user.fullName || user.firstName : 'User'}
          </span>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
        <SignedOut>
          <Link to="/sign-in" className="text-sm font-semibold text-slate-700 hover:text-blue-600">Sign In</Link>
        </SignedOut>
      </div>
    </header>
  );
};

export default DashboardHeader;