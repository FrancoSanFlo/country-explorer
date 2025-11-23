"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { fetchCountriesForQuiz } from "@/app/lib/data";

export default function QuizClient({ locale }) {
  const t = useTranslations("quiz");
  const [countries, setCountries] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [correctAnswer, setCorrectAnswer] = useState(null);
  const [options, setOptions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const TOTAL_QUESTIONS = 10;

  // Load best streak from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("quiz-best-streak");
    if (saved) setBestStreak(parseInt(saved, 10));
  }, []);

  // Load initial quiz
  useEffect(() => {
    loadNewQuestion();
  }, []);

  const loadNewQuestion = async () => {
    setLoading(true);
    setSelectedAnswer(null);

    try {
      const quizCountries = await fetchCountriesForQuiz(4);
      
      if (quizCountries.length < 4) {
        console.error("Not enough countries for quiz");
        return;
      }

      // Random correct answer
      const correctIndex = Math.floor(Math.random() * 4);
      const correct = quizCountries[correctIndex];

      setCountries(quizCountries);
      setCorrectAnswer(correct.name);
      setOptions(quizCountries.map(c => c.name));
    } catch (error) {
      console.error("Error loading quiz question:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerClick = (answer) => {
    if (selectedAnswer !== null) return; // Already answered

    setSelectedAnswer(answer);

    const isCorrect = answer === correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
      const newStreak = streak + 1;
      setStreak(newStreak);
      
      if (newStreak > bestStreak) {
        setBestStreak(newStreak);
        localStorage.setItem("quiz-best-streak", newStreak.toString());
      }
    } else {
      setStreak(0);
    }

    // Wait 2 seconds before next question
    setTimeout(() => {
      if (currentQuestion + 1 < TOTAL_QUESTIONS) {
        setCurrentQuestion(currentQuestion + 1);
        loadNewQuestion();
      } else {
        setGameOver(true);
      }
    }, 2000);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setStreak(0);
    setGameOver(false);
    setSelectedAnswer(null);
    loadNewQuestion();
  };

  if (loading && currentQuestion === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="loading-dots mb-4">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p className="text-primary-600">{t("loading")}</p>
        </div>
      </div>
    );
  }

  if (gameOver) {
    const percentage = Math.round((score / TOTAL_QUESTIONS) * 100);
    let message = "";
    
    if (percentage === 100) message = t("perfect");
    else if (percentage >= 80) message = t("excellent");
    else if (percentage >= 60) message = t("good");
    else if (percentage >= 40) message = t("notBad");
    else message = t("keepTrying");

    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="card p-8">
            <h1 className="text-4xl font-bold text-primary-900 mb-4">
              {t("gameOver")}
            </h1>

            <div className="text-6xl font-bold text-accent-600 my-8">
              {score}/{TOTAL_QUESTIONS}
            </div>

            <p className="text-2xl text-primary-700 mb-6">{message}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-primary-50 p-4 rounded-lg">
                <p className="text-sm text-primary-600 mb-1">{t("percentage")}</p>
                <p className="text-2xl font-bold text-primary-900">{percentage}%</p>
              </div>
              <div className="bg-accent-50 p-4 rounded-lg">
                <p className="text-sm text-accent-600 mb-1">{t("bestStreak")}</p>
                <p className="text-2xl font-bold text-accent-800">{bestStreak} 🔥</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={handleRestart} className="btn-primary">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {t("playAgain")}
              </button>

              <Link href={`/${locale}`} className="btn-secondary">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                {t("backHome")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentFlag = countries.find(c => c.name === correctAnswer);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            {t("title")}
          </h1>
          <p className="text-lg text-primary-600">{t("subtitle")}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-primary-700">
              {t("question")} {currentQuestion + 1}/{TOTAL_QUESTIONS}
            </span>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-primary-700">
                {t("score")}: {score}
              </span>
              {streak > 0 && (
                <span className="text-sm font-medium text-accent-700">
                  🔥 {streak}
                </span>
              )}
            </div>
          </div>
          <div className="w-full bg-primary-200 rounded-full h-2.5">
            <div
              className="bg-accent-600 h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / TOTAL_QUESTIONS) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="card p-8">
          <h2 className="text-xl font-semibold text-primary-900 mb-6 text-center">
            {t("whichCountry")}
          </h2>

          {/* Flag Display */}
          {currentFlag && (
            <div className="relative w-full max-w-md h-64 mx-auto mb-8 rounded-lg overflow-hidden border-4 border-primary-200 shadow-lg">
              <Image
                src={currentFlag.flag}
                alt="Country flag"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 448px"
                priority
              />
            </div>
          )}

          {/* Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === correctAnswer;
              const showResult = selectedAnswer !== null;

              let buttonClass = "w-full p-4 text-left rounded-lg border-2 transition-all duration-200 font-medium ";
              
              if (showResult) {
                if (isCorrect) {
                  buttonClass += "bg-green-50 border-green-500 text-green-800";
                } else if (isSelected && !isCorrect) {
                  buttonClass += "bg-red-50 border-red-500 text-red-800";
                } else {
                  buttonClass += "bg-primary-50 border-primary-200 text-primary-600";
                }
              } else {
                buttonClass += "bg-white border-primary-300 text-primary-900 hover:bg-primary-50 hover:border-accent-500 cursor-pointer";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(option)}
                  disabled={selectedAnswer !== null}
                  className={buttonClass}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && isCorrect && (
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                    {showResult && isSelected && !isCorrect && (
                      <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

