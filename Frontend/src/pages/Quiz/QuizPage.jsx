import { useState, useEffect } from "react";
import API from "../../api/api";
import {
  Brain,
  CheckCircle,
  XCircle,
  Loader,
  Trophy,
  ArrowRight,
} from "lucide-react";

const QuizApp = () => {
  const [category, setCategory] = useState("");
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [showResult, setShowResult] = useState(false);

  const categories = [
    {
      label: "Programming Languages",
      options: [
        { label: "JavaScript", value: "cms" },
        { label: "Python", value: "Python" },
        { label: "Java", value: "Java" },
        { label: "C++", value: "C++" },
        { label: "C", value: "C" },
        { label: "C#", value: "C#" },
        { label: "PHP", value: "PHP" },
        { label: "MySQL", value: "MySQL" },
        { label: "HTML", value: "HTML" },
        { label: "CSS", value: "CSS" },
      ],
    },
    {
      label: "Placement / IT Topics",
      options: [
        { label: "Data Structures", value: "Data Structures" },
        { label: "Algorithms", value: "Algorithms" },
        { label: "Operating Systems", value: "Operating Systems" },
        { label: "Computer Networks", value: "Networking" },
        { label: "DBMS", value: "Databases" },
        { label: "OOP", value: "OOP" },
        { label: "Software Engineering", value: "Software Engineering" },
        { label: "Aptitude & Logical Reasoning", value: "Aptitude" },
        { label: "Web Development", value: "Web Development" },
        { label: "Cloud / DevOps Basics", value: "Cloud Computing" },
      ],
    },
  ];

  useEffect(() => {
    if (!category) return;

    const fetchQuiz = async () => {
      setLoading(true);
      try {
        const res = await API.get(
          `/quiz/questions?category=${category}&limit=10`
        );

        const formattedQuestions = res.data.map((q) => {
          const options = Object.values(q.answers).filter((opt) => opt);
          return {
            id: q.id,
            question: q.question,
            options,
            correct_answer: q.correct_answer,
            answersObj: q.answers,
          };
        });

        setQuestions(formattedQuestions);
        setCurrentIndex(0);
        setScore(0);
        setSelectedOption("");
        setShowResult(false);
      } catch (err) {
        console.error("Error fetching quiz:", err);
        setQuestions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [category]);

  const handleNext = () => {
    if (selectedOption) {
      const current = questions[currentIndex];
      if (current.answersObj[current.correct_answer] === selectedOption) {
        setScore((prev) => prev + 1);
      }
      setSelectedOption("");
      if (currentIndex + 1 >= questions.length) {
        setShowResult(true);
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    }
  };

  const resetQuiz = () => {
    setCategory("");
    setQuestions([]);
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption("");
    setShowResult(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-md mb-4">
            <Brain className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Quiz Master
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Test your knowledge and improve your skills
          </p>
        </div>

        {/* Category Selector */}
        {!category && (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Select Quiz Category
            </h2>
            <div className="space-y-4">
              {categories.map((group) => (
                <div key={group.label}>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    {group.label}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {group.options.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setCategory(opt.value)}
                        className="px-4 py-3 bg-gradient-to-br from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 border-2 border-indigo-200 hover:border-indigo-400 rounded-xl text-gray-700 font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-md"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quiz Section */}
        {category && (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
                <p className="text-gray-600 text-lg font-medium">
                  Loading quiz...
                </p>
              </div>
            ) : questions.length === 0 ? (
              <div className="text-center py-20">
                <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">
                  No questions found for this category.
                </p>
                <button
                  onClick={resetQuiz}
                  className="mt-6 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition-colors"
                >
                  Try Another Category
                </button>
              </div>
            ) : showResult ? (
              <div className="text-center py-20 px-6">
                <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-6" />
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Quiz Completed!
                </h2>
                <div className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl px-12 py-6 mb-8">
                  <p className="text-lg mb-2">Your Score</p>
                  <p className="text-6xl font-bold">
                    {score}{" "}
                    <span className="text-3xl">/ {questions.length}</span>
                  </p>
                </div>
                <div className="mb-8">
                  <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full transition-all duration-500"
                      style={{ width: `${(score / questions.length) * 100}%` }}
                    />
                  </div>
                  <p className="text-gray-600">
                    {score >= questions.length * 0.8
                      ? "🎉 Excellent! Keep it up!"
                      : score >= questions.length * 0.5
                      ? "👍 Good job! Keep practicing!"
                      : "💪 Keep learning and try again!"}
                  </p>
                </div>
                <button
                  onClick={resetQuiz}
                  className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Select Another Category
                </button>
              </div>
            ) : (
              <div className="p-8">
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-gray-600">
                      Question {currentIndex + 1} of {questions.length}
                    </span>
                    <span className="text-sm font-semibold text-indigo-600">
                      Score: {score}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-300"
                      style={{
                        width: `${
                          ((currentIndex + 1) / questions.length) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>

                {/* Question */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {questions[currentIndex].question}
                  </h2>

                  {/* Options */}
                  <div className="grid gap-4">
                    {questions[currentIndex].options.map((opt, idx) => (
                      <button
                        key={opt}
                        onClick={() => setSelectedOption(opt)}
                        className={`px-6 py-4 border-2 rounded-xl text-left font-medium transition-all duration-300 transform hover:scale-102 ${
                          selectedOption === opt
                            ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-indigo-500 shadow-lg scale-102"
                            : "bg-white text-gray-700 border-gray-300 hover:border-indigo-400 hover:shadow-md"
                        }`}
                      >
                        <span className="font-bold mr-3">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Next Button */}
                <button
                  onClick={handleNext}
                  disabled={!selectedOption}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:cursor-not-allowed"
                >
                  {currentIndex + 1 >= questions.length
                    ? "Finish Quiz"
                    : "Next Question"}
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizApp;
