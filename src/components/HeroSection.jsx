import React from 'react';

// This component displays the large hero banner with a background image and a title.
const HeroSection = () => {
  return (
    <div className="relative w-full h-80 bg-[#214E34] text-white rounded-xl overflow-hidden mb-8">
      {/* Background image */}
      <div
        className="absolute inset-0 left-0 h-full"
        style={{
          width: '50%',
          backgroundColor: '#0D2818',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      />
      <img
        src="https://images.unsplash.com/photo-1549465220-1a8b92383212?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Abstract background"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
     
      <div className="relative z-10 flex h-full items-center justify-between ">
        <div className="max-w-lg p-8">
          <h1 className="text-4xl lg:text-6xl font-bold leading-tight">Hire for what's next.</h1>
        </div>
        <div className="w-1/2 h-full hidden md:flex items-center justify-center">
        
          <img
            src="https://media.istockphoto.com/id/1396350277/photo/beautiful-woman-in-nature.jpg?s=612x612&w=0&k=20&c=aHRY6kaC3UswNOo3fe2rLnXCbQ_4qDAxZtdsPUAqBp0="
            alt="Profile picture of a professional woman"
            className="w-full h-full object-cover"
            onError={e => {
              e.target.onerror = null;
              e.target.src = "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=400&h=400&q=80";
            }}
          />
         
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
