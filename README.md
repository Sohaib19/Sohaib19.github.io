# Syed Sohaib Musharaf - Portfolio Website

A modern, responsive portfolio website showcasing skills, experience, and projects with a cyberpunk neon aesthetic.

## Features

- **Modern Design**: Dark theme with neon blue/cyan accents
- **Responsive Layout**: Works perfectly on all devices (mobile, tablet, desktop)
- **Interactive Elements**: Smooth animations, hover effects, and particle background
- **Resume Download**: Functional PDF download with complete resume information
- **Contact Form**: Working contact form with validation
- **External Links**: Direct links to publications and social profiles

## Sections

1. **Home**: Hero section with animated name and call-to-action buttons
2. **About**: Profile summary, education details, and future goals
3. **Skills**: Technical skills organized by categories (no progress bars)
4. **Experience**: Timeline of internships and work experience
5. **Projects**: Showcase of major and mini projects
6. **Publications**: Research papers and publications
7. **Contact**: Contact information and working contact form

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Custom styling with CSS Grid, Flexbox, and animations
- **JavaScript**: Interactive functionality and PDF generation
- **jsPDF**: Client-side PDF generation for resume download
- **Google Fonts**: Orbitron and Montserrat font families

## Installation & Setup

### Option 1: Simple HTML/CSS/JS Setup
1. Download and extract the project files
2. Open `index.html` in any modern web browser
3. The website will load with all functionality working locally

### Option 2: Local Development Server
1. Download and extract the project files
2. Navigate to the project directory in terminal/command prompt
3. Start a local server:
   - **Python**: `python -m http.server 8000`
   - **Node.js**: `npx http-server`
   - **PHP**: `php -S localhost:8000`
4. Open `http://localhost:8000` in your browser

## File Structure

```
portfolio-website/
├── index.html          # Main HTML file
├── style.css           # All CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Customization

### Colors
The website uses CSS custom properties for easy color customization:
- `--primary-bg`: Main background color (#0a0a0a)
- `--primary-neon`: Primary neon color (#00ffff)
- `--secondary-neon`: Secondary neon color (#0088ff)

### Content
All content is easily editable in the HTML file:
- Update personal information in the contact section
- Modify skills, experience, and projects
- Change social media links

### Resume Data
The resume data is stored in JavaScript and can be updated in the `resumeData` object in `script.js`.

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Performance Features

- Optimized CSS with minimal dependencies
- Efficient JavaScript with proper event handling
- Responsive images and fonts
- Smooth scrolling and animations

## Deployment

### GitHub Pages
1. Create a new repository on GitHub
2. Upload all files
3. Go to repository Settings → Pages
4. Select source branch (usually main/master)
5. Your site will be available at `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop the project folder to Netlify
2. Your site will be deployed automatically

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Navigate to project directory
3. Run: `vercel`
4. Follow the prompts

## Contact Information

- **Email**: sohaibsyed756@gmail.com
- **Phone**: +91 6302508796
- **LinkedIn**: [LinkedIn Profile](https://www.linkedin.com/in/syed-sohaib-905859205)
- **GitHub**: [GitHub Profile](https://github.com/Sohaib19)

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Design inspired by modern cyberpunk aesthetics
- Fonts provided by Google Fonts
- PDF generation powered by jsPDF library
