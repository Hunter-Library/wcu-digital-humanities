//This component is used to scroll the images in the background of the hero section
//on the homepage.
import React, { useEffect, useRef, useState } from 'react';
import './imageCarousel.css';
function ImageCarousel({ images }) {
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0);
  const containerRef = useRef(null);
  const [currentFileExtension, setCurrentFileExtension] = useState('');
  const [previousSectionIdx, setPreviousSectionIdx] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  
  useEffect(() => {
    const interval = setInterval(() => {
      scrollToNextCarouselSection();
    }, 6000);

    return () => clearInterval(interval);
  }, [currentSectionIdx, isTransitioning, images]);


  useEffect(() => {
    // Set the initial file extension when the component mounts
    if (images.length > 0) {
      setCurrentFileExtension(findFileExtension(images[0]));
    }
  }, [images]);

  
  function scrollToNextCarouselSection() {
    if (isTransitioning || images.length < 2) return;

    const nextIdx = (currentSectionIdx + 1) % images.length;

    setPreviousSectionIdx(currentSectionIdx);
    setCurrentSectionIdx(nextIdx);
    setCurrentFileExtension(findFileExtension(images[nextIdx]));
    setIsTransitioning(true);

    setTimeout(() => {
      setPreviousSectionIdx(null);
      setIsTransitioning(false);
    }, 700);
  }


  function renderSlide(index, className) {
    const file = images[index];

    if (file.toLowerCase().endsWith('.mp4')) {
      return (
        <video
          key={file}
          autoPlay
          loop
          muted
          playsInline
          className={`hero-slide ${className}`}
        >
          <source src={`/wcu-digital-humanities/${file}`} type="video/mp4" />
        </video>
      );
    }

    return (
      <img
        key={file}
        src={`/wcu-digital-humanities/${file}`}
        alt="Hero section background"
        className={`hero-slide ${className}`}
      />
    );
  }

  function findFileExtension(fileName) {
    const lastDotIndex = fileName.lastIndexOf('.');
    if (lastDotIndex === -1) return ''; // No extension found
    console.log('fileName: ', fileName);
    console.log("file extension: ", fileName.substring(lastDotIndex + 1).toLowerCase());
    return fileName.substring(lastDotIndex + 1).toLowerCase();
  }

  return (
    <div className="absolute inset-0 overflow-hidden">
      {previousSectionIdx !== null &&
        renderSlide(previousSectionIdx, 'hero-slide-exit')}

      {renderSlide(
        currentSectionIdx,
        isTransitioning
          ? 'hero-slide-enter-active'
          : 'hero-slide-current'
      )}

      <div className="absolute inset-0 bg-gradient-to-br from-[#26B6A2]/80 via-[#1a9080]/70 to-[#0d5850]/80" />
    </div>
  );
}

export default ImageCarousel;