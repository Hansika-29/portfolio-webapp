import React from 'react';
import { Clock, Briefcase, MapPin, DollarSign, Globe, Heart } from 'lucide-react';
// Import the local image for the profile picture.
import profileImage from '../assets/1.png';

// This component is the left sidebar, now updated to include the
// "Add to Wishlist" button and the "Top skills" tags.
const ProfileCard = () => {
  const topSkills = ['FinTech', 'SaaS', 'Healthcare', 'Website Design', 'Mobile Apps', 'UX Strategy', 'React', 'Figma'];

  return (
    <div className="md:w-1/3 lg:w-1/4">
      <div className="bg-white rounded-xl shadow-lg p-6 relative">
        <div className="absolute top-0 right-0 p-4 text-sm text-gray-500">Greenhouse</div>
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gray-200 overflow-hidden mb-4 border-4 border-white shadow-md">
            {/* Using the locally imported image for the profile picture */}
            <img src={profileImage} alt="Alex Johnson" className="w-full h-full object-cover" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Alex Johnson</h2>
          <p className="text-sm text-gray-500">Senior UI/UX Designer @ Greenhouse</p>
        </div>

        <div className="space-y-4 text-gray-600 text-sm">
          <div className="flex items-center space-x-2">
            <Clock size={16} className="text-green-500" />
            <span className="font-semibold text-green-600">AVAILABLE IN 2 - 4 WEEKS</span>
          </div>
          <div className="flex items-center space-x-2">
            <Briefcase size={16} />
            <span>Seniority</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin size={16} />
            <span>GMT+02:00, Barcelona, Spain</span>
          </div>
          <div className="flex items-center space-x-2">
            <DollarSign size={16} />
            <span>€60-80/ hour <span className="text-gray-400">(Average Hourly Rate)</span></span>
          </div>
          <div className="flex items-center space-x-2">
            <Globe size={16} />
            <span>Spanish, English <span className="text-gray-400">(Languages)</span></span>
          </div>
        </div>

        <button className="mt-6 w-full bg-green-600 text-white font-bold py-3 px-6 rounded-full hover:bg-blue-700 transition-colors duration-200">
          Hire Alex
        </button>
        <button className="mt-2 w-full flex items-center justify-center space-x-2 bg-white text-gray-700 font-bold py-3 px-6 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors duration-200">
          <Heart size={16} />
          <span>Add to Wishlist</span>
        </button>

        <div className="mt-8">
          <h3 className="font-bold text-gray-900 mb-2">Top skills</h3>
          <div className="flex flex-wrap gap-2">
            {topSkills.map((skill, index) => (
              <span key={index} className="bg-gray-200 text-gray-700 text-xs font-medium px-3 py-1 rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
