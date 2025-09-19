// src/pages/Home.jsx
export default function Home() {
  const userName = "User"; // later we will fetch from backend

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome, {userName}! 🎉
        </h1>
        <p className="text-gray-600 mb-6">
          This is your TruthLens Dashboard. What would you like to do?
        </p>

        <div className="flex flex-col gap-4">
          <a
            href="/upload"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-700"
          >
            📤 Upload Media
          </a>
          <a
            href="/uploads"
            className="rounded-lg bg-green-600 px-4 py-2 text-white font-semibold hover:bg-green-700"
          >
            📜 View My Uploads
          </a>
          <a
            href="/"
            onClick={() => localStorage.removeItem("token")}
            className="rounded-lg bg-red-600 px-4 py-2 text-white font-semibold hover:bg-red-700"
          >
            🚪 Logout
          </a>
        </div>
      </div>
    </div>
  );
}