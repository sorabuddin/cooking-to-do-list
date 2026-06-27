// Scenario Data Store (Offline Preset Database with AI Cost Classification and Tips)
const scenarios = {
    "busy-late": {
        description: "Busy day, working late, need quick meals",
        budget: 20,
        dietary: "none",
        budgetStatus: "Low Cost / Budget Friendly",
        budgetTip: "Using pre-packed pantry pasta and canned tomato sauces keeps this menu exceptionally low cost.",
        meals: {
            breakfast: { name: "Greek Yogurt with Berries & Honey", prep: "5 mins prep", desc: "Nutritious, zero-cooking, loaded with probiotics to kick-start your busy morning." },
            lunch: { name: "Turkey and Hummus Wrap", prep: "8 mins prep", desc: "Lean turkey slices wrapped with creamy hummus and fresh greens. Fast and portable." },
            dinner: { name: "15-Minute Creamy Garlic Tomato Pasta", prep: "15 mins prep", desc: "Satisfying penne pasta tossed in a quick pan-sauce of canned tomatoes, garlic, and cream." }
        },
        costs: { breakfast: 2.50, lunch: 4.20, dinner: 6.80 },
        cals: 1480,
        cookingTime: 28,
        grocery: {
            produce: ["Fresh blueberries & lemon", "Baby spinach mix"],
            proteins: ["Sliced turkey breast (1 package)", "Greek Yogurt (1 tub)"],
            pantry: ["Whole wheat wraps", "Garlic cloves & canned tomatoes", "Hummus & Penne pasta"]
        },
        substitutions: [
            {
                id: "swap-1",
                original: "Turkey Wrap",
                sub: "Hummus & Chickpea Salad",
                label: "Turkey wrap protein swap",
                percent: "90% Match",
                badge: "Vegan Alternative",
                desc: "Replaces turkey with seasoned chickpeas. Lower cost, fully plant-based.",
                originalCost: 4.20,
                newCost: 2.10,
                type: "lunch"
            },
            {
                id: "swap-2",
                original: "Penne Pasta",
                sub: "Zucchini Noodles",
                label: "Pantry starch swap",
                percent: "84% Match",
                badge: "Low-Carb Swap",
                desc: "Swaps traditional grain penne pasta for fresh zucchini spirals. Cuts 45g of carbs.",
                originalCost: 6.80,
                newCost: 7.90,
                type: "dinner"
            }
        ]
    },
    "gym-day": {
        description: "Gym day, high protein prep, need 150g protein",
        budget: 35,
        dietary: "high-protein",
        budgetStatus: "Moderate",
        budgetTip: "Buying bulk chicken breast instead of pre-sliced portions will save you around $4.00 today.",
        meals: {
            breakfast: { name: "Scrambled Eggs (4) & Spinach with Turkey Bacon", prep: "12 mins prep", desc: "High protein, low carb fuel with free-range eggs, fresh spinach, and turkey bacon." },
            lunch: { name: "Double Chicken Breast with Quinoa & Broccoli", prep: "20 mins prep", desc: "Perfect post-workout fuel. Clean roasted chicken breast paired with fiber-rich quinoa." },
            dinner: { name: "Seared Sirloin Steak with Sweet Potato Mash", prep: "25 mins prep", desc: "Iron-rich seared sirloin steak with steamed asparagus and complex carbs from sweet potatoes." }
        },
        costs: { breakfast: 4.50, lunch: 12.00, dinner: 16.50 },
        cals: 1980,
        cookingTime: 57,
        grocery: {
            produce: ["Spinach (1 bag)", "Broccoli florets & Asparagus", "Sweet potatoes (3 pcs)"],
            proteins: ["Eggs (1 dozen)", "Turkey bacon", "Chicken Breasts (1 kg)", "Sirloin Steak (2 thick cuts)"],
            pantry: ["Quinoa grain pack", "Cold pressed Olive oil"]
        },
        substitutions: [
            {
                id: "swap-1",
                original: "Sirloin Steak",
                sub: "Seared Tuna Steak",
                label: "Premium dinner protein swap",
                percent: "94% Match",
                badge: "Lean Protein",
                desc: "Swaps beef sirloin for fresh yellowfin tuna steak. Reduces saturated fats by 70%.",
                originalCost: 16.50,
                newCost: 18.20,
                type: "dinner"
            },
            {
                id: "swap-2",
                original: "Quinoa grain pack",
                sub: "Steamable Cauliflower Rice",
                label: "Grain substitution",
                percent: "89% Match",
                badge: "Keto/Low-Carb",
                desc: "Swaps high-protein quinoa grain for cauliflower rice. Drastically cuts down carbs.",
                originalCost: 12.00,
                newCost: 9.50,
                type: "lunch"
            }
        ]
    },
    "family-budget": {
        description: "Feeding family of 4, need cheap and healthy meals",
        budget: 15,
        dietary: "none",
        budgetStatus: "Low Cost / Budget Friendly",
        budgetTip: "Using dry black beans rather than canned will shave an extra $1.00 off your dinner ingredient bill.",
        meals: {
            breakfast: { name: "Oatmeal with sliced Bananas & Peanut Butter", prep: "8 mins prep", desc: "Wholesome rolled oats cooked with milk, naturally sweetened with banana and creamy peanut butter." },
            lunch: { name: "Egg Salad Sandwiches on Whole Wheat", prep: "10 mins prep", desc: "Protein-packed boiled egg mash with light mayo, celery salt, on toasted whole grain bread." },
            dinner: { name: "Black Bean & Sweet Corn Quesadillas", prep: "15 mins prep", desc: "Crispy grilled tortillas loaded with fiber-rich black beans, sweet corn, and melted cheddar cheese." }
        },
        costs: { breakfast: 1.80, lunch: 3.20, dinner: 5.50 },
        cals: 1380,
        cookingTime: 33,
        grocery: {
            produce: ["Bananas (1 bunch)", "Fresh cilantro & Lime", "Celery stalks"],
            proteins: ["Eggs (1 dozen)", "Shredded Cheddar cheese"],
            pantry: ["Rolled oats (1 box)", "Creamy peanut butter", "Whole wheat bread", "Canned black beans", "Canned sweet corn", "Flour tortillas"]
        },
        substitutions: [
            {
                id: "swap-1",
                original: "Cheddar cheese",
                sub: "Nutritional Yeast",
                label: "Dairy cheese swap",
                percent: "82% Match",
                badge: "Dairy-Free Swap",
                desc: "Swaps dairy cheese for vitamin-rich nutritional yeast. Completely lactose-free.",
                originalCost: 5.50,
                newCost: 4.80,
                type: "dinner"
            },
            {
                id: "swap-2",
                original: "Black beans",
                sub: "Brown Lentils",
                label: "Pantry pulse swap",
                percent: "95% Match",
                badge: "Fiber Booster",
                desc: "Swaps canned beans for dried boiled lentils. Increases iron levels and saves $0.50.",
                originalCost: 5.50,
                newCost: 5.00,
                type: "dinner"
            }
        ]
    },
    "lazy-sunday": {
        description: "Lazy Sunday, cozy brunch, slow cooking morning",
        budget: 45,
        dietary: "none",
        budgetStatus: "Premium Ingredients",
        budgetTip: "Opting for chicken thighs rather than a whole roasting chicken reduces cooking time and ingredient cost.",
        meals: {
            breakfast: { name: "Fluffy Blueberry Pancakes with Maple Syrup", prep: "20 mins prep", desc: "Thick scratch-made buttermilk pancakes loaded with bursting blueberries and real maple syrup." },
            lunch: { name: "Gourmet Grilled Cheese & Tomato Soup", prep: "25 mins prep", desc: "A blend of Gruyere and Sharp Cheddar cheeses on sourdough, served with roasted tomato soup." },
            dinner: { name: "Slow Roast Garlic Chicken with Herb Potatoes", prep: "90 mins prep", desc: "Whole chicken roasted with garlic bulbs, lemons, fresh rosemary and Yukon Gold potatoes." }
        },
        costs: { breakfast: 5.50, lunch: 9.00, dinner: 18.00 },
        cals: 2200,
        cookingTime: 135,
        grocery: {
            produce: ["Fresh blueberries", "Garlic bulbs & Fresh rosemary", "Yukon Gold potatoes", "Roasting tomatoes"],
            proteins: ["Whole chicken (approx 1.5kg)", "Gruyere cheese & Cheddar", "Butter & Milk"],
            pantry: ["Flour & Baking powder", "Maple syrup", "Sourdough bread", "Chicken broth"]
        },
        substitutions: [
            {
                id: "swap-1",
                original: "Whole chicken",
                sub: "Bone-in Chicken Thighs",
                label: "Fast roast protein swap",
                percent: "90% Match",
                badge: "Quick Cook alternative",
                desc: "Swaps whole chicken for bone-in thighs. Drops roasting time from 90 mins to 25 mins.",
                originalCost: 18.00,
                newCost: 13.50,
                type: "dinner"
            },
            {
                id: "swap-2",
                original: "Pancake flour",
                sub: "Almond Flour Mix",
                label: "Gluten alternative",
                percent: "87% Match",
                badge: "Gluten-Free Swap",
                desc: "Uses almond flour pancake mix. Lower glycemic index, gluten-free, rich in protein.",
                originalCost: 5.50,
                newCost: 7.20,
                type: "breakfast"
            }
        ]
    }
};

