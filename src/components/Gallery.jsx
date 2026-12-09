import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react";

const images = [
  "/im1.jpeg",
  "/im2.jpeg",
  "/im3.jpeg",
  "/im4.jpeg",
  "/im5.jpeg",
  "/im6.jpeg",
  "/im7.jpeg",
  "/im8.jpeg",
  "/im9.jpeg",
  "/im10.jpeg",
  "/im11.jpeg",
  "/im12.jpeg",
];

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const showPrevious = () => {
    setSelectedImage((current) =>
      current === 0 ? images.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setSelectedImage((current) =>
      current === images.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold text-indigo-700">BRSS</h1>

          <Link
            to="/"
            className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-medium"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Gallery Header */}
      <section className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <p className="text-sm font-bold uppercase tracking-widest text-indigo-600 mb-3">
          Our Moments
        </p>

        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900">
          Photo Gallery
        </h2>

        <p className="text-slate-500 mt-4 max-w-2xl">
          Explore our activities, events, and moments of service through these
          photographs.
        </p>
      </section>

      {/* Image Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <button
              key={image}
              onClick={() => setSelectedImage(index)}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-200 aspect-[4/3] text-left"
            >
              <img
                src={image}
                alt={`BRSS Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-5 text-white hover:text-indigo-300"
          >
            <X size={32} />
          </button>

          <button
            onClick={showPrevious}
            className="absolute left-4 md:left-8 text-white hover:text-indigo-300"
          >
            <ChevronLeft size={40} />
          </button>

          <img
            src={images[selectedImage]}
            alt={`BRSS Gallery ${selectedImage + 1}`}
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
          />

          <button
            onClick={showNext}
            className="absolute right-4 md:right-8 text-white hover:text-indigo-300"
          >
            <ChevronRight size={40} />
          </button>

          <p className="absolute bottom-5 text-white text-sm">
            {selectedImage + 1} / {images.length}
          </p>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} BRSS. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default Gallery;
