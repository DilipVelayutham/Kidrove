import { useState } from 'react';
import { Award, Bot, Cpu, Lightbulb, CheckCircle2, Star, Sparkles } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

interface WeekData {
  number: number;
  title: string;
  focus: string;
  projectTitle: string;
  projectDesc: string;
  difficulty: number;
  skills: string[];
  lessons: string[];
  icon: typeof Bot;
}

const weeks: WeekData[] = [
  {
    number: 1,
    title: 'Introduction to Smart Robots & Commands',
    focus: 'Discover how commands and sequences drive smart devices, and master the logic of input/output signals.',
    projectTitle: 'Smart Light Switch & Laser Alarm System',
    projectDesc: 'Write custom sequence commands to detect laser breaks and trigger buzzer alerts using basic gate logic.',
    difficulty: 2,
    skills: ['Input-Output Logic', 'Sequencing', 'Conditionals', 'Logic Gates'],
    lessons: [
      'Understanding robot brains vs. human brains',
      'The anatomy of a command sequence',
      'If/Else conditional statements in automation',
    ],
    icon: Lightbulb,
  },
  {
    number: 2,
    title: 'Sensors & Obstacle Avoidance',
    focus: 'Work with ultrasonic wave distance sensing and infrared signals to write decision-making codes.',
    projectTitle: 'Autonomous Obstacle-Avoiding Cyber-Rover',
    projectDesc: 'Program a rover to scan its surroundings, detect walls, and turn to find the clear pathway dynamically.',
    difficulty: 3,
    skills: ['Sensor Signals', 'Distance Logic', 'Branching Paths', 'Debugging'],
    lessons: [
      'How ultrasonic and infrared sensors measure space',
      'Translating raw distance values into actions',
      'Feedback loops and preventing collisions',
    ],
    icon: Cpu,
  },
  {
    number: 3,
    title: 'Introduction to AI & Computer Vision',
    focus: 'Train your first machine learning models and discover how smart cameras recognize visual patterns.',
    projectTitle: 'Gesture-Controlled Secret Door Lock',
    projectDesc: 'Train a webcam classifier model to recognize hand signs and lock/unlock a digital door model.',
    difficulty: 4,
    skills: ['Pattern Recognition', 'Model Training', 'Computer Vision', 'AI Classification'],
    lessons: [
      'Machine learning fundamentals: training vs. testing',
      'Image classification and confidence thresholds',
      'Connecting computer vision inputs to motor actions',
    ],
    icon: Bot,
  },
  {
    number: 4,
    title: 'The Grand Robotics Integration',
    focus: 'Combine sensors, logic blocks, and AI prediction models to coordinate a fully autonomous exploration mission.',
    projectTitle: 'Autonomous Mars Exploration Rover',
    projectDesc: 'Deploy a command queue to make a rover navigate terrains, scan rocks for samples, and transmit coordinates.',
    difficulty: 5,
    skills: ['Systems Integration', 'Autonomous Systems', 'Queue Execution', 'Telemetry Data'],
    lessons: [
      'Structuring complex nested decision trees',
      'Batch command queue execution and error recoveries',
      'Interpreting live telemetry logs',
    ],
    icon: Award,
  },
];

