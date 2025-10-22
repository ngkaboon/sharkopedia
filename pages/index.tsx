import { useState, useEffect } from 'react'

export default function Home() {
  const [targetNumber, setTargetNumber] = useState<number>(0)
  const [guess, setGuess] = useState<string>('')
  const [message, setMessage] = useState<string>('')
  const [attempts, setAttempts] = useState<number>(0)
  const [gameWon, setGameWon] = useState<boolean>(false)
  const [guessHistory, setGuessHistory] = useState<number[]>([])

  // Initialize game on mount
  useEffect(() => {
    startNewGame()
  }, [])

  const startNewGame = () => {
    const newNumber = Math.floor(Math.random() * 100) + 1
    setTargetNumber(newNumber)
    setGuess('')
    setMessage('I\'m thinking of a number between 1 and 100. Can you guess it?')
    setAttempts(0)
    setGameWon(false)
    setGuessHistory([])
  }

  const handleGuess = (e: React.FormEvent) => {
    e.preventDefault()

    const guessNumber = parseInt(guess)

    if (isNaN(guessNumber) || guessNumber < 1 || guessNumber > 100) {
      setMessage('Please enter a valid number between 1 and 100')
      return
    }

    const newAttempts = attempts + 1
    setAttempts(newAttempts)
    setGuessHistory([...guessHistory, guessNumber])

    if (guessNumber === targetNumber) {
      setMessage(`Congratulations! You guessed it in ${newAttempts} ${newAttempts === 1 ? 'attempt' : 'attempts'}!`)
      setGameWon(true)
    } else if (guessNumber < targetNumber) {
      setMessage(`Too low! Try a higher number. (Attempt ${newAttempts})`)
    } else {
      setMessage(`Too high! Try a lower number. (Attempt ${newAttempts})`)
    }

    setGuess('')
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800 dark:text-white">
          Number Guessing Game
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
          Guess the number between 1 and 100
        </p>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 mb-4">
          <div className="mb-6">
            <p className={`text-lg text-center font-medium ${
              gameWon
                ? 'text-green-600 dark:text-green-400'
                : 'text-gray-700 dark:text-gray-200'
            }`}>
              {message}
            </p>
          </div>

          {!gameWon ? (
            <form onSubmit={handleGuess} className="space-y-4">
              <div>
                <input
                  type="number"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  placeholder="Enter your guess"
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                  min="1"
                  max="100"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                Submit Guess
              </button>
            </form>
          ) : (
            <button
              onClick={startNewGame}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Play Again
            </button>
          )}

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-center text-gray-600 dark:text-gray-400">
              Attempts: <span className="font-bold text-indigo-600 dark:text-indigo-400">{attempts}</span>
            </p>
          </div>

          {guessHistory.length > 0 && (
            <div className="mt-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Your guesses:</p>
              <div className="flex flex-wrap gap-2">
                {guessHistory.map((num, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                  >
                    {num}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-center">
          <button
            onClick={startNewGame}
            className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium text-sm underline"
          >
            Start New Game
          </button>
        </div>
      </div>
    </main>
  )
}
