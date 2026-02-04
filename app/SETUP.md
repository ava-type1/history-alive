# Setup Guide: History Alive Presentation Interface

This guide covers setup, integration, and deployment of the History Alive teacher presentation interface.

## 🖼️ Setting Up Historical Portraits

### Recommended Sources (Public Domain)

1. **Library of Congress** (loc.gov)
   - Search: "Abraham Lincoln portrait"
   - Look for high-resolution digitized photos
   - Use "Rights & Access" filter for public domain items

2. **Wikimedia Commons**
   - Category: American Civil War people
   - All images are vetted for copyright compliance

3. **National Archives** (archives.gov)
   - Civil War photograph collections
   - Matthew Brady collection (famous Civil War photographer)

### Portrait Specifications

```
Format: JPG
Size: 200x250 pixels (optimized for web)
Quality: 85% compression
Naming: lastname.jpg (e.g., lincoln.jpg, douglass.jpg)
```

### Current Portraits Needed

For Lesson 5 (The Proclamation):
- `lincoln.jpg` - Abraham Lincoln (presidential portrait)
- `douglass.jpg` - Frederick Douglass (formal portrait) 
- `tubman.jpg` - Harriet Tubman (historical photograph)
- `davis.jpg` - Jefferson Davis (Confederate presidential portrait)
- `truth.jpg` - Sojourner Truth (historical photograph)

### Quick Setup Commands

```bash
cd /root/clawd/history-alive/app/images/portraits/

# Download from Library of Congress (example URLs)
curl -o lincoln.jpg "https://www.loc.gov/resource/cwpb.04326/" 
curl -o douglass.jpg "https://www.loc.gov/resource/cwpb.00321/"
curl -o tubman.jpg "https://www.loc.gov/resource/cwpb.04977/"
curl -o davis.jpg "https://www.loc.gov/resource/cwpb.02127/"
curl -o truth.jpg "https://www.loc.gov/resource/cwpb.02452/"
```

## 🤖 Linly-Talker Integration

### API Integration Points

The app is designed with specific integration hooks for Linly-Talker:

#### 1. Figure Summoning (`app.js` line ~380)

```javascript
// Current placeholder implementation:
summonFigure() {
  // TODO: Replace with Linly-Talker initialization
  // - Initialize AI with figure persona
  // - Load talking head animation
  // - Set up audio synthesis
}

// Target implementation:
async summonFigure() {
  const figure = this.currentLesson.figures[this.currentFigureIndex];
  
  try {
    // Initialize Linly-Talker with historical persona
    await LinlyTalker.initializeFigure({
      name: figure.name,
      context: this.currentLesson.narrative.text,
      personality: figure.personality,
      knowledge_base: figure.historicalKnowledge
    });
    
    // Display talking head
    LinlyTalker.displayAvatar('talkingHeadArea');
    
    // Enable interaction
    this.enableAIInteraction();
    
  } catch (error) {
    console.error('Failed to summon figure:', error);
    this.showError('Unable to connect to AI system');
  }
}
```

#### 2. Question Processing (`app.js` line ~440)

```javascript
// Current placeholder:
generateFigureResponse(figure, question) {
  // Returns static responses from array
}

// Target implementation:
async askQuestion(question, buttonElement) {
  const figure = this.currentLesson.figures[this.currentFigureIndex];
  
  try {
    // Send to Linly-Talker API
    const response = await LinlyTalker.ask({
      question: question,
      figure: figure.name,
      context: this.currentLesson,
      responseFormat: 'both' // text + audio
    });
    
    // Display text response
    this.displayResponse(response.text);
    
    // Play audio with lip-sync animation
    await LinlyTalker.speak(response.audio);
    
  } catch (error) {
    console.error('AI response failed:', error);
    this.displayResponse("I apologize, but I'm having trouble responding right now.");
  }
}
```

### Required API Endpoints

The Linly-Talker system should provide:

```
POST /api/initialize-figure
- Initialize AI with historical persona
- Body: { name, context, personality, knowledge }
- Returns: { success, figureId, avatar }

POST /api/ask-question  
- Process student question
- Body: { figureId, question, context }
- Returns: { text, audio, lipSync }

GET /api/figure-avatar/{figureId}
- Get animated avatar for display
- Returns: video stream or animation data

POST /api/end-session
- Clean up figure session
- Body: { figureId }
- Returns: { success }
```

