import React, { useState } from 'react';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !message) return;

    const newReview = { id: Date.now(), name, message, rating };
    setReviews([newReview, ...reviews]);

    setName('');
    setMessage('');
    setRating(5);
  };

  return (
    <div style={{ margin: '20px' }}>
      <h2>Leave a Review</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Your Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
        <br />
        <textarea 
          placeholder="Your Feedback" 
          value={message} 
          onChange={(e) => setMessage(e.target.value)} 
          required 
        />
        <br />
        <label>Rating: </label>
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value={1}>1 ⭐</option>
          <option value={2}>2 ⭐⭐</option>
          <option value={3}>3 ⭐⭐⭐</option>
          <option value={4}>4 ⭐⭐⭐⭐</option>
          <option value={5}>5 ⭐⭐⭐⭐⭐</option>
        </select>
        <br />
        <button type="submit">Submit Review</button>
      </form>

      <h3>All Reviews</h3>
      {reviews.map((review) => (
        <div key={review.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
          <strong>{review.name}</strong> - {review.rating} ⭐
          <p>{review.message}</p>
        </div>
      ))}
    </div>
  );
}

export default Reviews;