// Global App State
let activeScenarioKey = "busy-late";
let targetBudget = 25.00;
let appliedSubstitutions = {}; 
let currentCosts = {}; 

// Document Element Selection
const dayDescriptionInput = document.getElementById("day-description-input");
const budgetRange = document.getElementById("budget-range");
const budgetValueDisplay = document.getElementById("budget-value-display");
const dietarySelect = document.getElementById("dietary-select");
const submitBtn = document.getElementById("submit-btn");
const presetsContainer = document.getElementById("presets-container");
const loadingIndicator = document.getElementById("loading-indicator");
const resultsContainer = document.getElementById("results-container");

// Content Cards Element Selection
const mealPlanContent = document.getElementById("meal-plan-content");
const groceryListContent = document.getElementById("grocery-list-content");
const substitutionContent = document.getElementById("substitution-content");
const groceryProgressBar = document.getElementById("grocery-progress-bar");
const groceryProgressPercent = document.getElementById("grocery-progress-percent");

// Feasibility Card Element Selection
const feasibilityStatusBadge = document.getElementById("feasibility-status-badge");
const indicatorCostText = document.getElementById("indicator-cost-text");
const feasibilityMeterFill = document.getElementById("feasibility-meter-fill");
const feasibilityAlertContainer = document.getElementById("feasibility-alert-container");
const feasibilityAlertIcon = document.getElementById("feasibility-alert-icon");
const feasibilityAlertTitle = document.getElementById("feasibility-alert-title");
const feasibilityAlertDesc = document.getElementById("feasibility-alert-desc");
const budgetVarianceText = document.getElementById("budget-variance-text");

