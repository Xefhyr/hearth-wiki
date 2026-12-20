import React from "react";
import ReactDOM from "react-dom/client";
import HearthWiki from "./HearthWiki.jsx";
import "./index.css";

class WikiErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <pre className="p-6 text-sm text-red-300 bg-stone-950 whitespace-pre-wrap">
          {String(this.state.error?.stack || this.state.error)}
        </pre>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <WikiErrorBoundary>
      <HearthWiki />
    </WikiErrorBoundary>
  </React.StrictMode>
);