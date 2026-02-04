// History Alive - Civil War Presentation App
// Main application logic for teacher presentation interface

class HistoryAliveApp {
  constructor() {
    this.lessons = [];
    this.currentLesson = null;
    this.currentSlide = 'welcome';
    this.currentFigureIndex = 0;
    this.slides = ['welcome', 'lesson-overview', 'narrative', 'figure', 'reflection'];
    this.slideIndex = 0;
    
    this.init();
  }

  async init() {
    try {
      // Load lessons data
      await this.loadLessons();
      
      // Initialize UI elements
      this.initializeElements();
      
      // Set up event listeners
      this.setupEventListeners();
      
      // Populate lessons menu
      this.populateLessonsMenu();
      
      // Hide loading screen and show main interface
      setTimeout(() => {
        document.getElementById('loadingScreen').style.opacity = '0';
        setTimeout(() => {
          document.getElementById('loadingScreen').classList.add('hidden');
          document.getElementById('mainInterface').classList.remove('hidden');
        }, 500);
      }, 2000);
      
    } catch (error) {
      console.error('Failed to initialize app:', error);
      this.showError('Failed to load the application. Please refresh and try again.');
    }
  }

  async loadLessons() {
    try {
      const response = await fetch('lessons.json');
      const data = await response.json();
      this.lessons = data.lessons;
    } catch (error) {
      console.error('Error loading lessons:', error);
      throw new Error('Could not load lesson data');
    }
  }

  initializeElements() {
    // Cache DOM elements for better performance
    this.elements = {
      // Navigation
      sidebar: document.getElementById('sidebar'),
      menuBtn: document.getElementById('menuBtn'),
      closeSidebar: document.getElementById('closeSidebar'),
      fullscreenBtn: document.getElementById('fullscreenBtn'),
      
      // Slide navigation
      prevSlideBtn: document.getElementById('prevSlideBtn'),
      nextSlideBtn: document.getElementById('nextSlideBtn'),
      slidePosition: document.getElementById('slidePosition'),
      totalSlides: document.getElementById('totalSlides'),
      
      // Slides
      welcomeScreen: document.getElementById('welcomeScreen'),
      lessonOverview: document.getElementById('lessonOverview'),
      narrativeSlide: document.getElementById('narrativeSlide'),
      figureSlide: document.getElementById('figureSlide'),
      reflectionSlide: document.getElementById('reflectionSlide'),
      
      // Lesson overview elements
      lessonTitle: document.getElementById('lessonTitle'),
      lessonSubtitle: document.getElementById('lessonSubtitle'),
      narrativePreview: document.getElementById('narrativePreview'),
      figuresGrid: document.getElementById('figuresGrid'),
      
      // Narrative elements
      narrativeTitle: document.getElementById('narrativeTitle'),
      narrativeSubtitle: document.getElementById('narrativeSubtitle'),
      narrativeText: document.getElementById('narrativeText'),
      
      // Figure elements
      figureName: document.getElementById('figureName'),
      figureDescription: document.getElementById('figureDescription'),
      figureRole: document.getElementById('figureRole'),
      figureImage: document.getElementById('figureImage'),
      questionsList: document.getElementById('questionsList'),
      figureResponse: document.getElementById('figureResponse'),
      summonBtn: document.getElementById('summonBtn'),
      summonName: document.getElementById('summonName'),
      customQuestion: document.getElementById('customQuestion'),
      askCustomBtn: document.getElementById('askCustomBtn'),
      nextFigureBtn: document.getElementById('nextFigureBtn'),
      reflectionBtn: document.getElementById('reflectionBtn'),
      
      // Reflection elements
      reflectionText: document.getElementById('reflectionText'),
      reflectionAnswer: document.getElementById('reflectionAnswer'),
      
      // Header elements
      currentLessonTitle: document.getElementById('currentLessonTitle'),
      progressIndicator: document.getElementById('progressIndicator')
    };

    // Set initial slide count
    this.elements.totalSlides.textContent = this.slides.length;
    this.updateSlidePosition();
  }

