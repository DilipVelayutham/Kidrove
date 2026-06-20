import { useState, useEffect, useRef } from 'react';
import { Bot, Play, RotateCcw, AlertTriangle, CheckCircle, Plus, Trash2, Cpu, Terminal, Sparkles, Navigation } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';

type Direction = 'N' | 'E' | 'S' | 'W';

interface Level {
  id: number;
  name: string;
  description: string;
  startX: number;
  startY: number;
  startDir: Direction;
  goalX: number;
  goalY: number;
  obstacles: { x: number; y: number }[];
  samples: { x: number; y: number }[];
}

const levels: Level[] = [
  {
    id: 1,
    name: 'Rover Calibration',
    description: 'Queue straight moves to reach the communication base station.',
    startX: 0,
    startY: 2,
    startDir: 'E',
    goalX: 4,
    goalY: 2,
    obstacles: [],
    samples: [],
  },
  {
    id: 2,
    name: 'Martian Rocky Ridge',
    description: 'Navigate around Martian space debris and rocks to arrive safely.',
    startX: 0,
    startY: 4,
    startDir: 'N',
    goalX: 4,
    goalY: 0,
    obstacles: [
      { x: 1, y: 3 },
      { x: 2, y: 1 },
      { x: 3, y: 2 },
      { x: 4, y: 3 },
    ],
    samples: [],
  },
  {
    id: 3,
    name: 'Crystal Sample Return',
    description: 'Gather all rare energy crystals before docking at the rocket pad.',
    startX: 0,
    startY: 4,
    startDir: 'E',
    goalX: 4,
    goalY: 0,
    obstacles: [
      { x: 1, y: 1 },
      { x: 3, y: 2 },
    ],
    samples: [
      { x: 2, y: 3 },
      { x: 4, y: 4 },
    ],
  },
];

type Command = 'FORWARD' | 'LEFT' | 'RIGHT';

// Simple sound synthesizer using browser Web Audio API
function playSound(type: 'click' | 'crash' | 'success' | 'sample') {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'click') {
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === 'sample') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'crash') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(60, ctx.currentTime + 0.4);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'success') {
      osc.frequency.setValueAtTime(261.63, ctx.currentTime); // C4
      osc.frequency.setValueAtTime(329.63, ctx.currentTime + 0.1); // E4
      osc.frequency.setValueAtTime(392.00, ctx.currentTime + 0.2); // G4
      osc.frequency.setValueAtTime(523.25, ctx.currentTime + 0.3); // C5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    }
  } catch (e) {
    // Audio Context blocked or not supported
  }
}

