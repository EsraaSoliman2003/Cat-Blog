import React from "react";
import { FaPaw, FaHeart, FaFeather, FaLeaf } from "react-icons/fa6";

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative w-full bg-primary">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-light text-darkText leading-tight font-serif italic">
              About Cat Blog
            </h1>
            <p className="mt-5 text-darkText/80 max-w-2xl mx-auto leading-relaxed">
              We’re a small, cat-loving space that shares gentle stories, handy care tips,
              and cozy photos—crafted with simplicity and warmth.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="w-full">
        <div className="max-w-6xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-2 items-center">
          <div className="rounded-2xl bg-white shadow-sm p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-darkText mb-4">
              Our Mission
            </h2>
            <p className="text-darkText/80 leading-relaxed">
              To make cat care feel simple and kind. We publish bite-size guides,
              curate adorable moments, and highlight practical tools so every cat (and human)
              can feel at home.
            </p>
          </div>
          <div className="rounded-2xl bg-white shadow-sm p-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-darkText mb-4">
              What We Value
            </h2>
            <p className="text-darkText/80 leading-relaxed">
              Clarity, empathy, and playfulness. We believe good content is quiet,
              helpful, and a little bit fun.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full bg-primary/60">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <h3 className="text-center text-3xl font-light text-darkText mb-12 font-serif italic">
            What You’ll Find Here
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: FaPaw,
                title: "Care Basics",
                text: "Short, practical tips for everyday cat health and comfort.",
              },
              {
                icon: FaHeart,
                title: "Kind Guidance",
                text: "Gentle, positive ideas that respect every cat’s personality.",
              },
              {
                icon: FaFeather,
                title: "Light Reads",
                text: "Friendly stories and quick reads for busy cat parents.",
              },
              {
                icon: FaLeaf,
                title: "Minimal Design",
                text: "A calm, clean layout so content stays the focus.",
              },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl bg-white shadow-sm p-6 flex flex-col items-start"
                >
                  <div className="p-3 rounded-xl bg-primary mb-4">
                    <Icon size={20} className="text-darkText" />
                  </div>
                  <h4 className="text-lg font-semibold text-darkText mb-2">{f.title}</h4>
                  <p className="text-sm text-darkText/80 leading-relaxed">{f.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="w-full">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { value: "120+", label: "Helpful Posts" },
              { value: "30K+", label: "Monthly Readers" },
              { value: "100%", label: "Cat-Friendly Tone" },
            ].map((s, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white shadow-sm p-8 text-center"
              >
                <div className="text-3xl font-bold text-darkText">{s.value}</div>
                <div className="mt-2 text-darkText/70">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h3 className="text-3xl font-light text-darkText font-serif italic">
            Want more cozy cat content?
          </h3>
          <p className="mt-3 text-darkText/80 max-w-xl mx-auto">
            Browse the latest posts, tips, and photo stories on our blog.
          </p>
          <button
            className="mt-6 px-8 py-4 bg-darkText text-white font-medium rounded-full shadow-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            onClick={() => (window.location.href = "/blog")}
          >
            Explore the Blog
          </button>
        </div>
      </section>
    </>
  );
}
