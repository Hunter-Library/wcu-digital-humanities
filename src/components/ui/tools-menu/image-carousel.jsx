//This component is used to scroll the images in the background of the hero section
//on the homepage.
import React, { useEffect, useRef, useState } from 'react';
function ImageCarousel({ images }) {
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0);
  const containerRef = useRef(null);
  const [currentFileExtension, setCurrentFileExtension] = useState('');

  useEffect(() => {
    const interval = setInterval(() => scrollToNextCarouselSection(), 5000);

    return () => {
      clearInterval(interval);
    };
  }, [currentSectionIdx]);

  useEffect(() => {
    // Set the initial file extension when the component mounts
    if (images.length > 0) {
      setCurrentFileExtension(findFileExtension(images[0]));
    }
  }, [images]);

  function scrollToNextCarouselSection() {
    let nextIdx = currentSectionIdx + 1;

    console.log('nextIdx: ', nextIdx);

    if (nextIdx >= images.length) {
      nextIdx = 0;
    }

    setCurrentSectionIdx(nextIdx);

    setCurrentFileExtension(findFileExtension(images[nextIdx]));
  }

  function findFileExtension(fileName) {
    const lastDotIndex = fileName.lastIndexOf('.');
    if (lastDotIndex === -1) return ''; // No extension found
    console.log('fileName: ', fileName);
    console.log("file extension: ", fileName.substring(lastDotIndex + 1).toLowerCase());
    return fileName.substring(lastDotIndex + 1).toLowerCase();
  }

  return (
    /* Video Background */
    <div className="absolute inset-0" ref={containerRef}>
        {currentFileExtension === 'mp4' && (
            <video
                autoPlay
                loop
                muted
            playsInline
            className="w-full h-full object-cover"
            aria-label="Three people hiking a mountain trail"
        >
            <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        )}
        {currentFileExtension !== 'mp4' && (
            <img
                src={`/${images[currentSectionIdx]}`}
                alt="Hero section background"
                className="w-full h-full object-cover"
            />
        )}
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#26B6A2]/80 via-[#1a9080]/70 to-[#0d5850]/80"></div>
    </div>
  );
}

export default ImageCarousel;