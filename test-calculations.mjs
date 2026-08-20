import { 
  calculateAttendance, 
  calculateClassesNeeded, 
  calculateBunksAllowed, 
  calculateMilestones, 
  simulateScenario, 
  validateInputs,
  generateSmartInsights
} from './src/utils/attendanceCalculations.js';

console.log('🧪 Starting Mathematical & Edge Case Verification Tests...');

function assert(condition, message) {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  } else {
    console.log(`✅ PASSED: ${message}`);
  }
}

// Test 1: Standard 75% case (30/40 attended)
{
  const res = calculateAttendance(40, 30, 75);
  assert(res.percentage === 75, `30/40 should be 75.00%, got ${res.percentage}`);
  assert(res.isPassing === true, `75% should pass 75% threshold`);
  assert(res.classesNeeded === 0, `0 classes needed when target is met`);
  assert(res.classesCanMiss === 0, `0 safe bunks at 75% on 75% target (boundary)`);
  assert(res.status === 'warning', `75% is near minimum (warning status)`);
}

// Test 2: Consecutive classes needed calculation (30/40, target 80%)
{
  const rec = calculateClassesNeeded(40, 30, 80);
  // (30 + x) / (40 + x) >= 0.8 => 30 + x >= 32 + 0.8x => 0.2x >= 2 => x >= 10
  assert(rec.needed === 10, `Classes needed for 80% with 30/40 should be 10, got ${rec.needed}`);
  assert(rec.isImpossible === false, `80% should be possible`);
}

// Test 3: Consecutive classes needed (34/50, target 75%)
{
  const rec = calculateClassesNeeded(50, 34, 75);
  // (34 + x) / (50 + x) >= 0.75 => 34 + x >= 37.5 + 0.75x => 0.25x >= 3.5 => x >= 14
  assert(rec.needed === 14, `Classes needed for 75% with 34/50 should be 14, got ${rec.needed}`);
}

// Test 4: Bunk allowance calculation (42/50, required 75%)
{
  const bunks = calculateBunksAllowed(50, 42, 75);
  // 42 / (50 + y) >= 0.75 => 42 >= 37.5 + 0.75y => 0.75y <= 4.5 => y <= 6
  assert(bunks.allowed === 6, `Safe bunks for 42/50 with 75% target should be 6, got ${bunks.allowed}`);
}

// Test 5: Bunk allowance when below criteria (30/45 = 66.67%, target 75%)
{
  const bunks = calculateBunksAllowed(45, 30, 75);
  assert(bunks.allowed === 0, `When below requirement, allowed bunks must be 0`);
}

// Test 6: 100% Target with already missed class
{
  const rec = calculateClassesNeeded(40, 39, 100);
  assert(rec.isImpossible === true, `100% target with missed class must be flagged as impossible`);
}

// Test 7: Scenario simulation
{
  // Current: 30/40 (75%). Upcoming: 10 classes, attend 8, miss 2.
  // Future: (30 + 8) / (40 + 10) = 38 / 50 = 76.00%
  const sim = simulateScenario(40, 30, 10, 8, 75);
  assert(sim.newTotal === 50, `New total should be 50`);
  assert(sim.newAttended === 38, `New attended should be 38`);
  assert(sim.projectedPct === 76, `Projected % should be 76.00%, got ${sim.projectedPct}`);
  assert(sim.delta === 1, `Delta should be +1.00%`);
  assert(sim.isPassing === true, `76% should pass 75%`);
}

// Test 8: Input validation
{
  const val1 = validateInputs(40, 45, 0, 75);
  assert(val1.isValid === false, `Attended > Total should be invalid`);
  assert(Boolean(val1.errors.attended), `Validation error should exist for attended`);

  const val2 = validateInputs(40, 30, 10, 75);
  assert(val2.isValid === true, `Valid inputs should pass validation`);
}

// Test 9: Insights generation
{
  const insights = generateSmartInsights(50, 42, 75);
  assert(insights.length >= 3, `Should generate at least 3 smart insights`);
  assert(insights.some(i => i.id === 'standing'), `Should contain standing insight`);
}

console.log('🎉 ALL 9 TEST SUITES PASSED FLAWLESSLY!');
