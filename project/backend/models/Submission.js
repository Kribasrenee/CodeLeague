import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  studentId: { type: String, required: true },
  problemId: { type: String, required: true },
  code: { type: String, required: true },
  language_id: { type: Number, required: true },
  result: { type: Array, required: true }, // store array of test case results
  passed: { type: Boolean, required: true }, // indicates if all test cases passed
  submittedAt: { type: Date, default: Date.now },
});

export default mongoose.model("Submission", submissionSchema);
