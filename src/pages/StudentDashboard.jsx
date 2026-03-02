import Layout from "../components/Layout"
import webinars from "../data/webinars"
import WebinarCard from "../components/WebinarCard"
import { Link } from "react-router-dom"

function StudentDashboard() {
  return (
    <Layout>
      <h2>Student Dashboard</h2>
      <p>Available Webinars</p>

      <Link to="/registered-webinars">
        <button style={{ marginBottom: "20px" }}>
          View Registered Webinars
        </button>
      </Link>

      {webinars.map(webinar => (
        <WebinarCard key={webinar.id} webinar={webinar} />
      ))}
    </Layout>
  )
}

export default StudentDashboard