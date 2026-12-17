const STORAGE_KEY = 'fieldnote-tracker-v1';
const CONFIG_KEY = 'fieldnote-firebase-config-v1';
const localISO = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const todayISO = () => localISO();
const defaultProfile = { weight: 70, height: 170, age: 30, sex: 'female', activity: 1.375, goal: 'maintain', targetCalories: null, targetProtein: null, targetCarbs: null, targetFat: null };
const foodCatalog = [
  { name: 'Oatmeal, cooked', serving: '1 cup', calories: 154, protein: 6, carbs: 27, fat: 3 },
  { name: 'Greek yogurt, plain', serving: '170 g', calories: 100, protein: 17, carbs: 6, fat: 0 },
  { name: 'Eggs, whole', serving: '2 large', calories: 144, protein: 13, carbs: 1, fat: 10 },
  { name: 'Banana', serving: '1 medium', calories: 105, protein: 1, carbs: 27, fat: 0 },
  { name: 'Apple', serving: '1 medium', calories: 95, protein: 0, carbs: 25, fat: 0 },
  { name: 'Avocado toast', serving: '1 slice', calories: 250, protein: 7, carbs: 28, fat: 13 },
  { name: 'Chicken breast, cooked', serving: '150 g', calories: 248, protein: 46, carbs: 0, fat: 5 },
  { name: 'Salmon, cooked', serving: '150 g', calories: 310, protein: 33, carbs: 0, fat: 19 },
  { name: 'Brown rice, cooked', serving: '1 cup', calories: 216, protein: 5, carbs: 45, fat: 2 },
  { name: 'White rice, cooked', serving: '1 cup', calories: 205, protein: 4, carbs: 45, fat: 0 },
  { name: 'Quinoa, cooked', serving: '1 cup', calories: 222, protein: 8, carbs: 39, fat: 4 },
  { name: 'Lentils, cooked', serving: '1 cup', calories: 230, protein: 18, carbs: 40, fat: 1 },
  { name: 'Tofu, firm', serving: '150 g', calories: 216, protein: 23, carbs: 5, fat: 13 },
  { name: 'Mixed salad greens', serving: '2 cups', calories: 30, protein: 2, carbs: 6, fat: 0 },
  { name: 'Broccoli, cooked', serving: '1 cup', calories: 55, protein: 4, carbs: 11, fat: 1 },
  { name: 'Sweet potato, baked', serving: '1 medium', calories: 112, protein: 2, carbs: 26, fat: 0 },
  { name: 'Whole wheat bread', serving: '2 slices', calories: 200, protein: 8, carbs: 36, fat: 3 },
  { name: 'Peanut butter', serving: '1 tbsp', calories: 94, protein: 4, carbs: 3, fat: 8 },
  { name: 'Almonds', serving: '28 g', calories: 164, protein: 6, carbs: 6, fat: 14 },
  { name: 'Whey protein shake', serving: '1 scoop with water', calories: 120, protein: 24, carbs: 3, fat: 2 },
  { name: 'Pasta, cooked', serving: '1 cup', calories: 220, protein: 8, carbs: 43, fat: 1 },
  { name: 'Ground beef, lean cooked', serving: '150 g', calories: 326, protein: 39, carbs: 0, fat: 18 },
  { name: 'Whole milk', serving: '1 cup', calories: 149, protein: 8, carbs: 12, fat: 8 },
  { name: 'Cottage cheese', serving: '1/2 cup', calories: 110, protein: 13, carbs: 5, fat: 5 },
  { name: 'Orange', serving: '1 medium', calories: 62, protein: 1, carbs: 15, fat: 0 },
  { name: 'Dark chocolate', serving: '20 g', calories: 120, protein: 2, carbs: 9, fat: 9 },
  { name: 'Olive oil', serving: '1 tbsp', calories: 119, protein: 0, carbs: 0, fat: 14 },
  { name: 'Black beans, cooked', serving: '1 cup', calories: 227, protein: 15, carbs: 41, fat: 1 },
  { name: 'Shrimp, cooked', serving: '150 g', calories: 149, protein: 36, carbs: 0, fat: 1 },
  { name: 'Cheddar cheese', serving: '28 g', calories: 114, protein: 7, carbs: 0, fat: 9 }
];
const gymGroups = {
  Chest: ['Flat Barbell Bench Press', 'Incline Barbell Bench Press', 'Decline Barbell Bench Press', 'Flat Dumbbell Bench Press', 'Incline Dumbbell Bench Press', 'Decline Dumbbell Bench Press', 'Push-Ups (Standard)', 'Push-Ups (Incline)', 'Push-Ups (Decline)', 'Push-Ups (Diamond)', 'Dumbbell Flys', 'Pec-Deck Machine Flys', 'Cable Crossovers', 'Dumbbell Pullovers', 'Chest Dips'],
  Back: ['Conventional Deadlift', 'Sumo Deadlift', 'Rack Pulls', 'Wide-Grip Lat Pulldown', 'Close-Grip Lat Pulldown', 'Reverse-Grip Lat Pulldown', 'Pull-Ups', 'Chin-Ups', 'Bent-Over Barbell Rows', 'T-Bar Rows', 'Single-Arm Dumbbell Rows', 'Seated Cable Rows', 'Straight-Arm Cable Pulldowns', 'Hyperextensions (Back Extensions)', 'Barbell Shrugs', 'Dumbbell Shrugs'],
  Shoulders: ['Barbell Overhead Press (Military Press)', 'Dumbbell Shoulder Press', 'Arnold Press', 'Dumbbell Lateral Raises', 'Cable Lateral Raises', 'Dumbbell Front Raises', 'Plate Front Raises', 'Reverse Pec-Deck Flys', 'Bent-Over Rear Delt Dumbbell Flys', 'Cable Face Pulls', 'Upright Rows'],
  Biceps: ['Straight-Bar Bicep Curls', 'EZ-Bar Bicep Curls', 'Dumbbell Bicep Curls', 'Hammer Curls', 'Preacher Curls', 'Concentration Curls', 'Cable Bicep Curls'],
  Triceps: ['Cable Rope Pushdowns', 'Straight-Bar Cable Pushdowns', 'Skull Crushers (Lying Tricep Extensions)', 'Overhead Dumbbell Extensions', 'Overhead Cable Extensions', 'Close-Grip Bench Press', 'Bench Dips', 'Parallel Bar Tricep Dips'],
  Forearms: ['Wrist Curls', 'Reverse Wrist Curls', "Farmer's Walks"],
  Quadriceps: ['Barbell Back Squats', 'Barbell Front Squats', 'Goblet Squats', 'Leg Press', 'Hack Squats', 'Walking Lunges', 'Bulgarian Split Squats', 'Leg Extensions'],
  'Hamstrings & Glutes': ['Romanian Deadlifts (RDLs)', 'Lying Leg Curls', 'Seated Leg Curls', 'Barbell Hip Thrusts', 'Glute Bridges', 'Cable Glute Kickbacks'],
  Calves: ['Standing Calf Raises', 'Seated Calf Raises', 'Leg-Press Calf Pushes'],
  'Core & Abs': ['Floor Crunches', 'Cable Crunches', 'Hanging Knee Raises', 'Hanging Leg Raises', 'Reverse Crunches', 'Planks', 'Side Planks', 'Russian Twists', 'Bicycle Crunches', 'Ab-Wheel Rollouts']
};

