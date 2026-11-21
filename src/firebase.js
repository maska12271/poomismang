import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore/lite'

// Paste the config from Firebase console → Project settings → Your apps → Web app.
// These values are public by design; the data is protected by firestore.rules.
const firebaseConfig = {
  apiKey: 'AIzaSyBX-kiyaJusEHBa0hgwXhY-JIi7ONQJMcU',
  authDomain: 'visilnitsa.firebaseapp.com',
  projectId: 'visilnitsa',
  storageBucket: 'visilnitsa.firebasestorage.app',
  messagingSenderId: '793083392877',
  appId: '1:793083392877:web:9011152d304b724f9ce064',
}

export const db = getFirestore(initializeApp(firebaseConfig))
