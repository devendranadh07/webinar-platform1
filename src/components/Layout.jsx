function Layout({ children }) {
  return (
    <div className="layout">
      <header className="layout-header">
        <h1>Educational Webinar Platform</h1>
        <p>Learn. Attend. Grow.</p>
      </header>

      <main className="layout-content">
        {children}
      </main>
    </div>
  )
}

export default Layout