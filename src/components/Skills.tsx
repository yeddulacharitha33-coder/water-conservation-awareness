import { Palette, Code, Zap, Lightbulb, Layers, Sparkles } from 'lucide-react';

export default function Skills() {
  const skills = [
    {
      icon: Palette,
      title: 'Creative Design',
      description: 'Crafting visually stunning designs that capture attention and communicate effectively.',
    },
    {
      icon: Code,
      title: 'Development',
      description: 'Building responsive and performant web applications with modern technologies.',
    },
    {
      icon: Zap,
      title: 'Brand Strategy',
      description: 'Developing comprehensive brand identities that resonate with target audiences.',
    },
    {
      icon: Lightbulb,
      title: 'UI/UX Design',
      description: 'Creating intuitive user experiences that delight and engage users.',
    },
    {
      icon: Layers,
      title: 'Art Direction',
      description: 'Guiding visual concepts from inception to execution with precision and creativity.',
    },
    {
      icon: Sparkles,
      title: 'Digital Marketing',
      description: 'Strategic campaigns that drive engagement and deliver measurable results.',
    },
  ];

  return (
    <section id="skills" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-neutral-900 mb-4">Skills & Services</h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            A comprehensive range of creative services to bring your vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group p-8 bg-white rounded-2xl border border-neutral-200 hover:border-neutral-900 transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <div className="mb-6 inline-block p-4 bg-neutral-900 rounded-xl group-hover:scale-110 transition-transform">
                <skill.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-3">{skill.title}</h3>
              <p className="text-neutral-600 leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
