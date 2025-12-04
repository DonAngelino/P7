"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Question = { 
  text: string; 
  answer: string; 
  opt1?: string;
  opt2?: string;
  opt3?: string;
  opt4?: string;
};

type Quiz = { 
  id: number; 
  subject: string; 
  multipleChoice: Question[]; 
  identification: Question[]; 
  trueFalse: Question[]; 
  date: string;
  score?: number | null; // track student score
};

// Helper functions for localStorage
const getQuizzesFromStorage = (): Quiz[] => {
  if (typeof window === "undefined") return [];
  const saved = localStorage.getItem("quizzes");
  return saved ? JSON.parse(saved) : [];
};

const saveQuizzesToStorage = (quizzes: Quiz[]) => {
  localStorage.setItem("quizzes", JSON.stringify(quizzes));
};

export default function Quiz() {
  const [quizzes, setQuizzes] = useState<Quiz[]>(() => getQuizzesFromStorage());
  const [subject, setSubject] = useState("");
  const [numMC, setNumMC] = useState(2);
  const [numID, setNumID] = useState(2);
  const [numTF, setNumTF] = useState(2);
  const [mcQuestions, setMCQuestions] = useState<Question[]>([]);
  const [idQuestions, setIDQuestions] = useState<Question[]>([]);
  const [tfQuestions, setTFQuestions] = useState<Question[]>([]);
  const [step, setStep] = useState<"form"|"questions"|"takeQuiz"|"showScore">("form");
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [mcAnswers, setMCAnswers] = useState<string[]>([]);
  const [idAnswers, setIDAnswers] = useState<string[]>([]);
  const [tfAnswers, setTFAnswers] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  useEffect(() => {
    setQuizzes(getQuizzesFromStorage());
  }, []);

  const handleStartCreating = () => {
    if (!subject.trim()) return alert("Enter a subject!");
    setMCQuestions(Array.from({ length: numMC }, () => ({ text: "", answer: "", opt1:"", opt2:"", opt3:"", opt4:"" })));
    setIDQuestions(Array.from({ length: numID }, () => ({ text: "", answer: "" })));
    setTFQuestions(Array.from({ length: numTF }, () => ({ text: "", answer: "" })));
    setStep("questions");
  };

  const handleSubmitQuiz = () => {
    const newQuiz: Quiz = {
      id: Date.now(),
      subject,
      multipleChoice: mcQuestions,
      identification: idQuestions,
      trueFalse: tfQuestions,
      date: new Date().toLocaleDateString(),
      score: null,
    };
    const updated = [newQuiz, ...quizzes];
    setQuizzes(updated);
    saveQuizzesToStorage(updated);

    setSubject(""); 
    setNumMC(2); 
    setNumID(2); 
    setNumTF(2); 
    setStep("form");
  };

  const startQuiz = (quiz: Quiz) => {
    setCurrentQuiz(quiz);
    setMCAnswers(Array(quiz.multipleChoice.length).fill(""));
    setIDAnswers(Array(quiz.identification.length).fill(""));
    setTFAnswers(Array(quiz.trueFalse.length).fill(""));
    setScore(0);
    setStep("takeQuiz");
  };

  const submitQuizAnswers = () => {
    if (!currentQuiz) return;
    let sc = 0;
    currentQuiz.multipleChoice.forEach((q, i) => { if(mcAnswers[i]?.trim().toLowerCase()===q.answer.trim().toLowerCase()) sc++; });
    currentQuiz.identification.forEach((q, i) => { if(idAnswers[i]?.trim().toLowerCase()===q.answer.trim().toLowerCase()) sc++; });
    currentQuiz.trueFalse.forEach((q, i) => { if(tfAnswers[i]?.trim().toLowerCase()===q.answer.trim().toLowerCase()) sc++; });
    setScore(sc);

    const updatedQuizzes = quizzes.map(q => q.id === currentQuiz.id ? { ...q, score: sc } : q);
    setQuizzes(updatedQuizzes);
    saveQuizzesToStorage(updatedQuizzes);

    setStep("showScore");
  };

  return (
    <div className="min-h-screen bg-[url('/bg.jpg')] bg-cover bg-center relative text-white flex flex-col items-center py-10">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/80 via-purple-800/70 to-pink-700/60 z-0"></div>

      <div className="relative w-full max-w-5xl z-10 flex flex-col gap-8">
        <div className="flex justify-between items-center mb-4">
          <Link href="/dashboard" className="px-4 py-2 bg-white/10 backdrop-blur-xl rounded-lg border border-white/20 hover:bg-white/20 transition">← Back</Link>
          <h1 className="text-3xl font-bold text-center flex-1">
            {step==="form"||step==="questions"?"Quiz Creator":step==="takeQuiz"?currentQuiz?.subject:"Your Score"}
          </h1>
          <div></div>
        </div>

        {/* Step 1: Form */}
        {step==="form" && (
          <div className="bg-white/10 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg w-full flex flex-col gap-4">
            <h2 className="text-2xl font-bold">Create New Quiz</h2>
            <input type="text" placeholder="Subject" value={subject} onChange={e=>setSubject(e.target.value)} className="px-4 py-2 rounded bg-white/10 text-white placeholder-white/70 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
            <div className="flex gap-4">
              <input type="number" placeholder="Multiple Choice" value={numMC} min={0} onChange={e=>setNumMC(Number(e.target.value))} className="flex-1 px-4 py-2 rounded bg-white/10 text-white border border-white/20"/>
              <input type="number" placeholder="Identification" value={numID} min={0} onChange={e=>setNumID(Number(e.target.value))} className="flex-1 px-4 py-2 rounded bg-white/10 text-white border border-white/20"/>
              <input type="number" placeholder="True/False" value={numTF} min={0} onChange={e=>setNumTF(Number(e.target.value))} className="flex-1 px-4 py-2 rounded bg-white/10 text-white border border-white/20"/>
            </div>
            <button onClick={handleStartCreating} className="px-6 py-2 bg-purple-600/70 hover:bg-purple-700 rounded-lg font-semibold transition">Next</button>
          </div>
        )}

        {/* Step 2: Questions */}
        {step === "questions" && (
          <div className="bg-white/10 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg w-full flex flex-col gap-6">
            <h2 className="text-2xl font-bold">Enter Questions for {subject}</h2>

            {/* Multiple Choice */}
            <div>
              <h3 className="font-bold mb-2">Multiple Choice Questions</h3>
              {mcQuestions.map((q, idx) => (
                <div key={idx} className="flex flex-col gap-2 mb-4">
                  <input
                    type="text"
                    placeholder={`Question ${idx + 1}`}
                    value={q.text}
                    onChange={(e) => {
                      const arr = [...mcQuestions];
                      arr[idx].text = e.target.value;
                      setMCQuestions(arr);
                    }}
                    className="px-4 py-2 rounded bg-white/10 border border-white/20 text-white placeholder-white/70"
                  />
                  {["opt1","opt2","opt3","opt4"].map((optKey, optIdx) => (
                    <label key={optKey} className="flex items-center gap-2 text-white cursor-pointer">
                      <input
                        type="radio"
                        name={`mc-correct-${idx}`}
                        value={q[optKey as keyof Question] || ""}
                        checked={q.answer === q[optKey as keyof Question]}
                        onChange={(e) => {
                          const arr = [...mcQuestions];
                          arr[idx].answer = e.target.value;
                          setMCQuestions(arr);
                        }}
                        className="accent-purple-400 w-5 h-5"
                      />
                      <input
                        type="text"
                        placeholder={`Option ${optIdx + 1}`}
                        value={q[optKey as keyof Question] || ""}
                        onChange={(e) => {
                          const arr = [...mcQuestions];
                          arr[idx][optKey as keyof Question] = e.target.value;
                          setMCQuestions(arr);
                        }}
                        className="px-2 py-1 rounded bg-white/10 border border-white/20 text-white placeholder-white/70 flex-1"
                      />
                    </label>
                  ))}
                </div>
              ))}
            </div>

            {/* Identification */}
            <div>
              <h3 className="font-bold mb-2">Identification Questions</h3>
              {idQuestions.map((q, idx) => (
                <div key={idx} className="flex flex-col gap-2 mb-4">
                  <input
                    type="text"
                    placeholder={`Question ${idx + 1}`}
                    value={q.text}
                    onChange={(e) => {
                      const arr = [...idQuestions];
                      arr[idx].text = e.target.value;
                      setIDQuestions(arr);
                    }}
                    className="px-4 py-2 rounded bg-white/10 border border-white/20 text-white placeholder-white/70"
                  />
                  <input
                    type="text"
                    placeholder="Correct Answer"
                    value={q.answer}
                    onChange={(e) => {
                      const arr = [...idQuestions];
                      arr[idx].answer = e.target.value;
                      setIDQuestions(arr);
                    }}
                    className="px-4 py-2 rounded bg-white/10 border border-white/20 text-white placeholder-white/70"
                  />
                </div>
              ))}
            </div>

            {/* True/False */}
            <div>
              <h3 className="font-bold mb-2">True/False Questions</h3>
              {tfQuestions.map((q, idx) => (
                <div key={idx} className="flex flex-col gap-2 mb-4">
                  <input
                    type="text"
                    placeholder={`Question ${idx + 1}`}
                    value={q.text}
                    onChange={(e) => {
                      const arr = [...tfQuestions];
                      arr[idx].text = e.target.value;
                      setTFQuestions(arr);
                    }}
                    className="px-4 py-2 rounded bg-white/10 border border-white/20 text-white placeholder-white/70"
                  />
                  <div className="flex gap-4">
                    {["True","False"].map(v => (
                      <label key={v} className="flex items-center gap-2 text-white cursor-pointer">
                        <input
                          type="radio"
                          name={`tf-correct-${idx}`}
                          value={v}
                          checked={q.answer === v}
                          onChange={(e) => {
                            const arr = [...tfQuestions];
                            arr[idx].answer = e.target.value;
                            setTFQuestions(arr);
                          }}
                          className="accent-blue-400 w-5 h-5"
                        />
                        {v}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button onClick={handleSubmitQuiz} className="px-6 py-2 bg-purple-600/70 hover:bg-purple-700 rounded-lg font-semibold transition">Submit Quiz</button>
          </div>
        )}

        {/* Step 3: Take Quiz */}
        {step==="takeQuiz" && currentQuiz && (
          <div className="w-full flex flex-col gap-6">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold text-white">Quiz: {currentQuiz.subject}</h2>
              <p className="text-white/70">{`${mcAnswers.filter(a=>a).length + idAnswers.filter(a=>a).length + tfAnswers.filter(a=>a).length} / ${currentQuiz.multipleChoice.length + currentQuiz.identification.length + currentQuiz.trueFalse.length}`}</p>
            </div>

            <div className="w-full bg-white/20 rounded-full h-3 mb-4">
              <div className="bg-purple-500 h-3 rounded-full transition-all" style={{
                width: `${((mcAnswers.filter(a=>a).length + idAnswers.filter(a=>a).length + tfAnswers.filter(a=>a).length) / (currentQuiz.multipleChoice.length + currentQuiz.identification.length + currentQuiz.trueFalse.length))*100}%`
              }}></div>
            </div>

            {/* Multiple Choice */}
            {currentQuiz.multipleChoice.map((q,i)=>(
              <div key={i} className="bg-white/10 backdrop-blur-xl border border-purple-500/30 rounded-xl p-4 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
                <p className="font-semibold mb-2 text-white">{q.text}</p>
                {[q.opt1,q.opt2,q.opt3,q.opt4].map(opt=>opt && (
                  <label key={opt} className="flex items-center gap-2 text-white font-medium cursor-pointer">
                    <input 
                      type="radio" 
                      name={`mc-${i}`} 
                      value={opt} 
                      checked={mcAnswers[i]===opt} 
                      onChange={e=> {
                        const a = [...mcAnswers]; 
                        a[i] = e.target.value; 
                        setMCAnswers(a);
                      }} 
                      className="accent-purple-400 w-5 h-5"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            ))}

            {/* Identification */}
            {currentQuiz.identification.map((q,i)=>(
              <div key={i} className="bg-white/10 backdrop-blur-xl border border-green-500/30 rounded-xl p-4 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
                <p className="font-semibold mb-2 text-white">{q.text}</p>
                <input 
                  type="text" 
                  placeholder="Your answer" 
                  value={idAnswers[i]} 
                  onChange={e=>{
                    const a=[...idAnswers]; 
                    a[i]=e.target.value; 
                    setIDAnswers(a);
                  }} 
                  className="px-4 py-2 rounded w-full text-black focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                />
              </div>
            ))}

            {/* True/False */}
            {currentQuiz.trueFalse.map((q,i)=>(
              <div key={i} className="bg-white/10 backdrop-blur-xl border border-blue-500/30 rounded-xl p-4 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1">
                <p className="font-semibold mb-2 text-white">{q.text}</p>
                <div className="flex gap-6">
                  {["True","False"].map(v=>(
                    <label key={v} className="cursor-pointer flex items-center gap-2 text-white font-medium">
                      <input 
                        type="radio" 
                        name={`tf-${i}`} 
                        value={v} 
                        checked={tfAnswers[i]===v} 
                        onChange={e=>{
                          const a=[...tfAnswers]; 
                          a[i]=e.target.value; 
                          setTFAnswers(a);
                        }} 
                        className="accent-blue-400 w-5 h-5"
                      />
                      {v}
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <button onClick={submitQuizAnswers} className="mt-4 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 rounded-xl font-bold text-white shadow-lg transition transform hover:-translate-y-1 hover:shadow-2xl">
              Submit Quiz
            </button>
          </div>
        )}

        {/* Step 4: Show Score */}
        {step==="showScore" && currentQuiz && (
          <div className="bg-white/10 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg w-full text-center flex flex-col gap-4">
            <h2 className="text-2xl font-bold">Quiz Completed!</h2>
            <p className="text-xl">You scored {score} out of {currentQuiz.multipleChoice.length+currentQuiz.identification.length+currentQuiz.trueFalse.length}</p>
            <button onClick={()=>setStep("form")} className="px-6 py-2 bg-purple-600/70 hover:bg-purple-700 rounded-lg font-semibold transition">Back to Quiz Creator</button>
          </div>
        )}

        {/* Existing Quizzes */}
        {step!=="takeQuiz" && step!=="showScore" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {quizzes.map(quiz=>(
              <div key={quiz.id} className="bg-white/15 backdrop-blur-xl p-6 rounded-xl border border-white/20 shadow-lg hover:shadow-2xl hover:scale-105 transition transform relative">
                <h3 className="text-xl font-bold mb-2">{quiz.subject}</h3>
                <p className="text-white/70 mb-2">{quiz.multipleChoice.length} MC, {quiz.identification.length} ID, {quiz.trueFalse.length} TF</p>
                <p className="text-white/50 text-sm mb-4">{quiz.date}</p>
                {quiz.score !== null && <p className="text-green-300 font-semibold mb-2">Score: {quiz.score}</p>}
                <button onClick={()=>startQuiz(quiz)} className="absolute bottom-4 right-4 px-4 py-2 bg-purple-500 rounded-lg hover:bg-purple-600 transition">Take Quiz</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
