/**
 * validateInputs(data)
 * Validates pregnancy form inputs using exact clinical ranges provided.
 * Returns { valid: true } when everything is valid, otherwise returns
 * { valid: false, errors: { field: 'message' }, warnings?: { field: 'message' } }
 *
 * Fields expected (all are optional except as stated):
 * - age (years)               : required
 * - weight (kg)              : required
 * - sleepHours (per day)     : required
 * - bpS (systolic mmHg)      : required
 * - bpD (diastolic mmHg)     : required
 * - bloodSugar (mg/dL)       : required
 * - trimester (1 | 2 | 3)    : required
 *
 * Ranges enforced are EXACT to the user's requirements (ACOG/WHO/NICE/other):
 * See comments in code for exact thresholds.
 */

function isNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function toNumber(value) {
  if (isNumber(value)) return value;
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value);
    if (!Number.isNaN(n)) return n;
  }
  return null;
}

export default function validateInputs(data = {}) {
  const errors = {};
  const warnings = {};

  // Age
  const rawAge = toNumber(data.age);
  if (rawAge === null) {
    errors.age = 'Age is required and must be a number (years).';
  } else {
    const age = rawAge;
    if (age < 12 || age > 55) {
      errors.age = 'Age must be between 12 and 55 years.';
    } else if (age < 20 || age > 35) {
      // outside typical pregnancy age but still valid
      warnings.age = 'Age is outside the typical pregnancy age range (20–35 years). Consider discussing with your care team.';
    }
  }

  // Weight (kg)
  const rawWeight = toNumber(data.weight);
  if (rawWeight === null) {
    errors.weight = 'Weight is required and must be a number (kg).';
  } else {
    const weight = rawWeight;
    if (weight < 35 || weight > 160) {
      errors.weight = 'Weight must be between 35 and 160 kg.';
    } else if (weight < 45) {
      warnings.weight = 'Low weight (<45 kg) — associated with underweight risk in pregnancy. Please consult clinical guidance.';
    } else if (weight > 110) {
      warnings.weight = 'High weight (>110 kg) — associated with obesity risk in pregnancy. Please consult clinical guidance.';
    }
  }

  // Sleep hours (per day)
  const rawSleep = toNumber(data.sleepHours);
  if (rawSleep === null) {
    errors.sleepHours = 'Sleep hours are required and must be a number (hours/day).';
  } else {
    const sleep = rawSleep;
    if (sleep < 0 || sleep > 20) {
      errors.sleepHours = 'Sleep hours must be between 0 and 20 hours per day.';
    } else if (sleep < 4) {
      warnings.sleepHours = 'Severe sleep deprivation (<4 hours/day) — consider medical review.';
    } else if (sleep < 6) {
      warnings.sleepHours = 'Short sleep (<6 hours/day) — suboptimal sleep in pregnancy.';
    }
    // 7–9 considered normal in pregnancy; no error if outside.
  }

  // Blood pressure systolic (bpS)
  const rawBpS = toNumber(data.bpS);
  if (rawBpS === null) {
    errors.bpS = 'Systolic blood pressure is required and must be a number (mmHg).';
  } else {
    const bpS = rawBpS;
    if (bpS < 70 || bpS > 200) {
      errors.bpS = 'Systolic blood pressure must be between 70 and 200 mmHg.';
    } else if (bpS >= 160) {
      warnings.bpS = 'Severe systolic blood pressure (>=160 mmHg) — alert your care team for possible severe preeclampsia.';
    } else if (bpS >= 140) {
      warnings.bpS = 'High systolic blood pressure (>=140 mmHg) — this indicates hypertension in pregnancy.';
    }
  }

  // Blood pressure diastolic (bpD)
  const rawBpD = toNumber(data.bpD);
  if (rawBpD === null) {
    errors.bpD = 'Diastolic blood pressure is required and must be a number (mmHg).';
  } else {
    const bpD = rawBpD;
    if (bpD < 40 || bpD > 130) {
      errors.bpD = 'Diastolic blood pressure must be between 40 and 130 mmHg.';
    } else if (bpD >= 110) {
      warnings.bpD = 'Severe diastolic blood pressure (>=110 mmHg) — alert your care team for possible severe preeclampsia.';
    } else if (bpD >= 90) {
      warnings.bpD = 'High diastolic blood pressure (>=90 mmHg) — this indicates hypertension in pregnancy.';
    }
  }

  // Blood sugar (mg/dL)
  const rawSugar = toNumber(data.bloodSugar);
  if (rawSugar === null) {
    errors.bloodSugar = 'Blood sugar is required and must be a number (mg/dL).';
  } else {
    const bs = rawSugar;
    if (bs < 40 || bs > 300) {
      errors.bloodSugar = 'Blood sugar must be between 40 and 300 mg/dL.';
    } else if (bs >= 200) {
      warnings.bloodSugar = 'Severe hyperglycemia (>=200 mg/dL) — urgent clinical review may be needed.';
    } else if (bs >= 126) {
      warnings.bloodSugar = 'Blood sugar >=126 mg/dL — gestational diabetes range (GDM). Follow-up testing / clinical review recommended.';
    } else if (bs >= 96 && bs <= 125) {
      warnings.bloodSugar = 'Blood sugar suggests possible gestational diabetes (96–125 mg/dL). Follow-up testing or review recommended.';
    }
  }

  // Trimester
  const rawTrim = toNumber(data.trimester);
  if (rawTrim === null) {
    errors.trimester = 'Trimester is required and must be 1, 2, or 3.';
  } else {
    const tri = rawTrim;
    if (![1, 2, 3].includes(tri)) {
      errors.trimester = 'Trimester must be 1, 2, or 3.';
    }
  }

  // Collect results
  const hasErrors = Object.keys(errors).length > 0;
  if (hasErrors) {
    return { valid: false, errors };
  }

  // Everything within required min/max ranges. Return warnings if any, else just valid: true.
  if (Object.keys(warnings).length > 0) {
    return { valid: true, warnings };
  }

  return { valid: true };
}

/**
 * Example usage in a React form (pseudo):
 *
 * import validateInputs from '../utils/validateInputs'
 * const result = validateInputs({ age: 28, weight: 65, sleepHours: 8, bpS: 118, bpD: 74, bloodSugar: 88, trimester: 2 })
 * if (!result.valid) { showErrors(result.errors) } else if (result.warnings) { showWarnings(result.warnings) } else { proceed() }
 */
