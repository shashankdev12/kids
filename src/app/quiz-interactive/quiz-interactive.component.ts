import { Component, OnInit } from '@angular/core';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  hint: string;
  selectedAnswer?: number;
}

@Component({
  selector: 'app-quiz-interactive',
  templateUrl: './quiz-interactive.component.html',
  styleUrls: ['./quiz-interactive.component.css']
})
export class QuizInteractiveComponent implements OnInit {
  questions: QuizQuestion[] = [
    {
      id: 1,
      question: 'What is the capital of France?',
      options: ['London', 'Berlin', 'Paris', 'Madrid'],
      correctAnswer: 2,
      hint: 'It\'s known as the City of Light'
    },
    {
      id: 2,
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      correctAnswer: 1,
      hint: 'It\'s the fourth planet from the Sun'
    },
    {
      id: 3,
      question: 'What is 7 × 8?',
      options: ['54', '56', '64', '48'],
      correctAnswer: 1,
      hint: 'Think of 7 groups of 8'
    },
    {
      id: 4,
      question: 'Who wrote "Romeo and Juliet"?',
      options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
      correctAnswer: 1,
      hint: 'He\'s known as the Bard of Avon'
    },
    {
      id: 5,
      question: 'What is the largest ocean on Earth?',
      options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
      correctAnswer: 3,
      hint: 'It covers more than 30% of Earth\'s surface'
    },
    {
      id: 6,
      question: 'How many colors are in a rainbow?',
      options: ['5', '6', '7', '8'],
      correctAnswer: 2,
      hint: 'Remember: Red, Orange, Yellow, Green, Blue, Indigo, Violet'
    },
    {
      id: 7,
      question: 'What is the fastest land animal?',
      options: ['Lion', 'Cheetah', 'Horse', 'Leopard'],
      correctAnswer: 1,
      hint: 'It can run up to 70 mph!'
    },
    {
      id: 8,
      question: 'How many days are in a leap year?',
      options: ['364', '365', '366', '367'],
      correctAnswer: 2,
      hint: 'It happens every 4 years'
    },
    {
      id: 9,
      question: 'What is the largest mammal in the world?',
      options: ['Elephant', 'Blue Whale', 'Giraffe', 'Polar Bear'],
      correctAnswer: 1,
      hint: 'It lives in the ocean'
    },
    {
      id: 10,
      question: 'How many sides does a hexagon have?',
      options: ['5', '6', '7', '8'],
      correctAnswer: 1,
      hint: 'Think of a honeycomb shape'
    },
    {
      id: 11,
      question: 'What do bees make?',
      options: ['Milk', 'Honey', 'Butter', 'Cheese'],
      correctAnswer: 1,
      hint: 'It\'s sweet and sticky!'
    },
    {
      id: 12,
      question: 'How many continents are there?',
      options: ['5', '6', '7', '8'],
      correctAnswer: 2,
      hint: 'Asia, Africa, North America, South America, Antarctica, Europe, Australia'
    },
    {
      id: 13,
      question: 'What is the tallest mountain in the world?',
      options: ['K2', 'Mount Kilimanjaro', 'Mount Everest', 'Mount Fuji'],
      correctAnswer: 2,
      hint: 'It\'s located in the Himalayas'
    },
    {
      id: 14,
      question: 'How many legs does a spider have?',
      options: ['6', '8', '10', '12'],
      correctAnswer: 1,
      hint: 'Count them carefully - more than an insect!'
    },
    {
      id: 15,
      question: 'What is the smallest planet in our solar system?',
      options: ['Mars', 'Venus', 'Mercury', 'Pluto'],
      correctAnswer: 2,
      hint: 'It\'s the closest planet to the Sun'
    }
  ];

  currentQuestionIndex = 0;
  score = 0;
  showHint = false;
  quizCompleted = false;
  showResult = false;
  showConfetti = false;
  isAnswerCorrect = false;

  ngOnInit(): void {}

  getOptionLabel(index: number): string {
    return String.fromCharCode(65 + index); // A, B, C, D
  }

  get currentQuestion(): QuizQuestion {
    return this.questions[this.currentQuestionIndex];
  }

  get progress(): number {
    return ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
  }

  selectAnswer(optionIndex: number): void {
    if (!this.showResult) {
      this.currentQuestion.selectedAnswer = optionIndex;
      // Auto-submit after selection
      setTimeout(() => {
        this.submitAnswer();
      }, 300);
    }
  }

  toggleHint(): void {
    this.showHint = !this.showHint;
  }

  submitAnswer(): void {
    if (this.currentQuestion.selectedAnswer !== undefined) {
      this.showResult = true;
      this.isAnswerCorrect = this.currentQuestion.selectedAnswer === this.currentQuestion.correctAnswer;
      
      if (this.isAnswerCorrect) {
        this.score++;
        this.showConfetti = true;
        // Hide confetti after animation
        setTimeout(() => {
          this.showConfetti = false;
        }, 3000);
      }
    }
  }

  nextQuestion(): void {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.showHint = false;
      this.showResult = false;
    } else {
      this.quizCompleted = true;
    }
  }

  restartQuiz(): void {
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.showHint = false;
    this.quizCompleted = false;
    this.showResult = false;
    this.showConfetti = false;
    this.isAnswerCorrect = false;
    this.questions.forEach(q => q.selectedAnswer = undefined);
  }

  getScorePercentage(): number {
    return (this.score / this.questions.length) * 100;
  }

  getScoreMessage(): string {
    const percentage = this.getScorePercentage();
    if (percentage === 100) return 'Perfect! You\'re a genius! 🌟';
    if (percentage >= 80) return 'Excellent work! 🎉';
    if (percentage >= 60) return 'Good job! Keep it up! 👍';
    if (percentage >= 40) return 'Not bad! Practice more! 💪';
    return 'Keep trying! You\'ll do better next time! 📚';
  }
}