// API Key Elements
const apiKeyBtn = document.getElementById("api-key-btn");
const profileBtn = document.getElementById("profile-btn");
const apiKeyModal = document.getElementById("api-key-modal");
const apiKeyInput = document.getElementById("api-key-input");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalCancelBtn = document.getElementById("modal-cancel-btn");
const modalSaveBtn = document.getElementById("modal-save-btn");

// Status Bar indicators
const connectionStatusDot = document.getElementById("connection-status-dot");
const connectionStatusText = document.getElementById("connection-status-text");

// Toast Notification Elements
const notificationBanner = document.getElementById("notification-banner");
const notificationIcon = document.getElementById("notification-icon");
const notificationTitle = document.getElementById("notification-title");
const notificationMessage = document.getElementById("notification-message");
const notificationCloseBtn = document.getElementById("notification-close-btn");

// Initialize Application
function init() {
    targetBudget = parseFloat(budgetRange.value);
    budgetValueDisplay.innerText = `$${targetBudget.toFixed(2)}`;
    
    // Set initial text
    dayDescriptionInput.value = scenarios[activeScenarioKey].description;
    
    // Load Saved API settings
    loadAPIKeyFromStorage();
    
    // Load state
    loadScenario(activeScenarioKey, false);
    
    // Set event listeners
    budgetRange.addEventListener("input", handleBudgetChange);
    presetsContainer.addEventListener("click", handlePresetClick);
    submitBtn.addEventListener("click", handleFormSubmit);
    
    // API Modal event listeners
    apiKeyBtn.addEventListener("click", () => openModal());
    if (profileBtn) {
        profileBtn.addEventListener("click", () => {
            showNotification("Chef Profile", "ChefDaily profile view is simulated. Live AI planner is fully active.", "info");
        });
    }
    modalCloseBtn.addEventListener("click", () => closeModal());
    modalCancelBtn.addEventListener("click", () => closeModal());
    modalSaveBtn.addEventListener("click", () => saveAPIKey());
    notificationCloseBtn.addEventListener("click", () => hideNotification());
}

// ==========================================
// API Key & Settings Module
// ==========================================

function loadAPIKeyFromStorage() {
    const savedKey = localStorage.getItem("GEMINI_API_KEY");
    if (savedKey) {
        apiKeyInput.value = savedKey;
        setConnectionStatus(true);
    } else {
        apiKeyInput.value = "";
        setConnectionStatus(false);
    }
}

function setConnectionStatus(isLive) {
    if (isLive) {
        connectionStatusDot.className = "w-2 h-2 rounded-full bg-emerald-500 animate-pulse";
        connectionStatusText.innerText = "Live AI Mode";
        apiKeyBtn.classList.remove("bg-zinc-800", "border-zinc-700");
        apiKeyBtn.classList.add("bg-amber-500/10", "border-amber-500/30", "text-amber-400");
    } else {
        connectionStatusDot.className = "w-2 h-2 rounded-full bg-amber-500 animate-pulse";
        connectionStatusText.innerText = "Preview Mode";
        apiKeyBtn.classList.add("bg-zinc-800", "border-zinc-700");
        apiKeyBtn.classList.remove("bg-amber-500/10", "border-amber-500/30", "text-amber-400");
    }
}

function openModal() {
    apiKeyModal.classList.remove("hidden");
    apiKeyInput.focus();
}

function closeModal() {
    apiKeyModal.classList.add("hidden");
}

function saveAPIKey() {
    const key = apiKeyInput.value.trim();
    if (key) {
        localStorage.setItem("GEMINI_API_KEY", key);
        setConnectionStatus(true);
        showNotification("⚙️ Configured", "Gemini API Key saved successfully. Live AI planning is now active.", "success");
    } else {
        localStorage.removeItem("GEMINI_API_KEY");
        setConnectionStatus(false);
        showNotification("⚙️ Cleared", "Gemini API Key removed. Reverting back to local scenario parser.", "warning");
    }
    closeModal();
}

// Toast Notifications Helper
function showNotification(title, message, type = "info") {
    notificationTitle.innerText = title;
    notificationMessage.innerText = message;
    
    if (type === "success") {
        notificationIcon.innerText = "✅";
    } else if (type === "warning") {
        notificationIcon.innerText = "⚠️";
    } else {
        notificationIcon.innerText = "ℹ️";
    }
    
    notificationBanner.classList.remove("hidden");
    
    // Auto hide after 4.5 seconds
    setTimeout(() => {
        hideNotification();
    }, 4500);
}

