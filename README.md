1. What is React?
Answer: React is a JavaScript library used to build fast and interactive user interfaces using reusable components.

2. What is a Component?
Answer: A component is a reusable piece of UI. For example: Navbar, Footer, StudentCard.

3. What are Props?
Answer: Props are used to pass data from a parent component to a child component.
Example:
<StudentCard name="Ali" />

4. What is State?
Answer: State is data that can change over time and when it changes, React re-renders the component.

5. Difference Between Props and State?
Props	
Passed from parent
Read-only              	
Used to send data	

State
Managed inside component
Can be updated
Used to manage changing data

6. What is useState?
It is a React Hook used to create state.
Example:
const [count, setCount] = useState(0);

7. What is useEffect?
It runs code after the component renders.

8. Why do we use key in .map()?
To uniquely identify each item so React can update the UI efficiently.

9. What is Conditional Rendering?
Showing different UI based on a condition.
Example:
isLoggedIn ? <Home /> : <Login />

10. What is Event Handling?
Handling user actions like:
onClick
onChange
onSubmit

project me React ke almost saare topics cover kar liye hain:

✅ Components
✅ Reusability
✅ Splitting Components
✅ Props
✅ Props Destructuring
✅ Parent → Child Props
✅ State
✅ useState
✅ useEffect
✅ onClick
✅ onChange
✅ onSubmit
✅ Rendering Lists
✅ Key Props
✅ Conditional Rendering
✅ State Management
✅ Counter
✅ Search
✅ Edit
✅ Delete
✅ Theme Toggle
✅ Vercel Deployment



# Student Management App
A small React + Vite application for practicing student CRUD-style UI and component composition.

## Features
- List students
- Add / Edit student via `StudentForm`
- Search students with `SearchBar`
- Reusable `StudentCard` components

## Requirements
- Node.js 16+ or compatible

## Setup
1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```

3. Build for production

```bash
npm run build
npm run preview
```

## Project structure
- `src/` — main source
  - `components/` — React components (Navbar, Footer, StudentList, StudentForm, etc.)
  - `App.jsx` — root app

## CI
This project includes a GitHub Actions workflow at `.github/workflows/ci.yml` that installs dependencies, runs lint, and builds the app on push and pull request events targeting `main`.

## Notes
- If you see an editor error like "Expression or comma expected" when opening `package.json`, ensure the file is valid JSON (no trailing commas, proper quotes).

## Deploy Link
https://silly-rabanadas-b7c777.netlify.app/
