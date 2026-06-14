export const QUESTIONS = [
 {
  id: 1,
  question: "What's your favorite subject?",
  options: [
   { text: "Mathematics & Physics", streams: { Science: 3, Commerce: 1 } },
   { text: "Biology & Chemistry", streams: { Science: 3, Arts: 1 } },
   { text: "Economics & Business", streams: { Commerce: 3, Science: 1 } },
   { text: "Languages & Social Studies", streams: { Arts: 3, Vocational: 1 } },
   { text: "Practical Skills", streams: { Vocational: 3, Science: 1 } }
  ]
 },
 {
  id: 2,
  question: "What are your main hobbies?",
  options: [
   { text: "Building & Problem Solving", streams: { Science: 3, Vocational: 2 } },
   { text: "Reading & Writing", streams: { Arts: 3, Commerce: 1 } },
   { text: "Numbers & Analysis", streams: { Commerce: 3, Science: 1 } },
   { text: "Helping Others", streams: { Arts: 2, Science: 1 } },
   { text: "Hands-on Work", streams: { Vocational: 3, Science: 1 } }
  ]
 },
 {
  id: 3,
  question: "What's your strongest strength?",
  options: [
   { text: "Analytical Thinking", streams: { Science: 3, Commerce: 2 } },
   { text: "Creative Expression", streams: { Arts: 3, Commerce: 1 } },
   { text: "Financial Acumen", streams: { Commerce: 3, Science: 1 } },
   { text: "People Management", streams: { Arts: 2, Commerce: 2 } },
   { text: "Technical Skills", streams: { Vocational: 3, Science: 2 } }
  ]
 },
 {
  id: 4,
  question: "How do you see your future career?",
  options: [
   { text: "Research or Innovation", streams: { Science: 3, Vocational: 1 } },
   { text: "Business or Entrepreneurship", streams: { Commerce: 3, Science: 1 } },
   { text: "Creative Fields", streams: { Arts: 3, Commerce: 1 } },
   { text: "Helping Profession", streams: { Arts: 2, Science: 2 } },
   { text: "Skilled Trade", streams: { Vocational: 3, Science: 1 } }
  ]
 },
 {
  id: 5,
  question: "How do you perform in practical work?",
  options: [
   { text: "Excellent with experiments", streams: { Science: 3, Vocational: 2 } },
   { text: "Good with tools & machines", streams: { Vocational: 3, Science: 1 } },
   { text: "Comfortable with both", streams: { Science: 2, Vocational: 2 } },
   { text: "Better with theory", streams: { Arts: 2, Commerce: 1 } },
   { text: "Enjoy market/field work", streams: { Commerce: 3, Arts: 1 } }
  ]
 },
 {
  id: 6,
  question: "What attracts you most?",
  options: [
   { text: "Money & Career Growth", streams: { Commerce: 3, Science: 1 } },
   { text: "Job Security", streams: { Commerce: 2, Arts: 1 } },
   { text: "Making a Difference", streams: { Arts: 3, Science: 1 } },
   { text: "Self-Employment", streams: { Vocational: 3, Commerce: 1 } },
   { text: "Discovery & Learning", streams: { Science: 3, Arts: 1 } }
  ]
 },
 {
  id: 7,
  question: "How's your comfort with risk?",
  options: [
   { text: "I like stable careers", streams: { Arts: 2, Commerce: 1 } },
   { text: "I'm open to challenges", streams: { Science: 2, Commerce: 2 } },
   { text: "I want to start my own thing", streams: { Vocational: 3, Commerce: 2 } },
   { text: "I prefer proven paths", streams: { Commerce: 3, Arts: 1 } },
   { text: "I love experimentation", streams: { Science: 3, Vocational: 1 } }
  ]
 },
 {
  id: 8,
  question: "Which activity excites you most?",
  options: [
   { text: "Conducting experiments", streams: { Science: 3, Vocational: 1 } },
   { text: "Making/Building things", streams: { Vocational: 3, Science: 1 } },
   { text: "Managing finances/spreadsheets", streams: { Commerce: 3, Science: 1 } },
   { text: "Discussing ideas & history", streams: { Arts: 3, Commerce: 1 } },
   { text: "All-rounder activities", streams: { Commerce: 2, Arts: 1 } }
  ]
 },
 {
  id: 9,
  question: "What's your study style?",
  options: [
   { text: "I love concepts & theories", streams: { Science: 2, Arts: 2 } },
   { text: "I prefer practical application", streams: { Vocational: 3, Science: 1 } },
   { text: "I focus on facts & figures", streams: { Commerce: 3, Science: 1 } },
   { text: "I like storytelling approach", streams: { Arts: 3, Commerce: 1 } },
   { text: "Mixed approach", streams: { Science: 1, Commerce: 1 } }
  ]
 },
 {
  id: 10,
  question: "What's your ultimate goal?",
  options: [
   { text: "Become a doctor/engineer", streams: { Science: 3, Vocational: 1 } },
   { text: "Run a business", streams: { Commerce: 3, Vocational: 1 } },
   { text: "Creative/Social work", streams: { Arts: 3, Commerce: 1 } },
   { text: "Skilled professional", streams: { Vocational: 3, Science: 1 } },
   { text: "Still exploring", streams: { Arts: 1, Commerce: 1 } }
  ]
 }
]

export const STREAM_CAREERS = {
 Science: [
  "Engineer",
  "Doctor",
  "Scientist",
  "Software Developer",
  "Architect",
  "Veterinarian",
  "Research Analyst"
 ],
 Commerce: [
  "Accountant",
  "Business Analyst",
  "Entrepreneur",
  "Financial Manager",
  "Investment Banker",
  "Marketing Manager",
  "Company Secretary"
 ],
 Arts: [
  "Journalist",
  "Teacher",
  "Lawyer",
  "Psychologist",
  "Government Officer",
  "Social Worker",
  "Content Creator"
 ],
 Vocational: [
  "Electrician",
  "Plumber",
  "Mechanic",
  "Chef",
  "Fashion Designer",
  "Carpenter",
  "Beautician"
 ]
}
