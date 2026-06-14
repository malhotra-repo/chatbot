export const STREAM_CAREERS = {
 Science: [
  'Engineer',
  'Doctor',
  'Scientist',
  'Software Developer',
  'Architect',
  'Veterinarian',
  'Research Analyst'
 ],
 Commerce: [
  'Accountant',
  'Business Analyst',
  'Entrepreneur',
  'Financial Manager',
  'Investment Banker',
  'Marketing Manager',
  'Company Secretary'
 ],
 Arts: [
  'Journalist',
  'Teacher',
  'Lawyer',
  'Psychologist',
  'Government Officer',
  'Social Worker',
  'Content Creator'
 ],
 Vocational: [
  'Electrician',
  'Plumber',
  'Mechanic',
  'Chef',
  'Fashion Designer',
  'Carpenter',
  'Beautician'
 ]
}

export const calculateRecommendation = (scores) => {
 const total = Object.values(scores).reduce((a, b) => a + b, 0)

 const percentages = {
  Science: Math.round((scores.Science / total) * 100),
  Commerce: Math.round((scores.Commerce / total) * 100),
  Arts: Math.round((scores.Arts / total) * 100),
  Vocational: Math.round((scores.Vocational / total) * 100)
 }

 // Find stream with highest score
 const recommendedStream = Object.keys(scores).reduce((a, b) =>
  scores[a] > scores[b] ? a : b
 )

 return {
  recommendedStream,
  scores,
  percentages,
  careerOptions: STREAM_CAREERS[recommendedStream]
 }
}
