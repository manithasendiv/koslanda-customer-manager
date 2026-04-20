import { auth, db, storage, functions } from './firebase/config'

export default function App() {
  console.log('Firebase Auth:', auth)
  console.log('Firestore:', db)
  console.log('Storage:', storage)
  console.log('Functions:', functions)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow rounded-xl p-8 text-center">
        <h1 className="text-3xl font-bold text-green-700 mb-2">
          Plantation Investment System
        </h1>
        <p className="text-gray-600">Firebase connected successfully</p>
      </div>
    </div>
  )
}