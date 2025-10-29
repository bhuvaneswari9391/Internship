import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap'; 
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { getLocations, createBooking } from '../../api/api';
import { getUserId } from '../../utils/auth';

const BookingForm = ({ vehicle, show, onHide }) => {
  const [bookingDate, setBookingDate] = useState(new Date());
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');



  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const data = await getLocations();
        setLocations(data || []);
        
      } catch (err) {
        console.error('Error fetching locations:', err);
      }
    };
    if (show) {
      fetchLocations();
    }
  }, [show]);

 const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setSuccess('');

  if (!bookingDate || !selectedLocation) {
    setError("Please select a date and location.");
    return;
  }

  try {
    const dto = {
  customer: {
    customerId: getUserId()
  },
  vehicle: {
    vehicleId: vehicle.vehicleId
  },
  branchAdmin: {
    
    branchAdminId: vehicle.branchAdmin?.branchAdminId
  },
  status: "PENDING",
  location: selectedLocation,
  bookingDate: bookingDate.toISOString().split('T')[0],
  lastBookingDate: bookingDate.toISOString().split('T')[0]
};
    await createBooking(dto);

    setSuccess('Booking successful! Your request is pending approval.');
    setTimeout(() => onHide(), 2000);
  } catch (err) {
    setError('Booking failed. You already have a pending booking for this vehicle.');
  }
};

  return (
    // NEW: The entire component is wrapped in the Modal component
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Book Vehicle: {vehicle.name}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          {success && <Alert variant="success">{success}</Alert>}

          <Form.Group className="mb-3">
            <Form.Label>Your Customer ID:</Form.Label>
            <Form.Control type="text" value={getUserId() || ''} readOnly />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Location:</Form.Label>
            <Form.Select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} required>
              <option value="">-- Select a Location --</option>
              {locations.map((loc, idx) => (<option key={idx} value={loc}>{loc}</option>))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Booking Date:</Form.Label>
            {/* DatePicker needs a div wrapper inside a Form.Group for proper styling */}
            <div>
              <DatePicker
                selected={bookingDate}
                onChange={(date) => setBookingDate(date)}
                dateFormat="yyyy-MM-dd"
                minDate={new Date()}
                className="form-control"
                required
              />
            </div>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          
          <Button variant="primary" type="submit">Submit Booking</Button>
          <Button variant="secondary" onClick={onHide}>Cancel</Button>
          
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default BookingForm;