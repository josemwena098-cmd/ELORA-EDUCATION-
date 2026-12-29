firebase.initializeApp({
  apiKey: "AIzaSyCDjz1yrtXyjMeTLuVECYz5n68OsfVpMSI",
  authDomain: "elora-education.firebaseapp.com",
  projectId: "elora-education",
  // BADILISHA: nakili URL halisi kutoka Firebase > Realtime Database
  databaseURL: "https://elora-education-default-rtdb.firebaseio.com"
});
const db = firebase.database(), $ = id => document.getElementById(id);
function el(tag, text, cls) { const e = document.createElement(tag); e.textContent = text || ""; if (cls) e.className = cls; return e; }
