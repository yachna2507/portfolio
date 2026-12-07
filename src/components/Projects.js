function Projects() {
    return (
        <section id="projects">
        <h2>Projects</h2>
        <div className="projects-grid">

<div className="project-card">
  <h3>Job Tracker - Full Stack App</h3>
  <p>Track job applications with secure login, add/edit/delete jobs, filter by status & live dashboard analytics.</p>
  <p className="tech-stack">React | Node.js | MongoDB | Express</p>
  <div className="project-links">
    <a
      href="https://job-tracker-frontend-five-kappa.vercel.app/"
      target="_blank"
      rel="noreferrer"
    >
      Live Demo
    </a>
    <a href="https://github.com/yachna2507/job-tracker" target="_blank" rel="noreferrer">GitHub</a>
  </div>
</div>
        
            
            <div className="project-card">

                <h3>MERN Ecommerce Dashboard</h3>

                
             <p>Secure admin dashboard with register/login authentication to manage orders, products & users with live stats for total orders, revenue, delivered & cancelled orders, add/edit/delete orders, search and sales analytics charts.</p>   

        <p className="tech-stack">React | Node.js | MongoDB | Express</p>
        
        <div className="project-links">
         <a

                href="https://mern-ecommerce-dashboard-tau.vercel.app"
                target="_blank"
                rel="noreferrer"
                >Live Demo</a>
                    <a href="https://github.com/yachna2507/mern-ecommerce-dashboard" target="_blank" rel="noreferrer">GitHub</a>
                    </div>
                    
                </div>
            <div className="project-card">
                <h3> Shopify Admin Dashboard</h3>
                <p>Shopify Admin Dashboard integrated with Shopify API via Shopify Partners dummy store using access token, synced products & orders to MongoDB with live stats for total products, inventory & out-of-stock items, product search, quantity update, status change, delete and pagination.</p>

                     <p className="tech-stack">React | Node.js | MongoDB | Express | Shopify API</p>
                    <div className="project-links">

                <a
                href="https://shopify-admin-dashboard-client.vercel.app"
                target="_blank"
                rel="noreferrer"
                >
                    Live Demo
                </a>
                      <a href="https://github.com/yachna2507/shopify-admin-dashboard" target="_blank" rel="noreferrer">GitHub</a>
                    </div>
                    
                    
            </div>
    
                    
            
                    </div>
        </section>
    );
}
export default Projects;
