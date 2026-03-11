# Personal Portfolio Website

Welcome to your personal portfolio website! This guide will help you customize it and get it online.

## Quick Start

To view your portfolio locally:
1. Double-click on `index.html` to open it in your browser
2. Or drag the file into your web browser

## How to Customize Your Portfolio

### 1. Edit Your Personal Information

Open `js/projects.js` and update the `personalInfo` object:

```
javascript
const personalInfo = {
    name: "Your Name",
    title: "Your Job Title",
    tagline: "Your tagline",
    email: "your.email@example.com",
    phone: "+1 234 567 8900",
    location: "City, Country",
    yearsExperience: "5+",
    projectsCompleted: "50+",
    happyClients: "30+",
    social: {
        linkedin: "https://linkedin.com/in/yourprofile",
        github: "https://github.com/yourusername",
        twitter: "https://twitter.com/yourhandle",
        instagram: "https://instagram.com/yourhandle"
    }
};
```

### 2. Add Your Projects

In `js/projects.js`, edit the `projects` array. Each project has:

```
javascript
{
    id: 1,
    title: "Project Name",
    category: "Web Development",
    description: "What your project does",
    image: "path/to/your-image.jpg",  // Use images/your-image.jpg
    tech: ["React", "Node.js", "MongoDB"],
    liveLink: "https://your-live-site.com",
    githubLink: "https://github.com/yourrepo",
    results: {
        value1: "40%",
        label1: "Performance Increase",
        value2: "2x",
        label2: "User Growth"
    }
}
```

### 3. Add Your Images

1. Put your project images in the `images/` folder
2. Update the image path in `projects.js`, e.g., `image: "images/my-project.jpg"`

### 4. Edit Skills

In `js/projects.js`, update the `skills` object:

```
javascript
const skills = {
    technical: [
        { name: "HTML/CSS", level: 95 },
        { name: "JavaScript", level: 90 },
        // Add more skills
    ],
    tools: ["Git", "Docker", "AWS", "Figma","Embarcadero Dev C++","Apache NetBeans"]
};
```

### 5. Update About Section

Edit the About section in `index.html` to tell your story.

## How to Get Your Website Online

### Option 1: GitHub Pages (Free)

1. Create a GitHub account at github.com
2. Create a new repository named `yourusername.github.io`
3. Upload all your files to this repository
4. Your site will be live at `https://yourusername.github.io`

### Option 2: Netlify (Free)

1. Go to netlify.com and sign up
2. Drag and drop your portfolio folder onto Netlify
3. Your site will be live instantly

### Option 3: Vercel (Free)

1. Go to vercel.com and sign up
2. Import your GitHub repository
3. Deploy with one click

## Files Structure

```
personal portfolio/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Styling
├── js/
│   ├── script.js       # Interactive features
│   └── projects.js     # Your projects & info
├── images/             # Your images go here
└── README.md           # This file
```

## Support

For any issues or questions, feel free to ask!

## Credits

Created with ❤️ using HTML, CSS, and JavaScript