function hideNotification() {
    notificationBanner.classList.add("hidden");
}

// ==========================================
// Generator & Feasibility Controllers
// ==========================================

// Handle Target Budget Slider Changes
function handleBudgetChange(e) {
    targetBudget = parseFloat(e.target.value);
    budgetValueDisplay.innerText = `$${targetBudget.toFixed(2)}`;
    updateBudgetFeasibility();
}

// Preset Chip Button Clicks
function handlePresetClick(e) {
    const pill = e.target.closest("[data-preset]");
    if (!pill) return;
    
    const scenarioKey = pill.getAttribute("data-preset");
    activeScenarioKey = scenarioKey;
    
    const scenario = scenarios[scenarioKey];
    dayDescriptionInput.value = scenario.description;
    budgetRange.value = scenario.budget;
    targetBudget = scenario.budget;
    budgetValueDisplay.innerText = `$${targetBudget.toFixed(2)}`;
    dietarySelect.value = scenario.dietary;
    
    // Trigger plan generation
    generatePlan();
}

// Form submit handler
function handleFormSubmit(e) {
    e.preventDefault();
    generatePlan();
}

// Main processing sequence
function generatePlan() {
    const description = dayDescriptionInput.value.trim();
    if (!description) return;
    
    const apiKey = localStorage.getItem("GEMINI_API_KEY");
    
    // If API Key is present, run live AI integration
    if (apiKey) {
        runLiveGeminiGeneration(apiKey, description);
    } else {
        // Run offline preset matching
        showNotification("Preview Mode", "Running in offline mode. Configure a Gemini key to generate live plans.", "info");
        runOfflinePresetMatching(description);
    }
}

// Offline fallback logic
function runOfflinePresetMatching(query) {
    const queryLower = query.toLowerCase();
    let matchKey = "busy-late"; 
    
    if (queryLower.includes("protein") || queryLower.includes("gym") || queryLower.includes("workout") || queryLower.includes("steak") || queryLower.includes("muscle")) {
        matchKey = "gym-day";
    } else if (queryLower.includes("budget") || queryLower.includes("cheap") || queryLower.includes("frugal") || queryLower.includes("family") || queryLower.includes("feed")) {
        matchKey = "family-budget";
    } else if (queryLower.includes("sunday") || queryLower.includes("lazy") || queryLower.includes("brunch") || queryLower.includes("slow") || queryLower.includes("weekend")) {
        matchKey = "lazy-sunday";
    }
    
    activeScenarioKey = matchKey;
    
    // Show spinner
    loadingIndicator.classList.remove("hidden");
    loadingIndicator.classList.add("flex");
    resultsContainer.classList.add("opacity-30");
    
    setTimeout(() => {
        loadScenario(matchKey, true);
        loadingIndicator.classList.add("hidden");
        loadingIndicator.classList.remove("flex");
        resultsContainer.classList.remove("opacity-30");
        
        if (window.innerWidth < 768) {
            document.getElementById("results-section").scrollIntoView({ behavior: 'smooth' });
        }
    }, 1100);
}

