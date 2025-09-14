import React, { useEffect, useState } from "react";

const AdminProblems = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [newProblem, setNewProblem] = useState({
    title: "",
    description: "",
    className: "II B.Sc IS",
    difficulty: "easy",
    points: 10,
    time_limit: "1s",
    language: "c",
    testCases: [{ input: "", expectedOutput: "" }],
    solutionCode: "",
  });

  const classList = [
    "I B.Sc CSD", "II B.Sc CSD", "III B.Sc CSD",
    "I B.Sc IS", "II B.Sc IS", "III B.Sc IS",
    "I B.Sc SS", "II B.Sc SS", "III B.Sc SS",
  ];

  useEffect(() => {
    fetchProblems();
  }, []);

  // Fetch all problems
  const fetchProblems = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/admin/problems");
      if (!res.ok) throw new Error(`Status: ${res.status}`);
      const data = await res.json();
      setProblems(data || []);
    } catch (err) {
      console.error("Error fetching problems:", err);
      alert("Failed to fetch problems. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  const parseClass = (classStr) => {
    const [year, program, deptId] = classStr.split(" ");
    return { year, program, deptId };
  };

  const handleProblemSubmit = async (e) => {
    e.preventDefault();
    try {
      const { year, program, deptId } = parseClass(newProblem.className);

      const payload = {
        title: newProblem.title,
        description: newProblem.description,
        year,
        program,
        deptId,
        difficulty: newProblem.difficulty,
        points: newProblem.points,
        time_limit: newProblem.time_limit,
        language: newProblem.language,
        testCases: newProblem.testCases,
        solutionCode: newProblem.solutionCode,
      };

      const res = await fetch("http://localhost:5000/api/admin/problems", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(await res.text());

      alert("Problem added successfully!");
      setNewProblem({
        title: "",
        description: "",
        className: "II B.Sc IS",
        difficulty: "easy",
        points: 10,
        time_limit: "1s",
        language: "c",
        testCases: [{ input: "", expectedOutput: "" }],
        solutionCode: "",
      });

      fetchProblems();
    } catch (err) {
      console.error("Error adding problem:", err);
      alert("Failed to add problem: " + err.message);
    }
  };

  const handleDeleteProblem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this problem?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`http://localhost:5000/api/admin/problems/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(await res.text());
      setProblems((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting problem:", err);
      alert("Failed to delete problem: " + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const handleTestCaseChange = (index, field, value) => {
    const updated = [...newProblem.testCases];
    updated[index][field] = value;
    setNewProblem({ ...newProblem, testCases: updated });
  };

  const addTestCase = () =>
    setNewProblem({
      ...newProblem,
      testCases: [...newProblem.testCases, { input: "", expectedOutput: "" }],
    });

  const removeTestCase = (index) =>
    setNewProblem({
      ...newProblem,
      testCases: newProblem.testCases.filter((_, i) => i !== index),
    });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Manage Problems</h1>
        <p className="text-gray-600">
          Add new coding problems with test cases and solution for specific classes
        </p>
      </div>

      {/* Add Problem Form */}
      <form
        onSubmit={handleProblemSubmit}
        className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4"
      >
        <input
          type="text"
          placeholder="Problem Title"
          value={newProblem.title}
          onChange={(e) => setNewProblem({ ...newProblem, title: e.target.value })}
          className="w-full border rounded-lg p-2"
          required
        />

        <textarea
          placeholder="Problem Description"
          value={newProblem.description}
          onChange={(e) =>
            setNewProblem({ ...newProblem, description: e.target.value })
          }
          className="w-full border rounded-lg p-2"
          rows="4"
          required
        />

        <div className="flex gap-2 flex-wrap">
          <select
            value={newProblem.className}
            onChange={(e) => setNewProblem({ ...newProblem, className: e.target.value })}
            className="flex-1 border rounded-lg p-2"
          >
            {classList.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>

          <select
            value={newProblem.difficulty}
            onChange={(e) => setNewProblem({ ...newProblem, difficulty: e.target.value })}
            className="flex-1 border rounded-lg p-2"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            value={newProblem.language}
            onChange={(e) => setNewProblem({ ...newProblem, language: e.target.value })}
            className="flex-1 border rounded-lg p-2"
          >
            <option value="c">C</option>
            <option value="cpp">C++</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="javascript">JavaScript</option>
          </select>

          <input
            type="number"
            placeholder="Points"
            value={newProblem.points}
            onChange={(e) =>
              setNewProblem({ ...newProblem, points: parseInt(e.target.value) })
            }
            className="w-24 border rounded-lg p-2"
          />

          <input
            type="text"
            placeholder="Time Limit (e.g., 1s)"
            value={newProblem.time_limit}
            onChange={(e) =>
              setNewProblem({ ...newProblem, time_limit: e.target.value })
            }
            className="w-24 border rounded-lg p-2"
          />
        </div>

        {/* Test Cases */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">Test Cases</h3>
          {newProblem.testCases.map((tc, index) => (
            <div
              key={index}
              className="flex gap-2 items-center border p-2 rounded-lg bg-gray-50 flex-wrap"
            >
              <input
                type="text"
                placeholder="Input"
                value={tc.input}
                onChange={(e) => handleTestCaseChange(index, "input", e.target.value)}
                className="flex-1 border rounded-lg p-2"
                required
              />
              <input
                type="text"
                placeholder="Expected Output"
                value={tc.expectedOutput}
                onChange={(e) =>
                  handleTestCaseChange(index, "expectedOutput", e.target.value)
                }
                className="flex-1 border rounded-lg p-2"
                required
              />
              {newProblem.testCases.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeTestCase(index)}
                  className="text-red-500 font-bold px-2"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addTestCase}
            className="text-blue-600 text-sm font-medium"
          >
            + Add Test Case
          </button>
        </div>

        {/* Solution Code */}
        <div className="space-y-1">
          <h3 className="text-lg font-semibold text-gray-800">Solution Code</h3>
          <textarea
            placeholder="Paste the correct solution code here"
            value={newProblem.solutionCode}
            onChange={(e) =>
              setNewProblem({ ...newProblem, solutionCode: e.target.value })
            }
            className="w-full border rounded-lg p-2 font-mono"
            rows="6"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Add Problem
        </button>
      </form>

      {/* Existing Problems */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Existing Problems</h2>
        {loading ? (
          <p>Loading problems...</p>
        ) : problems.length > 0 ? (
          problems.map((p) => (
            <div
              key={p._id}
              className="p-3 border rounded-lg bg-gray-50 flex justify-between items-start flex-wrap"
            >
              <div>
                <p className="font-medium text-gray-900">{p.title}</p>
                <p className="text-sm text-gray-600 mb-2">
                  {p.year} {p.program} {p.deptId} | {p.difficulty} | {p.points} XP | {p.time_limit} |{" "}
                  {p.language?.toUpperCase()}
                </p>
                <div className="pl-4 space-y-1">
                  {p.testCases?.map((tc, idx) => (
                    <div key={idx} className="text-xs text-gray-700 flex gap-2 flex-wrap">
                      <span className="font-mono bg-gray-200 px-2 rounded">Input: {tc.input}</span>
                      <span className="font-mono bg-green-200 px-2 rounded">Output: {tc.expectedOutput}</span>
                    </div>
                  ))}
                </div>
                {p.solutionCode && (
                  <pre className="mt-2 bg-gray-100 p-2 rounded text-xs font-mono">{p.solutionCode}</pre>
                )}
              </div>
              <button
                onClick={() => handleDeleteProblem(p._id)}
                disabled={deletingId === p._id}
                className={`px-3 py-1 rounded-lg ${
                  deletingId === p._id
                    ? "bg-gray-300 text-gray-700 cursor-not-allowed"
                    : "bg-red-500 text-white hover:bg-red-600"
                }`}
              >
                {deletingId === p._id ? "Deleting..." : "Delete"}
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No problems added yet.</p>
        )}
      </div>
    </div>
  );
};

export default AdminProblems;
