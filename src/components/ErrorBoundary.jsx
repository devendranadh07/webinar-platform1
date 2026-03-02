import React from "react"

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // TODO: Log error to monitoring service
    console.error("ErrorBoundary caught:", error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container py-20">
          <div className="card">
            <h2>Something went wrong</h2>
            <p>We're sorry — an unexpected error occurred.</p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
