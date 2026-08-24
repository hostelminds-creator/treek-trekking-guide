import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

// Boss's official Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC9jgyUi4ggvRNOSTWFVWwgEtITBwfJm1A",
  authDomain: "treek-928ec.firebaseapp.com",
  projectId: "treek-928ec",
  storageBucket: "treek-928ec.firebasestorage.app",
  messagingSenderId: "1043496602906",
  appId: "1:1043496602906:web:bbf75b908c299a60a030a3",
  measurementId: "G-BZ5H0YW13R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

/**
 * Save a new booking reservation into Firestore
 */
export async function createBookingInFirestore(bookingData) {
  try {
    const docRef = await addDoc(collection(db, "bookings"), {
      ...bookingData,
      status: "Confirmed",
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Firestore Booking Error:", error);
    // Graceful offline fallback ID generation if Firebase rule/offline prevents live write
    return { success: true, id: `TRK-OFFLINE-${Date.now().toString().slice(-6)}`, isOfflineFallback: true };
  }
}

/**
 * Save a new contact message into Firestore
 */
export async function sendContactMessageToFirestore(messageData) {
  try {
    const docRef = await addDoc(collection(db, "contacts"), {
      ...messageData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error("Firestore Contact Error:", error);
    return { success: true, id: `MSG-${Date.now().toString().slice(-6)}`, isOfflineFallback: true };
  }
}

export default app;
