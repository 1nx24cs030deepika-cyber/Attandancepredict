/**
 * Attendance Calculation Utility Module for AttendIQ
 * Pure mathematical functions handling all edge cases, bunk allowances, 
 * recovery targets, scenario projections, and insights.
 */

/**
 * Validates raw user inputs and returns clean numbers and validation errors
 */
export function validateInputs(total, attended, missed, required = 75) {
  const errors = {};
  const t = Number(total);
  const a = Number(attended);
  const m = Number(missed);
  const r = Number(required);

  if (isNaN(t) || t < 0) {
    errors.total = "Total classes must be a non-negative number";
  } else if (!Number.isInteger(t)) {
    errors.total = "Total classes must be an integer";
  }

  if (isNaN(a) || a < 0) {
    errors.attended = "Attended classes must be a non-negative number";
  } else if (!Number.isInteger(a)) {
    errors.attended = "Attended classes must be an integer";
  }

  if (isNaN(m) || m < 0) {
    errors.missed = "Missed classes must be a non-negative number";
  }

  if (isNaN(r) || r <= 0 || r > 100) {
    errors.required = "Required attendance must be between 1% and 100%";
  }

  if (t > 0 && a > t) {
    errors.attended = "Classes attended cannot exceed total classes conducted";
  }

  if (t > 0 && m > t) {
    errors.missed = "Classes missed cannot exceed total classes conducted";
  }

  if (t > 0 && (a + m) !== t && !isNaN(a) && !isNaN(m) && !isNaN(t)) {
    errors.sum = `Attended (${a}) + Missed (${m}) should equal Total (${t})`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    values: {
      total: isNaN(t) ? 0 : Math.max(0, Math.floor(t)),
      attended: isNaN(a) ? 0 : Math.max(0, Math.floor(a)),
      missed: isNaN(m) ? 0 : Math.max(0, Math.floor(m)),
      required: isNaN(r) ? 75 : Math.min(100, Math.max(1, r)),
    }
  };
}

/**
 * Calculates primary attendance metrics
 */
export function calculateAttendance(total, attended, required = 75) {
  const t = Math.max(0, Math.floor(Number(total) || 0));
  const a = Math.max(0, Math.min(t, Math.floor(Number(attended) || 0)));
  const m = Math.max(0, t - a);
  const r = Math.min(100, Math.max(1, Number(required) || 75));

  if (t === 0) {
    return {
      total: 0,
      attended: 0,
      missed: 0,
      percentage: 0,
      required: r,
      isPassing: false,
      difference: -r,
      status: 'neutral',
      statusLabel: 'No Classes Yet',
      classesNeeded: 0,
      classesCanMiss: 0,
      isImpossible: false,
    };
  }

  const percentage = Number(((a / t) * 100).toFixed(2));
  const difference = Number((percentage - r).toFixed(2));
  const isPassing = percentage >= r;

  // Determine visual status
  let status = 'safe';
  let statusLabel = 'Safe & Meeting Criteria';
  let statusDescription = `You are comfortably ${Math.abs(difference).toFixed(1)}% above the required ${r}% threshold.`;

  if (percentage < r) {
    status = 'critical';
    statusLabel = 'Below Requirement';
    statusDescription = `You are currently ${Math.abs(difference).toFixed(1)}% below the required ${r}% attendance. Immediate recovery is recommended.`;
  } else if (percentage < r + 5) {
    status = 'warning';
    statusLabel = 'Warning - Near Minimum';
    statusDescription = `You are meeting the ${r}% requirement, but only by a tight margin of +${difference.toFixed(1)}%. Avoid unnecessary absences.`;
  }

  // Calculate consecutive classes needed to reach target percentage
  const recovery = calculateClassesNeeded(t, a, r);

  // Calculate safe bunks allowed
  const bunks = calculateBunksAllowed(t, a, r);

  return {
    total: t,
    attended: a,
    missed: m,
    percentage,
    required: r,
    isPassing,
    difference,
    status,
    statusLabel,
    statusDescription,
    classesNeeded: recovery.needed,
    isImpossible: recovery.isImpossible,
    recoveryMessage: recovery.message,
    classesCanMiss: bunks.allowed,
    bunkMessage: bunks.message,
  };
}

