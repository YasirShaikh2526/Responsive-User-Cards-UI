const users = [
  {
    fullName: "Aarav Mehta",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    profession: "Software Engineer",
    description: "Full-stack developer specializing in JavaScript, Node.js, and cloud architecture.",
    tags: ["JavaScript", "Cloud", "Full-Stack", "India"]
  },

  {
    fullName: "Zara Khan",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    profession: "Graphic Designer",
    description: "Creative designer who loves typography, branding, and color-focused design.",
    tags: ["Design", "Branding", "Photoshop", "Creativity"]
  },

  {
    fullName: "Rahul Singh",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    profession: "Digital Marketer",
    description: "Performance marketing expert focused on SEO, paid ads, and analytics.",
    tags: ["SEO", "Marketing", "Ads", "Analytics"]
  },

  {
    fullName: "Aisha Patel",
    image: "https://images.unsplash.com/photo-1763713382836-e2263bff42b3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    profession: "Content Writer",
    description: "Writes engaging blogs, scripts, and social media content.",
    tags: ["Writing", "Content", "Blogging", "Social Media"]
  },

  {
    fullName: "Imran Shaikh",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    profession: "Entrepreneur",
    description: "Founder of a growing e-commerce startup dealing in lifestyle products.",
    tags: ["Business", "Startup", "E-commerce", "Leadership"]
  }
];

let sum = ''

users.forEach(element => {
     
    sum = sum + ` <div class="card">
            <img src="${element.image}">
            <h1>${element.fullName}</h1>
            <h3>${element.profession}</h3>
            <p>${element.description}</p>
        </div> `
});

let main = document.querySelector('main')

main.innerHTML = sum