// Live Gemini API Query Execution
async function runLiveGeminiGeneration(apiKey, description) {
    loadingIndicator.classList.remove("hidden");
    loadingIndicator.classList.add("flex");
    resultsContainer.classList.add("opacity-30");
    
    try {
        const resultJSON = await fetchGeminiPlan(apiKey, description);
        
        // Save the dynamic result into active scenarios
        scenarios["custom-gemini"] = resultJSON;
        activeScenarioKey = "custom-gemini";
        
        // Hydrate UI
        loadScenario("custom-gemini", true);
        
        showNotification("Success", "Custom culinary schedule compiled by Gemini AI.", "success");
    } catch (err) {
        console.error("Gemini API generation error:", err);
        showNotification("API Connection Failed", `${err.message}. Falling back to Offline Preview.`, "warning");
        
        // Fall back gracefully to offline preset matching
        setTimeout(() => {
            runOfflinePresetMatching(description);
        }, 800);
    } finally {
        loadingIndicator.classList.add("hidden");
        loadingIndicator.classList.remove("flex");
        resultsContainer.classList.remove("opacity-30");
        
        if (window.innerWidth < 768) {
            document.getElementById("results-section").scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Cleans JSON markdown markers from Gemini's response
function sanitizeJsonString(raw) {
    let str = raw.trim();
    if (str.startsWith("```")) {
        str = str.replace(/^```(?:json)?\n?/i, "");
        str = str.replace(/\n?```$/, "");
        str = str.trim();
    }
    return str;
}

// Gemini API HTTP POST Call with Strict JSON Schema Formatting
async function fetchGeminiPlan(apiKey, description) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const targetDiet = dietarySelect.value;
    
    const requestPayload = {
        contents: [{
            parts: [{
                text: `Generate a daily culinary plan customized for this user description: "${description}". Target Budget limit is $${targetBudget.toFixed(2)}. Selected dietary requirement: "${targetDiet}".`
            }]
        }],
        systemInstruction: {
            parts: [{
                text: "You are a professional chef. Create an easy-to-cook meal plan adapted to the user's daily schedule. Generate breakfast, lunch, and dinner recipes, raw ingredients categorized for a grocery list, estimated costs, calories, active prep times, 2 smart substitutions, and a budget assessment with a 1-sentence saving tip. Return values conforming exactly to the requested JSON schema."
            }]
        },
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
                type: "OBJECT",
                properties: {
                    description: { type: "STRING" },
                    budget: { type: "NUMBER" },
                    dietary: { type: "STRING" },
                    budgetStatus: { 
                        type: "STRING", 
                        enum: ["Low Cost / Budget Friendly", "Moderate", "Premium Ingredients"] 
                    },
                    budgetTip: { type: "STRING" },
                    meals: {
                        type: "OBJECT",
                        properties: {
                            breakfast: {
                                type: "OBJECT",
                                properties: {
                                    name: { type: "STRING" },
                                    prep: { type: "STRING" },
                                    desc: { type: "STRING" }
                                },
                                required: ["name", "prep", "desc"]
                            },
                            lunch: {
                                type: "OBJECT",
                                properties: {
                                    name: { type: "STRING" },
                                    prep: { type: "STRING" },
                                    desc: { type: "STRING" }
                                },
                                required: ["name", "prep", "desc"]
                            },
                            dinner: {
                                type: "OBJECT",
                                properties: {
                                    name: { type: "STRING" },
                                    prep: { type: "STRING" },
                                    desc: { type: "STRING" }
                                },
                                required: ["name", "prep", "desc"]
                            }
                        },
                        required: ["breakfast", "lunch", "dinner"]
                    },
                    costs: {
                        type: "OBJECT",
                        properties: {
                            breakfast: { type: "NUMBER" },
                            lunch: { type: "NUMBER" },
                            dinner: { type: "NUMBER" }
                        },
                        required: ["breakfast", "lunch", "dinner"]
                    },
                    cals: { type: "INTEGER" },
                    cookingTime: { type: "INTEGER" },
                    grocery: {
                        type: "OBJECT",
                        properties: {
                            produce: { type: "ARRAY", items: { type: "STRING" } },
                            proteins: { type: "ARRAY", items: { type: "STRING" } },
                            pantry: { type: "ARRAY", items: { type: "STRING" } }
                        },
                        required: ["produce", "proteins", "pantry"]
                    },
                    substitutions: {
                        type: "ARRAY",
                        items: {
                            type: "OBJECT",
                            properties: {
                                id: { type: "STRING" },
                                original: { type: "STRING" },
                                sub: { type: "STRING" },
                                label: { type: "STRING" },
                                percent: { type: "STRING" },
                                badge: { type: "STRING" },
                                desc: { type: "STRING" },
                                originalCost: { type: "NUMBER" },
                                newCost: { type: "NUMBER" },
                                type: { type: "STRING" }
                            },
                            required: ["id", "original", "sub", "label", "percent", "badge", "desc", "originalCost", "newCost", "type"]
                        }
                    }
                },
                required: ["meals", "costs", "cals", "cookingTime", "grocery", "substitutions", "budgetStatus", "budgetTip"]
            }
        }
    };
    
    const response = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(requestPayload)
    });
    
    if (!response.ok) {
        const errorJSON = await response.json().catch(() => ({}));
        throw new Error(errorJSON.error?.message || `HTTP Request failed with status ${response.status}`);
    }
    
    const result = await response.json();
    if (!result.candidates || result.candidates.length === 0) {
        throw new Error("No responses generated by Gemini AI models.");
    }
    
    const outputText = result.candidates[0].content.parts[0].text;
    const cleanOutput = sanitizeJsonString(outputText);
    return JSON.parse(cleanOutput);
}

// Core scenario loader to populate markup
function loadScenario(key, resetSubs = true) {
    const scenario = scenarios[key];
    
    if (resetSubs) {
        appliedSubstitutions = {};
    }
    
    // Copy initial costs
    currentCosts = { ...scenario.costs };
    
    renderMealPlan(scenario);
    renderGroceryList(scenario);
    renderSubstitutions(scenario);
    updateBudgetFeasibility();
}

