// ============================================================
//  🔥 FIREBASE CONFIGURATION — GOPI CREATION
// ============================================================
//  
//  👉 SETUP INSTRUCTIONS (One-time, takes 2 minutes):
//
//  1. Go to: https://console.firebase.google.com
//  2. Click "Add project" → Name: gopi-creation → Continue
//     → Disable Google Analytics → Create Project
//  3. Left sidebar → "Firestore Database" → "Create database"
//     → "Start in test mode" → Region: asia-south1 → Enable
//  4. Click ⚙️ gear icon → "Project Settings"
//     → Scroll down → Click </> (Web) icon
//     → App nickname: gopi-web → Register app
//  5. Copy the values from the firebaseConfig shown and
//     replace the placeholder values below.
//
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyDqtXh5_67_MriAVZsP0Esvzfj8ivaEl2s",
  authDomain: "gopi-creation-687fa.firebaseapp.com",
  projectId: "gopi-creation-687fa",
  storageBucket: "gopi-creation-687fa.firebasestorage.app",
  messagingSenderId: "1043517794437",
  appId: "1:1043517794437:web:e63f70c5522b10b151a1ec"
};

// ============================================================
//  ⚠️ DO NOT EDIT BELOW THIS LINE
// ============================================================

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

// Firestore collection reference for products
const productsCollection = db.collection('products');

// Check if Firebase is configured
function isFirebaseConfigured() {
    return firebaseConfig.apiKey !== "YOUR_API_KEY_HERE" &&
           firebaseConfig.projectId !== "YOUR_PROJECT_ID";
}
