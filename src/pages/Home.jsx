import { Link } from "react-router-dom";
import bg from "../assets/bg.png";
import blob from "../assets/blob.png";
import cats from "../assets/cats.png";
import cat from "../assets/cat.jpg";
import catPaw from "../assets/catPaw.jpg";

export default function Home() {
  return (
    <>
      <section
        className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)), url(${bg})`,
        }}
        aria-label="قسم الترحيب"
      >
        <div className="relative z-10 min-h-screen flex flex-col items-center py-[5vh]">
          <div className="flex justify-center items-center w-full max-w-2xl h-[40vh]">
            <img
              src={blob}
              alt="Decorative Flower"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="w-full max-w-2xl h-[40vh] px-6 text-center flex flex-col justify-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-darkText mb-6 leading-tight font-serif italic">
              Do you like cat?
            </h1>
            <p className="text-lg text-darkText/80 mb-8 max-w-md mx-auto leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex
              possimus voluptates eligendi obcaecati molestias atque minima.
            </p>
            <button
              className="px-8 py-4 bg-darkText text-white font-medium rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl min-w-[160px] mx-auto"
              onClick={() => (window.location.href = "/blog")}
            >
              Read Blog
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="relative z-10 min-h-screen flex items-center py-[5vh]">
          <div className="flex justify-center items-center w-full max-w-2xl">
            <img
              src={cats}
              alt="cats"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="w-full max-w-2xl h-[40vh] px-6 text-center flex flex-col justify-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-darkText mb-6 leading-tight font-serif italic">
              About Us
            </h1>
            <p className="text-lg text-darkText/80 mb-8 max-w-md mx-auto leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex
              possimus voluptates eligendi obcaecati molestias atque minima.
            </p>
            <button
              className="px-8 py-4 bg-darkText text-white font-medium rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl min-w-[160px] mx-auto"
              onClick={() => (window.location.href = "/blog")}
            >
              See More
            </button>
          </div>
        </div>
      </section>

      <section className="w-full bg-primary lg:py-0 md:py-16 sm:py-16 py-16">
        <div className="relative z-10 min-h-screen flex flex-wrap justify-center items-center gap-12 px-6">
          {/* Card 1 */}
          <div className="flex flex-col justify-start items-center w-full sm:w-[300px] md:w-[320px] lg:w-[360px] text-center space-y-4">
            <img
              src={cat}
              alt="cats"
              className="rounded-full w-64 h-64 object-cover"
            />
            <h5 className="text-4xl font-light text-darkText leading-tight font-serif italic">
              Kitty
            </h5>
            <p className="text-lg text-darkText/80 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
            <button
              className="px-8 py-3 bg-darkText text-white font-medium rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              onClick={() => (window.location.href = "/blog")}
            >
              See More
            </button>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col justify-start items-center w-full sm:w-[300px] md:w-[320px] lg:w-[360px] text-center space-y-4">
            <img
              src={cat}
              alt="cats"
              className="rounded-full w-64 h-64 object-cover"
            />
            <h5 className="text-4xl font-light text-darkText leading-tight font-serif italic">
              Kitty
            </h5>
            <p className="text-lg text-darkText/80 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
            <button
              className="px-8 py-3 bg-darkText text-white font-medium rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              onClick={() => (window.location.href = "/blog")}
            >
              See More
            </button>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col justify-start items-center w-full sm:w-[300px] md:w-[320px] lg:w-[360px] text-center space-y-4">
            <img
              src={cat}
              alt="cats"
              className="rounded-full w-64 h-64 object-cover"
            />
            <h5 className="text-4xl font-light text-darkText leading-tight font-serif italic">
              Kitty
            </h5>
            <p className="text-lg text-darkText/80 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
            <button
              className="px-8 py-3 bg-darkText text-white font-medium rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              onClick={() => (window.location.href = "/blog")}
            >
              See More
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="relative z-10 min-h-screen flex items-center py-[5vh]">
          <div className="flex justify-center items-center w-full max-w-2xl">
            <img
              src={catPaw}
              alt="cats"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="w-full max-w-2xl h-[40vh] px-6 text-center flex flex-col justify-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-darkText mb-6 leading-tight font-serif italic">
              How To Contact Us
            </h1>
            <button
              className="px-8 py-4 bg-darkText text-white font-medium rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl min-w-[160px] mx-auto"
              onClick={() => (window.location.href = "/contact")}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
