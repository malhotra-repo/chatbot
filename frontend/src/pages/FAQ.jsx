import React, { useState } from 'react'

function FAQ() {
 const [openIndex, setOpenIndex] = useState(null)

 const faqs = [
  {
   question: 'How accurate is this career recommendation?',
   answer: 'Our algorithm is based on educational research and career counseling principles. It analyzes your interests, strengths, and preferences to provide a personalized match. However, this is a guide and not the final decision. Discuss results with your parents, teachers, and counselors.'
  },
  {
   question: 'Can I retake the quiz?',
   answer: 'Yes! You can take the quiz multiple times. Each quiz is treated independently, and you can track your results to see if your interests change over time.'
  },
  {
   question: 'What if I don\'t like my recommended stream?',
   answer: 'This is just one perspective. Remember that success depends more on your effort and passion than the stream itself. Consult with your school counselor, teachers, and parents before making your final decision.'
  },
  {
   question: 'Is Commerce stream suitable for engineering?',
   answer: 'Commerce stream typically leads to business and finance careers. For engineering, Science stream with Mathematics is the traditional path. However, some institutions offer alternative routes.'
  },
  {
   question: 'Can I change my stream after choosing it?',
   answer: 'In most schools, yes, but there may be limitations and deadlines. It\'s best to consult your school administration about policies for stream changes.'
  },
  {
   question: 'What if I\'m interested in multiple streams?',
   answer: 'That\'s common! You can explore the career options in all streams that interest you. Consider researching colleges, entrance exams, and job prospects for each path.'
  },
  {
   question: 'How do I prepare for the stream I choose?',
   answer: 'Focus on your core subjects, develop good study habits, participate in competitions, and pursue internships or projects related to your chosen field. Seek mentorship from professionals in that field.'
  },
  {
   question: 'Is Vocational stream for everyone?',
   answer: 'Vocational education is excellent for students who prefer hands-on learning and want to enter the job market sooner. It\'s a respected path with good career prospects in skilled trades.'
  },
  {
   question: 'What are the job prospects for each stream?',
   answer: 'Science: STEM careers, medicine, engineering | Commerce: Business, finance, entrepreneurship | Arts: Teaching, law, government, media | Vocational: Skilled trades, self-employment, specialized jobs'
  },
  {
   question: 'How long does the quiz take?',
   answer: 'The quiz typically takes 5-10 minutes, depending on how quickly you read and answer the questions.'
  }
 ]

 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
   <div className="max-w-4xl mx-auto px-4">
    <div className="text-center mb-12">
     <h1 className="text-4xl font-bold text-gray-800 mb-4">
      ❓ Frequently Asked Questions
     </h1>
     <p className="text-xl text-gray-600">Find answers to common questions about career streams</p>
    </div>

    <div className="space-y-4">
     {faqs.map((faq, index) => (
      <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
       <button
        onClick={() => setOpenIndex(openIndex === index ? null : index)}
        className="w-full px-6 py-4 text-left font-semibold text-gray-800 hover:bg-gray-50 flex justify-between items-center"
       >
        <span>{faq.question}</span>
        <span className="text-2xl">
         {openIndex === index ? '−' : '+'}
        </span>
       </button>
       {openIndex === index && (
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
         <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
        </div>
       )}
      </div>
     ))}
    </div>

    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg p-8 mt-12 text-center">
     <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
     <p className="text-lg mb-6">Contact your school counselor or visit our resources page for more information</p>
     <a
      href="https://www.example.com/resources"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
     >
      Explore Resources
     </a>
    </div>

    <div className="mt-12">
     <h2 className="text-3xl font-bold text-gray-800 mb-6">Learning Resources by Stream</h2>

     <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
       <h3 className="text-2xl font-bold text-gray-800 mb-4">🔬 Science Resources</h3>
       <ul className="space-y-2 text-gray-700">
        <li>• NCERT Science textbooks and solutions</li>
        <li>• Physics, Chemistry, and Biology labs</li>
        <li>• Science Olympiad preparation materials</li>
        <li>• Engineering entrance exam guides (JEE, NEET)</li>
       </ul>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
       <h3 className="text-2xl font-bold text-gray-800 mb-4">📊 Commerce Resources</h3>
       <ul className="space-y-2 text-gray-700">
        <li>• Accounting and economics tutorials</li>
        <li>• Business case studies</li>
        <li>• Stock market simulation games</li>
        <li>• Entrepreneurship guides</li>
       </ul>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
       <h3 className="text-2xl font-bold text-gray-800 mb-4">📚 Arts Resources</h3>
       <ul className="space-y-2 text-gray-700">
        <li>• History and geography documentaries</li>
        <li>• Creative writing workshops</li>
        <li>• Debate and public speaking clubs</li>
        <li>• Media and journalism courses</li>
       </ul>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-6">
       <h3 className="text-2xl font-bold text-gray-800 mb-4">🛠️ Vocational Resources</h3>
       <ul className="space-y-2 text-gray-700">
        <li>• Skill development centers</li>
        <li>• Industry certifications</li>
        <li>• Apprenticeship programs</li>
        <li>• Trade school information</li>
       </ul>
      </div>
     </div>
    </div>
   </div>
  </div>
 )
}

export default FAQ
