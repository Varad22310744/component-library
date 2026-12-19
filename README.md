
# ComponentKit - React Component Library

A reusable UI component library built using React and CSS as part of the Week 3 Component Library UI assignment.

## Features

### 1. Button Component
- Primary, Secondary, Danger and Outline variants.
- Small, Medium and Large sizes.
- Disabled state.
- Custom click handlers.
- Reusable through props.

### 2. Card Component
- Custom image support.
- Title and description.
- Category label.
- Optional action button.
- Reusable content through props.

### 3. Modal Component
- Open and close functionality.
- Custom title and content.
- Close button.
- Close on backdrop click.
- Escape key support.
- Prevents background scrolling.

## Technologies Used

- React.js
- JavaScript
- CSS3
- Vite

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project:

```bash
cd component-library
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

## Component Usage

### Button

```jsx
import Button from "./components/Button";

<Button variant="primary" size="large">
  Submit
</Button>

<Button variant="danger" disabled>
  Delete
</Button>
```

Available variants:
- primary
- secondary
- danger
- outline

Available sizes:
- small
- medium
- large

### Card

```jsx
import Card from "./components/Card";

<Card
  title="My Card"
  description="This is a reusable card."
  category="Example"
  image="image-url"
  actionText="Explore"
  onAction={() => alert("Clicked")}
/>
```

### Modal

```jsx
import { useState } from "react";
import Modal from "./components/Modal";
import Button from "./components/Button";

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Open Modal
      </Button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Example Modal"
      >
        <p>This is modal content.</p>
      </Modal>
    </>
  );
}
```

## Project Structure

```text
src/
├── components/
│   ├── Button.jsx
│   ├── Button.css
│   ├── Card.jsx
│   ├── Card.css
│   ├── Modal.jsx
│   └── Modal.css
├── App.jsx
├── App.css
└── main.jsx
```

## Responsive Design

The application uses CSS Grid, Flexbox and media queries to support desktop, tablet and mobile screens.

## Assignment

Week 3: Component Library UI

Built with React and CSS.
