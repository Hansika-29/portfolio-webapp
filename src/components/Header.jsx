import React from 'react';
import { Search, ChevronDown, User, Bell } from 'lucide-react';
import profileImage from '../assets/1.jpg';

// This component contains the top navigation bar with the search bar,
// "My engagements" link, and user profile/notification icons.
const Header = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md p-4 flex items-center justify-between">
      <div className="flex items-center space-x-20 w-1/3">
        <div className="relative" style={{ left: 150 }}>
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 w-full rounded-[6px] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      
        </div>
      </div>
      <div className="flex items-center space-x-6">
        <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">My engagements</a>
        <button className="text-gray-600 hover:text-gray-900">
          <Bell size={20} />
        </button>
        <button className="text-gray-600 hover:text-gray-900">
          <User size={20} />
        </button>
        <button className="flex items-center space-x-1 text-gray-600 hover:text-gray-900">
        <div className="w-8 h-8 rounded-full overflow-hidden">
          {/* Use a random professional profile image from Unsplash */}
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="User Profile"
            className="w-full h-full object-cover"
            onError={e => {
              e.target.onerror = null;
              e.target.src = "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=400&h=400&q=80";
            }}
          />
          <img src={profileImage} alt="User Profile" className="w-full h-full object-cover" />
        </div>
          <ChevronDown size={16} />
        </button>
      </div>
    </div>
  );
};

export default Header;
