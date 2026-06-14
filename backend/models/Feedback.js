import mongoose from 'mongoose'

const feedbackSchema = new mongoose.Schema(
 {
  userId: {
   type: mongoose.Schema.Types.ObjectId,
   ref: 'User',
   required: true
  },
  recommendationId: {
   type: mongoose.Schema.Types.ObjectId,
   ref: 'Recommendation',
   required: true
  },
  recommendedStream: String,
  feedback: {
   type: String,
   trim: true
  },
  rating: {
   type: Number,
   min: 1,
   max: 5,
   required: true
  },
  createdAt: {
   type: Date,
   default: Date.now
  }
 },
 { timestamps: true }
)

export default mongoose.model('Feedback', feedbackSchema)
