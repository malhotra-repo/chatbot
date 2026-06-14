import mongoose from 'mongoose'

const chatResponseSchema = new mongoose.Schema(
 {
  userId: {
   type: mongoose.Schema.Types.ObjectId,
   ref: 'User',
   required: true
  },
  responses: {
   type: Map,
   of: String
  },
  scores: {
   Science: {
    type: Number,
    default: 0
   },
   Commerce: {
    type: Number,
    default: 0
   },
   Arts: {
    type: Number,
    default: 0
   },
   Vocational: {
    type: Number,
    default: 0
   }
  },
  completedAt: {
   type: Date,
   default: Date.now
  }
 },
 { timestamps: true }
)

export default mongoose.model('ChatResponse', chatResponseSchema)
