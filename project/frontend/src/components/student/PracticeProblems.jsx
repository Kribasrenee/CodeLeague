// src/components/student/PracticeProblems.jsx
import React, { useEffect, useState } from "react";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-c";
import "prismjs/themes/prism.css";
import { useAuth } from "../../contexts/AuthContext";
import { Trophy, Clock, Filter, Search, Play } from "lucide-react";

const PracticeProblems = () => {
  const { user, updateXP } = useAuth();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentProblem, setCurrentProblem] = useState(null);
  const [code, setCode] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("pending");
  const [solvedProblems, setSolvedProblems] = useState([]);

  // Timer
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    let interval;
    if (timerActive) {
      interval = setInterval(() => setTimeElapsed((prev) => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive]);

  useEffect(() => {
    if (user?.class) fetchProblems();
  }, [filter, user]);

  const fetchProblems = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (user?.class) params.append("class", user.class);
      if (filter !== "all") params.append("difficulty", filter);

      const res = await fetch(
        `http://localhost:5000/api/admin/problems/student?${params.toString()}`
      );
      const data = await res.json();
      const validProblems = (data || []).filter(
        (p) => Array.isArray(p.testCases) && p.testCases.length > 0
      );
      setProblems(validProblems);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredProblems = problems.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getDifficultyPoints = (difficulty) => {
    switch (difficulty) {
      case "easy":
        return 10;
      case "medium":
        return 25;
      case "hard":
        return 50;
      default:
        return 10;
    }
  };

  const handleStartProblem = (problem) => {
    if (solvedProblems.includes(problem._id)) {
      alert("✅ You already solved this problem. Code is locked.");
      return;
    }
    setCurrentProblem(problem);
    setCode(problem.starterCode || "");
    setResults([]);
    setStatus("pending");
    setTimeElapsed(0);
    setTimerActive(true);
  };

  // ---------------- RUN CODE ----------------
  const handleRunCode = async () => {
    if (!currentProblem) return;

    try {
      const resultsMapped = await Promise.all(
        currentProblem.testCases.map(async (tc) => {
          const res = await fetch("http://localhost:5000/api/run-code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              source_code: code,
              language: "c",
              stdin: tc.input || "",
            }),
          });

          const text = await res.text();
          let data;
          try {
            data = JSON.parse(text);
          } catch {
            throw new Error("Server did not return valid JSON: " + text);
          }

          const stdout = data.result?.stdout?.trim() || "";
          const stderr = data.result?.stderr?.trim() || "";
          const passed = stdout === tc.output && !stderr;

          return {
            input: tc.input,
            expectedOutput: tc.output,
            actualOutput: stderr || stdout,
            passed,
          };
        })
      );

      setResults(resultsMapped);
      const allPassed = resultsMapped.every((r) => r.passed);
      setStatus(allPassed ? "passed" : "failed");
    } catch (err) {
      console.error("Error running code:", err);
      alert("Error running code. Check console for details.");
    }
  };

  // ---------------- SUBMIT CODE ----------------
  const handleSubmitCode = async () => {
    if (!currentProblem) return;

    if (solvedProblems.includes(currentProblem._id)) {
      alert("✅ Already solved. Cannot resubmit.");
      return;
    }

    if (status !== "passed") {
      alert("❌ You must pass all test cases before submitting.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: user._id,
          problemId: currentProblem._id,
          code,
          status,
        }),
      });

      const data = await res.json();
      if (data.error) {
        alert(data.error);
        return;
      }

      setTimerActive(false);
      const points =
        currentProblem.points || getDifficultyPoints(currentProblem.difficulty);

      updateXP(points);
      setSolvedProblems((prev) => [...prev, currentProblem._id]);
      alert(`🎉 Passed & Submitted! You earned ${points} XP.`);
    } catch (err) {
      console.error("Error submitting code:", err);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700">
        <h1 className="text-2xl font-bold text-white mb-2">Practice Problems</h1>
        <p className="text-gray-300">
          Sharpen your coding skills with curated problems for your class
        </p>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 rounded-xl p-4 border border-gray-700 flex gap-4">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2"
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search problems..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg pl-10 pr-4 py-2"
          />
        </div>
      </div>

      {/* Problems Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProblems.length > 0 ? (
          filteredProblems.map((p) => (
            <div
              key={p._id}
              className={`bg-gray-800 rounded-xl p-6 border ${
                solvedProblems.includes(p._id)
                  ? "border-green-500"
                  : "border-gray-700 hover:border-cyan-500/50"
              } transition-all duration-200 group`}
            >
              <h3
                className={`text-lg font-semibold mb-2 ${
                  solvedProblems.includes(p._id)
                    ? "text-green-400"
                    : "text-white group-hover:text-cyan-400"
                }`}
              >
                {p.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4 line-clamp-3">{p.description}</p>
              <div className="flex items-center justify-between mb-4 text-sm text-gray-400">
                <div className="flex items-center">
                  <Trophy className="w-4 h-4 mr-1" />
                  {p.points || getDifficultyPoints(p.difficulty)} XP
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {p.time_limit || "1s"}
                </div>
              </div>
              <button
                onClick={() => handleStartProblem(p)}
                className={`w-full py-2 px-4 rounded-lg flex items-center justify-center ${
                  solvedProblems.includes(p._id)
                    ? "bg-green-700 text-white cursor-not-allowed"
                    : "bg-gradient-to-r from-cyan-600 to-green-600 text-white"
                }`}
                disabled={solvedProblems.includes(p._id)}
              >
                <Play className="w-4 h-4 mr-2" />
                {solvedProblems.includes(p._id) ? "Solved ✅" : "Start Problem"}
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-400 col-span-full text-center">
            No problems available for your class.
          </p>
        )}
      </div>

      {/* Code Editor Modal */}
      {currentProblem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 p-6 rounded-xl w-full max-w-3xl relative space-y-4">
            <h2 className="text-xl font-bold text-white mb-2">{currentProblem.title}</h2>
            <div className="text-cyan-400 font-mono">⏱️ Time: {formatTime(timeElapsed)}</div>

            <Editor
              value={code}
              onValueChange={setCode}
              highlight={(code) => Prism.highlight(code, Prism.languages.c, "c")}
              padding={10}
              className={`bg-gray-800 text-white font-mono rounded-lg w-full h-64 overflow-auto ${
                solvedProblems.includes(currentProblem._id) ? "opacity-70 cursor-not-allowed" : ""
              }`}
              disabled={solvedProblems.includes(currentProblem._id)}
            />

            <div className="flex gap-2">
              {!solvedProblems.includes(currentProblem._id) && (
                <>
                  <button onClick={handleRunCode} className="px-4 py-2 bg-yellow-600 text-white rounded-lg">
                    Run Code
                  </button>
                  <button onClick={handleSubmitCode} className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                    Submit Code
                  </button>
                </>
              )}
              <button
                onClick={() => {
                  setCurrentProblem(null);
                  setResults([]);
                  setCode("");
                  setTimerActive(false);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Close
              </button>
            </div>

            {results.length > 0 && (
              <div className="mt-4 space-y-2">
                <h3 className="text-white font-semibold">Test Case Results:</h3>
                {results.map((r, idx) => (
                  <div
                    key={idx}
                    className={`p-2 rounded ${r.passed ? "bg-green-200 text-green-900" : "bg-red-200 text-red-900"}`}
                  >
                    <p>Input: {r.input}</p>
                    <p>Expected: {r.expectedOutput}</p>
                    <p>Output: {r.actualOutput}</p>
                    <p>Status: {r.passed ? "Passed ✅" : "Failed ❌"}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PracticeProblems;
