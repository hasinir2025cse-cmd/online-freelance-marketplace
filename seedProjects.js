const mongoose = require('mongoose');
const projectModel = require('./Schemas/projectSchema');

const sampleProjects = [
    {
        title: "E-Commerce Website Development",
        description: "Need a full-stack MERN e-commerce platform with payment gateway integration.",
        category: "Web Development",
        budget: 25000,
        duration: "1 Month",
        skillsRequired: ["React", "Node.js", "Express", "MongoDB"],
        clientName: "TechCart Solutions",
        status: "Open"
    },
    {
        title: "Mobile App UI/UX Design",
        description: "Design modern Figma screens for a food delivery mobile application.",
        category: "UI/UX Design",
        budget: 12000,
        duration: "2 Weeks",
        skillsRequired: ["Figma", "Wireframing", "Prototyping"],
        clientName: "FreshBites Pvt Ltd",
        status: "Open"
    },
    {
        title: "Python Data Scraping Script",
        description: "Build an automated scraper to collect product pricing data daily.",
        category: "Data Science",
        budget: 8000,
        duration: "1 Week",
        skillsRequired: ["Python", "BeautifulSoup", "Pandas"],
        clientName: "MarketPulse Analytics",
        status: "Open"
    },
    {
        title: "REST API Backend for College Portal",
        description: "Develop secure JWT authentication and student management APIs.",
        category: "Backend Development",
        budget: 15000,
        duration: "3 Weeks",
        skillsRequired: ["Node.js", "Express", "MongoDB", "JWT"],
        clientName: "EduTrack Systems",
        status: "Open"
    }
];

mongoose.connect("mongodb://localhost:27017/FreelanceMarketplace")
    .then(async () => {
        console.log("Connected to Database for Seeding");
        await projectModel.deleteMany({});
        await projectModel.insertMany(sampleProjects);
        console.log("Sample Projects Inserted Successfully!");
        mongoose.connection.close();
    })
    .catch((err) => console.log(err));