export function CurriculumSection() {
  const [activeWeek, setActiveWeek] = useState(1);
  const currentWeek = weeks.find((w) => w.number === activeWeek) || weeks[0];
  const Icon = currentWeek.icon;

  return (
    <section id="curriculum" className="relative py-20 sm:py-24 overflow-hidden bg-cream/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(115,103,240,0.06),transparent_40%)] pointer-events-none" />

      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            eyebrow="Syllabus Explorer"
            title="A structured 4-week build curriculum"
            description="Designed to keep kids coding, solving logic puzzles, and building real projects with friendly guidance."
          />
        </Reveal>

        {/* Tab Navigation */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {weeks.map((week) => (
            <button
              key={week.number}
              type="button"
              onClick={() => setActiveWeek(week.number)}
              className={`focus-ring inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-black transition-all duration-300 ${
                activeWeek === week.number
                  ? 'bg-ink text-[var(--color-bg-page)] shadow-soft scale-105'
                  : 'bg-[var(--color-bg-glass)] border border-ink/5 text-muted hover:bg-white hover:text-ink hover:-translate-y-0.5'
              }`}
            >
              <span
                className={`grid h-6 w-6 place-items-center rounded-full text-xs font-black transition-all ${
                  activeWeek === week.number ? 'bg-aqua text-ink' : 'bg-ink/5 text-ink'
                }`}
              >
                {week.number}
              </span>
              Week {week.number}
            </button>
          ))}
        </div>

        {/* Active Week Display */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] items-stretch">
          {/* Week Info */}
          <article className="tech-card rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-aqua/10 text-aqua">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="text-sm font-black uppercase tracking-[0.14em] text-aqua">
                  Week {currentWeek.number} Focus
                </p>
              </div>

              <h3 className="mt-5 text-2xl sm:text-3xl font-black text-ink leading-tight">
                {currentWeek.title}
              </h3>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted">
                {currentWeek.focus}
              </p>

              <h4 className="mt-8 text-sm font-black uppercase tracking-[0.12em] text-ink">
                What they will learn:
              </h4>
              <ul className="mt-4 space-y-3">
                {currentWeek.lessons.map((lesson, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-4 w-4 flex-none text-aqua" aria-hidden="true" />
                    <span className="text-sm sm:text-base font-medium text-muted">{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Difficulty and Badges */}
            <div className="mt-8 pt-6 border-t border-ink/5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-muted">Difficulty</span>
                <div className="flex gap-1 mt-1.5" aria-label={`Difficulty level ${currentWeek.difficulty} out of 5`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4.5 w-4.5 ${
                        i < currentWeek.difficulty ? 'fill-saffron text-saffron' : 'text-ink/10'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 max-w-sm">
                {currentWeek.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-block rounded-full bg-ink/5 px-3 py-1.5 text-xs font-bold text-ink"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Featured Project */}
          <article className="tech-card rounded-[2rem] bg-gradient-to-br from-[var(--color-bg-card)] to-sky/20 p-6 sm:p-8 flex flex-col justify-between border-aqua/30 relative overflow-hidden group">
            {/* Ambient background glow */}
            <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-saffron/10 blur-2xl group-hover:bg-saffron/20 transition duration-500" />

            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron/10 px-3.5 py-1 text-xs font-black text-saffron uppercase tracking-[0.1em]">
                <Sparkles className="h-3 w-3" />
                Featured Project
              </span>

              <h4 className="mt-5 text-2xl font-black text-ink">{currentWeek.projectTitle}</h4>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
                {currentWeek.projectDesc}
              </p>
            </div>

            {/* Visual Project Representation (Cute Blueprint Graphic) */}
            <div className="mt-8 h-44 rounded-2xl bg-[#0f1423] p-4 flex flex-col justify-between text-white relative overflow-hidden border border-white/5">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[size:10px_10px]" />
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 z-10">
                <span className="text-xs font-bold text-aqua tracking-widest uppercase">
                  Project #{currentWeek.number} Schematics
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-aqua animate-ping" />
              </div>

              {/* Unique Vector Simulation Display */}
              <div className="flex-1 flex items-center justify-center relative z-10">
                {currentWeek.number === 1 && (
                  <div className="flex items-center gap-6">
                    <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
                      <Lightbulb className="h-5 w-5 text-saffron" />
                    </div>
                    <div className="flex flex-col gap-1 w-24">
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full w-full bg-saffron animate-[shimmer_2s_infinite]" />
                      </div>
                      <span className="text-[10px] text-white/55 font-mono text-center">SIGNAL: HIGH</span>
                    </div>
                    <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 animate-pulse">
                      <Award className="h-5 w-5 text-aqua" />
                    </div>
                  </div>
                )}
                {currentWeek.number === 2 && (
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-coral font-bold">ULTRASONIC: 12cm</span>
                      <span className="h-1.5 w-16 bg-gradient-to-r from-coral to-transparent rounded-full animate-pulse" />
                    </div>
                    <div className="h-12 w-28 rounded-full bg-white/5 border border-white/10 flex items-center justify-center gap-2">
                      <Cpu className="h-5 w-5 text-aqua" />
                      <span className="text-[10px] font-mono font-bold text-aqua">CRITICAL_AVOID</span>
                    </div>
                  </div>
                )}
                {currentWeek.number === 3 && (
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-2xl bg-white/10 border border-white/10 flex flex-col items-center justify-center">
                      <span className="text-xs font-mono text-aqua">👋</span>
                      <span className="text-[9px] font-mono text-white/55 mt-1">INPUT</span>
                    </div>
                    <span className="text-lg text-white/40">➔</span>
                    <div className="h-16 w-24 rounded-2xl bg-aqua/10 border border-aqua/30 flex flex-col items-center justify-center">
                      <span className="text-xs font-black text-aqua">UNLOCK</span>
                      <span className="text-[8px] font-mono text-aqua/70 mt-1">CONF: 99.4%</span>
                    </div>
                  </div>
                )}
                {currentWeek.number === 4 && (
                  <div className="grid grid-cols-3 gap-2 w-full max-w-[200px]">
                    {['X: 4.12', 'Y: -12.4', 'Z: 0.15'].map((telemetry) => (
                      <div key={telemetry} className="bg-white/5 border border-white/15 p-1.5 rounded-lg text-center font-mono text-[9px] text-aqua">
                        {telemetry}
                      </div>
                    ))}
                    <div className="col-span-3 text-[10px] font-mono text-white/55 text-center mt-1">
                      QUEUE STATUS: AUTONOMOUS_EXEC
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 pt-2 z-10 flex items-center justify-between text-[10px] font-mono text-white/45">
                <span>MEM_USAGE: OK</span>
                <span>CHALLENGE: UNLOCKED</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
