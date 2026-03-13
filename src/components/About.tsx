import { User, Briefcase, Award } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Briefcase, value: '5+', label: 'Years Experience' },
    { icon: Award, value: '50+', label: 'Projects Completed' },
    { icon: User, value: '30+', label: 'Happy Clients' },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-neutral-900">About Me</h2>
            <div className="w-20 h-1 bg-neutral-900"></div>

            <p className="text-lg text-neutral-600 leading-relaxed">
              I'm a passionate creative professional dedicated to bringing ideas to life through
              thoughtful design and innovative solutions. With years of experience in the industry,
              I've honed my skills to deliver exceptional results that exceed expectations.
            </p>

            <p className="text-lg text-neutral-600 leading-relaxed">
              My approach combines creativity with strategy, ensuring that every project not only
              looks beautiful but also achieves its intended goals. I believe in the power of
              collaboration and continuous learning to stay at the forefront of design trends.
            </p>

            <div className="flex gap-4 pt-4">
              <button className="px-6 py-3 bg-neutral-900 text-white rounded-full hover:bg-neutral-800 transition-all hover:shadow-lg hover:-translate-y-0.5">
                Download CV
              </button>
              <button className="px-6 py-3 border-2 border-neutral-300 text-neutral-900 rounded-full hover:border-neutral-900 transition-all hover:shadow-lg hover:-translate-y-0.5">
                View Work
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-8 bg-neutral-50 rounded-2xl border border-neutral-200 hover:border-neutral-900 transition-all hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-neutral-900 rounded-xl">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-neutral-900">{stat.value}</div>
                    <div className="text-neutral-600 font-medium">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
