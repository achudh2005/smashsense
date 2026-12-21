import React, { useState } from 'react';
import {
  X,
  Wrench,
  HeartPulse,
  TrendingUp,
  Users,
  Scale,
  Compass,
  Brain,
} from 'lucide-react';
import { predictStringTension } from '../gear/stringTensionPredictor';
import { recommendShuttleSpeed } from '../gear/shuttleSpeedSelector';
import { calculateBadmintonCalories } from '../fitness/calorieCalculator';
import { estimateHydrationPlan } from '../fitness/hydrationCalculator';
import { calculateEloUpdate } from '../analytics/eloRating';
import { splitSessionCosts } from '../club/costSplitter';
import { getServiceCourtSide } from '../officiating/servicePositionHelper';
import { resolveLetScenario, DisputeScenario } from '../officiating/letDecisionHelper';
import { evaluateCourtLighting } from '../venue/lightingEvaluator';
import { calculateCameraPlacement } from '../venue/cameraPlacement';
import { getBreathingConfig } from '../mental/breathingTimer';
import { haptics } from '../utils/haptics';

interface ProToolkitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ToolkitTab = 'gear' | 'fitness' | 'elo' | 'club' | 'rules' | 'venue' | 'mental';

export const ProToolkitModal: React.FC<ProToolkitModalProps> = ({ isOpen, onClose }) => {
  const [tab, setTab] = useState<ToolkitTab>('gear');

  // Gear state
  const [initialTension, setInitialTension] = useState(27);
  const [hoursPlayed, setHoursPlayed] = useState(12);
  const [hallTemp, setHallTemp] = useState(24);

  // Fitness state
  const [weightKg, setWeightKg] = useState(70);
  const [durationMin, setDurationMin] = useState(60);

  // Elo state
  const [ratingA, setRatingA] = useState(1500);
  const [ratingB, setRatingB] = useState(1550);

  // Club state
  const [courtFee, setCourtFee] = useState(24);
  const [shuttleFee, setShuttleFee] = useState(12);
  const [playerCount, setPlayerCount] = useState(4);

  // Rules state
  const [scoreForBox, setScoreForBox] = useState(11);
  const [dispute, setDispute] = useState<DisputeScenario>('serve-hits-net-and-goes-over');

  // Venue state
  const [lux, setLux] = useState(600);
  const [fovDeg, setFovDeg] = useState(82);

  if (!isOpen) return null;

  const tensionRes = predictStringTension({
    initialTensionLbs: initialTension,
    daysSinceStrung: Math.round(hoursPlayed * 1.5),
    hoursPlayed,
    category: 'repulsion',
  });
  const shuttleRes = recommendShuttleSpeed({ temperatureC: hallTemp });
  const calRes = calculateBadmintonCalories({
    weightKg,
    durationMinutes: durationMin,
    intensity: 'competitive',
  });
  const hydRes = estimateHydrationPlan({
    weightKg,
    durationMinutes: durationMin,
    ambientTempC: hallTemp,
  });
  const eloRes = calculateEloUpdate(ratingA, ratingB, 1, 32);
  const splitRes = splitSessionCosts({
    courtRentalFee: courtFee,
    shuttleCost: shuttleFee,
    players: Array.from({ length: Math.max(1, playerCount) }, (_, i) => ({
      name: `P${i + 1}`,
      minutesPlayed: durationMin,
    })),
    mode: 'equal',
  });
  const boxRes = getServiceCourtSide(scoreForBox);
  const letRes = resolveLetScenario(dispute);
  const lightRes = evaluateCourtLighting(lux);
  const camRes = calculateCameraPlacement(fovDeg);
  const breathRes = getBreathingConfig('box-4444');

  const tabs: Array<{ id: ToolkitTab; label: string; icon: React.ReactNode }> = [
    { id: 'gear', label: 'Gear', icon: <Wrench size={14} /> },
    { id: 'fitness', label: 'Fitness', icon: <HeartPulse size={14} /> },
    { id: 'elo', label: 'Elo', icon: <TrendingUp size={14} /> },
    { id: 'club', label: 'Club', icon: <Users size={14} /> },
    { id: 'rules', label: 'Rules', icon: <Scale size={14} /> },
    { id: 'venue', label: 'Venue', icon: <Compass size={14} /> },
    { id: 'mental', label: 'Mental', icon: <Brain size={14} /> },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-0 sm:p-4">
      <div className="w-full max-w-lg max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#111216]/95 border border-white/10 text-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="text-base font-semibold tracking-tight">Pro Toolkit</h2>
            <p className="text-xs text-white/55">100% offline calculators for players &amp; clubs</p>
          </div>
          <button
            onClick={() => {
              haptics.light();
              onClose();
            }}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
            aria-label="Close Pro Toolkit"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto px-4 py-3 border-b border-white/10 no-scrollbar">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                haptics.selection();
                setTab(t.id);
              }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                tab === t.id
                  ? 'bg-[#0A84FF] text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-y-auto space-y-4 text-sm">
          {tab === 'gear' && (
            <>
              <div className="grid grid-cols-3 gap-2">
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Tension (lbs)
                  <input
                    type="number"
                    value={initialTension}
                    onChange={(e) => setInitialTension(Number(e.target.value) || 20)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Hours Used
                  <input
                    type="number"
                    value={hoursPlayed}
                    onChange={(e) => setHoursPlayed(Number(e.target.value) || 0)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Hall °C
                  <input
                    type="number"
                    value={hallTemp}
                    onChange={(e) => setHallTemp(Number(e.target.value) || 20)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
              </div>
              <div className="rounded-2xl bg-white/5 p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-white/60">Est. Effective Tension</span>
                  <span className="font-semibold tabular-nums">
                    {tensionRes.estimatedTensionLbs} lbs ({tensionRes.estimatedTensionKg} kg)
                  </span>
                </div>
                <p className="text-xs text-white/60">{tensionRes.recommendation}</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4 space-y-1">
                <div className="flex justify-between">
                  <span className="text-white/60">Recommended Shuttle</span>
                  <span className="font-semibold tabular-nums">
                    Speed {shuttleRes.speedCode} ({shuttleRes.label})
                  </span>
                </div>
                <p className="text-xs text-white/60">{shuttleRes.flightNotes}</p>
              </div>
            </>
          )}

          {tab === 'fitness' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Weight (kg)
                  <input
                    type="number"
                    value={weightKg}
                    onChange={(e) => setWeightKg(Number(e.target.value) || 60)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Match Duration (min)
                  <input
                    type="number"
                    value={durationMin}
                    onChange={(e) => setDurationMin(Number(e.target.value) || 30)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="text-xs text-white/60">Energy Burn</div>
                  <div className="text-xl font-bold tabular-nums">{calRes.totalKcal} kcal</div>
                  <div className="text-xs text-white/50">{calRes.kcalPerHour} kcal/hr</div>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <div className="text-xs text-white/60">Fluid Target</div>
                  <div className="text-xl font-bold tabular-nums">{hydRes.totalFluidTargetMl} mL</div>
                  <div className="text-xs text-white/50">{hydRes.sipEvery15MinMl} mL / 15m</div>
                </div>
              </div>
            </>
          )}

          {tab === 'elo' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Your Elo
                  <input
                    type="number"
                    value={ratingA}
                    onChange={(e) => setRatingA(Number(e.target.value) || 1200)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Opponent Elo
                  <input
                    type="number"
                    value={ratingB}
                    onChange={(e) => setRatingB(Number(e.target.value) || 1200)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
              </div>
              <div className="rounded-2xl bg-white/5 p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-white/60">Expected Win %</span>
                  <span className="font-semibold tabular-nums">{Math.round(eloRes.expectedWinA * 100)}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">If You Win</span>
                  <span className="font-semibold text-emerald-400 tabular-nums">
                    {eloRes.newRatingA} (+{eloRes.deltaA})
                  </span>
                </div>
              </div>
            </>
          )}

          {tab === 'club' && (
            <>
              <div className="grid grid-cols-3 gap-2">
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Court Fee
                  <input
                    type="number"
                    value={courtFee}
                    onChange={(e) => setCourtFee(Number(e.target.value) || 0)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Shuttles
                  <input
                    type="number"
                    value={shuttleFee}
                    onChange={(e) => setShuttleFee(Number(e.target.value) || 0)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Players
                  <input
                    type="number"
                    min={1}
                    value={playerCount}
                    onChange={(e) => setPlayerCount(Math.max(1, Number(e.target.value) || 1))}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
              </div>
              <div className="rounded-2xl bg-white/5 p-4 flex justify-between items-center">
                <div>
                  <div className="text-xs text-white/60">Total: {splitRes.totalCost.toFixed(2)}</div>
                  <div className="text-sm font-medium">Per Player Split</div>
                </div>
                <div className="text-2xl font-bold text-[#0A84FF] tabular-nums">
                  {(splitRes.shares[0]?.amount ?? 0).toFixed(2)}
                </div>
              </div>
            </>
          )}

          {tab === 'rules' && (
            <>
              <div className="space-y-2">
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Server Score (Check Box)
                  <input
                    type="number"
                    min={0}
                    max={30}
                    value={scoreForBox}
                    onChange={(e) => setScoreForBox(Number(e.target.value) || 0)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
                <div className="rounded-2xl bg-white/5 p-3 text-xs text-white/85">{boxRes.cue}</div>
              </div>
              <div className="space-y-2">
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Dispute Scenario
                  <select
                    value={dispute}
                    onChange={(e) => setDispute(e.target.value as DisputeScenario)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white"
                  >
                    <option value="serve-hits-net-and-goes-over">Serve clips net &amp; goes over</option>
                    <option value="shuttle-stuck-in-net-top">Shuttle caught on net top</option>
                    <option value="shuttle-disintegrates-mid-rally">Shuttle breaks mid-rally</option>
                    <option value="outside-distraction">Stray shuttle / distraction</option>
                    <option value="receiver-not-ready">Receiver not ready</option>
                    <option value="unsighted-line-call">Unsighted line call</option>
                  </select>
                </label>
                <div className="rounded-2xl bg-white/5 p-3 space-y-1">
                  <div className="font-semibold text-[#0A84FF]">
                    {letRes.decision} • {letRes.ruleRef}
                  </div>
                  <p className="text-xs text-white/75">{letRes.explanation}</p>
                </div>
              </div>
            </>
          )}

          {tab === 'venue' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Hall Light (Lux)
                  <input
                    type="number"
                    value={lux}
                    onChange={(e) => setLux(Number(e.target.value) || 0)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs text-white/60">
                  Camera FOV (°)
                  <input
                    type="number"
                    value={fovDeg}
                    onChange={(e) => setFovDeg(Number(e.target.value) || 70)}
                    className="rounded-lg bg-white/10 px-2.5 py-2 text-white tabular-nums"
                  />
                </label>
              </div>
              <div className="rounded-2xl bg-white/5 p-4 space-y-1">
                <div className="font-semibold capitalize">{lightRes.grade} Lighting</div>
                <p className="text-xs text-white/65">{lightRes.note}</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4 space-y-1">
                <div className="font-semibold tabular-nums">
                  Min Distance: {camRes.minDistanceBehindBaselineMeters} m behind baseline
                </div>
                <p className="text-xs text-white/65">Recommended tripod height: {camRes.recommendedHeightMeters} m</p>
              </div>
            </>
          )}

          {tab === 'mental' && (
            <div className="space-y-3">
              <div className="rounded-2xl bg-white/5 p-4 space-y-2">
                <div className="font-semibold">60s Interval Box Breathing (4-4-4-4)</div>
                <p className="text-xs text-white/70">
                  Complete {breathRes.cyclesIn60s} calm cycles ({breathRes.cycleSeconds}s each) during your mid-game break.
                </p>
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {breathRes.phases.map((p, idx) => (
                    <div key={idx} className="rounded-xl bg-white/10 py-2 text-center">
                      <div className="text-xs text-white/60">{p.label}</div>
                      <div className="font-bold tabular-nums">{p.seconds}s</div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-white/55">
                Tip: Pair with SmashSense voice alerts and haptics on your iQOO Neo 10 for hands-free court focus.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