// Render Meal Schedule (Breakfast, Lunch, Dinner)
function renderMealPlan(scenario) {
    let breakfastName = scenario.meals.breakfast.name;
    let lunchName = scenario.meals.lunch.name;
    let dinnerName = scenario.meals.dinner.name;
    
    // Modify labels if substitutions are applied
    scenario.substitutions.forEach(sub => {
        if (appliedSubstitutions[sub.id]) {
            if (sub.type === "breakfast") breakfastName = sub.sub;
            if (sub.type === "lunch") lunchName = sub.sub;
            if (sub.type === "dinner") dinnerName = sub.sub;
        }
    });

    mealPlanContent.innerHTML = `
        <!-- Breakfast -->
        <div class="flex gap-3 items-start border-l-2 border-amber-500/40 pl-3 transition-all duration-300">
            <div class="flex-grow">
                <div class="flex justify-between items-baseline">
                    <h4 class="text-xs font-bold tracking-wider text-zinc-400">BREAKFAST</h4>
                    <span class="text-[10px] text-zinc-500 font-medium">${scenario.meals.breakfast.prep}</span>
                </div>
                <p class="text-sm text-zinc-200 font-bold mt-0.5">${breakfastName}</p>
                <p class="text-xs text-zinc-400 mt-0.5">${scenario.meals.breakfast.desc}</p>
            </div>
        </div>
        <!-- Lunch -->
        <div class="flex gap-3 items-start border-l-2 border-amber-500/40 pl-3 transition-all duration-300">
            <div class="flex-grow">
                <div class="flex justify-between items-baseline">
                    <h4 class="text-xs font-bold tracking-wider text-zinc-400">LUNCH</h4>
                    <span class="text-[10px] text-zinc-500 font-medium">${scenario.meals.lunch.prep}</span>
                </div>
                <p class="text-sm text-zinc-200 font-bold mt-0.5">${lunchName}</p>
                <p class="text-xs text-zinc-400 mt-0.5">${scenario.meals.lunch.desc}</p>
            </div>
        </div>
        <!-- Dinner -->
        <div class="flex gap-3 items-start border-l-2 border-amber-500/40 pl-3 transition-all duration-300">
            <div class="flex-grow">
                <div class="flex justify-between items-baseline">
                    <h4 class="text-xs font-bold tracking-wider text-zinc-400">DINNER</h4>
                    <span class="text-[10px] text-zinc-500 font-medium">${scenario.meals.dinner.prep}</span>
                </div>
                <p class="text-sm text-zinc-200 font-bold mt-0.5">${dinnerName}</p>
                <p class="text-xs text-zinc-400 mt-0.5">${scenario.meals.dinner.desc}</p>
            </div>
        </div>
    `;
    
    // Update summary text indicators at bottom of card
    const cardBottom = mealPlanContent.parentElement.nextElementSibling;
    let activeTime = scenario.cookingTime;
    
    // Special time reduction logic for offline lazy-sunday preset
    if (activeScenarioKey === "lazy-sunday" && appliedSubstitutions["swap-1"]) {
        activeTime -= 65; 
    }
    
    cardBottom.innerHTML = `
        <span>Estimated Active Cooking Time: <strong>${activeTime} mins</strong></span>
        <span>Total Cals: <strong>~${scenario.cals} kcal</strong></span>
    `;
}

// Render Checkbox Grocery List
function renderGroceryList(scenario) {
    let listHtml = "";
    
    const categories = [
        { title: "Fresh Produce", items: scenario.grocery.produce },
        { title: "Proteins & Dairy", items: scenario.grocery.proteins },
        { title: "Pantry & Grains", items: scenario.grocery.pantry }
    ];
    
    categories.forEach(cat => {
        if (cat.items && cat.items.length > 0) {
            listHtml += `
                <div>
                    <h4 class="text-[10px] font-extrabold tracking-wider text-zinc-500 mb-1.5 uppercase">${cat.title}</h4>
                    <div class="space-y-1.5">
            `;
            
            cat.items.forEach((item, index) => {
                let displayedItem = item;
                
                // Dynamically modify grocery list text depending on applied swaps
                if (scenario.substitutions) {
                    scenario.substitutions.forEach(sub => {
                        if (appliedSubstitutions[sub.id]) {
                            if (displayedItem.toLowerCase().includes(sub.original.toLowerCase())) {
                                displayedItem = displayedItem.replace(new RegExp(sub.original, "gi"), `${sub.sub} (Swap)`);
                            }
                        }
                    });
                }

                listHtml += `
                    <label class="custom-checkbox-container text-xs text-zinc-300">
                        <input type="checkbox" class="grocery-item-checkbox">
                        <span class="checkmark"></span>
                        <span class="todo-text">${displayedItem}</span>
                    </label>
                `;
            });
            
            listHtml += `
                    </div>
                </div>
            `;
        }
    });
    
    groceryListContent.innerHTML = listHtml;
    
    // Set checkbox event listeners
    const checkboxes = groceryListContent.querySelectorAll(".grocery-item-checkbox");
    checkboxes.forEach(cb => {
        cb.addEventListener("change", updateGroceryProgress);
    });
    
    updateGroceryProgress();
}

// Update Grocery Completion Progress Bar and Bind copy/clear events
function updateGroceryProgress() {
    const checkboxes = groceryListContent.querySelectorAll(".grocery-item-checkbox");
    const total = checkboxes.length;
    let checkedCount = 0;
    
    checkboxes.forEach(cb => {
        if (cb.checked) checkedCount++;
    });
    
    const percentage = total > 0 ? Math.round((checkedCount / total) * 100) : 0;
    
    groceryProgressBar.style.width = `${percentage}%`;
    groceryProgressPercent.innerText = `${percentage}% Done`;
    
    // Update count labels
    const cardBottom = groceryListContent.parentElement.nextElementSibling;
    cardBottom.innerHTML = `
        <div class="flex gap-3">
            <button id="copy-grocery-btn" class="text-zinc-400 hover:text-white transition flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m-6 4h10m-5-5v10" />
                </svg>
                <span>Copy List</span>
            </button>
            <button id="clear-checkboxes-btn" class="text-amber-500 hover:text-amber-600 transition font-medium">Reset Checked</button>
        </div>
        <span class="text-zinc-500">Gathered: <strong>${checkedCount}/${total}</strong></span>
    `;
    
    // Bind click events
    document.getElementById("clear-checkboxes-btn").addEventListener("click", resetGroceryCheckboxes);
    document.getElementById("copy-grocery-btn").addEventListener("click", copyGroceryListToClipboard);
}

