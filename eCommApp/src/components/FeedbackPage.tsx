import { useState, FormEvent } from 'react';
import Header from './Header';
import Footer from './Footer';
import { Feedback } from '../types';

const FeedbackPage = () => {
    const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        rating: 5,
        comment: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        
        const newFeedback: Feedback = {
            id: Date.now().toString(),
            name: formData.name,
            email: formData.email,
            rating: formData.rating,
            comment: formData.comment,
            date: new Date().toISOString()
        };

        setFeedbacks([newFeedback, ...feedbacks]);
        setFormData({
            name: '',
            email: '',
            rating: 5,
            comment: ''
        });
        setSubmitted(true);
        
        setTimeout(() => {
            setSubmitted(false);
        }, 3000);
    };

    return (
        <div className="app">
            <Header />
            <main className="main-content">
                <div className="feedback-container">
                    <h2>Feedback & Comments</h2>
                    <p className="feedback-intro">We value your feedback! Please share your thoughts with us.</p>

                    {submitted && (
                        <div className="success-message">
                            Thank you for your feedback! We appreciate your input.
                        </div>
                    )}

                    <div className="feedback-form-card">
                        <h3>Submit Your Feedback</h3>
                        <form onSubmit={handleSubmit} className="feedback-form">
                            <div className="form-group">
                                <label htmlFor="name">Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email *</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="rating">Rating *</label>
                                <select
                                    id="rating"
                                    value={formData.rating}
                                    onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) })}
                                    required
                                >
                                    <option value="5">5 - Excellent</option>
                                    <option value="4">4 - Good</option>
                                    <option value="3">3 - Average</option>
                                    <option value="2">2 - Poor</option>
                                    <option value="1">1 - Very Poor</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="comment">Comment *</label>
                                <textarea
                                    id="comment"
                                    value={formData.comment}
                                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                                    required
                                    placeholder="Share your thoughts..."
                                    rows={5}
                                />
                            </div>

                            <button type="submit" className="submit-feedback-btn">
                                Submit Feedback
                            </button>
                        </form>
                    </div>

                    {feedbacks.length > 0 && (
                        <div className="feedbacks-list-card">
                            <h3>Recent Feedback</h3>
                            <div className="feedbacks-list">
                                {feedbacks.map((feedback) => (
                                    <div key={feedback.id} className="feedback-item">
                                        <div className="feedback-header">
                                            <strong>{feedback.name}</strong>
                                            <span className="feedback-rating">
                                                {'★'.repeat(feedback.rating)}{'☆'.repeat(5 - feedback.rating)}
                                            </span>
                                        </div>
                                        <p className="feedback-comment">{feedback.comment}</p>
                                        <p className="feedback-date">
                                            {new Date(feedback.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default FeedbackPage;
