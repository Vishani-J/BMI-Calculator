# React BMI Calculator & Auth App

A beginner-friendly React application that includes:
1. **BMI Calculator** - Calculate your Body Mass Index
2. **Login & Sign-Up Pages** - User authentication interface

## Project Structure

```
src/
├── components/
│   ├── BMICalculator.jsx       # BMI Calculator component
│   ├── BMICalculator.css       # BMI styles
│   ├── Login.jsx               # Login form component
│   ├── SignUp.jsx              # Sign-up form component
│   └── Auth.css                # Login/Sign-up styles
├── App.jsx                     # Main app component with navigation
├── App.css                     # Main app styles
├── main.jsx                    # React entry point
└── index.css                   # Global styles
```

## Features

### BMI Calculator
- Input fields for height (in meters) and weight (in kg)
- Calculate BMI using formula: BMI = weight / (height × height)
- Display BMI type: Underweight, Normal, Overweight, Obese
- Error messages for empty or invalid inputs
- Reset button to clear the form

### Login Page
- Email input field
- Password input field
- Email validation
- Error messages for empty fields
- Switch to Sign-Up page

### Sign-Up Page
- Full name input
- Email input
- Password input
- Confirm password input
- Password validation (minimum 6 characters)
- Password match verification
- Error messages for validation failures
- Switch to Login page

## Key Concepts Used

### React Hooks
- **useState**: To manage component state (form inputs, results, messages)

### Event Handlers
- **onChange**: Triggers when user types in input fields
- **onClick**: Triggers when buttons are clicked
- **onSubmit**: Triggers when forms are submitted

### Functional Components
- All components are built using functional components
- Clean and simple code structure for beginners

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## How to Build

To create a production build:

```bash
npm run build
```

## Component Breakdown

### App.jsx
- Main component that manages page navigation
- Handles switching between Menu, BMI Calculator, Login, and Sign-Up
- Manages login state

### BMICalculator.jsx
- Manages height and weight inputs
- Calculates BMI and determines category
- Shows error messages for invalid inputs
- Displays formatted results with color-coded BMI categories

### Login.jsx
- Handles user login form
- Simple email validation
- Shows success message after login

### SignUp.jsx
- Handles user registration form
- Password matching validation
- Minimum password length validation
- Email validation
- Shows success message after signup

## Styling

The project uses:
- Gradient backgrounds
- Smooth animations (slideIn, fadeIn)
- Responsive design with media queries
- Color-coded BMI results
- Clean and modern UI

## Learning Notes for Beginners

1. **useState Hook**: Each input field has a state variable to store its value
2. **Event Handling**: onChange for inputs, onClick for buttons, onSubmit for forms
3. **Conditional Rendering**: Different pages are shown based on currentPage state
4. **Form Validation**: Check if fields are empty before processing
5. **Error Messages**: Display feedback to users when something goes wrong
6. **Component Reusability**: Login and SignUp use the same Auth.css styles

## Future Enhancements

- Add local storage to persist login data
- Add form input field validation
- Add password strength indicator
- Add user profile page
- Connect to a backend API
- Add authentication tokens

---

Happy Learning! This is a great beginner project to understand React fundamentals!