## 🌐 Production Deployment

### Web Server Setup

```nginx
# Nginx configuration
server {
    listen 80;
    server_name history-alive.education;
    root /var/www/history-alive/app;
    index index.html;
    
    # Enable CORS for API calls
    add_header Access-Control-Allow-Origin *;
    
    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # API proxy to Linly-Talker
    location /api/ {
        proxy_pass http://linly-talker-api:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Docker Setup

```dockerfile
# Dockerfile
FROM nginx:alpine

# Copy app files
COPY . /usr/share/nginx/html

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
```

### Environment Variables

```bash
# .env file for API integration
LINLY_TALKER_API_URL=https://ai.history-alive.education
LINLY_TALKER_API_KEY=your-api-key-here
AVATAR_CDN_URL=https://cdn.history-alive.education/avatars
```

## 📱 Device Compatibility

### Minimum Requirements

- **Browser:** Chrome 70+, Firefox 65+, Safari 12+, Edge 79+
- **RAM:** 4GB minimum (8GB recommended for smooth AI interaction)
- **Internet:** 10 Mbps for real-time AI responses
- **Screen:** 1024x768 minimum (1920x1080 recommended for projection)

### Smartboard Integration

```javascript
// Touch-optimized controls for smartboard use
.control-btn {
  min-height: 44px;  // iOS touch target minimum
  min-width: 44px;
  touch-action: manipulation;  // Prevent zoom on double-tap
}

// Prevent accidental zooming during presentation
document.addEventListener('touchstart', function(event) {
  if (event.touches.length > 1) {
    event.preventDefault();
  }
});
```

## 🔧 Development Setup

### Local Development Server

```bash
# Option 1: Python simple server
cd /root/clawd/history-alive/app
python3 -m http.server 8080

# Option 2: Node.js serve
npx serve . -p 8080

# Option 3: PHP built-in server  
php -S localhost:8080
```

### Testing Checklist

- [ ] All lessons load without errors
- [ ] Slide navigation works with keyboard and mouse
- [ ] Fullscreen mode functions correctly
- [ ] Historical figures display properly
- [ ] Questions trigger appropriate responses
- [ ] Responsive design works on tablet/mobile
- [ ] Performance acceptable with large classes

### Debug Mode

Enable debug logging by adding to URL:
```
index.html?debug=true
```

This activates:
- Console logging for all API calls
- Performance timing measurements
- Error handling with detailed messages
- Network request monitoring

## 🚀 Performance Optimization

### Image Optimization

```bash
# Optimize portraits for web delivery
mogrify -resize 200x250 -quality 85 -format jpg *.jpg

# Generate WebP versions for modern browsers
cwebp -q 85 lincoln.jpg -o lincoln.webp
```

### Preloading Strategy

```html
<!-- Add to <head> for faster loading -->
<link rel="preload" href="lessons.json" as="fetch" crossorigin>
<link rel="preload" href="images/portraits/lincoln.jpg" as="image">
<link rel="preload" href="styles.css" as="style">
```

### CDN Configuration

For production, serve static assets via CDN:
```javascript
const ASSET_BASE_URL = 'https://cdn.history-alive.education/';
const portraitUrl = ASSET_BASE_URL + 'portraits/' + figure.portrait;
```

---

## 🆘 Troubleshooting

### Common Issues

1. **Portraits not loading:**
   - Check file paths in `lessons.json`
   - Verify image files exist in correct directory
   - Check browser console for 404 errors

2. **Slides not transitioning:**
   - Verify JavaScript loaded without errors
   - Check for console errors
   - Test with different browser

3. **Fullscreen not working:**
   - Requires HTTPS in production
   - Some browsers block fullscreen from file:// URLs
   - User interaction required to trigger fullscreen

4. **AI integration failing:**
   - Verify API endpoint URLs
   - Check network connectivity
   - Validate API authentication

### Support Contacts

- **Technical Issues:** Contact development team
- **Content Questions:** History Alive curriculum team  
- **AI Integration:** Linly-Talker technical support

---

**Ready to bring history to life!** 🎭📚