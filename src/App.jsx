import { useState } from "react";

function App() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-center">
      <div>
        <h1 className="text-5xl font-bold mb-4 text-black">
          Conditonal Rendering App
        </h1>

        <button
          onClick={() => setIsVisible(!isVisible)}
          className="bg-indigo-500 text-white px-5 py-2 rounded-lg hover:bg-indigo-600 transition "
        >
          {isVisible ? "Hide Content" : "Show Content"}
        </button>

        {isVisible && (
          <div className="mt-4 p-4 bg-neutral-300 rounded-lg text-slate-950 text-xl">
            <p> ✅ This content is displayed conditionally.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