/**
 * Calculates consecutive classes needed without missing to reach target percentage
 * Formula: x = ceil((R * T - 100 * A) / (100 - R))
 */
export function calculateClassesNeeded(total, attended, targetPercentage) {
  const t = Number(total) || 0;
  const a = Number(attended) || 0;
  const r = Number(targetPercentage) || 75;

  if (t === 0) {
    return { needed: 0, isImpossible: false, message: "Add classes conducted to calculate target." };
  }

  const currentPct = (a / t) * 100;
  if (currentPct >= r) {
    return {
      needed: 0,
      isImpossible: false,
      message: `You have already achieved the ${r}% target! No extra classes needed.`
    };
  }

  if (r >= 100) {
    if (a < t) {
      return {
        needed: Infinity,
        isImpossible: true,
        message: `100% attendance is mathematically impossible because ${t - a} class(es) have already been missed.`
      };
    }
    return { needed: 0, isImpossible: false, message: "You have 100% attendance!" };
  }

  // Numerator: (r * t - 100 * a)
  // Denominator: (100 - r)
  const numerator = (r * t) - (100 * a);
  const denominator = 100 - r;
  const rawNeeded = numerator / denominator;
  const needed = Math.max(0, Math.ceil(rawNeeded));

  return {
    needed,
    isImpossible: false,
    message: `You need to attend ${needed} more consecutive ${needed === 1 ? 'class' : 'classes'} without missing to reach ${r}%.`
  };
}

/**
 * Calculates how many upcoming classes a student can safely miss while remaining >= required %
 * Formula: y = floor((100 * A - R * T) / R)
 */
export function calculateBunksAllowed(total, attended, requiredPercentage) {
  const t = Number(total) || 0;
  const a = Number(attended) || 0;
  const r = Number(requiredPercentage) || 75;

  if (t === 0 || r <= 0) {
    return { allowed: 0, message: "Enter classes conducted to calculate safe bunks." };
  }

  const currentPct = (a / t) * 100;
  if (currentPct < r) {
    return {
      allowed: 0,
      message: `Your current attendance is below ${r}%. You cannot afford to miss any classes right now.`
    };
  }

  // Numerator: (100 * a - r * t)
  // Denominator: r
  const numerator = (100 * a) - (r * t);
  const allowed = Math.max(0, Math.floor(numerator / r));

  return {
    allowed,
    message: allowed === 0
      ? `You are right at the boundary! Missing even 1 class will drop you below ${r}%.`
      : `You can afford to miss ${allowed} upcoming ${allowed === 1 ? 'class' : 'classes'} and still stay at or above ${r}%.`
  };
}

/**
 * Calculates milestone requirements for standard percentages (75%, 80%, 85%, 90%)
 */
export function calculateMilestones(total, attended) {
  const milestones = [75, 80, 85, 90];
  const t = Number(total) || 0;
  const a = Number(attended) || 0;

  return milestones.map(target => {
    const recovery = calculateClassesNeeded(t, a, target);
    const bunks = calculateBunksAllowed(t, a, target);
    const currentPct = t > 0 ? (a / t) * 100 : 0;
    const isMet = currentPct >= target;

    return {
      target,
      isMet,
      classesNeeded: recovery.needed,
      isImpossible: recovery.isImpossible,
      classesCanMiss: bunks.allowed,
    };
  });
}

/**
 * Simulates future attendance scenario
 */
