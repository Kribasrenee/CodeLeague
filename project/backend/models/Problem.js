import mongoose from "mongoose";

const problemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },

    deptId: { type: String, required: true, trim: true },
    program: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "easy",
    },
    points: { type: Number, default: 10 },
    time_limit: { type: String, default: "1s" },

    language: {
      type: String,
      enum: ["cpp", "python", "java", "c", "javascript"],
      default: "c",
    },

    testCases: [
      {
        input: { type: String, required: true },
        expectedOutput: { type: String, required: true },
      },
    ],

    starterCode: { type: String, default: "" }, // optional starter code
    solutionCode: { type: String, default: "" }, // ✅ add this
  },
  { timestamps: true }
);

export default mongoose.models.Problem ||
  mongoose.model("Problem", problemSchema);
