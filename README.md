# FreelanceHub - Online Freelance & Project Marketplace (MERN Stack)

A full-stack freelance project marketplace built with **MongoDB Atlas, Express.js, React, and Node.js** following clean **MVC Architecture**.

## Live Links
- **Backend API:** https://online-freelance-marketplace.onrender.com
- **Frontend App:** https://freelance-marketplace-frontend.onrender.com

## Key Features
- **Role-Based JWT Authentication:** Separate workflows for **Freelancers**, **Clients**, and **Admins** (crypt password hashing + JWT middleware + rate limiting).
- **Project Management:** Clients can publish new freelance projects; freelancers can search and filter open projects.
- **Bidding & Hiring Workflow:** Freelancers submit custom bid amounts and proposals; clients review and **Accept/Reject** proposals in real time.

## MVC Folder Structure
- models/ - Mongoose schemas (userSchema.js, projectSchema.js, pplicationSchema.js)
- controllers/ - Business logic (userControllers.js, projectControllers.js, pplicationControllers.js)
- middlewares/ - JWT verification, role authorization, and rate limiting
- outes/ - RESTful API routes
