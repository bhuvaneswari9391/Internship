import { useState, useEffect } from "react";
import {
  addVehicleWithImage,
  adminGetAllVehicles,
  editVehicle,

} from "../../api/api";
import { Modal, Button, Form, Alert, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ManageVehicles() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    pricePerOne: "",
    availableQty: "",
    colour: "",
    type: "4-wheeler",
    status: "AVAILABLE",
    image: null,
  });

  const [vehicles, setVehicles] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [validated, setValidated] = useState(false);
  const [alert, setAlert] = useState({ show: false, message: "", variant: "" });

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const loadVehicles = async () => {
    try {
      const data = await adminGetAllVehicles();
      setVehicles(data || []);
    } catch (err) {
      console.error("Failed to load vehicles:", err);
    }
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleEdit = (v) => {
    setEditingId(v.vehicleId);
    setForm({ ...v, image: null }); // reset image while editing
    setShowModal(true);
    setValidated(false);
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    const formElement = e.currentTarget;

    if (formElement.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      setAlert({
        show: true,
        message: "Please fill all the required fields.",
        variant: "warning",
      });
      return;
    }

    setValidated(true);
    setAlert({ show: false, message: "", variant: "" });

    try {
      const { stocks, vehicleId, ...dto } = form;
      const fd = new FormData();

      Object.entries(dto).forEach(([k, v]) => {
        if (k === "image") {
          if (v) fd.append("imageFile", v);
        } else {
          fd.append(k, v);
        }
      });

      let successMessage;

      if (editingId) {
        if (!form.image) {
          setAlert({
            show: true,
            message: "Please upload image again to update vehicle.",
            variant: "warning",
          });
          return;
        }
        await editVehicle(editingId, fd);
        successMessage = "Vehicle edited successfully!";
      } else {
        if (!form.image) {
          setAlert({
            show: true,
            message: "Please upload an image to add new vehicle.",
            variant: "warning",
          });
          return;
        }
        await addVehicleWithImage(fd);
        successMessage = "Vehicle added successfully!";
      }

      setAlert({ show: true, message: successMessage, variant: "success" });
      handleCloseModal();
      loadVehicles();
    } catch (err) {
      const alertMessage = editingId
        ? `Not able to edit vehicle.`
        : `Not able to add vehicle.`;
      setAlert({ show: true, message: alertMessage, variant: "danger" });
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
    setValidated(false);
    setForm({
      name: "",
      company: "",
      pricePerOne: "",
      availableQty: "",
      colour: "",
      type: "4-wheeler",
      status: "AVAILABLE",
      image: null,
    });
  };

  // Pagination calculations
  const indexOfLastVehicle = currentPage * itemsPerPage;
  const indexOfFirstVehicle = indexOfLastVehicle - itemsPerPage;
  const currentVehicles = vehicles.slice(indexOfFirstVehicle, indexOfLastVehicle);
  const totalPages = Math.ceil(vehicles.length / itemsPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="container my-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary fw-bold">Manage Vehicles</h2>
        <Button
          style={{ backgroundColor: "#AF5C43", borderColor: "#AF5C43", color: "white" }}
          onClick={() => {
            handleCloseModal();
            setShowModal(true);
          }}
        >
          Add New Vehicle
        </Button>
      </div>

      {alert.show && (
        <Alert
          variant={alert.variant}
          onClose={() => setAlert({ ...alert, show: false })}
          dismissible
        >
          {alert.message}
        </Alert>
      )}

      <h5 className="mb-3">Existing Vehicles</h5>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {currentVehicles.length > 0 ? (
          currentVehicles.map((v) => {
            const imgSrc = v.image ? `data:image/jpeg;base64,${v.image}` : null;

            return (
              <div className="col" key={v.vehicleId}>
                <div className="card h-100 shadow-sm">
                  {imgSrc && (
                    <img
                      src={imgSrc}
                      className="card-img-top"
                      alt={v.name}
                      style={{ width: "100%", height: "200px", objectFit: "contain" }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title">{v.name}</h5>
                    <p className="card-text mb-1"><strong>Company:</strong> {v.company}</p>
                    <p className="card-text mb-1"><strong>Type:</strong> {v.type}</p>
                    <p className="card-text mb-1"><strong>Price:</strong> ₹{v.pricePerOne}</p>
                    <p className="card-text mb-1"><strong>Available:</strong> {v.availableQty}</p>
                    <p className="card-text">
                      <strong>Status:</strong>{" "}
                      <span className={v.availableQty > 0 ? "text-success" : "text-danger"}>
                        {v.availableQty > 0 ? "AVAILABLE" : "NOT AVAILABLE"}
                      </span>
                    </p>
                  </div>
                  <div className="card-footer d-flex justify-content-end gap-2">
                    <button
                      className="btn btn-outline-primary btn-sm "
                      onClick={() => handleEdit(v)}
                    >
                      Edit
                    </button>
                   
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-12 text-center">
            <p>No vehicles found. Add a new one to get started!</p>
          </div>
        )}
      </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="mt-3">
            <ul className="pagination justify-content-center rounded-pill">
              {/* Previous */}
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <a
                  className="page-link rounded-pill"
                  href="#"
                  onClick={() => handlePageChange(currentPage - 1)}
                  aria-label="Previous"
                  style={{ color: "#754641", borderColor: "#754641" }}
                >
                  <i className="bi bi-chevron-left" style={{ color: "#754641" }}></i>
                </a>
              </li>

              {/* Page Info */}
              <li className="page-item">
                <span className="page-link border-0 bg-transparent text-dark">
                  Page {currentPage} of {totalPages}
                </span>
              </li>

              {/* Next */}
              <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <a
                  className="page-link rounded-pill"
                  href="#"
                  onClick={() => handlePageChange(currentPage + 1)}
                  aria-label="Next"
                  style={{ color: "#754641", borderColor: "#754641" }}
                >
                  <i className="bi bi-chevron-right" style={{ color: "#754641" }}></i>
                </a>
              </li>
            </ul>
          </nav>
        )}


      {/* Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editingId ? "Edit Vehicle" : "Add Vehicle"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {alert.show && alert.variant !== "success" && (
            <Alert
              variant={alert.variant}
              onClose={() => setAlert({ ...alert, show: false })}
              dismissible
            >
              {alert.message}
            </Alert>
          )}

          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            {/* Vehicle Name & Company */}
            <Row className="mb-3">
              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Label>Vehicle Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter vehicle name"
                  required
                />
                <Form.Control.Feedback type="invalid">Vehicle name is required.</Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Label>Company</Form.Label>
                <Form.Control
                  type="text"
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Enter company name"
                  required
                />
                <Form.Control.Feedback type="invalid">Company name is required.</Form.Control.Feedback>
              </Form.Group>
            </Row>

            {/* Colour & Type */}
            <Row className="mb-3">
              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Label>Colour</Form.Label>
                <Form.Control
                  type="text"
                  name="colour"
                  value={form.colour}
                  onChange={handleChange}
                  placeholder="Enter vehicle colour"
                  required
                />
                <Form.Control.Feedback type="invalid">Colour is required.</Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Label>Type</Form.Label>
                <Form.Select name="type" value={form.type} onChange={handleChange} required>
                  <option value="2-wheeler">2-wheeler</option>
                  <option value="4-wheeler">4-wheeler</option>
                  <option value="6-wheeler">6-wheeler</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">Vehicle type is required.</Form.Control.Feedback>
              </Form.Group>
            </Row>

            {/* Price & Quantity */}
            <Row className="mb-3">
              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Label>Price Per One</Form.Label>
                <Form.Control
                  type="number"
                  name="pricePerOne"
                  value={form.pricePerOne}
                  onChange={handleChange}
                  placeholder="Enter price"
                  required
                  min="0"
                />
                <Form.Control.Feedback type="invalid">
                  Price is required and must be a positive number.
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} md="6" className="mb-3">
                <Form.Label>Available Quantity</Form.Label>
                <Form.Control
                  type="number"
                  name="availableQty"
                  value={form.availableQty}
                  onChange={handleChange}
                  placeholder="Enter available quantity"
                  required={!editingId}
                  min="0"
                />
                <Form.Control.Feedback type="invalid">
                  Quantity is required and must be a positive number.
                </Form.Control.Feedback>
              </Form.Group>
            </Row>

            {/* Image */}
            <Form.Group className="mb-4">
              <Form.Label>Image</Form.Label>
              <Form.Control
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                required={!editingId}
              />
              <Form.Control.Feedback type="invalid">Vehicle image is required.</Form.Control.Feedback>
            </Form.Group>

            <div className="d-grid gap-2">
              <Button variant="primary" type="submit">
                {editingId ? "Update Vehicle" : "Add Vehicle"}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}