export function simulateScenario(currentTotal, currentAttended, upcomingTotal, upcomingAttend, required = 75) {
  const t = Number(currentTotal) || 0;
  const a = Number(currentAttended) || 0;
  const uT = Number(upcomingTotal) || 0;
  const uA = Math.min(uT, Math.max(0, Number(upcomingAttend) || 0));
  const uM = Math.max(0, uT - uA);
  const r = Number(required) || 75;

  const newTotal = t + uT;
  const newAttended = a + uA;
  const newMissed = (t - a) + uM;

  const currentPct = t > 0 ? Number(((a / t) * 100).toFixed(2)) : 0;
  const projectedPct = newTotal > 0 ? Number(((newAttended / newTotal) * 100).toFixed(2)) : 0;
  const delta = Number((projectedPct - currentPct).toFixed(2));
  const isPassing = projectedPct >= r;

  let trajectory = 'neutral';
  if (delta > 0) trajectory = 'improving';
  else if (delta < 0) trajectory = 'declining';

  return {
    newTotal,
    newAttended,
    newMissed,
    currentPct,
    projectedPct,
    delta,
    trajectory,
    isPassing,
    differenceFromTarget: Number((projectedPct - r).toFixed(2)),
  };
}

/**
 * Generates dynamic smart insights based on current calculations
 */
export function generateSmartInsights(total, attended, required = 75) {
  const t = Number(total) || 0;
  const a = Number(attended) || 0;
  const r = Number(required) || 75;

  if (t === 0) {
    return [
      {
        id: 'start',
        type: 'info',
        title: 'Ready to Calculate',
        text: 'Enter your attended and total conducted classes above to receive automated insights and predictions.'
      }
    ];
  }

  const currentPct = (a / t) * 100;
  const recovery = calculateClassesNeeded(t, a, r);
  const bunks = calculateBunksAllowed(t, a, r);
  const nextTarget = [75, 80, 85, 90].find(p => p > currentPct && p !== r);

  const insights = [];

  // Insight 1: Current standing
  if (currentPct >= r) {
    insights.push({
      id: 'standing',
      type: 'success',
      title: 'Healthy Margin',
      text: `Your attendance is ${(currentPct - r).toFixed(1)}% above the mandatory ${r}% threshold.`
    });
  } else {
    insights.push({
      id: 'standing',
      type: 'critical',
      title: 'Action Required',
      text: `You are ${(r - currentPct).toFixed(1)}% below the minimum requirement. Every upcoming class counts towards recovery.`
    });
  }

  // Insight 2: Bunk / Recovery recommendation
  if (currentPct >= r) {
    if (bunks.allowed > 0) {
      insights.push({
        id: 'bunks',
        type: 'info',
        title: 'Bunk Allowance',
        text: `You have a safe cushion of ${bunks.allowed} ${bunks.allowed === 1 ? 'class' : 'classes'} that you can miss without dropping below ${r}%.`
      });
    } else {
      insights.push({
        id: 'bunks',
        type: 'warning',
        title: 'Zero Bunk Buffer',
        text: `You are exactly at the borderline. Missing even a single class will push you below ${r}%.`
      });
    }
  } else {
    if (!recovery.isImpossible) {
      insights.push({
        id: 'recovery',
        type: 'warning',
        title: 'Recovery Roadmap',
        text: `To get back in the safe zone (${r}%), maintain a consecutive attendance streak of ${recovery.needed} ${recovery.needed === 1 ? 'class' : 'classes'}.`
      });
    }
  }

  // Insight 3: Future milestone projection
  if (nextTarget) {
    const nextRec = calculateClassesNeeded(t, a, nextTarget);
    if (!nextRec.isImpossible) {
      insights.push({
        id: 'milestone',
        type: 'info',
        title: `Targeting ${nextTarget}% Milestone`,
        text: `Attending the next ${nextRec.needed} consecutive classes will boost your standing to ${nextTarget}%.`
      });
    }
  }

  // Insight 4: 90% attendance forecast if next 10 classes are attended
  const tenClassSim = simulateScenario(t, a, 10, 9, r);
  insights.push({
    id: 'forecast',
    type: 'accent',
    title: '90% Consistency Forecast',
    text: `If you attend 9 out of your next 10 upcoming classes, your projected attendance will become ${tenClassSim.projectedPct}%.`
  });

  return insights;
}