  setupEventListeners() {
    // Navigation controls
    this.elements.menuBtn.addEventListener('click', () => this.toggleSidebar());
    this.elements.closeSidebar.addEventListener('click', () => this.toggleSidebar());
    this.elements.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
    
    // Slide navigation
    this.elements.prevSlideBtn.addEventListener('click', () => this.previousSlide());
    this.elements.nextSlideBtn.addEventListener('click', () => this.nextSlide());
    
    // Welcome screen
    document.getElementById('startBtn').addEventListener('click', () => this.showLessonsMenu());
    
    // Lesson controls
    document.getElementById('beginLessonBtn').addEventListener('click', () => this.startLesson());
    document.getElementById('narrativeNextBtn').addEventListener('click', () => this.goToSlide('figure'));
    
    // Figure controls
    this.elements.summonBtn.addEventListener('click', () => this.summonFigure());
    this.elements.askCustomBtn.addEventListener('click', () => this.askCustomQuestion());
    this.elements.customQuestion.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.askCustomQuestion();
    });
    this.elements.nextFigureBtn.addEventListener('click', () => this.nextFigure());
    this.elements.reflectionBtn.addEventListener('click', () => this.goToSlide('reflection'));
    
    // Reflection controls
    document.getElementById('discussBtn').addEventListener('click', () => this.openDiscussion());
    document.getElementById('nextLessonBtn').addEventListener('click', () => this.nextLesson());
    document.getElementById('endLessonBtn').addEventListener('click', () => this.endLesson());
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    
    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.elements.sidebar.contains(e.target) && 
          !this.elements.menuBtn.contains(e.target) && 
          this.elements.sidebar.classList.contains('open')) {
        this.toggleSidebar();
      }
    });
  }

  populateLessonsMenu() {
    const lessonsList = document.getElementById('lessonsList');
    lessonsList.innerHTML = '';

    this.lessons.forEach(lesson => {
      const lessonItem = document.createElement('div');
      lessonItem.className = `lesson-item ${lesson.status}`;
      if (lesson.status !== 'stub') {
        lessonItem.addEventListener('click', () => this.selectLesson(lesson.id));
      }
      
      lessonItem.innerHTML = `
        <div class="lesson-title">Lesson ${lesson.id}: ${lesson.title}</div>
        <div class="lesson-subtitle">${lesson.subtitle}</div>
        <span class="lesson-status ${lesson.status}">${lesson.status === 'complete' ? 'Available' : 'Coming Soon'}</span>
      `;
      
      lessonsList.appendChild(lessonItem);
    });
  }

  selectLesson(lessonId) {
    const lesson = this.lessons.find(l => l.id === lessonId);
    if (!lesson || lesson.status === 'stub') {
      this.showError('This lesson is not yet available. Please try Lesson 5 for the full demo.');
      return;
    }

    this.currentLesson = lesson;
    this.currentFigureIndex = 0;
    this.updateLessonInfo();
    this.loadLessonOverview();
    this.toggleSidebar();
    this.goToSlide('lesson-overview');
  }

  updateLessonInfo() {
    if (this.currentLesson) {
      this.elements.currentLessonTitle.textContent = 
        `Lesson ${this.currentLesson.id}: ${this.currentLesson.title}`;
      this.updateProgressIndicator();
    }
  }

  updateProgressIndicator() {
    if (this.currentLesson) {
      const figureCount = this.currentLesson.figures?.length || 0;
      const currentFigure = Math.min(this.currentFigureIndex + 1, figureCount);
      this.elements.progressIndicator.textContent = 
        `Figure ${currentFigure} of ${figureCount}`;
    }
  }

  loadLessonOverview() {
    if (!this.currentLesson) return;

    this.elements.lessonTitle.textContent = `Lesson ${this.currentLesson.id}: ${this.currentLesson.title}`;
    this.elements.lessonSubtitle.textContent = this.currentLesson.subtitle;
    
    // Load narrative preview
    if (this.currentLesson.narrative) {
      const preview = this.currentLesson.narrative.text.substring(0, 300) + '...';
      this.elements.narrativePreview.textContent = preview;
    }
    
    // Load figures grid
    this.loadFiguresPreview();
  }

  loadFiguresPreview() {
    this.elements.figuresGrid.innerHTML = '';
    
    if (!this.currentLesson.figures) return;
    
    this.currentLesson.figures.forEach(figure => {
      const figureDiv = document.createElement('div');
      figureDiv.className = 'figure-preview';
      figureDiv.innerHTML = `
        <img src="${figure.portrait}" alt="${figure.name}" onerror="this.src='images/portraits/placeholder.jpg'">
        <div class="figure-preview-name">${figure.name}</div>
        <div class="figure-preview-role">${figure.role} (${figure.duration} min)</div>
      `;
      this.elements.figuresGrid.appendChild(figureDiv);
    });
  }

  startLesson() {
    this.goToSlide('narrative');
    this.loadNarrative();
  }

  loadNarrative() {
    if (!this.currentLesson || !this.currentLesson.narrative) return;

    this.elements.narrativeTitle.textContent = `Lesson ${this.currentLesson.id}: ${this.currentLesson.title}`;
    this.elements.narrativeSubtitle.textContent = this.currentLesson.subtitle;
    
    // Split narrative into paragraphs and format
    const paragraphs = this.currentLesson.narrative.text.split('\n\n');
    this.elements.narrativeText.innerHTML = paragraphs
      .map(p => `<p>${p}</p>`)
      .join('');
  }

  loadFigure() {
    if (!this.currentLesson || !this.currentLesson.figures || 
        this.currentFigureIndex >= this.currentLesson.figures.length) {
      return;
    }

    const figure = this.currentLesson.figures[this.currentFigureIndex];
    
    // Update figure information
    this.elements.figureName.textContent = figure.name;
    this.elements.figureDescription.textContent = figure.description;
    this.elements.figureRole.textContent = `${figure.role} • ${figure.duration} minutes`;
    this.elements.figureImage.src = figure.portrait;
    this.elements.figureImage.alt = `Portrait of ${figure.name}`;
    this.elements.summonName.textContent = figure.name;
    
    // Load questions
    this.loadQuestions(figure.questions);
    
    // Reset interaction state
    this.resetFigureInteraction();
    
    // Update progress
    this.updateProgressIndicator();
    
    // Show/hide navigation buttons
    this.updateFigureNavigation();
  }

  loadQuestions(questions) {
    this.elements.questionsList.innerHTML = '';
    
    questions.forEach((question, index) => {
      const questionBtn = document.createElement('button');
      questionBtn.className = 'question-btn';
      questionBtn.textContent = question;
      questionBtn.addEventListener('click', () => this.askQuestion(question, questionBtn));
      this.elements.questionsList.appendChild(questionBtn);
    });
  }

  resetFigureInteraction() {
    this.elements.figureResponse.innerHTML = '<p class="placeholder-text">Click "Summon" to begin the conversation, then select a question to ask.</p>';
    this.elements.summonBtn.disabled = false;
    this.elements.customQuestion.value = '';
    
    // Enable all question buttons
    const questionButtons = this.elements.questionsList.querySelectorAll('.question-btn');
    questionButtons.forEach(btn => {
      btn.disabled = false;
    });
  }

  updateFigureNavigation() {
    const isLastFigure = this.currentFigureIndex >= this.currentLesson.figures.length - 1;
    
    this.elements.nextFigureBtn.classList.toggle('hidden', isLastFigure);
    this.elements.reflectionBtn.classList.toggle('hidden', !isLastFigure);
  }

  summonFigure() {
    const figure = this.currentLesson.figures[this.currentFigureIndex];
    
    // Update talking head area
    const talkingHeadArea = document.getElementById('talkingHeadArea');
    talkingHeadArea.innerHTML = `
      <div class="ai-active">
        <div style="color: var(--dark-blue); font-weight: 600;">✨ ${figure.name} is ready!</div>
        <div style="font-size: 0.9rem; color: var(--sepia-brown); margin-top: 0.5rem;">Ask a question to begin the conversation</div>
      </div>
    `;
    
    // Update response area
    this.elements.figureResponse.innerHTML = `
      <p><strong>${figure.name}:</strong> "Greetings! I am ${figure.name}. ${figure.description} I'm here to share my perspective on these momentous events. Please, ask me anything you'd like to know."</p>
    `;
    
    // Disable summon button
    this.elements.summonBtn.disabled = true;
    this.elements.summonBtn.textContent = `✓ ${figure.name} Summoned`;
  }

  askQuestion(question, buttonElement) {
    const figure = this.currentLesson.figures[this.currentFigureIndex];
    
    // Simulate AI response (in real implementation, this would call Linly-Talker API)
    const response = this.generateFigureResponse(figure, question);
    
    // Update response area
    this.elements.figureResponse.innerHTML = `
      <div style="margin-bottom: 1rem;">
        <strong>Your Question:</strong> ${question}
      </div>
      <div>
        <strong>${figure.name}:</strong> ${response}
      </div>
    `;
    
    // Disable the clicked button
    buttonElement.disabled = true;
    buttonElement.style.opacity = '0.6';
    
    // Add visual feedback
    this.elements.figureResponse.classList.add('fade-in');
  }

  askCustomQuestion() {
    const question = this.elements.customQuestion.value.trim();
    if (!question) return;
    
    const figure = this.currentLesson.figures[this.currentFigureIndex];
    const response = this.generateFigureResponse(figure, question);
    
    // Update response area
    this.elements.figureResponse.innerHTML = `
      <div style="margin-bottom: 1rem;">
        <strong>Your Question:</strong> ${question}
      </div>
      <div>
        <strong>${figure.name}:</strong> ${response}
      </div>
    `;
    
    // Clear input
    this.elements.customQuestion.value = '';
    
    // Add visual feedback
    this.elements.figureResponse.classList.add('fade-in');
  }

  generateFigureResponse(figure, question) {
    // This is a placeholder implementation
    // In the real app, this would integrate with Linly-Talker AI
    const responses = {
      'Abraham Lincoln': [
        "This question touches on one of the most difficult decisions of my presidency. The weight of preserving our Union while ending the moral evil of slavery has tested my resolve daily.",
        "I believe deeply that a house divided against itself cannot stand. Every choice I make must serve both justice and the preservation of our democratic experiment.",
        "The Constitution guides my actions, but sometimes we must act beyond its immediate scope to preserve its deeper principles. History will judge whether we chose correctly."
      ],
      'Frederick Douglass': [
        "As one who has experienced the lash of slavery, I can tell you that freedom delayed is freedom denied. The time for half-measures has passed.",
        "Education and political power are the keys to true freedom. Without these, emancipation becomes merely a change of masters.",
        "I have faith in the American people's capacity for justice, though that faith has been sorely tested by the pace of progress."
      ],
      'Harriet Tubman': [
        "I never lost a passenger on the Underground Railroad because freedom is worth any risk. Each person I helped to liberty made America more true to its promises.",
        "The Lord showed me visions of the path to freedom, and I followed them faithfully. Sometimes we must trust in something greater than ourselves.",
        "Now that the war has come, we must ensure that freedom means more than just the end of chains. Real freedom requires opportunity, education, and dignity."
      ],
      'Jefferson Davis': [
        "The South fights not for slavery alone, but for the principle that free peoples should govern themselves. Lincoln's tyranny threatens all Americans' liberty.",
        "Our cause is just because it defends the Constitution as written by our founders. The North seeks to remake America into something our fathers never intended.",
        "I believe history will vindicate our struggle for self-determination, even if we do not prevail in this conflict."
      ],
      'Sojourner Truth': [
        "I have been blessed to see this day when freedom rings for all God's children. But freedom without justice is incomplete.",
        "Women, both Black and white, have sacrificed for this cause. Now we must ensure that all Americans enjoy the fruits of victory.",
        "The spirit of the Lord moves through these times of trial. We must trust in divine justice and continue the fight for righteousness."
      ]
    };
    
    const figureResponses = responses[figure.name] || ["Thank you for that thoughtful question. These are indeed complex times that require careful consideration."];
    return figureResponses[Math.floor(Math.random() * figureResponses.length)];
  }

  nextFigure() {
    this.currentFigureIndex++;
    if (this.currentFigureIndex < this.currentLesson.figures.length) {
      this.loadFigure();
    }
  }

  loadReflection() {
    if (!this.currentLesson || !this.currentLesson.reflectionPrompts) return;
    
    const prompt = this.currentLesson.reflectionPrompts.find(p => p.timing === 'after_figures');
    if (prompt) {
      this.elements.reflectionText.textContent = prompt.prompt;
    }
    
    // Clear previous reflection
    this.elements.reflectionAnswer.value = '';
  }

  // Navigation methods
  goToSlide(slideName) {
    // Hide all slides
    Object.values(this.elements).forEach(element => {
      if (element && element.classList && element.classList.contains('slide')) {
        element.classList.add('hidden');
      }
    });
    
    // Show target slide
    const targetSlide = document.querySelector(`.${slideName}-slide`);
    if (targetSlide) {
      targetSlide.classList.remove('hidden');
      this.currentSlide = slideName;
      this.slideIndex = this.slides.indexOf(slideName);
      this.updateSlidePosition();
      this.updateSlideNavigation();
      
      // Load appropriate content
      switch(slideName) {
        case 'figure':
          this.loadFigure();
          break;
        case 'reflection':
          this.loadReflection();
          break;
      }
    }
  }

  previousSlide() {
    if (this.slideIndex > 0) {
      const previousSlide = this.slides[this.slideIndex - 1];
      this.goToSlide(previousSlide);
    }
  }

  nextSlide() {
    if (this.slideIndex < this.slides.length - 1) {
      const nextSlide = this.slides[this.slideIndex + 1];
      this.goToSlide(nextSlide);
    }
  }

  updateSlidePosition() {
    this.elements.slidePosition.textContent = this.slideIndex + 1;
  }

  updateSlideNavigation() {
    this.elements.prevSlideBtn.disabled = this.slideIndex === 0;
    this.elements.nextSlideBtn.disabled = this.slideIndex === this.slides.length - 1;
  }

  // UI Controls
  toggleSidebar() {
    this.elements.sidebar.classList.toggle('open');
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        document.body.classList.add('fullscreen-mode');
        this.elements.fullscreenBtn.textContent = '🗗 Exit Fullscreen';
      });
    } else {
      document.exitFullscreen().then(() => {
        document.body.classList.remove('fullscreen-mode');
        this.elements.fullscreenBtn.textContent = '📺 Fullscreen';
      });
    }
  }

  showLessonsMenu() {
    this.toggleSidebar();
  }

  openDiscussion() {
    // This would typically integrate with classroom discussion tools
    alert('Discussion mode activated! Use this time for class discussion about the reflection question.');
  }

  nextLesson() {
    if (this.currentLesson && this.currentLesson.id < this.lessons.length) {
      const nextLessonId = this.currentLesson.id + 1;
      const nextLesson = this.lessons.find(l => l.id === nextLessonId);
      if (nextLesson && nextLesson.status === 'complete') {
        this.selectLesson(nextLessonId);
      } else {
        this.showError('The next lesson is not yet available. This is a demo of Lesson 5.');
      }
    } else {
      this.endLesson();
    }
  }

  endLesson() {
    // Reset to welcome screen
    this.currentLesson = null;
    this.currentFigureIndex = 0;
    this.elements.currentLessonTitle.textContent = 'Select a Lesson';
    this.elements.progressIndicator.textContent = '';
    this.goToSlide('welcome');
  }

  handleKeyboard(event) {
    switch(event.key) {
      case 'ArrowLeft':
        if (!event.target.matches('input, textarea')) {
          this.previousSlide();
        }
        break;
      case 'ArrowRight':
        if (!event.target.matches('input, textarea')) {
          this.nextSlide();
        }
        break;
      case 'Escape':
        if (this.elements.sidebar.classList.contains('open')) {
          this.toggleSidebar();
        }
        break;
      case 'f':
      case 'F':
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          this.toggleFullscreen();
        }
        break;
    }
  }

  showError(message) {
    // Simple error display - could be enhanced with a modal
    alert(`Error: ${message}`);
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new HistoryAliveApp();
});

// Add some visual polish with CSS classes
document.addEventListener('DOMContentLoaded', () => {
  // Add smooth transitions to response area
  const responseArea = document.getElementById('figureResponse');
  if (responseArea) {
    responseArea.addEventListener('animationend', () => {
      responseArea.classList.remove('fade-in');
    });
  }
});