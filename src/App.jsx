import { useState } from 'react'
import './App.css'
import Topnavbar from './pages/Topnavbar'
import Hero from './pages/Hero'
import About from './pages/About'
import Skills from './pages/skills'
import Project from './pages/Project'
import Contact from './pages/Contact'

function App() {
  const [count, setCount] = useState(0)
  const user={
     'name':"Sreeparvathy Anil",
    'qualification':"BTech CSE",
     'mail':"sreeparvathy0816@gmail.com",
     'mob':"9074477532",
     'services':"Full stack Development"
  }
const projects={
  "PhishDetector":"PhishDetector is a machine-learning powered Chrome extension designed to detect and classify malicious websites in real time. It uses a Random Forest classifier trained on extracted URL-based and page-level features to categorize webpages as legitimate, phishing, or suspicious. The trained model is integrated into the browser extension using Python and JavaScript, enabling instant alerts and user protection while browsing. This project demonstrates the practical application of machine learning models in real-world cybersecurity use cases.",
  "CloudFeast":"Cloudfeast is a static cloud kitchen website developed to showcase frontend design and layout skills. The website consists of five structured pages — Home, About, Services, Menu, and Contact — each representing core sections of a functional food service platform. Built using HTML, CSS, and Bootstrap, the project emphasizes responsive design, clean UI structure, and visual consistency, with partial interactivity to enhance user experience.",
  "Helpdesk":"The Helpdesk Management System is a full-stack Django application built to streamline ticket handling and support operations. It features automated agent assignment with load balancing, SLA breach monitoring, and real-time ticket status tracking. The system includes email notifications for ticket updates and an admin dashboard with interactive charts to visualize agent performance and ticket metrics. This project highlights backend logic design, workflow automation, and data visualization in web applications.",
  "Portfolio":"The React Portfolio is a modern, responsive personal website built using React to present projects, skills, and professional details in an interactive format. It focuses on component-based architecture, smooth navigation, and clean UI design. The project demonstrates proficiency in React fundamentals, reusable components, and frontend best practices while serving as a professional digital profile.",
  "UrbanFix":"UrbanFix is a civic issue management platform developed to simplify the reporting and resolution of public infrastructure problems. The system allows users to submit issues such as road damage, water supply faults, and electricity problems, which are then automatically categorized and routed to the appropriate department. The platform supports issue tracking, department-level dashboards, and administrative controls, aiming to improve transparency and response efficiency in civic governance.",
}


  return (
    <>
      <Topnavbar/>
      <Hero/>
      <About data={user}/>
      <Skills/>
      <Project d1={projects}/>
      <Contact/>
    </>
  )
}

export default App
