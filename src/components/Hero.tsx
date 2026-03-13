import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-neutral-50 to-neutral-100"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="space-y-6 animate-fade-in">
          <div className="inline-block">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-neutral-800 to-neutral-600 flex items-center justify-center text-white text-5xl font-bold shadow-xl">
            C
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold text-neutral-900 mb-4">
            <span className="block mb-2">Hello, I'm</span>
            <span className="bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
              Cherry
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-neutral-600 max-w-2xl mx-auto font-light">
            Creative Professional & Designer
          </p>

          <p className="text-lg text-neutral-500 max-w-xl mx-auto leading-relaxed">
            Crafting beautiful digital experiences with passion and precision
          </p>

          <div className="flex items-center justify-center gap-4 pt-8">
            <button
              onClick={scrollToAbout}
              className="px-8 py-3 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              Learn More
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 border-2 border-neutral-900 text-neutral-900 rounded-full hover:bg-neutral-900 hover:text-white transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              Get in Touch
            </button>
          </div>
        </div>

        <button
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-neutral-400 hover:text-neutral-900 transition-colors animate-bounce"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
}
