import React from 'react';

function BookingForm({
  date,
  time,
  guests,
  occasion,
  availableTimes = [],
  handleDateChange,
  handleTimeChange,
  handleGuestsChange,
  handleOccasionChange,
  handleSubmit,
  errors
}) {
  const timeOptions = Array.isArray(availableTimes) ? availableTimes : [];

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <h2>Book Now</h2>

      {/* DATE */}
      <div className="form-group">
        <label htmlFor="date">Choose date</label>
        <input
          type="date"
          min={new Date().toISOString().split('T')[0]}
          name="date"
          id="date"
          value={date}
          onChange={handleDateChange}
          className={errors?.date ? 'error-input' : ''}
          required
        />
        {errors?.date && <span className="error-text">Please select a date</span>}
      </div>

      {/* TIME */}
      <div className="form-group">
        <label htmlFor="time">Choose time</label>
        <select
          name="time"
          id="time"
          value={time}
          onChange={handleTimeChange}
          className={errors?.time ? 'error-input' : ''}
          required
        >
          <option value="">Select time</option>
          {timeOptions.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        {errors?.time && <span className="error-text">Please select a time</span>}
      </div>

      {/* GUESTS */}
      <div className="form-group">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          name="guests"
          id="guests"
          min="1"
          max="40"
          value={guests}
          onChange={handleGuestsChange}
          className={errors?.guests ? 'error-input' : ''}
          required
        />
        {errors?.guests && <span className="error-text">Enter valid number (1–40)</span>}
      </div>

      {/* OCCASION */}
      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select
          name="occasion"
          id="occasion"
          value={occasion}
          onChange={handleOccasionChange}
          className={errors?.occasion ? 'error-input' : ''}
          required
        >
          <option value="">Select occasion</option>
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
        </select>
        {errors?.occasion && <span className="error-text">Please select an occasion</span>}
      </div>

      <button type="submit">Make Your Reservation</button>
    </form>
  );
}

export default BookingForm;