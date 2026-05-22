import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X, Send, Award } from 'lucide-react';
import axios from 'axios';

const ReviewModal = ({ isOpen, onClose, revieweeId, jobId, onReviewSubmitted }) => {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post('http://localhost:8000/reviews/', {
        reviewee_id: revieweeId,
        job_id: jobId,
        rating,
        comment,
        reviewer_id: 'auto' // Backend handles this
      });
      onReviewSubmitted();
      onClose();
    } catch (err) {
      alert(err.response?.data?.detail || 'Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="glass-card w-full max-w-md relative z-10 p-8"
          >
            <button onClick={onClose} className="absolute top-6 right-6 text-white/20 hover:text-white transition-colors">
              <X size={24} />
            </button>

            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-accent-amber/20 rounded-2xl flex items-center justify-center text-accent-amber mx-auto mb-4 shadow-lg shadow-accent-amber/10">
                <Award size={32} />
              </div>
              <h2 className="text-3xl font-black text-gradient">Rate Experience</h2>
              <p className="text-white/40 mt-2">How was your experience working on this job?</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    onClick={() => setRating(star)}
                    className="transition-transform active:scale-90"
                  >
                    <Star 
                      size={40} 
                      className={`transition-colors ${
                        (hover || rating) >= star ? 'text-accent-amber fill-current' : 'text-white/10'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Comments</label>
                <textarea 
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts about the work, payment, and professionalism..."
                  className="glass-input min-h-[120px] py-4"
                  required
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-gradient w-full py-4 text-lg font-black flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <><Send size={20} /> Submit Review</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ReviewModal;
