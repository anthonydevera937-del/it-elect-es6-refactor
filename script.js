// STEP 2: Use let/const instead of var
const developerName = "Student"; 
let projectStatus = "In Progress";

// STEP 5: Default Parameters
const initializeProject = (name = "Default Project") => {
    // STEP 4: Template Literals
    console.log(`Starting project: ${name}`);
};

// STEP 3: Arrow Functions
const calculateTotal = (price, tax = 0.12) => price + (price * tax);

// STEP 5: Spread Operator (Arrays & Objects)
const baseFeatures = ["Auth", "Database"];
const allFeatures = [...baseFeatures, "API", "Modern UI"];

const userProfile = { username: "coder123", level: 5 };
const updatedProfile = { ...userProfile, active: true };

// STEP 5: Destructuring
const { username, level } = updatedProfile;

// --- Execution ---
initializeProject("ES6 Refactor Tool");
console.log(`Developer: ${developerName}`);
console.log(`Tax Included: ${calculateTotal(100)}`);
console.log("Features list:", allFeatures);
console.log(`User ${username} is at level ${level}.`);