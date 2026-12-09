// When a page is not found, this component displays a "Page not found" message.
// A Go home link is provided for the user to navigate back to the main page.

import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link to="/" className="text-blue-600 underline dark:text-blue-400">Go home</Link>
    </div>
  );
}