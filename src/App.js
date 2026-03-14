import React, { useState } from "react";
import "./App.css";

function App() {

  const [image, setImage] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [selectedComponent, setSelectedComponent] = useState(null);

  const components = [
    "Resistor",
    "Capacitor",
    "Diode",
    "Transistor",
    "Inductor",
    "Integrated Circuit"
  ];

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const zoomIn = () => {
    setZoom((prev) => (prev < 3 ? prev + 0.2 : prev));
  };

  const zoomOut = () => {
    setZoom((prev) => (prev > 1 ? prev - 0.2 : prev));
  };

  const resetZoom = () => {
    setZoom(1);
  };

  return (
    <div className="container">

      {/* HERO SECTION */}

      <section className="hero">

        <div className="heroText">
          <h1>⚡ Smart Circuit Diagram Analyzer</h1>
          <p>
            Upload circuit diagrams and explore electronic components visually.
            Zoom into diagrams and inspect elements interactively.
          </p>
        </div>

        <img
          className="heroImage"
          src="https://cdn-icons-png.flaticon.com/512/2103/2103658.png"
          alt="tech"
        />

      </section>

      {/* FEATURES */}

      <section className="features">

        <div className="featureCard">
          <img src="https://cdn-icons-png.flaticon.com/512/1828/1828919.png" alt="upload"/>
          <h3>Upload Diagram</h3>
          <p>Upload circuit diagrams and start exploring components.</p>
        </div>

        <div className="featureCard">
          <img src="https://cdn-icons-png.flaticon.com/512/709/709496.png" alt="zoom"/>
          <h3>Zoom Visualization</h3>
          <p>Zoom in and zoom out to inspect details inside diagrams.</p>
        </div>

        <div className="featureCard">
          <img src="https://cdn-icons-png.flaticon.com/512/1041/1041916.png" alt="components"/>
          <h3>Component Explorer</h3>
          <p>Explore electronic components used in the circuit.</p>
        </div>

      </section>

      {/* Upload Section */}

      <div className="uploadBox">
        <input type="file" accept="image/*" onChange={handleUpload}/>
      </div>

      {/* Dashboard */}

      <div className="dashboard">

        <div className="viewer">

          <div className="buttons">
            <button onClick={zoomIn}>Zoom In</button>
            <button onClick={zoomOut}>Zoom Out</button>
            <button onClick={resetZoom}>Reset</button>
          </div>

          {image ? (
            <img
              src={image}
              alt="diagram"
              style={{ transform: `scale(${zoom})` }}
            />
          ) : (
            <p className="placeholder">
              Upload a diagram to view it here
            </p>
          )}

        </div>

        <div className="sidebar">

          <h3>Electronic Components</h3>

          {components.map((component, index) => (
            <div
              key={index}
              className={`component ${
                selectedComponent === index ? "active" : ""
              }`}
              onClick={() => setSelectedComponent(index)}
            >
              {component}
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default App;