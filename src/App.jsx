
import { useState } from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import Modal from "./components/Modal";
import "./App.css";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState("primary");
  const [selectedSize, setSelectedSize] = useState("medium");
  const buttonVariants = ["primary", "secondary", "danger", "outline"];
  const buttonSizes = ["small", "medium", "large"];

  const cards = [
    {
      title: "Button Component",
      category: "Component 01",
      description:
        "A reusable button with multiple variants, sizes, disabled states and click functionality.",
      image:
        "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600",
      actionText: "Explore",
    },
    {
      title: "Card Component",
      category: "Component 02",
      description:
        "A flexible card component that supports images, titles, descriptions and action buttons.",
      image:
        "https://images.unsplash.com/photo-1557683316-973673baf926?w=600",
      actionText: "Explore",
    },
    {
      title: "Modal Component",
      category: "Component 03",
      description:
        "An interactive modal dialog with close functionality, backdrop interaction and keyboard support.",
      image:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600",
      actionText: "Open Modal",
    },
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">C</span>
          ComponentKit
        </div>

        <span className="nav-label">React Component Library</span>
      </nav>

      <main className="main-content">
        <section className="hero">
          <span className="hero-tag">WEEK 03 PROJECT</span>

          <h1>
            Build once.
            <br />
            <span>Use everywhere.</span>
          </h1>

          <p>
            A collection of reusable React UI components designed
            for consistency, simplicity and better development.
          </p>

          <Button
            size="large"
            onClick={() =>
              document.getElementById("components").scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Components →
          </Button>
        </section>

        <section className="section" id="components">
          <div className="section-heading">
            <div>
              <span className="section-tag">OUR LIBRARY</span>
              <h2>Reusable Components</h2>
              <p>Three essential components built for modern interfaces.</p>
            </div>

            <span className="component-count">03 COMPONENTS</span>
          </div>

          <div className="card-grid">
            {cards.map((card, index) => (
              <Card
                key={index}
                {...card}
                onAction={() => {
                  if (index === 2) setIsModalOpen(true);
                  else alert(`${card.title} selected!`);
                }}
              />
            ))}
          </div>
        </section>

        <section className="section button-section">
          <div className="section-heading">
            <div>
              <span className="section-tag">BUTTON VARIANTS</span>
              <h2>Button Playground</h2>
              <p>Different styles and sizes using one reusable component.</p>
            </div>
          </div>

          <div className="button-demo">
            <div className="demo-group">
              <h4>Variants</h4>
              <div className="button-row">
                {buttonVariants.map((variant) => (
                  <Button
                    key={variant}
                    variant={variant}
                    aria-pressed={selectedVariant === variant}
                    onClick={() => setSelectedVariant(variant)}
                  >
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </Button>
                ))}
              </div>
            </div>

            <div className="demo-group">
              <h4>Sizes</h4>
              <div className="button-row">
                {buttonSizes.map((size) => (
                  <Button
                    key={size}
                    size={size}
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size.charAt(0).toUpperCase() + size.slice(1)}
                  </Button>
                ))}
              </div>
            </div>

            <div className="demo-group">
              <h4>States</h4>
              <div className="button-row">
                <Button disabled>Disabled</Button>
                <Button onClick={() => alert("Button clicked!")}>
                  Click Me
                </Button>
              </div>
            </div>

            <div className="demo-group">
              <h4>
                Live preview · {selectedVariant} · {selectedSize}
              </h4>
              <div className="button-row">
                <Button variant={selectedVariant} size={selectedSize}>
                  Preview button
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="modal-demo">
          <div>
            <span className="section-tag">INTERACTIVE COMPONENT</span>
            <h2>Try the Modal</h2>
            <p>Click below to preview the reusable modal component.</p>
          </div>

          <Button size="large" onClick={() => setIsModalOpen(true)}>
            Open Modal →
          </Button>
        </section>

        <footer>
          <div className="brand">
            <span className="brand-icon">C</span>
            ComponentKit
          </div>
          <p>Built with React & CSS · Week 3 Assignment</p>
        </footer>
      </main>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Welcome to ComponentKit!"
      >
        <p>
          This is a reusable modal component built with React.
          It supports backdrop clicks, a close button and the Escape key.
        </p>

        <div className="modal-actions">
          <Button
            variant="secondary"
            onClick={() => setIsModalOpen(false)}
          >
            Cancel
          </Button>

          <Button onClick={() => setIsModalOpen(false)}>
            Got it!
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export default App;
