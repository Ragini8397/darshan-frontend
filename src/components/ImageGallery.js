import React, { useEffect, useRef } from "react";
import "./ImageGallery.css";

function ImageGallery() {
  const scrollRef = useRef(null);

  const images = [
    "https://via.placeholder.com/300x200",
    "https://via.placeholder.com/300x200/ff9933",
    "https://via.placeholder.com/300x200/ff66cc",
    "https://via.placeholder.com/300x200/66ccff",
    "https://via.placeholder.com/300x200/99cc00"
  ];

  useEffect(() => {
    const scrollContainer = scrollRef.current;

    const scrollInterval = setInterval(() => {
      if (scrollContainer) {
        scrollContainer.scrollLeft += 1;

        // Reset to start when reach end
        if (
          scrollContainer.scrollLeft + scrollContainer.clientWidth >=
          scrollContainer.scrollWidth
        ) {
          scrollContainer.scrollLeft = 0;
        }
      }
    }, 10); // speed (lower = faster)

    return () => clearInterval(scrollInterval);
  }, []);

  return (
    <div className="gallery-container" ref={scrollRef}>
      {images.map((img, index) => (
        <div className="card" key={index}>
          <img src={img} alt={`darshan-${index}`} />
        </div>
      ))}
    </div>
  );
}

export default ImageGallery;
