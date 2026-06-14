import mongoose from 'mongoose'

const recommendationSchema = new mongoose.Schema(
 {
  userId: {
   type: mongoose.Schema.Types.ObjectId,
   ref: 'User',
   required: true
  },
  chatResponseId: {
   type: mongoose.Schema.Types.ObjectId,
   ref: 'ChatResponse',
   required: true
  },
  recommendedStream: {
   type: String,
   enum: ['Science', 'Commerce', 'Arts', 'Vocational'],
   required: true
  },
  scores: {
   Science: Number,
   Commerce: Number,
   Arts: Number,
   Vocational: Number
  },
  percentages: {
   Science: Number,
   Commerce: Number,
   Arts: Number,
   Vocational: Number
  },
  careerOptions: [String],
  createdAt: {
   type: Date,
   default: Date.now
  }
 },
 { timestamps: true }
)

export default mongoose.model('Recommendation', recommendationSchema)
