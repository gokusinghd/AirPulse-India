import React from "react";

/**
 * Error boundary preventing uncaught render exceptions from leaking stack traces.
 */
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="min-h-screen bg-[#FAF6F0] text-stone-900 flex items-center justify-center p-6"
        >
          <div className="max-w-md w-full p-6 rounded-2xl bg-[#FFFDF9] border border-stone-200 text-center space-y-4">
            <h1 className="font-display text-xl font-bold text-stone-900">Something went wrong</h1>
            <p className="text-sm text-stone-700">
              AirPulse India encountered an unexpected display error. Your local preferences are safe.
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="px-4 py-2 rounded-xl bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
