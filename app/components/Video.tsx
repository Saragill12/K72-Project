import React from 'react';
import Image from 'next/image';

const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        
      >
       <source src="/Asset/vedio.mp4" type="video/mp4" />

      </video>
    </div>
  );
};

export default Video;
