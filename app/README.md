# History Alive: Civil War Interactive Presentation

A web-based presentation interface for teachers to deliver interactive Civil War lessons with AI historical figures.

## 🎯 Features

- **Slide-based navigation** for smooth lesson flow
- **Historical narratives** that set the scene for each lesson  
- **Interactive AI figures** (integration ready for Linly-Talker)
- **Student question interface** with preset and custom questions
- **Reflection prompts** to encourage critical thinking
- **Classroom-optimized design** with large, readable text
- **Fullscreen presentation mode** for smartboard projection
- **Professional history theme** with parchment colors and serif fonts

## 🚀 Quick Start

1. **Open the presentation:**
   ```
   Open index.html in any modern web browser
   ```

2. **Navigate the interface:**
   - Click "Begin the Journey" to start
   - Use the sidebar menu (☰) to select lessons
   - Use keyboard arrows or on-screen buttons to navigate slides
   - Press F or Ctrl+F to enter fullscreen mode

3. **Lesson 5 Demo:**
   - Fully implemented lesson on "The Proclamation" (Emancipation)
   - Meet Abraham Lincoln, Frederick Douglass, Harriet Tubman, Jefferson Davis, and Sojourner Truth
   - Interactive Q&A with simulated AI responses

## 📁 File Structure

```
history-alive/app/
├── index.html          # Main presentation interface
├── styles.css          # History-themed styling
├── app.js              # Navigation and interaction logic
├── lessons.json        # Lesson content and data
├── images/
│   └── portraits/      # Historical figure portraits
├── README.md           # This file
└── SETUP.md           # Setup and integration guide
```

## 🎨 Design Features

- **Large text sizes** optimized for classroom projection
- **Parchment color palette** for authentic historical feel
- **Crimson Text serif font** for readability and historical atmosphere
- **Responsive layout** that works on various screen sizes
- **Smooth animations** and transitions between slides
- **Visual indicators** for lesson progress and figure interactions

## 🤖 AI Integration Points

The interface is designed to integrate with Linly-Talker AI system:

1. **Figure Summoning:** When teachers click "Summon [Figure Name]", the system should:
   - Initialize the AI with the figure's persona and historical context
   - Display the animated talking head in the designated area
   - Enable voice synthesis for figure responses

2. **Question Handling:** When students ask questions:
   - Send question + figure context to Linly-Talker API
   - Display text response in the response area
   - Play audio response through the talking head animation

3. **Context Preservation:** The system maintains:
   - Current lesson context
   - Figure-specific personality and knowledge
   - Student question history for coherent conversations

## 🏛️ Historical Figure Portraits

Current lesson (5) includes:
- **Abraham Lincoln** - 16th President during Civil War
- **Frederick Douglass** - Abolitionist leader and orator  
- **Harriet Tubman** - Underground Railroad conductor
- **Jefferson Davis** - Confederate President
- **Sojourner Truth** - Women's rights and abolition activist

**Portrait Sources:**
- Use Library of Congress digital collections (copyright-free)
- Recommended: 200x250px JPG format
- Place in `/images/portraits/[lastname].jpg`

## 📚 Lesson Content

**Implemented:**
- ✅ Lesson 5: "The Proclamation" (Complete demo)

**Coming Soon:**
- Lessons 1-4, 6-12 (structured but not yet implemented)
- Each lesson follows the same format with different historical figures and content

## ⌨️ Keyboard Shortcuts

- `←/→` - Navigate between slides
- `Esc` - Close sidebar menu
- `Ctrl+F` or `F` - Toggle fullscreen mode
- `Enter` - Submit custom question (when input focused)

## 🔧 Technical Requirements

- **Modern web browser** (Chrome, Firefox, Safari, Edge)
- **No build process** required - pure HTML/CSS/JS
- **Local file serving** recommended for development
- **HTTPS required** for production (for fullscreen API)

## 🎬 Demo Usage

Perfect for:
- **Teacher training** sessions
- **Investor presentations** showing the interactive concept
- **Classroom testing** with students
- **Development demonstrations** for the technical team

## 🔮 Future Enhancements

1. **Real AI Integration:** Connect to Linly-Talker API endpoints
2. **Additional Lessons:** Expand to full 12-lesson curriculum  
3. **Student Analytics:** Track engagement and learning outcomes
4. **Multi-language Support:** Spanish and other language versions
5. **Assessment Integration:** Built-in quizzes and progress tracking

## 🤝 Contributing

To add new lessons:
1. Update `lessons.json` with new lesson data
2. Add historical figure portraits to `/images/portraits/`
3. Test the lesson flow and figure interactions
4. Update this README with new content

---

**Built for History Alive Education**  
*Making history interactive, one conversation at a time.*