// Copy checklist items to clipboard
function copyGroceryListToClipboard() {
    const items = [];
    const todoTexts = groceryListContent.querySelectorAll(".todo-text");
    
    todoTexts.forEach(span => {
        const checkbox = span.previousElementSibling.previousElementSibling;
        const prefix = checkbox.checked ? "[x] " : "[ ] ";
        items.push(prefix + span.innerText);
    });
    
    if (items.length === 0) {
        showNotification("Clipboard", "No grocery items to copy.", "warning");
        return;
    }
    
    const textToCopy = `ChefDaily Structured Grocery List:\n\n${items.join("\n")}`;
    
    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            showNotification("Clipboard", "Grocery list copied to clipboard!", "success");
        })
        .catch(err => {
            console.error("Clipboard copy failed:", err);
            showNotification("Copy Failed", "Unable to access clipboard.", "warning");
        });
}

// Reset Checkboxes
function resetGroceryCheckboxes() {
    const checkboxes = groceryListContent.querySelectorAll(".grocery-item-checkbox");
    checkboxes.forEach(cb => {
        cb.checked = false;
    });
    updateGroceryProgress();
}

// Render dynamic substitutions cards
function renderSubstitutions(scenario) {
    if (!scenario.substitutions || scenario.substitutions.length === 0) {
        substitutionContent.innerHTML = `<p class="text-xs text-zinc-500 italic">No alternative swaps generated for this plan.</p>`;
        return;
    }
    
    let html = "";
    
    scenario.substitutions.forEach(sub => {
        const isApplied = appliedSubstitutions[sub.id];
        const actionText = isApplied ? "Swap Active (Tap to Undo)" : "Tap to Substitute";
        const borderClass = isApplied ? "border-amber-500/80 bg-amber-500/5 shadow-[0_0_12px_rgba(245,158,11,0.05)]" : "border-zinc-800/50 bg-zinc-900/60";
        const badgeColorClass = isApplied ? "bg-amber-500/20 text-amber-400 border border-amber-500/30" : "bg-rose-500/10 text-rose-400 border border-rose-500/20";
        
        html += `
            <div 
                class="border rounded-xl p-3 flex flex-col gap-1.5 cursor-pointer hover:border-zinc-600 transition-all duration-300 ${borderClass}"
                data-sub-id="${sub.id}"
            >
                <div class="flex justify-between items-center">
                    <span class="text-xs font-bold text-white flex items-center gap-1.5">
                        <span class="text-zinc-500">${sub.original}</span> 
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-zinc-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                        </svg> 
                        <span class="text-amber-500">${sub.sub}</span>
                    </span>
                    <span class="text-[10px] font-mono rounded px-1.5 py-0.5 ${badgeColorClass}">${sub.percent}</span>
                </div>
                <div class="flex items-center justify-between text-xs text-zinc-400 mt-0.5">
                    <span class="text-[10px] text-zinc-500">${sub.desc}</span>
                    <span class="badge-category font-bold scale-90 ${isApplied ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-zinc-300'}">${sub.badge}</span>
                </div>
                <div class="flex justify-between items-center text-[10px] border-t border-zinc-800/60 pt-2 mt-1">
                    <span class="text-zinc-500 font-medium">${actionText}</span>
                    <span class="text-zinc-300 font-bold">
                        Cost shift: <span class="${sub.newCost > sub.originalCost ? 'text-rose-400' : 'text-emerald-400'}">${sub.newCost > sub.originalCost ? '+' : ''}${(sub.newCost - sub.originalCost).toFixed(2)}</span>
                    </span>
                </div>
            </div>
        `;
    });
    
    substitutionContent.innerHTML = html;
    
    // Add event handlers to each substitution container card
    const cards = substitutionContent.querySelectorAll("[data-sub-id]");
    cards.forEach(card => {
        card.addEventListener("click", () => {
            const subId = card.getAttribute("data-sub-id");
            toggleSubstitution(subId);
        });
    });
}

// Toggle substitution state and recalculate values
function toggleSubstitution(subId) {
    const scenario = scenarios[activeScenarioKey];
    const sub = scenario.substitutions.find(s => s.id === subId);
    if (!sub) return;
    
    // Toggle active state
    appliedSubstitutions[subId] = !appliedSubstitutions[subId];
    
    // Recalculate cost
    if (appliedSubstitutions[subId]) {
        currentCosts[sub.type] = sub.newCost;
    } else {
        currentCosts[sub.type] = sub.originalCost;
    }
    
    // Re-render components
    renderMealPlan(scenario);
    renderGroceryList(scenario);
    renderSubstitutions(scenario);
    updateBudgetFeasibility();
}

