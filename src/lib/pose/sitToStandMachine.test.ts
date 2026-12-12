import { describe, expect, it } from "vitest";
import {
  buildCalibratedThresholds,
  SitToStandEngine,
} from "./sitToStandMachine";

function feedFrames(
  engine: SitToStandEngine,
  frames: Array<{ angle: number | null; reliable?: boolean; t: number }>
) {
  let snapshot = engine.getSnapshot();
  for (const frame of frames) {
    snapshot = engine.update(frame.angle, frame.reliable ?? true, frame.t);
  }
  return snapshot;
}

describe("SitToStandEngine", () => {
  it("counts a valid seated -> rising -> standing -> lowering -> seated repetition", () => {
    const engine = new SitToStandEngine({ stabilityMs: 100 });
    const snap = feedFrames(engine, [
      // Start seated (~95 deg)
      { angle: 95, t: 0 },
      { angle: 96, t: 120 }, // enters SEATED
      // Begin rising (~130 deg)
      { angle: 130, t: 250 },
      { angle: 135, t: 380 }, // enters RISING
      // Reach standing (~165 deg)
      { angle: 165, t: 500 },
      { angle: 168, t: 620 }, // enters STANDING -> rep 1 counted
      // Lower back down (~135 deg)
      { angle: 135, t: 800 },
      { angle: 130, t: 920 }, // enters LOWERING
      // Return seated (~98 deg)
      { angle: 98, t: 1100 },
      { angle: 96, t: 1220 }, // enters SEATED -> armed for rep 2
    ]);

    expect(snap.repetitions).toBe(1);
    expect(snap.state).toBe("SEATED");
    expect(snap.armedForRep).toBe(true);
  });

  it("never counts repeated standing frames or jitter around the standing threshold", () => {
    const engine = new SitToStandEngine({ stabilityMs: 100 });
    // Start already standing without ever being seated
    let snap = feedFrames(engine, [
      { angle: 170, t: 0 },
      { angle: 172, t: 150 },
      { angle: 168, t: 300 },
    ]);
    expect(snap.state).toBe("WAITING_FOR_SEATED");
    expect(snap.repetitions).toBe(0);

    // Complete 1 rep, then jitter between standing and slight knee bend without returning to seated
    snap = feedFrames(engine, [
      { angle: 95, t: 500 },
      { angle: 95, t: 650 }, // SEATED
      { angle: 132, t: 800 },
      { angle: 135, t: 950 }, // RISING
      { angle: 165, t: 1100 },
      { angle: 168, t: 1250 }, // STANDING -> rep 1
      // Repeated standing frames + slight dip to 140 then back to 168
      { angle: 170, t: 1400 },
      { angle: 140, t: 1550 },
      { angle: 138, t: 1700 }, // LOWERING
      { angle: 165, t: 1850 },
      { angle: 168, t: 2000 }, // Back to STANDING without sitting -> NO duplicate count
    ]);

    expect(snap.repetitions).toBe(1);
    expect(snap.state).toBe("STANDING");
  });

  it("produces zero counts for partial movements that do not reach standing", () => {
    const engine = new SitToStandEngine({ stabilityMs: 100 });
    const snap = feedFrames(engine, [
      { angle: 95, t: 0 },
      { angle: 95, t: 120 }, // SEATED
      { angle: 135, t: 250 },
      { angle: 142, t: 380 }, // RISING (partial lift, below 155)
      { angle: 148, t: 500 },
      { angle: 100, t: 650 },
      { angle: 95, t: 780 }, // Back to SEATED
    ]);

    expect(snap.repetitions).toBe(0);
    expect(snap.state).toBe("SEATED");
  });

  it("recovers cleanly from brief pose-detection loss and resets safely after extended loss", () => {
    const engine = new SitToStandEngine({
      stabilityMs: 100,
      confidenceLossResetMs: 1000,
    });

    // Establish SEATED -> RISING, then brief 200ms confidence drop, then finish STANDING
    let snap = feedFrames(engine, [
      { angle: 95, t: 0 },
      { angle: 95, t: 120 }, // SEATED
      { angle: 130, t: 250 },
      { angle: 132, t: 380 }, // RISING
      { angle: null, reliable: false, t: 450 },
      { angle: null, reliable: false, t: 550 },
      { angle: 166, t: 650 },
      { angle: 168, t: 780 }, // STANDING -> rep 1 succeeds after brief drop
    ]);
    expect(snap.repetitions).toBe(1);
    expect(snap.lowConfidenceFrames).toBe(2);

    // Extended confidence loss (>1000ms) resets state to WAITING_FOR_SEATED while keeping completed reps
    snap = feedFrames(engine, [
      { angle: null, reliable: false, t: 900 },
      { angle: null, reliable: false, t: 2100 },
    ]);
    expect(snap.state).toBe("WAITING_FOR_SEATED");
    expect(snap.repetitions).toBe(1);
  });

  it("builds valid monotonic calibrated thresholds with hysteresis", () => {
    const calibrated = buildCalibratedThresholds(92, 168);
    expect(calibrated.seatedKneeMaxDeg).toBeLessThan(calibrated.risingStartDeg);
    expect(calibrated.risingStartDeg).toBeLessThan(calibrated.loweringStartDeg);
    expect(calibrated.loweringStartDeg).toBeLessThan(calibrated.standingKneeMinDeg);
  });
});
