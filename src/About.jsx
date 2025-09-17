import React from 'react'

function About() {
    const images = Array.from({ length: 100 }, (_, i) =>
        `https://picsum.photos/seed/${i}/800/600`
    );
    return (
        <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", padding: "20px" }}>
                {images.map((src, i) => (
                    <img key={i} src={src} alt={`Random ${i}`} loading="lazy" className="w-[100%], h-[200px], rounded-2xl, objectFit-cover, shadow-md" />
                ))}
            </div>
        </div>
    )
}

export default About