let state = loadState();
let selectedDate = todayISO();
let pendingPhoto = '';
let exerciseMode = 'gym';
let firebaseModules;
let firebaseApp;
let firebaseAuth;
let firebaseConfigKey;
let toastTimer;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { profile: { ...defaultProfile, ...(saved?.profile || {}) }, profileUpdatedAt: saved?.profileUpdatedAt || null, days: saved?.days || {} };
  } catch { return { profile: { ...defaultProfile }, profileUpdatedAt: null, days: {} }; }
}
function saveState() {
  if (state.days[selectedDate]) state.days[selectedDate].updatedAt = new Date().toISOString();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch { showToast('Device storage is full. Remove some meal photos or export a backup.'); return; }
  scheduleSync();
}
function dayData(date = selectedDate) {
  if (!state.days[date]) state.days[date] = { meals: [], exercises: [], water: 0 };
  return state.days[date];
}
function profileTargets(profile = state.profile) {
  const bmr = 10 * Number(profile.weight) + 6.25 * Number(profile.height) - 5 * Number(profile.age) + (profile.sex === 'male' ? 5 : -161);
  const maintenance = Math.round(bmr * Number(profile.activity));
  const formulaCalories = Math.max(1200, maintenance + (profile.goal === 'lose' ? -400 : profile.goal === 'gain' ? 300 : 0));
  const formulaProtein = Math.round(Number(profile.weight) * (profile.goal === 'gain' ? 1.8 : 1.6));
  const formulaFat = Math.round(Number(profile.weight) * 0.8);
  const target = (key, formulaValue) => profile[key] === '' || profile[key] == null || !Number.isFinite(Number(profile[key])) ? formulaValue : Number(profile[key]);
  const calories = target('targetCalories', formulaCalories);
  const protein = target('targetProtein', formulaProtein);
  const fat = target('targetFat', formulaFat);
  const carbs = target('targetCarbs', Math.max(0, Math.round((calories - protein * 4 - fat * 9) / 4)));
  return { calories, protein, fat, carbs };
}
function totals(day = dayData()) {
  return {
    calories: day.meals.reduce((sum, meal) => sum + Number(meal.calories || 0), 0),
    protein: day.meals.reduce((sum, meal) => sum + Number(meal.protein || 0), 0),
    carbs: day.meals.reduce((sum, meal) => sum + Number(meal.carbs || 0), 0),
    fat: day.meals.reduce((sum, meal) => sum + Number(meal.fat || 0), 0),
    burned: day.exercises.reduce((sum, item) => sum + Number(item.calories || 0), 0)
  };
}
function safeText(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
function formatNumber(value) { return Math.round(Number(value) || 0).toLocaleString(); }
function dateLabel(date, options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(undefined, options);
}
function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function render() {
  const day = dayData();
  const target = profileTargets({ ...state.profile, ...(day.targets || {}) });
  const sum = totals(day);
  const remaining = target.calories - sum.calories + sum.burned;
  document.querySelector('#current-date').textContent = selectedDate === todayISO() ? 'Today, ' + dateLabel(selectedDate, { month: 'short', day: 'numeric' }) : dateLabel(selectedDate, { month: 'short', day: 'numeric' });
  document.querySelector('#greeting').textContent = new Date(`${selectedDate}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long' }).toUpperCase() + ' · YOUR DAILY CHECK-IN';
  document.querySelector('#calories-remaining').textContent = formatNumber(remaining);
  document.querySelector('#calories-eaten').innerHTML = `${formatNumber(sum.calories)} <small>kcal</small>`;
  document.querySelector('#calories-burned').innerHTML = `${formatNumber(sum.burned)} <small>kcal</small>`;
  document.querySelector('#calories-target').innerHTML = `${formatNumber(target.calories)} <small>kcal</small>`;
  const ringProgress = Math.max(0, Math.min(1, (sum.calories - sum.burned) / target.calories));
  document.querySelector('#calorie-ring').style.background = `conic-gradient(var(--lime) ${ringProgress * 360}deg, #343a31 ${ringProgress * 360}deg 360deg)`;
  document.querySelector('#balance-message').textContent = sum.calories === 0 ? 'A fresh page. Start with your first meal.' : remaining >= 0 ? `${formatNumber(remaining)} kcal left in your daily budget.` : `${formatNumber(Math.abs(remaining))} kcal above your target so far.`;
  const macroConfig = [['Protein', 'protein', target.protein, 'var(--lime)'], ['Carbs', 'carbs', target.carbs, 'var(--orange)'], ['Fat', 'fat', target.fat, 'var(--blue)']];
  document.querySelector('#macro-list').innerHTML = macroConfig.map(([label, key, goal, color]) => {
    const actual = Math.round(sum[key]);
    const progress = goal ? Math.min(100, actual / goal * 100) : 0;
    return `<div class="macro-row"><span class="macro-name">${label}</span><div class="macro-progress"><span style="width:${progress}%;background:${color}"></span></div><span class="macro-amount">${actual}<small> / ${goal} g</small></span></div>`;
  }).join('');
  renderMeals(day);
  renderExercises(day);
  renderWater(day);
  renderAdvice(day, target, sum, remaining);
  if (document.querySelector('#view-journal').classList.contains('active')) renderJournal();
  if (document.querySelector('#view-insights').classList.contains('active')) renderInsights();
}
function renderMeals(day) {
  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
  const mealsHTML = categories.map(category => {
    const meals = day.meals.map((meal, index) => ({ ...meal, index })).filter(meal => meal.mealType === category);
    if (!meals.length) return '';
    const categoryCalories = meals.reduce((sum, meal) => sum + Number(meal.calories || 0), 0);
    return `<div class="meal-group"><div class="meal-group-heading"><strong>${category}</strong><span>${formatNumber(categoryCalories)} kcal</span></div>${meals.map(meal => `<div class="meal-item"><div class="food-thumb">${meal.photo ? `<img class="food-thumb" src="${meal.photo}" alt="Photo of ${safeText(meal.name)}">` : '✳'}</div><div class="food-copy"><strong>${safeText(meal.name)}</strong><small>${safeText(meal.serving || '1 serving')} · P ${formatNumber(meal.protein)}g · C ${formatNumber(meal.carbs)}g · F ${formatNumber(meal.fat)}g</small></div><div class="meal-kcal">${formatNumber(meal.calories)}<small>kcal</small></div><button class="delete-entry" data-delete-meal="${meal.index}" aria-label="Delete ${safeText(meal.name)}">×</button></div>`).join('')}</div>`;
  }).join('');
  document.querySelector('#meal-groups').innerHTML = mealsHTML || `<div class="empty-state"><span class="empty-symbol">✳</span><strong>Nothing logged yet</strong><p>Your meals will find a home here.</p></div>`;
  document.querySelector('#meal-count').textContent = day.meals.length;
  document.querySelectorAll('[data-delete-meal]').forEach(button => button.addEventListener('click', () => {
    day.meals.splice(Number(button.dataset.deleteMeal), 1); saveState(); render(); showToast('Meal removed.');
  }));
}
function renderExercises(day) {
  const burn = day.exercises.reduce((sum, item) => sum + Number(item.calories || 0), 0);
  document.querySelector('#activity-calories').textContent = `${formatNumber(burn)} kcal`;
  document.querySelector('#exercise-count').textContent = `${day.exercises.length} ${day.exercises.length === 1 ? 'session' : 'sessions'}`;
  document.querySelector('#exercise-list').innerHTML = day.exercises.map((item, index) => {
    const details = item.mode === 'gym' ? `${item.sets} sets × ${item.reps} · ${item.loadKg} kg · ${item.minutes} min` : item.machine === 'treadmill' ? `${item.minutes} min · ${item.speed} km/h · incline ${item.incline}%` : `${item.minutes} min · ${item.speed} km/h`;
    return `<div class="activity-list-item"><span class="exercise-mark">↗</span><div class="activity-copy"><strong>${safeText(item.name)}</strong><small>${safeText(details)}</small></div><span class="activity-burn">${formatNumber(item.calories)} kcal</span><button class="delete-entry" data-delete-exercise="${index}" aria-label="Delete ${safeText(item.name)}">×</button></div>`;
  }).join('');
  document.querySelectorAll('[data-delete-exercise]').forEach(button => button.addEventListener('click', () => {
    day.exercises.splice(Number(button.dataset.deleteExercise), 1); saveState(); render(); showToast('Activity removed.');
  }));
}
function renderWater(day) {
  document.querySelector('#water-total').innerHTML = `${formatNumber(day.water)} <small>/ 2,000 ml</small>`;
  document.querySelector('#water-track').innerHTML = Array.from({ length: 8 }, (_, index) => `<span class="water-glass ${day.water >= (index + 1) * 250 ? 'filled' : ''}"></span>`).join('');
}
function renderAdvice(day, target, sum, remaining) {
  let advice = 'Log a meal or activity to get a useful nudge for the rest of your day.';
  if (sum.calories === 0 && day.water === 0) advice = 'Start with what you have eaten so far. Estimates are welcome; consistency matters more than perfect precision.';
  else if (sum.protein < target.protein * 0.45 && sum.calories > target.calories * 0.45) advice = `Protein is still catching up. A meal with beans, eggs, yogurt, tofu or fish could help toward your ${target.protein} g target.`;
  else if (remaining < 0) advice = 'You are over today’s estimate. No need to compensate; return to your usual routine at your next meal.';
  else if (remaining < target.calories * 0.2) advice = 'You are nearing your daily estimate. If you are hungry, choose a satisfying snack and listen to your body.';
  else if (sum.calories > 0) advice = `You have room for a balanced meal. Your estimated protein target is ${target.protein} g for the day.`;
  if (day.water < 1000 && sum.calories > 0) advice += ' Consider a glass of water, too.';
  document.querySelector('#daily-advice').textContent = advice;
}
function openDialog(id) { document.querySelector(`#${id}`).showModal(); }
function closeDialog(id) { document.querySelector(`#${id}`).close(); }
function setView(name) {
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === `view-${name}`));
  document.querySelectorAll('[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === name));
  if (name === 'journal') renderJournal();
  if (name === 'insights') renderInsights();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function estimateExercise() {
  const minutes = Number(document.querySelector('#exercise-duration').value) || 0;
  const intensity = Number(document.querySelector('#exercise-intensity').value) || 1;
  let met;
  if (exerciseMode === 'gym') {
    met = intensity > 1 ? 6 : intensity < 1 ? 3.5 : 5;
  } else if (document.querySelector('#cardio-type').value === 'treadmill') {
    const speed = Number(document.querySelector('#treadmill-speed').value) * 1000 / 60;
    const grade = Number(document.querySelector('#treadmill-incline').value) / 100;
    const oxygen = speed <= 133.3 ? 0.1 * speed + 1.8 * speed * grade + 3.5 : 0.2 * speed + 0.9 * speed * grade + 3.5;
    met = oxygen / 3.5;
  } else {
    const speed = Number(document.querySelector('#cycling-speed').value);
    met = speed < 16 ? 4 : speed < 19 ? 6.8 : speed < 22 ? 8 : speed < 25 ? 10 : 12;
  }
  const calories = Math.round(met * intensity * 3.5 * Number(state.profile.weight) / 200 * minutes);
  document.querySelector('#exercise-estimate').textContent = `${formatNumber(calories)} kcal`;
  return calories;
}
function setExerciseMode(mode) {
  exerciseMode = mode;
  document.querySelectorAll('[data-exercise-mode]').forEach(button => button.classList.toggle('active', button.dataset.exerciseMode === mode));
  document.querySelector('#gym-fields').hidden = mode !== 'gym';
  document.querySelector('#cardio-fields').hidden = mode !== 'cardio';
  document.querySelector('#exercise-name').required = mode === 'gym';
  document.querySelector('#exercise-estimate-note').textContent = mode === 'gym' ? 'Strength burn is a rough estimate; sets and load are saved separately.' : 'Cardio estimate uses your profile weight, speed, incline and duration.';
  estimateExercise();
}
function populateGymExercises() {
  const group = document.querySelector('#exercise-group').value;
  document.querySelector('#exercise-name').innerHTML = gymGroups[group].map(name => `<option>${safeText(name)}</option>`).join('');
}
function updateCardioFields() {
  const treadmill = document.querySelector('#cardio-type').value === 'treadmill';
  document.querySelector('#treadmill-fields').hidden = !treadmill;
  document.querySelector('#cycling-fields').hidden = treadmill;
  estimateExercise();
}
function renderJournal() {
  document.querySelector('#journal-date').textContent = dateLabel(selectedDate, { month: 'short', day: 'numeric', year: 'numeric' });
  const day = state.days[selectedDate] || { meals: [], exercises: [], water: 0 };
  const sum = totals(day);
  const target = profileTargets({ ...state.profile, ...(day.targets || {}) });
  document.querySelector('#journal-content').innerHTML = `<div class="journal-date-card"><div class="journal-stats"><div class="journal-stat"><span>Food energy</span><strong>${formatNumber(sum.calories)} kcal</strong></div><div class="journal-stat"><span>Activity burn</span><strong>${formatNumber(sum.burned)} kcal</strong></div><div class="journal-stat"><span>Meals logged</span><strong>${day.meals.length}</strong></div><div class="journal-stat"><span>Water</span><strong>${formatNumber(day.water)} ml</strong></div></div></div><div class="journal-entries"><section class="journal-date-card"><h3>Food</h3>${day.meals.length ? day.meals.map(meal => `<div class="meal-item"><span class="food-thumb">✳</span><div class="food-copy"><strong>${safeText(meal.name)}</strong><small>${safeText(meal.mealType)} · P ${formatNumber(meal.protein)}g · C ${formatNumber(meal.carbs)}g · F ${formatNumber(meal.fat)}g</small></div><span class="meal-kcal">${formatNumber(meal.calories)}<small>kcal</small></span></div>`).join('') : '<p class="journal-empty">No food entries on this date.</p>'}</section><section class="journal-date-card"><h3>Movement</h3>${day.exercises.length ? day.exercises.map(item => `<div class="activity-list-item"><span class="exercise-mark">↗</span><div class="activity-copy"><strong>${safeText(item.name)}</strong><small>${item.minutes} min</small></div><span class="activity-burn">${formatNumber(item.calories)} kcal</span></div>`).join('') : '<p class="journal-empty">No activity entries on this date.</p>'}</section></div><div class="journal-date-card"><p class="eyebrow">YOUR ESTIMATED DAILY TARGET</p><strong>${formatNumber(target.calories)} kcal</strong><p class="journal-empty">Targets are estimates, not prescriptions. Your needs vary from day to day.</p></div>`;
}
function renderInsights() {
  const dates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(`${todayISO()}T12:00:00`);
    date.setDate(date.getDate() - (6 - index));
    return localISO(date);
  });
  const target = profileTargets();
  const days = dates.map(date => ({ date, ...(state.days[date] || { meals: [], exercises: [], water: 0 }) }));
  const loggedDays = days.filter(day => day.meals.length || day.exercises.length);
  const average = loggedDays.length ? Math.round(loggedDays.reduce((sum, day) => sum + totals(day).calories, 0) / loggedDays.length) : 0;
  const avgProtein = loggedDays.length ? Math.round(loggedDays.reduce((sum, day) => sum + totals(day).protein, 0) / loggedDays.length) : 0;
  const activeDays = days.filter(day => day.exercises.length).length;
  const maxCalories = Math.max(target.calories, ...days.map(day => totals(day).calories), 1);
  document.querySelector('#insights-content').innerHTML = `<div class="insight-summary"><div class="insight-tile"><span>Average food energy</span><strong>${average ? formatNumber(average) : '—'}</strong><small>${average ? 'kcal per logged day' : 'Log a few meals first'}</small></div><div class="insight-tile"><span>Average protein</span><strong>${avgProtein ? `${avgProtein} g` : '—'}</strong><small>${loggedDays.length ? `Daily estimate ${target.protein} g` : 'Based on logged meals'}</small></div><div class="insight-tile"><span>Movement days</span><strong>${activeDays} / 7</strong><small>In the last 7 days</small></div></div><div class="weekly-chart"><div class="chart-title">Food energy · last 7 days</div><div class="chart-bars">${days.map(day => { const calories = totals(day).calories; return `<div class="chart-column" title="${safeText(dateLabel(day.date))}: ${calories} kcal"><span style="height:${Math.max(2, calories / maxCalories * 100)}%"></span><small>${dateLabel(day.date, { weekday: 'narrow' })}</small></div>`; }).join('')}</div></div><div class="guidance-card"><h3>A gentle read on the numbers</h3><p>${loggedDays.length < 3 ? 'A few entries over time will make these patterns more useful. There is no need to log perfectly or change your routine based on a single day.' : `Across ${loggedDays.length} logged days, your estimated energy average is ${formatNumber(average)} kcal and your protein average is ${avgProtein} g. These are rough patterns, not grades. Consider how your energy, hunger and wellbeing feel alongside the numbers.`}</p></div><div class="guidance-card"><h3>About these estimates</h3><p>Calorie needs and food databases vary. Activity burn can be especially imprecise, so treat exercise calories as context rather than something you need to “earn back.” If tracking feels stressful or you have specific health needs, pause and consult a qualified health professional.</p></div>`;
}
function updateTargetPreview(form = document.querySelector('#settings-form')) {
  const profile = Object.fromEntries(new FormData(form).entries());
  const preview = profileTargets({ ...state.profile, ...profile });
  document.querySelector('#target-preview').textContent = `Estimated daily target: ${formatNumber(preview.calories)} kcal · ${preview.protein} g protein · ${preview.carbs} g carbs · ${preview.fat} g fat. This estimate is not medical advice.`;
}
function fillSettings() {
  const form = document.querySelector('#settings-form');
  for (const [key, value] of Object.entries(state.profile)) if (form.elements[key]) form.elements[key].value = value;
  const dayTargets = dayData().targets || {};
  for (const key of ['targetCalories', 'targetProtein', 'targetCarbs', 'targetFat']) form.elements[key].value = dayTargets[key] ?? '';
  document.querySelector('#target-date').textContent = dateLabel(selectedDate, { month: 'short', day: 'numeric' }).toUpperCase();
  try {
    const config = JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}');
    for (const key of ['firebaseProjectId', 'firebaseApiKey', 'firebaseAppId']) form.elements[key].value = config[key] || '';
  } catch { /* Ignore invalid optional cloud settings. */ }
  updateTargetPreview();
}
function fillFood(food) {
  document.querySelector('#food-name').value = food.name;
  document.querySelector('#food-serving').value = food.serving;
  document.querySelector('#food-calories').value = food.calories;
  document.querySelector('#food-protein').value = food.protein;
  document.querySelector('#food-carbs').value = food.carbs;
  document.querySelector('#food-fat').value = food.fat;
  document.querySelector('#food-suggestions').hidden = true;
  document.querySelector('#meal-hint').textContent = `Approximate values for ${food.serving}. Adjust for your portion and preparation.`;
}
function compressedPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const scale = Math.min(1, 720 / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.68));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function setupFirebase(config) {
  return new Promise(async (resolve, reject) => {
    try {
      if (!firebaseModules) {
        const [app, auth, firestore] = await Promise.all([
          import('https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js'),
          import('https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js'),
          import('https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js')
        ]);
        firebaseModules = { app, auth, firestore };
      }
      const { app, auth, firestore } = firebaseModules;
      const currentConfigKey = `${config.firebaseProjectId}|${config.firebaseApiKey}|${config.firebaseAppId}`;
      if (firebaseConfigKey !== currentConfigKey) {
        const existingApp = app.getApps().find(candidate => candidate.name === 'fieldnote-tracker');
        if (existingApp) await app.deleteApp(existingApp);
        firebaseApp = app.initializeApp({ apiKey: config.firebaseApiKey, authDomain: `${config.firebaseProjectId}.firebaseapp.com`, projectId: config.firebaseProjectId, appId: config.firebaseAppId }, 'fieldnote-tracker');
        firebaseAuth = auth.getAuth(firebaseApp);
        firebaseConfigKey = currentConfigKey;
      }
      const user = firebaseAuth.currentUser || (await auth.signInAnonymously(firebaseAuth)).user;
      const database = firestore.getFirestore(firebaseApp);
      resolve({ user, database, firestore });
    } catch (error) { reject(error); }
  });
}
let syncTimer;
let retryTimer;
let syncRetries = 0;
let syncInProgress = false;
let syncAgain = false;
function scheduleSync() {
  if (!localStorage.getItem(CONFIG_KEY)) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => syncData(false), 1800);
}
async function syncData(showSuccess = true) {
  const status = document.querySelector('#sync-status');
  let config;
  try { config = JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}'); }
  catch { status.textContent = 'Firebase settings are invalid. Re-enter your project details.'; return; }
  if (!config.firebaseProjectId || !config.firebaseApiKey || !config.firebaseAppId) {
    status.textContent = 'Add your Firebase project details first.';
    return;
  }
  if (!navigator.onLine) { status.textContent = 'Offline · changes are saved on this device.'; return; }
  if (syncInProgress) { syncAgain = true; return; }
  syncInProgress = true;
  if (showSuccess) syncRetries = 0;
  status.textContent = 'Connecting to Firebase…';
  try {
    const { user, database, firestore } = await setupFirebase(config);
    const profileReference = firestore.doc(database, 'users', user.uid);
    const daysCollection = firestore.collection(database, 'users', user.uid, 'days');
    const [profileSnapshot, remoteDaysSnapshot] = await Promise.all([
      firestore.getDoc(profileReference),
      firestore.getDocs(daysCollection)
    ]);
    let remoteProfile = profileSnapshot.exists() ? profileSnapshot.data() : null;
    let remoteDays = new Map(remoteDaysSnapshot.docs.map(snapshot => [snapshot.id, snapshot.data()]));

    if (!remoteProfile) {
      const legacySnapshot = await firestore.getDoc(firestore.doc(database, 'users', user.uid, 'backups', 'tracker'));
      const legacyState = legacySnapshot.exists() ? legacySnapshot.data().state : null;
      if (legacyState) {
        if (legacyState.profile && !state.profileUpdatedAt) state.profile = { ...defaultProfile, ...legacyState.profile };
        for (const [date, legacyDay] of Object.entries(legacyState.days || {})) {
          if (!state.days[date] || !state.days[date].updatedAt) {
            state.days[date] = { ...legacyDay, updatedAt: legacyDay.updatedAt || legacySnapshot.data().updatedAt || new Date().toISOString() };
          }
        }
      }
    }

    if (remoteProfile?.profile && (!state.profileUpdatedAt || remoteProfile.updatedAt > state.profileUpdatedAt)) {
      state.profile = { ...defaultProfile, ...remoteProfile.profile };
      state.profileUpdatedAt = remoteProfile.updatedAt;
    }
    if (!state.profileUpdatedAt) state.profileUpdatedAt = new Date().toISOString();
    if (!remoteProfile || state.profileUpdatedAt > (remoteProfile.updatedAt || '')) {
      await firestore.setDoc(profileReference, { profile: state.profile, updatedAt: state.profileUpdatedAt });
    }

    for (const snapshot of remoteDaysSnapshot.docs) {
      const remoteDay = snapshot.data();
      const localDay = state.days[snapshot.id];
      if (!localDay || !localDay.updatedAt || remoteDay.updatedAt > localDay.updatedAt) {
        state.days[snapshot.id] = { ...remoteDay, meals: remoteDay.meals || [], exercises: remoteDay.exercises || [], water: Number(remoteDay.water) || 0 };
      }
    }

    const dayWrites = [];
    for (const [date, localDay] of Object.entries(state.days)) {
      if (!localDay.updatedAt) localDay.updatedAt = new Date().toISOString();
      const remoteDay = remoteDays.get(date);
      if (!remoteDay || localDay.updatedAt > (remoteDay.updatedAt || '')) {
        const cloudDay = { ...localDay, meals: (localDay.meals || []).map(({ photo, ...meal }) => meal) };
        dayWrites.push(firestore.setDoc(firestore.doc(database, 'users', user.uid, 'days', date), cloudDay));
      }
    }
    await Promise.all(dayWrites);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    syncRetries = 0;
    status.textContent = `Synced · ${user.uid.slice(0, 8)}…`;
    if (showSuccess) showToast('Your tracker is synced to Firebase.');
    render();
  } catch (error) {
    console.error('Firebase sync failed:', error);
    status.textContent = navigator.onLine ? 'Sync failed · local data is safe; retrying…' : 'Offline · changes are saved on this device.';
    if (showSuccess) showToast('Firebase sync failed. Your local data is still safe.');
    if (navigator.onLine && syncRetries < 3) {
      const retryDelay = [2000, 5000, 15000][syncRetries++];
      clearTimeout(retryTimer);
      retryTimer = setTimeout(() => syncData(false), retryDelay);
    }
  } finally {
    syncInProgress = false;
    if (syncAgain) {
      syncAgain = false;
      clearTimeout(retryTimer);
      setTimeout(() => syncData(false), 250);
    }
  }
}
function exportData() {
  const blob = new Blob([JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), ...state }, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `fieldnote-backup-${todayISO()}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast('Backup downloaded.');
}
async function importData(file) {
  try {
    const incoming = JSON.parse(await file.text());
    if (!incoming || typeof incoming !== 'object' || !incoming.days || !incoming.profile) throw new Error('Invalid backup');
    const importedAt = new Date().toISOString();
    state = {
      profile: { ...defaultProfile, ...incoming.profile },
      profileUpdatedAt: importedAt,
      days: Object.fromEntries(Object.entries(incoming.days).map(([date, day]) => [date, { ...day, updatedAt: importedAt }]))
    };
    saveState(); render(); fillSettings(); showToast('Backup imported.');
  } catch { showToast('That backup file could not be read.'); }
}

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
document.querySelector('#open-settings').addEventListener('click', () => { fillSettings(); openDialog('settings-dialog'); });
document.querySelector('#open-settings-mobile').addEventListener('click', () => { fillSettings(); openDialog('settings-dialog'); });
document.querySelector('#edit-goals').addEventListener('click', () => { fillSettings(); openDialog('settings-dialog'); });
document.querySelector('#export-data').addEventListener('click', exportData);
document.querySelector('#add-meal').addEventListener('click', () => { pendingPhoto = ''; document.querySelector('#meal-form').reset(); document.querySelector('#meal-type').value = 'Dinner'; document.querySelector('#photo-status').textContent = ''; document.querySelector('#meal-hint').textContent = 'Nutrition suggestions are estimates. Check portions and labels when accuracy matters.'; openDialog('meal-dialog'); document.querySelector('#food-name').focus(); });
document.querySelector('#quick-add-meal').addEventListener('click', () => document.querySelector('#add-meal').click());
document.querySelector('#add-exercise').addEventListener('click', () => {
  document.querySelector('#exercise-form').reset();
  document.querySelector('#exercise-group').value = Object.keys(gymGroups)[0];
  populateGymExercises();
  updateCardioFields();
  setExerciseMode('gym');
  openDialog('exercise-dialog');
});
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => closeDialog(button.dataset.close)));
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); }));
document.querySelector('#previous-day').addEventListener('click', () => { const date = new Date(`${selectedDate}T12:00:00`); date.setDate(date.getDate() - 1); selectedDate = localISO(date); render(); });
document.querySelector('#next-day').addEventListener('click', () => { const date = new Date(`${selectedDate}T12:00:00`); date.setDate(date.getDate() + 1); if (date > new Date(`${todayISO()}T12:00:00`)) return; selectedDate = localISO(date); render(); });
document.querySelector('#journal-previous').addEventListener('click', () => { const date = new Date(`${selectedDate}T12:00:00`); date.setDate(date.getDate() - 1); selectedDate = localISO(date); renderJournal(); render(); });
document.querySelector('#journal-next').addEventListener('click', () => { const date = new Date(`${selectedDate}T12:00:00`); date.setDate(date.getDate() + 1); if (date > new Date(`${todayISO()}T12:00:00`)) return; selectedDate = localISO(date); renderJournal(); render(); });
document.querySelector('#add-water').addEventListener('click', () => { dayData().water += 250; saveState(); render(); });
document.querySelector('#meal-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  if (!name) return;
  dayData().meals.push({ name, mealType: form.get('mealType'), serving: String(form.get('serving') || '1 serving'), calories: Number(form.get('calories')) || 0, protein: Number(form.get('protein')) || 0, carbs: Number(form.get('carbs')) || 0, fat: Number(form.get('fat')) || 0, photo: pendingPhoto, loggedAt: new Date().toISOString() });
  saveState(); closeDialog('meal-dialog'); render(); showToast('Meal added to your journal.');
});
document.querySelector('#exercise-form').addEventListener('submit', event => {
  event.preventDefault();
  const intensityValue = Number(document.querySelector('#exercise-intensity').value);
  const intensity = intensityValue < 1 ? 'Easy' : intensityValue > 1 ? 'Vigorous' : 'Moderate';
  const minutes = Number(document.querySelector('#exercise-duration').value);
  const workout = exerciseMode === 'gym'
    ? { mode: 'gym', name: document.querySelector('#exercise-name').value, muscleGroup: document.querySelector('#exercise-group').value, sets: Number(document.querySelector('#exercise-sets').value), reps: Number(document.querySelector('#exercise-reps').value), loadKg: Number(document.querySelector('#exercise-load').value) }
    : document.querySelector('#cardio-type').value === 'treadmill'
      ? { mode: 'cardio', machine: 'treadmill', name: 'Treadmill', speed: Number(document.querySelector('#treadmill-speed').value), incline: Number(document.querySelector('#treadmill-incline').value) }
      : { mode: 'cardio', machine: 'cycling', name: 'Cycling', speed: Number(document.querySelector('#cycling-speed').value) };
  dayData().exercises.push({ ...workout, minutes, intensity, calories: estimateExercise(), loggedAt: new Date().toISOString() });
  saveState(); closeDialog('exercise-dialog'); render(); showToast('Activity added to your journal.');
});
document.querySelectorAll('[data-exercise-mode]').forEach(button => button.addEventListener('click', () => setExerciseMode(button.dataset.exerciseMode)));
document.querySelector('#exercise-group').addEventListener('change', populateGymExercises);
document.querySelector('#cardio-type').addEventListener('change', updateCardioFields);
document.querySelectorAll('#exercise-duration,#exercise-intensity,#exercise-load,#exercise-sets,#exercise-reps,#treadmill-speed,#treadmill-incline,#cycling-speed').forEach(input => input.addEventListener('input', estimateExercise));
document.querySelector('#settings-form').addEventListener('input', () => updateTargetPreview());
document.querySelector('#settings-form').addEventListener('change', () => updateTargetPreview());
document.querySelector('#reset-targets').addEventListener('click', () => {
  for (const field of ['targetCalories', 'targetProtein', 'targetCarbs', 'targetFat']) document.querySelector(`[name="${field}"]`).value = '';
  updateTargetPreview();
});
document.querySelector('#settings-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  state.profile = { weight: Number(data.weight), height: Number(data.height), age: Number(data.age), sex: data.sex, activity: Number(data.activity), goal: data.goal };
  state.profileUpdatedAt = new Date().toISOString();
  const targetValue = key => data[key] === '' ? null : Number(data[key]);
  dayData().targets = { targetCalories: targetValue('targetCalories'), targetProtein: targetValue('targetProtein'), targetCarbs: targetValue('targetCarbs'), targetFat: targetValue('targetFat') };
  saveState();
  const cloudConfig = { firebaseProjectId: data.firebaseProjectId.trim(), firebaseApiKey: data.firebaseApiKey.trim(), firebaseAppId: data.firebaseAppId.trim() };
  if (Object.values(cloudConfig).some(Boolean)) localStorage.setItem(CONFIG_KEY, JSON.stringify(cloudConfig));
  else localStorage.removeItem(CONFIG_KEY);
  closeDialog('settings-dialog'); render(); showToast('Profile and goals saved.');
});
document.querySelector('#sync-now').addEventListener('click', () => syncData(true));
document.querySelector('#import-data').addEventListener('click', () => document.querySelector('#import-file').click());
document.querySelector('#import-file').addEventListener('change', event => { const [file] = event.target.files; if (file) importData(file); event.target.value = ''; });
document.querySelector('#food-name').addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase();
  const matches = query.length > 1 ? foodCatalog.filter(food => food.name.toLowerCase().includes(query)).slice(0, 5) : [];
  const suggestions = document.querySelector('#food-suggestions');
  suggestions.innerHTML = matches.map(food => `<button type="button" data-food-name="${safeText(food.name)}"><span>${safeText(food.name)} · ${safeText(food.serving)}</span><span>${food.calories} kcal</span></button>`).join('');
  suggestions.hidden = matches.length === 0;
  suggestions.querySelectorAll('[data-food-name]').forEach(button => button.addEventListener('click', () => fillFood(foodCatalog.find(food => food.name === button.dataset.foodName))));
});
document.querySelector('#food-photo').addEventListener('change', async event => {
  const [file] = event.target.files;
  if (!file) return;
  if (file.size > 15 * 1024 * 1024) { showToast('Choose a photo under 15 MB.'); return; }
  document.querySelector('#photo-status').textContent = 'Preparing photo…';
  try { pendingPhoto = await compressedPhoto(file); document.querySelector('#photo-status').textContent = 'Photo attached'; }
  catch { document.querySelector('#photo-status').textContent = 'Could not read photo'; }
});
document.querySelector('#voice-button').addEventListener('click', () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) { showToast('Voice dictation is not supported in this browser.'); return; }
  const recognition = new SpeechRecognition();
  recognition.lang = navigator.language || 'en-US';
  recognition.onstart = () => { document.querySelector('#voice-button').innerHTML = '<span>●</span> Listening…'; };
  recognition.onresult = event => {
    const transcript = event.results[0][0].transcript;
    const nameInput = document.querySelector('#food-name');
    nameInput.value = transcript;
    nameInput.dispatchEvent(new Event('input'));
    showToast('Dictation added. Review the food and nutrition before saving.');
  };
  recognition.onerror = () => showToast('Could not access voice input. Check microphone permission.');
  recognition.onend = () => { document.querySelector('#voice-button').innerHTML = '<span>◖</span> Dictate'; };
  recognition.start();
});
document.querySelector('#water-total').addEventListener('contextmenu', event => { event.preventDefault(); const day = dayData(); day.water = Math.max(0, day.water - 250); saveState(); render(); });
document.querySelector('#exercise-group').innerHTML = Object.keys(gymGroups).map(group => `<option>${safeText(group)}</option>`).join('');
populateGymExercises();
updateCardioFields();
setExerciseMode('gym');
render();
try {
  const savedConfig = JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}');
  if (savedConfig.firebaseProjectId) {
    document.querySelector('#sync-status').textContent = 'Firebase configured · sync when online';
    if (navigator.onLine) syncData(false);
    else document.querySelector('#sync-status').textContent = 'Offline · changes are saved on this device.';
  }
} catch { /* Ignore malformed optional cloud settings. */ }
window.addEventListener('online', () => syncData(false));
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./sw.js').catch(() => {});