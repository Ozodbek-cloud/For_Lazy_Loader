import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

export default function App() {
  const images = Array.from({ length: 100 }, (_, i) =>
    `https://picsum.photos/seed/${i}/800/600`
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-5">
      {images.map((src, i) => (
        <LazyLoadImage
          key={i}
          src={src}
          alt={`Random ${i}`}
          effect="blur"   
          className="w-full h-52 rounded-xl object-cover shadow-md"
        />
      ))}
    </div>
  );
}