export function RoverPlayground() {
  const [levelIndex, setLevelIndex] = useState(0);
  const currentLevel = levels[levelIndex];

  // Simulation states
  const [roverX, setRoverX] = useState(currentLevel.startX);
  const [roverY, setRoverY] = useState(currentLevel.startY);
  const [roverDir, setRoverDir] = useState<Direction>(currentLevel.startDir);
  const [samplesCollected, setSamplesCollected] = useState<{ x: number; y: number }[]>([]);
  const [commandsQueue, setCommandsQueue] = useState<Command[]>([]);
  
  const [isRunning, setIsRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [logs, setLogs] = useState<string[]>([]);
  const [gameStatus, setGameStatus] = useState<'IDLE' | 'SUCCESS' | 'CRASHED' | 'OUT_OF_BOUNDS'>('IDLE');

  const consoleContainerRef = useRef<HTMLDivElement | null>(null);

  // Reset level states
  const resetLevel = () => {
    setRoverX(currentLevel.startX);
    setRoverY(currentLevel.startY);
    setRoverDir(currentLevel.startDir);
    setSamplesCollected([]);
    setCommandsQueue([]);
    setIsRunning(false);
    setActiveStep(-1);
    setGameStatus('IDLE');
    setLogs([
      `[SYSTEM]: Loading Level ${currentLevel.id}: ${currentLevel.name}...`,
      `[SYSTEM]: Rover initialized at (${currentLevel.startX}, ${currentLevel.startY}) facing ${currentLevel.startDir}.`,
      `[SENSOR]: Ready for instructions.`
    ]);
  };

  useEffect(() => {
    resetLevel();
  }, [levelIndex]);

  // Scroll console logs
  useEffect(() => {
    const container = consoleContainerRef.current;
    if (container) {
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [logs]);

  // Command handlers
  const addCommand = (cmd: Command) => {
    if (isRunning) return;
    playSound('click');
    setCommandsQueue([...commandsQueue, cmd]);
    setLogs((prev) => [...prev, `[USER]: Added ${cmd} command to queue.`]);
  };

  const removeCommand = (idx: number) => {
    if (isRunning) return;
    playSound('click');
    const newQueue = [...commandsQueue];
    newQueue.splice(idx, 1);
    setCommandsQueue(newQueue);
  };

  const clearQueue = () => {
    if (isRunning) return;
    playSound('click');
    setCommandsQueue([]);
    setLogs((prev) => [...prev, `[USER]: Cleared commands queue.`]);
  };

  // Run Simulation Sequence
  const runSimulation = () => {
    if (commandsQueue.length === 0 || isRunning) return;
    setIsRunning(true);
    setActiveStep(0);
    setGameStatus('IDLE');
    setLogs((prev) => [...prev, `[SYSTEM]: Starting mission. Executing ${commandsQueue.length} commands.`]);
  };

  // Step-by-step executor effect
  useEffect(() => {
    if (!isRunning || activeStep < 0) return;

    if (activeStep >= commandsQueue.length) {
      // Completed all commands
      setIsRunning(false);
      setActiveStep(-1);

      // Check final state
      if (roverX === currentLevel.goalX && roverY === currentLevel.goalY) {
        const collectedAll = currentLevel.samples.every(sample => 
          samplesCollected.some(c => c.x === sample.x && c.y === sample.y)
        );

        if (collectedAll) {
          setGameStatus('SUCCESS');
          playSound('success');
          setLogs((prev) => [...prev, `[SUCCESS]: Goal Base Station reached! Target completed successfully.`]);
        } else {
          setLogs((prev) => [...prev, `[WARNING]: Goal reached, but not all crystals gathered! Mission failed.`]);
        }
      } else {
        setLogs((prev) => [...prev, `[ERROR]: Queue completed. Goal not reached. Reset and try again.`]);
      }
      return;
    }

    const timer = setTimeout(() => {
      const command = commandsQueue[activeStep];
      let nextX = roverX;
      let nextY = roverY;
      let nextDir = roverDir;

      setLogs((prev) => [...prev, `[EXECUTE]: Step ${activeStep + 1}: ${command}`]);

      if (command === 'LEFT') {
        const rot: Record<Direction, Direction> = { N: 'W', W: 'S', S: 'E', E: 'N' };
        nextDir = rot[roverDir];
        setRoverDir(nextDir);
        playSound('click');
      } else if (command === 'RIGHT') {
        const rot: Record<Direction, Direction> = { N: 'E', E: 'S', S: 'W', W: 'N' };
        nextDir = rot[roverDir];
        setRoverDir(nextDir);
        playSound('click');
      } else if (command === 'FORWARD') {
        if (roverDir === 'N') nextY -= 1;
        else if (roverDir === 'S') nextY += 1;
        else if (roverDir === 'E') nextX += 1;
        else if (roverDir === 'W') nextX -= 1;

        // Boundaries check
        if (nextX < 0 || nextX > 4 || nextY < 0 || nextY > 4) {
          setGameStatus('OUT_OF_BOUNDS');
          playSound('crash');
          setLogs((prev) => [...prev, `[CRITICAL]: Rover moved out of boundary limits at (${nextX}, ${nextY})! Crash.`]);
          setIsRunning(false);
          setActiveStep(-1);
          return;
        }

        // Obstacle check
        const hitObstacle = currentLevel.obstacles.some(obs => obs.x === nextX && obs.y === nextY);
        if (hitObstacle) {
          setGameStatus('CRASHED');
          playSound('crash');
          setLogs((prev) => [...prev, `[CRITICAL]: Obstacle collision detected at (${nextX}, ${nextY})! Engine failure.`]);
          setIsRunning(false);
          setActiveStep(-1);
          return;
        }

        // Apply movement
        setRoverX(nextX);
        setRoverY(nextY);

        // Check science samples
        const sampleMatch = currentLevel.samples.find(s => s.x === nextX && s.y === nextY);
        if (sampleMatch) {
          const alreadyCollected = samplesCollected.some(s => s.x === nextX && s.y === nextY);
          if (!alreadyCollected) {
            setSamplesCollected((prev) => [...prev, sampleMatch]);
            playSound('sample');
            setLogs((prev) => [...prev, `[SCIENCE]: Rare mineral crystal harvested at (${nextX}, ${nextY})!`]);
          }
        }
      }

      // Check live sensor sweep
      let obstacleAhead = false;
      let checkX = nextX;
      let checkY = nextY;
      if (nextDir === 'N') checkY -= 1;
      else if (nextDir === 'S') checkY += 1;
      else if (nextDir === 'E') checkX += 1;
      else if (nextDir === 'W') checkX -= 1;
      
      if (checkX >= 0 && checkX <= 4 && checkY >= 0 && checkY <= 4) {
        obstacleAhead = currentLevel.obstacles.some(obs => obs.x === checkX && obs.y === checkY);
      }
      if (obstacleAhead) {
        setLogs((prev) => [...prev, `[SENSOR]: Warning! Obstacle scanned directly ahead.`]);
      }

      setActiveStep((prev) => prev + 1);
    }, 700);

    return () => clearTimeout(timer);
  }, [isRunning, activeStep, roverX, roverY, roverDir, commandsQueue]);

  // Rotations classes for bot icon
  const dirRotation = {
    N: 'rotate-0',
    E: 'rotate-90',
    S: 'rotate-180',
    W: '-rotate-90',
  };

  return (
    <section id="playground" className="relative py-20 sm:py-24 bg-white dark:bg-sky/5 border-t border-ink/5">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Interactive Lab"
            title="Code the Rover: Live Simulation"
            description="Give your child a taste of what they will build. Design a logical program, queue the instructions, and launch the rover."
          />
        </Reveal>

        {/* Level Toggles */}
        <div className="mt-10 flex justify-center gap-2">
          {levels.map((lvl, index) => (
            <button
              key={lvl.id}
              onClick={() => {
                if (isRunning) return;
                setLevelIndex(index);
              }}
              disabled={isRunning}
              className={`px-4 py-2 text-xs font-black rounded-full border transition-all ${
                levelIndex === index
                  ? 'bg-aqua border-aqua text-ink shadow-soft'
                  : 'bg-[var(--color-bg-glass)] border-ink/10 text-muted hover:text-ink'
              } disabled:opacity-50`}
            >
              Lvl {lvl.id}: {lvl.name}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr_1fr] items-stretch">
          
          {/* Column 1: Commands Builder */}
          <article className="tech-card rounded-[2rem] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-saffron/10 text-saffron">
                  <Cpu className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-black text-ink">Instruction Queue</h3>
                  <p className="text-xs text-muted">Assemble command sequences</p>
                </div>
              </div>

              {/* Instructions Picker */}
              <div className="mt-6 grid grid-cols-3 gap-2">
                {(['FORWARD', 'LEFT', 'RIGHT'] as Command[]).map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => addCommand(cmd)}
                    disabled={isRunning || commandsQueue.length >= 10}
                    className="focus-ring flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-cream hover:bg-saffron/20 border border-ink/5 hover:border-saffron/30 transition text-ink disabled:opacity-50 disabled:pointer-events-none"
                  >
                    <Plus className="h-4 w-4" />
                    <span className="text-[10px] font-black tracking-wider">{cmd}</span>
                  </button>
                ))}
              </div>

              {/* Current Queue Display */}
              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-3 flex items-center justify-between">
                  <span>Current Program ({commandsQueue.length}/10)</span>
                  {commandsQueue.length > 0 && (
                    <button
                      onClick={clearQueue}
                      disabled={isRunning}
                      className="text-coral hover:underline flex items-center gap-1 text-[10px] font-black"
                    >
                      <Trash2 className="h-3 w-3" /> Clear
                    </button>
                  )}
                </h4>

                {commandsQueue.length === 0 ? (
                  <div className="border border-dashed border-ink/10 rounded-2xl p-6 text-center text-xs text-muted font-medium bg-sky/5">
                    Click commands above to build your program queue.
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto p-2 bg-sky/5 rounded-2xl border border-ink/5">
                    {commandsQueue.map((cmd, idx) => (
                      <div
                        key={idx}
                        className={`group relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-black transition-all ${
                          activeStep === idx
                            ? 'bg-aqua text-ink border-aqua scale-105 animate-pulse'
                            : 'bg-white text-ink border-ink/5'
                        }`}
                      >
                        <span>{cmd}</span>
                        {!isRunning && (
                          <button
                            onClick={() => removeCommand(idx)}
                            className="text-muted hover:text-coral font-bold text-[9px] scale-90"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Launch Button */}
            <div className="mt-6 pt-5 border-t border-ink/5">
              <button
                type="button"
                onClick={runSimulation}
                disabled={isRunning || commandsQueue.length === 0}
                className="focus-ring w-full min-h-12 flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-aqua text-[var(--color-bg-page)] hover:text-ink font-black shadow-card transition-all disabled:opacity-50 disabled:pointer-events-none"
              >
                <Play className="h-4 w-4 fill-current" />
                Run Mission
              </button>
              {gameStatus !== 'IDLE' && (
                <button
                  type="button"
                  onClick={resetLevel}
                  className="mt-2 w-full min-h-10 flex items-center justify-center gap-2 rounded-full border border-ink/10 hover:bg-ink/5 text-ink font-bold transition"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset Arena
                </button>
              )}
            </div>
          </article>

          {/* Column 2: Grid Arena */}
          <article className="tech-card rounded-[2rem] p-5 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-cream to-white">
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#102033_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            <div className="w-full flex justify-between items-center mb-4 z-10">
              <span className="text-xs font-bold text-ink uppercase tracking-wider">MARS ARENA 5x5</span>
              {currentLevel.samples.length > 0 && (
                <span className="text-xs font-bold text-saffron bg-saffron/10 px-2 py-0.5 rounded-full">
                  Crystals: {samplesCollected.length}/{currentLevel.samples.length}
                </span>
              )}
            </div>

            {/* 5x5 Grid Wrapper */}
            <div className="relative grid grid-cols-5 grid-rows-5 gap-1.5 w-full max-w-[280px] aspect-square bg-ink/5 border border-ink/10 p-1.5 rounded-2xl z-10 shadow-inner">
              {Array.from({ length: 25 }).map((_, idx) => {
                const x = idx % 5;
                const y = Math.floor(idx / 5);

                const isGoal = x === currentLevel.goalX && y === currentLevel.goalY;
                const isObstacle = currentLevel.obstacles.some((o) => o.x === x && o.y === y);
                const isSample = currentLevel.samples.some((s) => s.x === x && s.y === y);
                const isSampleCollected = samplesCollected.some((s) => s.x === x && s.y === y);
                const hasRover = x === roverX && y === roverY;

                return (
                  <div
                    key={idx}
                    className={`relative rounded-lg flex items-center justify-center border transition-all ${
                      hasRover
                        ? 'bg-aqua/20 border-aqua'
                        : isGoal
                        ? 'bg-saffron/10 border-saffron/40'
                        : 'bg-white dark:bg-ink/20 border-ink/5'
                    }`}
                  >
                    {/* Grid Elements */}
                    {isGoal && (
                      <span className="text-base animate-pulse" title="Goal Station" role="img" aria-label="Goal Base">
                        🚀
                      </span>
                    )}

                    {isObstacle && (
                      <span className="text-base select-none" title="Martian Rock" role="img" aria-label="Obstacle Rock">
                        🪨
                      </span>
                    )}

                    {isSample && !isSampleCollected && (
                      <span className="text-base animate-bounce" title="Energy Crystal" role="img" aria-label="Energy crystal">
                        💎
                      </span>
                    )}

                    {/* Animated Rover Node */}
                    {hasRover && (
                      <div
                        className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${dirRotation[roverDir]}`}
                      >
                        <Navigation className="h-6 w-6 fill-aqua text-aqua transform rotate-45 filter drop-shadow-[0_0_8px_rgba(32,198,183,0.8)]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Game Status Messages */}
            <div className="mt-4 z-10 min-h-[30px] flex items-center justify-center">
              {gameStatus === 'SUCCESS' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-ink bg-aqua px-3.5 py-1.5 rounded-full animate-bounce">
                  <CheckCircle className="h-4 w-4" /> Mission Success!
                </span>
              )}
              {gameStatus === 'CRASHED' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-white bg-coral px-3.5 py-1.5 rounded-full animate-shake">
                  <AlertTriangle className="h-4 w-4" /> Rover Collided!
                </span>
              )}
              {gameStatus === 'OUT_OF_BOUNDS' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-black text-white bg-coral px-3.5 py-1.5 rounded-full">
                  <AlertTriangle className="h-4 w-4" /> Out of Bounds!
                </span>
              )}
            </div>
          </article>

          {/* Column 3: Terminal Console Logs */}
          <article className="tech-card rounded-[2rem] p-6 flex flex-col justify-between bg-[#0b0f19] border-white/10 text-white font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-aqua" />
                <span className="font-bold text-aqua uppercase tracking-wider text-[10px]">Telemetry Logs</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-aqua animate-ping" />
            </div>

            <div 
              ref={consoleContainerRef}
              className="flex-1 min-h-[220px] max-h-[280px] overflow-y-auto pr-2 space-y-2.5 font-mono text-[11px] text-white/80 leading-relaxed scrollbar-thin"
            >
              {logs.map((log, index) => {
                let colorClass = 'text-white/70';
                if (log.startsWith('[CRITICAL]')) colorClass = 'text-coral font-bold';
                else if (log.startsWith('[SUCCESS]')) colorClass = 'text-aqua font-bold';
                else if (log.startsWith('[SYSTEM]')) colorClass = 'text-saffron';
                else if (log.startsWith('[SENSOR]')) colorClass = 'text-violet';
                else if (log.startsWith('[EXECUTE]')) colorClass = 'text-sky font-medium';

                return (
                  <div key={index} className={colorClass}>
                    {log}
                  </div>
                );
              })}
            </div>

            <div className="border-t border-white/10 pt-4 mt-4 flex items-center justify-between text-[10px] text-white/50">
              <span className="flex items-center gap-1.5">
                <Bot className="h-3.5 w-3.5" /> ROVER_V4.0
              </span>
              <span>LIVE FEED LINKED</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