// Calculate and render budget feasibility meter
function updateBudgetFeasibility() {
    const scenario = scenarios[activeScenarioKey];
    if (!scenario) return;

    let totalCost = 0;
    Object.keys(currentCosts).forEach(k => {
        totalCost += currentCosts[k];
    });
    
    // Update indicator cost text
    indicatorCostText.innerText = `$${totalCost.toFixed(2)}`;
    
    // Update individual cost breakdown displays
    const breakdownContainers = feasibilityStatusBadge.parentElement.nextElementSibling.querySelectorAll(".grid > div > p.font-bold");
    if (breakdownContainers && breakdownContainers.length >= 3) {
        breakdownContainers[0].innerText = `$${currentCosts.breakfast.toFixed(2)}`;
        breakdownContainers[1].innerText = `$${currentCosts.lunch.toFixed(2)}`;
        breakdownContainers[2].innerText = `$${currentCosts.dinner.toFixed(2)}`;
    }
    
    // Compute target budget fill ratio
    let fillRatio = (totalCost / targetBudget) * 100;
    if (fillRatio > 100) fillRatio = 100;
    feasibilityMeterFill.style.width = `${fillRatio}%`;
    
    const variance = targetBudget - totalCost;
    const absVariance = Math.abs(variance).toFixed(2);
    
    let status = "FEASIBLE";
    let statusClass = "badge-feasibility"; 
    let alertBorderClass = "border-emerald-500/20 bg-emerald-500/5";
    let alertIconColor = "text-emerald-500";
    let fillBarColorClass = "bg-emerald-500";
    let varianceColorClass = "text-emerald-400";
    let alertTitle = "Under Budget Goal";
    let alertDesc = `Total cost is $${totalCost.toFixed(2)}, which sits comfortably below your target budget limit of $${targetBudget.toFixed(2)}.`;
    let variancePrefix = "+$";
    
    // SVG icons
    let alertIconSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
        </svg>
    `;
    
    if (totalCost > targetBudget) {
        status = "OVER BUDGET";
        statusClass = "badge-substitution"; 
        alertBorderClass = "border-rose-500/20 bg-rose-500/5";
        alertIconColor = "text-rose-500";
        fillBarColorClass = "bg-rose-500";
        varianceColorClass = "text-rose-400";
        alertTitle = "Exceeds Budget Limit";
        alertDesc = `Total cost is $${totalCost.toFixed(2)}, exceeding your target of $${targetBudget.toFixed(2)}. Try using the substitution panel swaps to reduce cost.`;
        variancePrefix = "-$";
        alertIconSvg = `
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
        `;
    } else if (variance >= 0 && variance <= 3.50) {
        status = "TIGHT BUDGET";
        statusClass = "badge-meal"; 
        alertBorderClass = "border-amber-500/20 bg-amber-500/5";
        alertIconColor = "text-amber-500";
        fillBarColorClass = "bg-amber-500";
        varianceColorClass = "text-amber-400";
        alertTitle = "Approaching Limit";
        alertDesc = `Total cost is $${totalCost.toFixed(2)}, which is within $3.50 of your target. Swapping ingredients could free up additional margin.`;
        variancePrefix = "+$";
        alertIconSvg = `
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
        `;
    }
    
    // Apply classes to calculation elements
    feasibilityStatusBadge.className = `badge-category ${statusClass}`;
    feasibilityStatusBadge.innerText = status;
    
    feasibilityMeterFill.className = `h-full rounded-full transition-all duration-500 ${fillBarColorClass}`;
    
    feasibilityAlertContainer.className = `border rounded-xl p-3 flex flex-col gap-2.5 ${alertBorderClass}`;
    feasibilityAlertIcon.className = `${alertIconColor} mt-0.5 flex-shrink-0`;
    feasibilityAlertIcon.innerHTML = alertIconSvg;
    
    feasibilityAlertTitle.innerText = alertTitle;
    feasibilityAlertDesc.innerText = alertDesc;
    
    budgetVarianceText.className = `font-bold ${varianceColorClass}`;
    budgetVarianceText.innerText = `${variancePrefix}${absVariance}`;

    // Apply Cost Classification and Tip details
    const aiBudgetStatus = document.getElementById("ai-budget-status");
    if (aiBudgetStatus && scenario.budgetStatus) {
        aiBudgetStatus.innerText = scenario.budgetStatus;
        if (scenario.budgetStatus === "Low Cost / Budget Friendly") {
            aiBudgetStatus.className = "text-xs font-extrabold text-emerald-400";
        } else if (scenario.budgetStatus === "Moderate") {
            aiBudgetStatus.className = "text-xs font-extrabold text-amber-400";
        } else {
            aiBudgetStatus.className = "text-xs font-extrabold text-rose-400";
        }
    }
    
    const feasibilityTipText = document.getElementById("feasibility-tip-text");
    if (feasibilityTipText && scenario.budgetTip) {
        feasibilityTipText.innerText = scenario.budgetTip;
    }
}

// Run initial loading sequence
init();
