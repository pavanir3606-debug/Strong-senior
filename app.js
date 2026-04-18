const EXERCISES = [
  {
    id: "sit-to-stand",
    name: "Sit-to-Stand from Chair",
    equipment: "Bodyweight or 5-10 lb dumbbell",
    sets: "2-3 sets x 8-12 reps",
    seatedFriendly: true,
    category: "legs",
    level: "beginner",
  },
  {
    id: "seated-band-row",
    name: "Seated Resistance Band Row",
    equipment: "Resistance band",
    sets: "2-3 sets x 10-15 reps",
    seatedFriendly: true,
    category: "back",
    level: "beginner",
  },
  {
    id: "chair-march",
    name: "Seated Chair March",
    equipment: "Chair",
    sets: "2 sets x 30-45 sec",
    seatedFriendly: true,
    category: "mobility",
    level: "beginner",
  },
  {
    id: "band-chest-press",
    name: "Band Chest Press",
    equipment: "Resistance band",
    sets: "2-3 sets x 8-12 reps",
    seatedFriendly: true,
    category: "chest",
    level: "steady",
  },
  {
    id: "seated-overhead-press",
    name: "Seated Dumbbell Overhead Press",
    equipment: "5-10 lb dumbbells",
    sets: "2-3 sets x 8-10 reps",
    seatedFriendly: true,
    category: "shoulders",
    level: "steady",
  },
  {
    id: "standing-calf-raise",
    name: "Calf Raises at Chair Support",
    equipment: "Chair for support",
    sets: "2-3 sets x 10-15 reps",
    seatedFriendly: false,
    category: "legs",
    level: "beginner",
  },
  {
    id: "single-leg-stance",
    name: "Single-Leg Stand (with chair nearby)",
    equipment: "Chair for safety",
    sets: "2 sets x 15-30 sec/side",
    seatedFriendly: false,
    category: "balance",
    level: "steady",
  },
  {
    id: "band-bicep-curl",
    name: "Seated Band Bicep Curl",
    equipment: "Resistance band",
    sets: "2-3 sets x 10-12 reps",
    seatedFriendly: true,
    category: "arms",
    level: "beginner",
  },
  {
    id: "seated-knee-extension",
    name: "Seated Knee Extension",
    equipment: "Chair (+ optional ankle weight ≤5 lb)",
    sets: "2 sets x 10-15 reps/leg",
    seatedFriendly: true,
    category: "legs",
    level: "beginner",
  },
  {
    id: "farmer-carry-light",
    name: "Light Farmer Carry",
    equipment: "5-10 lb dumbbells",
    sets: "3 rounds x 20-30 steps",
    seatedFriendly: false,
    category: "core",
    level: "active",
  },
  {
    id: "band-pull-apart",
    name: "Band Pull-Apart",
    equipment: "Light resistance band",
    sets: "2-3 sets x 10-15 reps",
    seatedFriendly: true,
    category: "upper-back",
    level: "steady",
  },
  {
    id: "heel-toe-walk",
    name: "Heel-to-Toe Walk by Counter",
    equipment: "Counter or wall for support",
    sets: "2 rounds x 10 steps",
    seatedFriendly: false,
    category: "balance",
    level: "active",
  },
];

const LEVEL_RANK = {
  beginner: 0,
  steady: 1,
  active: 2,
};

const levelSelect = document.getElementById("level");
const chairOnlyCheckbox = document.getElementById("chairOnly");
const exerciseList = document.getElementById("exerciseList");
const weeklyPlanContainer = document.getElementById("weeklyPlan");
const refreshButton = document.getElementById("refreshExercises");
const generatePlanButton = document.getElementById("generatePlan");

function getEligibleExercises() {
  const selectedLevel = levelSelect.value;
  const chairOnly = chairOnlyCheckbox.checked;

  return EXERCISES.filter((exercise) => {
    const levelAllowed =
      LEVEL_RANK[exercise.level] <= LEVEL_RANK[selectedLevel];
    const chairAllowed = chairOnly ? exercise.seatedFriendly : true;
    return levelAllowed && chairAllowed;
  });
}

function createExerciseListItem(exercise) {
  const li = document.createElement("li");
  const seatedText = exercise.seatedFriendly ? "Seated option" : "Standing";
  li.innerHTML = `
    <span class="exercise-name">${exercise.name}</span>
    <span class="meta">${exercise.sets}</span>
    <span class="meta">${exercise.equipment}</span>
    <span class="pill">${seatedText}</span>
    <span class="pill">${exercise.category}</span>
  `;
  return li;
}

function renderExerciseList() {
  const exercises = getEligibleExercises();
  exerciseList.innerHTML = "";

  if (!exercises.length) {
    const empty = document.createElement("li");
    empty.textContent =
      "No exercises match these settings. Try a higher level or disable chair-only mode.";
    exerciseList.appendChild(empty);
    return;
  }

  exercises.forEach((exercise) => {
    exerciseList.appendChild(createExerciseListItem(exercise));
  });
}

function pickByCategory(pool, category, fallback = true) {
  const categoryMatches = pool.filter((exercise) => exercise.category === category);
  if (categoryMatches.length) {
    return categoryMatches[Math.floor(Math.random() * categoryMatches.length)];
  }
  if (!fallback || pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

function uniqueExercises(exercises) {
  const seen = new Set();
  return exercises.filter((exercise) => {
    if (!exercise || seen.has(exercise.id)) return false;
    seen.add(exercise.id);
    return true;
  });
}

function createWorkoutDay(exercisesPool, dayName) {
  const strengthA = pickByCategory(exercisesPool, "legs");
  const strengthB = pickByCategory(exercisesPool, "back");
  const strengthC = pickByCategory(exercisesPool, "chest");
  const balance = pickByCategory(exercisesPool, "balance");
  const mobility = pickByCategory(exercisesPool, "mobility");

  const finalSelection = uniqueExercises([
    strengthA,
    strengthB,
    strengthC,
    balance,
    mobility,
  ]);

  const wrapper = document.createElement("article");
  wrapper.className = "weekly-day";
  wrapper.innerHTML = `<h3>${dayName}</h3>`;
  const list = document.createElement("ul");

  if (!finalSelection.length) {
    const item = document.createElement("li");
    item.textContent = "Not enough exercises in this filter. Adjust settings.";
    list.appendChild(item);
  } else {
    finalSelection.forEach((exercise) => {
      const item = document.createElement("li");
      item.textContent = `${exercise.name} — ${exercise.sets}`;
      list.appendChild(item);
    });
  }

  wrapper.appendChild(list);
  return wrapper;
}

function renderWeeklyPlan() {
  const exercises = getEligibleExercises();
  weeklyPlanContainer.innerHTML = "";

  ["Monday", "Wednesday", "Friday"].forEach((day) => {
    weeklyPlanContainer.appendChild(createWorkoutDay(exercises, day));
  });
}

refreshButton.addEventListener("click", renderExerciseList);
generatePlanButton.addEventListener("click", renderWeeklyPlan);
chairOnlyCheckbox.addEventListener("change", () => {
  renderExerciseList();
  renderWeeklyPlan();
});
levelSelect.addEventListener("change", () => {
  renderExerciseList();
  renderWeeklyPlan();
});

renderExerciseList();
renderWeeklyPlan();
