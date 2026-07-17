// LMS Application Engine - Pure Vanilla JS with LocalStorage Persistent State

// Initial Seed Data for Mock Database
const SEED_DATA = {
  courses: [
    {
      id: "course-webdev",
      title: "Introduction to Full-Stack Web Development",
      description: "Master the basics of HTML5, CSS3, JavaScript, and building modern, responsive user interfaces.",
      instructor: "Dr. Sarah Jenkins",
      bannerClass: "course-banner-gradient-1",
      icon: "🌐",
      category: "Development",
      duration: "6 weeks",
      modules: [
        {
          title: "Module 1: Semantic HTML & Styling",
          lessons: [
            {
              title: "1.1 Introduction to Web Structure",
              type: "video",
              content: "In this lesson, we cover HTML5 semantic tags like header, main, section, article, and footer. Why they matter for accessibility and SEO.",
              mediaUrl: "html-intro",
              duration: "10 mins"
            },
            {
              title: "1.2 Responsive Layouts with CSS Grid & Flexbox",
              type: "document",
              content: "Learn how to build complex grid systems using CSS Grid and flexible layouts with Flexbox. We go over flex-direction, grid-template-areas, and media queries to support desktop, tablet, and mobile views.",
              duration: "15 mins"
            }
          ]
        },
        {
          title: "Module 2: Client-side Scripting",
          lessons: [
            {
              title: "2.1 JavaScript Basics & DOM Manipulation",
              type: "video",
              content: "We dive deep into variables, functions, event listeners, and selecting DOM elements. Learn to make your pages interactive in real-time.",
              mediaUrl: "js-dom",
              duration: "20 mins"
            },
            {
              title: "2.2 Async/Await and Fetching APIs",
              type: "document",
              content: "Understand the event loop, promises, and fetching external data using async/await syntax to update dynamic elements of your web app.",
              duration: "12 mins"
            }
          ]
        }
      ],
      quiz: {
        title: "Web Development Fundamentals Assessment",
        questions: [
          {
            question: "Which HTML5 element represents self-contained, reusable content?",
            options: ["<section>", "<article>", "<div>", "<aside>"],
            correctAnswer: 1 // <article>
          },
          {
            question: "What CSS property defines the layout structure for child elements along a single dimension?",
            options: ["display: grid", "display: flex", "position: absolute", "float: left"],
            correctAnswer: 1 // display: flex
          },
          {
            question: "Which keyword is used to declare a variable that cannot be reassigned?",
            options: ["let", "var", "const", "def"],
            correctAnswer: 2 // const
          }
        ]
      }
    },
    {
      id: "course-uiux",
      title: "Advanced UX/UI Design & Design Systems",
      description: "Learn to build high-fidelity interactive wireframes, master design systems in Figma, and apply visual hierarchy rules.",
      instructor: "Marcus Aurelius",
      bannerClass: "course-banner-gradient-2",
      icon: "🎨",
      category: "Design",
      duration: "4 weeks",
      modules: [
        {
          title: "Module 1: Design Principles",
          lessons: [
            {
              title: "1.1 Typography and Color Theory",
              type: "document",
              content: "Understand readability, contrast ratios (WCAG guidelines), and choosing harmonious color palettes to drive student engagement and user delight.",
              duration: "15 mins"
            },
            {
              title: "1.2 Designing Glassmorphic UI Widgets",
              type: "video",
              content: "Walkthrough of using background filters, translucent borders, and subtle drop shadows to create high-end aesthetic components.",
              mediaUrl: "glassmorphism",
              duration: "18 mins"
            }
          ]
        }
      ],
      quiz: {
        title: "Design Systems & UX principles Quiz",
        questions: [
          {
            question: "What is the recommended minimum contrast ratio for normal body text under WCAG AA standards?",
            options: ["3:1", "4.5:1", "7:1", "10:1"],
            correctAnswer: 1 // 4.5:1
          },
          {
            question: "Which CSS property is crucial to achieving a frosted glass / glassmorphic backdrop effect?",
            options: ["opacity", "filter", "backdrop-filter", "background-blend-mode"],
            correctAnswer: 2 // backdrop-filter
          }
        ]
      }
    },
    {
      id: "course-nodejs",
      title: "Full-Stack Node.js & Express Masterclass",
      description: "Build robust REST APIs, handle JWT user authentication, and secure databases using Express.js and MongoDB.",
      instructor: "Sarah Jenkins",
      bannerClass: "course-banner-gradient-3",
      icon: "🟢",
      category: "Backend",
      duration: "8 weeks",
      modules: [
        {
          title: "Module 1: Server Architecture",
          lessons: [
            {
              title: "1.1 Setting up Node & Express Servers",
              type: "video",
              content: "Learn server initialization, configuring package.json, middleware pipelines, and parsing incoming JSON requests safely.",
              mediaUrl: "node-express",
              duration: "12 mins"
            },
            {
              title: "1.2 Developing RESTful API Endpoints",
              type: "document",
              content: "Write clean HTTP routes (GET, POST, PUT, DELETE) following standard naming conventions and utilizing correct HTTP status codes.",
              duration: "18 mins"
            }
          ]
        }
      ],
      quiz: {
        title: "Express Server & API Assessment",
        questions: [
          {
            question: "Which Express method is used to define middleware that runs for all requests?",
            options: ["app.get()", "app.use()", "app.post()", "app.route()"],
            correctAnswer: 1 // app.use()
          },
          {
            question: "Which HTTP status code signifies that a resource was successfully created?",
            options: ["200 OK", "201 Created", "400 Bad Request", "404 Not Found"],
            correctAnswer: 1 // 201 Created
          }
        ]
      }
    }
  ],
  users: [
    { id: "student-alex", name: "Alex Johnson", email: "alex@lms.edu", role: "student" },
    { id: "instructor-sarah", name: "Dr. Sarah Jenkins", email: "sarah@lms.edu", role: "instructor" },
    { id: "admin-chief", name: "Admin Chief", email: "admin@lms.edu", role: "admin" }
  ],
  enrollments: [
    {
      studentId: "student-alex",
      courseId: "course-webdev",
      completedLessons: ["course-webdev-0-0"], // format: courseId-moduleIndex-lessonIndex
      quizScore: null
    }
  ],
  announcements: [
    {
      id: "ann-1",
      title: "Mid-Term Project Deadline Extended",
      desc: "The Web Dev mid-term project submission date has been extended by 3 days. Upload details in the portal.",
      date: "2026-07-12",
      sender: "Dr. Sarah Jenkins",
      tag: "Urgent"
    },
    {
      id: "ann-2",
      title: "System Maintenance Schedule",
      desc: "LMS server will undergo routine security patching this Sunday from 02:00 to 04:00 AM UTC.",
      date: "2026-07-10",
      sender: "Admin Chief",
      tag: "Maintenance"
    }
  ],
  forumThreads: [
    {
      id: "thread-1",
      title: "Struggling with CSS Grid vs Flexbox placement",
      courseId: "course-webdev",
      author: "Alex Johnson",
      date: "2026-07-11",
      content: "I am trying to align items in a card grid. Should I use grid-template-columns or flex-wrap? Each has quirks when dealing with mobile breakpoints.",
      replies: [
        {
          author: "Dr. Sarah Jenkins",
          role: "instructor",
          date: "2026-07-11",
          content: "Use CSS Grid for multi-dimensional layouts (rows AND columns together) and Flexbox when you only need to align elements in a single row or column. For cards, Grid is generally cleaner!"
        }
      ]
    }
  ],
  messages: [
    {
      id: "msg-group-1",
      participants: ["student-alex", "instructor-sarah"],
      history: [
        { sender: "student-alex", content: "Hello Dr. Jenkins, will we cover JWT auth in depth during the web development course?", timestamp: "2026-07-13T10:00:00Z" },
        { sender: "instructor-sarah", content: "Hi Alex! Basic session auth is covered in the Web Dev course, but for a deep dive into JWT tokens and MongoDB schemas, I highly recommend checking out our Node.js Masterclass.", timestamp: "2026-07-13T10:30:00Z" }
      ]
    }
  ]
};

class LMSApp {
  constructor() {
    this.state = {};
    this.currentRole = "student"; // Default role
    this.currentUser = null;
    this.activeView = "dashboard";
    this.activeCourseId = null;
    this.activeLessonModuleIndex = 0;
    this.activeLessonIndex = 0;
    this.quizAnswers = {};
    this.activeThreadId = "thread-1";
    this.activeContactId = "instructor-sarah";

    this.init();
  }

  init() {
    this.loadState();
    this.setCurrentUserByRole();
    this.setupEventListeners();
    this.navigateTo("dashboard");
  }

  // Load from local storage or seed initial database
  loadState() {
    const saved = localStorage.getItem("lms_app_state");
    if (saved) {
      try {
        this.state = JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing stored state, resetting.", e);
        this.state = JSON.parse(JSON.stringify(SEED_DATA));
      }
    } else {
      this.state = JSON.parse(JSON.stringify(SEED_DATA));
      this.saveState();
    }
  }

  saveState() {
    localStorage.setItem("lms_app_state", JSON.stringify(this.state));
  }

  setCurrentUserByRole() {
    this.currentUser = this.state.users.find(u => u.role === this.currentRole);
    // Update header profile display
    const avatar = document.getElementById("header-avatar");
    const name = document.getElementById("header-username");
    const roleLabel = document.getElementById("header-role");

    if (avatar && name && roleLabel && this.currentUser) {
      avatar.textContent = this.currentUser.name.split(" ").map(n => n[0]).join("");
      name.textContent = this.currentUser.name;
      roleLabel.textContent = this.currentUser.role;
    }
  }

  switchRole(newRole) {
    this.currentRole = newRole;
    this.setCurrentUserByRole();
    // Update active button state
    document.querySelectorAll(".role-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.role === newRole);
    });
    // Adjust sidebar item availability depending on role
    const adminTab = document.getElementById("nav-admin");
    if (adminTab) {
      adminTab.style.display = (newRole === "admin") ? "block" : "none";
    }
    // Go to dashboard upon switcher
    this.navigateTo("dashboard");
  }

  setupEventListeners() {
    // Role switcher buttons
    document.querySelectorAll(".role-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        this.switchRole(btn.dataset.role);
      });
    });

    // Navigation links
    document.querySelectorAll(".sidebar-item a").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const view = link.parentElement.dataset.view;
        if (view) this.navigateTo(view);
      });
    });

    // Search input simulation
    const searchInput = document.getElementById("search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.handleSearch(e.target.value);
      });
    }

    // Modal Close buttons
    document.querySelectorAll(".close-btn, .btn-close-modal").forEach(btn => {
      btn.addEventListener("click", () => {
        this.closeModals();
      });
    });
  }

  navigateTo(view, options = {}) {
    this.activeView = view;
    this.closeModals();
    
    // Update active sidebar item
    document.querySelectorAll(".sidebar-item").forEach(item => {
      item.classList.toggle("active", item.dataset.view === view);
    });

    const mainPanel = document.getElementById("main-content-area");
    if (!mainPanel) return;

    // Reset view HTML & apply fade-in
    mainPanel.innerHTML = "";
    mainPanel.className = "app-main fade-in";

    switch (view) {
      case "dashboard":
        this.renderDashboard(mainPanel);
        break;
      case "courses":
        this.renderCourseCatalog(mainPanel);
        break;
      case "discussions":
        this.renderDiscussions(mainPanel, options.threadId);
        break;
      case "inbox":
        this.renderInbox(mainPanel, options.contactId);
        break;
      case "admin":
        if (this.currentRole !== "admin") {
          this.navigateTo("dashboard");
        } else {
          this.renderAdminConsole(mainPanel);
        }
        break;
      case "course-detail":
        this.activeCourseId = options.courseId || this.activeCourseId;
        this.activeLessonModuleIndex = options.moduleIndex !== undefined ? options.moduleIndex : this.activeLessonModuleIndex;
        this.activeLessonIndex = options.lessonIndex !== undefined ? options.lessonIndex : this.activeLessonIndex;
        this.renderCourseDetails(mainPanel);
        break;
      case "course-editor":
        this.activeCourseId = options.courseId || null;
        this.renderCourseEditor(mainPanel);
        break;
      case "quiz-player":
        this.activeCourseId = options.courseId || this.activeCourseId;
        this.renderQuizPlayer(mainPanel);
        break;
      case "certificate-viewer":
        this.activeCourseId = options.courseId || this.activeCourseId;
        this.renderCertificateViewer(mainPanel);
        break;
      default:
        mainPanel.innerHTML = `<h2>View "${view}" not found.</h2>`;
    }
  }

  // --- Search Simulation ---
  handleSearch(query) {
    if (this.activeView !== "courses") {
      // Redirect to catalog if searching from elsewhere
      this.navigateTo("courses");
      const searchInput = document.getElementById("search-input");
      if (searchInput) searchInput.value = query;
    }
    const q = query.toLowerCase();
    const filtered = this.state.courses.filter(c => 
      c.title.toLowerCase().includes(q) || 
      c.description.toLowerCase().includes(q) || 
      c.instructor.toLowerCase().includes(q)
    );
    const container = document.getElementById("catalog-grid");
    if (container) {
      this.renderCourseCards(container, filtered);
    }
  }

  // --- Helper: Get Enrollment Progress ---
  getCourseProgress(courseId) {
    const enrollment = this.state.enrollments.find(
      e => e.studentId === "student-alex" && e.courseId === courseId
    );
    if (!enrollment) return null;

    const course = this.state.courses.find(c => c.id === courseId);
    if (!course) return null;

    let totalLessons = 0;
    course.modules.forEach(m => totalLessons += m.lessons.length);

    if (totalLessons === 0) return 0;
    
    // Add quiz completion weighting if the quiz has a grade
    const completedCount = enrollment.completedLessons.length;
    const progress = Math.min(Math.round((completedCount / totalLessons) * 100), 100);

    return {
      percent: progress,
      completed: completedCount,
      total: totalLessons,
      quizPassed: enrollment.quizScore !== null && enrollment.quizScore >= 80,
      quizScore: enrollment.quizScore
    };
  }

  // --- RENDER: Dashboard View ---
  renderDashboard(container) {
    // 1. Generate view header
    const timeGreeting = new Date().getHours() < 12 ? "Good Morning" : "Good Evening";
    const headerHtml = `
      <div class="view-header">
        <div class="view-title">
          <h1>Welcome, ${this.currentUser.name}!</h1>
          <p>${timeGreeting}, dashboard statistics for your profile level.</p>
        </div>
        ${this.currentRole === "instructor" ? `
          <button class="btn btn-primary" id="btn-create-course">
            <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>
            Create Course
          </button>
        ` : ""}
      </div>
    `;

    // 2. Generate stats cards based on role
    let statsHtml = "";
    if (this.currentRole === "student") {
      const activeEnrolls = this.state.enrollments.filter(e => e.studentId === "student-alex");
      const passedCount = activeEnrolls.filter(e => {
        const prog = this.getCourseProgress(e.courseId);
        return prog && prog.percent === 100 && prog.quizPassed;
      }).length;

      statsHtml = `
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon primary">
              <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-linecap="round"/></svg>
            </div>
            <div class="stat-details">
              <span class="stat-number">${activeEnrolls.length}</span>
              <span class="stat-label">Enrolled Courses</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon secondary">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2" stroke-linecap="round"/></svg>
            </div>
            <div class="stat-details">
              <span class="stat-number">4h 25m</span>
              <span class="stat-label">Learning Time</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon success">
              <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3" stroke-linecap="round"/></svg>
            </div>
            <div class="stat-details">
              <span class="stat-number">${passedCount}</span>
              <span class="stat-label">Certificates Earned</span>
            </div>
          </div>
        </div>
      `;
    } else if (this.currentRole === "instructor") {
      const instructorCourses = this.state.courses.length; // for simplicity, count all
      const enrolledStudents = this.state.enrollments.length;
      statsHtml = `
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon primary">
              <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-linecap="round"/></svg>
            </div>
            <div class="stat-details">
              <span class="stat-number">${instructorCourses}</span>
              <span class="stat-label">My Active Courses</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon secondary">
              <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke-linecap="round"/></svg>
            </div>
            <div class="stat-details">
              <span class="stat-number">${enrolledStudents}</span>
              <span class="stat-label">Students Enrolled</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon success">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8" stroke-linecap="round"/></svg>
            </div>
            <div class="stat-details">
              <span class="stat-number">88%</span>
              <span class="stat-label">Avg Quiz Pass Rate</span>
            </div>
          </div>
        </div>
      `;
    } else if (this.currentRole === "admin") {
      statsHtml = `
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon primary">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8" stroke-linecap="round"/></svg>
            </div>
            <div class="stat-details">
              <span class="stat-number">${this.state.users.length}</span>
              <span class="stat-label">Total System Users</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon secondary">
              <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke-linecap="round"/></svg>
            </div>
            <div class="stat-details">
              <span class="stat-number">${this.state.courses.length}</span>
              <span class="stat-label">Catalog Courses</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon warning">
              <svg viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" stroke-linecap="round"/></svg>
            </div>
            <div class="stat-details">
              <span class="stat-number">99.9%</span>
              <span class="stat-label">API Server Uptime</span>
            </div>
          </div>
        </div>
      `;
    }

    // 3. Two columns: Main List & Announcements
    let bodyColumnsHtml = `
      <div class="section-columns">
        <div class="section-card">
          <div class="section-card-header">
            <h3 class="section-card-title">${this.currentRole === "student" ? "My Learning Progress" : "Manage My Courses"}</h3>
            <button class="btn btn-secondary btn-icon-only" id="btn-refresh-dashboard">
              <svg viewBox="0 0 24 24"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" stroke-linecap="round"/></svg>
            </button>
          </div>
          <div id="dashboard-items-container">
            <!-- Dynamic Dashboard Items -->
          </div>
        </div>
        
        <div class="section-card">
          <div class="section-card-header">
            <h3 class="section-card-title">Announcements</h3>
            ${this.currentRole !== "student" ? `
              <button class="btn btn-secondary btn-icon-only" id="btn-add-announcement">
                <svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg>
              </button>
            ` : ""}
          </div>
          <div class="announcement-list" id="announcement-container">
            <!-- Announcements List -->
          </div>
        </div>
      </div>
    `;

    container.innerHTML = headerHtml + statsHtml + bodyColumnsHtml;

    // Load data items
    this.loadDashboardItems();
    this.loadAnnouncements();

    // Hook events inside Dashboard
    const btnCreate = document.getElementById("btn-create-course");
    if (btnCreate) {
      btnCreate.addEventListener("click", () => {
        this.navigateTo("course-editor");
      });
    }

    const btnRefresh = document.getElementById("btn-refresh-dashboard");
    if (btnRefresh) {
      btnRefresh.addEventListener("click", () => this.navigateTo("dashboard"));
    }

    const btnAnnounce = document.getElementById("btn-add-announcement");
    if (btnAnnounce) {
      btnAnnounce.addEventListener("click", () => {
        this.openAnnouncementModal();
      });
    }
  }

  loadDashboardItems() {
    const container = document.getElementById("dashboard-items-container");
    if (!container) return;

    if (this.currentRole === "student") {
      const activeEnrolls = this.state.enrollments.filter(e => e.studentId === "student-alex");
      if (activeEnrolls.length === 0) {
        container.innerHTML = `
          <div style="text-align: center; padding: 40px 0; color: var(--text-muted);">
            <p style="margin-bottom: 16px;">You are not enrolled in any courses yet.</p>
            <button class="btn btn-primary" id="btn-goto-catalog">Explore Course Catalog</button>
          </div>
        `;
        document.getElementById("btn-goto-catalog")?.addEventListener("click", () => {
          this.navigateTo("courses");
        });
        return;
      }

      let coursesHtml = `<div class="course-grid">`;
      activeEnrolls.forEach(enroll => {
        const course = this.state.courses.find(c => c.id === enroll.courseId);
        if (!course) return;

        const progress = this.getCourseProgress(course.id);
        const isComplete = progress && progress.percent === 100;
        const examPassed = progress && progress.quizPassed;

        coursesHtml += `
          <div class="course-card">
            <div class="course-banner ${course.bannerClass || 'course-banner-gradient-1'}">
              <span class="course-banner-icon">${course.icon || '📚'}</span>
              <span class="course-badge">${course.category}</span>
            </div>
            <div class="course-card-content">
              <h4 class="course-card-title">${course.title}</h4>
              
              <div class="course-progress-bar-container">
                <div class="course-progress-info">
                  <span>Progress</span>
                  <span>${progress ? progress.percent : 0}%</span>
                </div>
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill" style="width: ${progress ? progress.percent : 0}%"></div>
                </div>
              </div>

              <div class="course-card-meta">
                <span>Quiz score: ${progress.quizScore !== null ? `${progress.quizScore}%` : 'Not Taken'}</span>
                <span>${course.duration}</span>
              </div>
              
              <div class="course-card-footer">
                <button class="btn btn-primary" onclick="window.app.navigateTo('course-detail', {courseId: '${course.id}', moduleIndex: 0, lessonIndex: 0})">
                  Continue
                </button>
                ${isComplete ? `
                  <button class="btn ${examPassed ? 'btn-success' : 'btn-secondary'}" 
                          onclick="window.app.navigateTo('${examPassed ? 'certificate-viewer' : 'quiz-player'}', {courseId: '${course.id}'})">
                    ${examPassed ? 'Certificate' : 'Take Exam'}
                  </button>
                ` : ""}
              </div>
            </div>
          </div>
        `;
      });
      coursesHtml += `</div>`;
      container.innerHTML = coursesHtml;

    } else {
      // Instructors and Admins see a grid of all courses with options to edit or manage
      let coursesHtml = `<div class="course-grid">`;
      this.state.courses.forEach(course => {
        const enrollmentCount = this.state.enrollments.filter(e => e.courseId === course.id).length;
        coursesHtml += `
          <div class="course-card">
            <div class="course-banner ${course.bannerClass || 'course-banner-gradient-1'}">
              <span class="course-banner-icon">${course.icon || '📚'}</span>
              <span class="course-badge">${course.category}</span>
            </div>
            <div class="course-card-content">
              <h4 class="course-card-title">${course.title}</h4>
              <div class="course-card-meta">
                <span>Students: ${enrollmentCount}</span>
                <span>${course.duration}</span>
              </div>
              <p style="font-size:12px; color:var(--text-muted); margin-bottom:14px; display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
                ${course.description}
              </p>
              <div class="course-card-footer">
                <button class="btn btn-secondary" onclick="window.app.navigateTo('course-detail', {courseId: '${course.id}', moduleIndex: 0, lessonIndex: 0})">
                  View Mode
                </button>
                <button class="btn btn-primary" onclick="window.app.navigateTo('course-editor', {courseId: '${course.id}'})">
                  Edit Course
                </button>
              </div>
            </div>
          </div>
        `;
      });
      coursesHtml += `</div>`;
      container.innerHTML = coursesHtml;
    }
  }

  loadAnnouncements() {
    const container = document.getElementById("announcement-container");
    if (!container) return;

    let html = "";
    this.state.announcements.forEach(ann => {
      html += `
        <div class="announcement-item">
          <div class="announcement-item-header">
            <span class="announcement-tag">${ann.tag}</span>
            <span>${ann.date}</span>
          </div>
          <h4 class="announcement-title">${ann.title}</h4>
          <p class="announcement-desc">${ann.desc}</p>
          <div style="font-size: 10px; color: var(--text-muted); text-align: right; margin-top: 4px;">
            By: ${ann.sender}
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
  }

  // --- RENDER: Course Catalog View ---
  renderCourseCatalog(container) {
    container.innerHTML = `
      <div class="view-header">
        <div class="view-title">
          <h1>Course Catalog</h1>
          <p>Explore our highly curated modules to build expert mastery.</p>
        </div>
      </div>
      <div class="course-grid" id="catalog-grid">
        <!-- Courses cards will render here -->
      </div>
    `;

    const grid = document.getElementById("catalog-grid");
    this.renderCourseCards(grid, this.state.courses);
  }

  renderCourseCards(gridContainer, coursesList) {
    if (!gridContainer) return;
    if (coursesList.length === 0) {
      gridContainer.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No courses match your query.</div>`;
      return;
    }

    let html = "";
    coursesList.forEach(course => {
      const isEnrolled = this.state.enrollments.some(
        e => e.studentId === "student-alex" && e.courseId === course.id
      );

      html += `
        <div class="course-card">
          <div class="course-banner ${course.bannerClass || 'course-banner-gradient-1'}">
            <span class="course-banner-icon">${course.icon || '📚'}</span>
            <span class="course-badge">${course.category}</span>
          </div>
          <div class="course-card-content">
            <h4 class="course-card-title">${course.title}</h4>
            <p style="font-size:12px; color:var(--text-muted); margin-bottom:14px; flex-grow:1; display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">
              ${course.description}
            </p>
            <div class="course-card-meta">
              <span>By: ${course.instructor}</span>
              <span>${course.duration}</span>
            </div>
            <div class="course-card-footer" style="border:none; padding-top:0;">
              ${isEnrolled ? `
                <button class="btn btn-secondary" style="width: 100%" onclick="window.app.navigateTo('course-detail', {courseId: '${course.id}', moduleIndex: 0, lessonIndex: 0})">
                  Access Course
                </button>
              ` : `
                <button class="btn btn-primary" style="width: 100%" onclick="window.app.enrollStudent('${course.id}')">
                  Enroll Now
                </button>
              `}
            </div>
          </div>
        </div>
      `;
    });
    gridContainer.innerHTML = html;
  }

  enrollStudent(courseId) {
    const exists = this.state.enrollments.some(
      e => e.studentId === "student-alex" && e.courseId === courseId
    );
    if (!exists) {
      this.state.enrollments.push({
        studentId: "student-alex",
        courseId: courseId,
        completedLessons: [],
        quizScore: null
      });
      this.saveState();
      alert("Successfully enrolled in the course!");
      this.navigateTo("dashboard");
    }
  }

  // --- RENDER: Course Details Viewer ---
  renderCourseDetails(container) {
    const course = this.state.courses.find(c => c.id === this.activeCourseId);
    if (!course) {
      container.innerHTML = `<h2>Course not found</h2>`;
      return;
    }

    const currentModule = course.modules[this.activeLessonModuleIndex];
    const currentLesson = currentModule?.lessons[this.activeLessonIndex];
    if (!currentLesson) {
      container.innerHTML = `<h2>Lesson not found</h2>`;
      return;
    }

    const lessonKey = `${course.id}-${this.activeLessonModuleIndex}-${this.activeLessonIndex}`;
    const enrollment = this.state.enrollments.find(e => e.studentId === "student-alex" && e.courseId === course.id);
    const isCompleted = enrollment ? enrollment.completedLessons.includes(lessonKey) : false;

    // Check if entire course is completed
    const progress = this.getCourseProgress(course.id);
    const isCourseFullyCompleted = progress && progress.percent === 100;

    container.innerHTML = `
      <div class="view-header">
        <div class="view-title">
          <a style="color:var(--secondary); text-decoration:none; font-size:13px; font-weight:600; cursor:pointer;" onclick="window.app.navigateTo('dashboard')">
            ← Back to Dashboard
          </a>
          <h1 style="margin-top:6px;">${course.title}</h1>
        </div>
        ${this.currentRole === "student" && enrollment ? `
          <div style="display:flex; align-items:center; gap:12px;">
            <label style="display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:600; font-size:13px;">
              <input type="checkbox" id="chk-lesson-complete" ${isCompleted ? 'checked' : ''} style="width:18px; height:18px; accent-color:var(--primary);">
              Mark as Completed
            </label>
          </div>
        ` : ""}
      </div>
      
      <div class="course-detail-layout">
        <!-- Content Area -->
        <div class="content-viewer">
          ${currentLesson.type === 'video' ? `
            <div class="media-placeholder">
              <div class="video-player-mock">
                <div class="play-button">
                  <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <div style="font-size:12px; margin-top:10px;">Simulated Video Asset: "${currentLesson.mediaUrl}.mp4"</div>
                <div class="video-controls-mock">
                  <span style="font-size:11px;">0:00 / ${currentLesson.duration}</span>
                  <div class="timeline-mock">
                    <div class="timeline-progress-mock"></div>
                  </div>
                </div>
              </div>
            </div>
          ` : `
            <div class="media-placeholder" style="aspect-ratio:auto; padding:30px; align-items:flex-start; justify-content:flex-start;">
              <div style="display:flex; align-items:center; gap:10px; color:var(--secondary); font-weight:600; font-size:12px; text-transform:uppercase;">
                <svg style="width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:2;" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                Documentation Reader
              </div>
              <h3 style="color:white; margin:10px 0 6px;">Course Module Reading Assignment</h3>
              <p style="font-size:13px; text-align:left;">Estimated read time: ${currentLesson.duration}. Study the curriculum text details below carefully before attempting the exam.</p>
            </div>
          `}

          <div class="lesson-text-content">
            <h2 style="font-family:var(--font-display);">${currentLesson.title}</h2>
            <div style="color:var(--text-muted); font-size:14px; margin-bottom:20px;">
              ${currentLesson.content}
            </div>
            <hr style="border:none; border-top:1px solid var(--glass-border); margin:20px 0;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div style="font-size:12px; color:var(--text-muted);">
                Instructor: <strong>${course.instructor}</strong>
              </div>
              <div>
                ${(isCourseFullyCompleted && this.currentRole === "student") ? `
                  <button class="btn btn-success" onclick="window.app.navigateTo('${progress.quizPassed ? 'certificate-viewer' : 'quiz-player'}', {courseId: '${course.id}'})">
                    ${progress.quizPassed ? 'View Certificate' : 'Take Exam'}
                  </button>
                ` : ""}
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar Outline -->
        <div class="course-outline-card">
          <h3 style="font-family:var(--font-display); font-size:16px; margin-bottom:16px; color:white;">Course Syllabus</h3>
          
          ${course.modules.map((mod, modIdx) => `
            <div class="module-header">
              <span>${mod.title}</span>
            </div>
            <ul class="lessons-list">
              ${mod.lessons.map((les, lesIdx) => {
                const isLesComp = enrollment ? enrollment.completedLessons.includes(`${course.id}-${modIdx}-${lesIdx}`) : false;
                const isActive = modIdx === this.activeLessonModuleIndex && lesIdx === this.activeLessonIndex;
                return `
                  <li class="lesson-item ${isActive ? 'active' : ''} ${isLesComp ? 'completed' : ''}" 
                      onclick="window.app.navigateTo('course-detail', {courseId: '${course.id}', moduleIndex: ${modIdx}, lessonIndex: ${lesIdx}})">
                    <svg class="lesson-icon" viewBox="0 0 24 24">
                      ${isLesComp ? `
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4L12 14.01l-3-3"/>
                      ` : `
                        <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
                      `}
                    </svg>
                    <span>${les.title}</span>
                  </li>
                `;
              }).join('')}
            </ul>
          `).join('')}

          ${course.quiz ? `
            <div class="module-header" style="background:rgba(99,102,241,0.06); border-color:var(--primary); color:white;">
              <span>Course Assessment</span>
            </div>
            <ul class="lessons-list">
              <li class="lesson-item" style="border:1px solid rgba(255,255,255,0.05);" onclick="window.app.navigateTo('quiz-player', {courseId: '${course.id}'})">
                <svg class="lesson-icon" viewBox="0 0 24 24"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 16v-4M12 8h.01"/></svg>
                <span style="font-weight:600;">${progress && progress.quizPassed ? 'Exam Passed ✓' : 'Take Core Quiz'}</span>
              </li>
            </ul>
          ` : ""}
        </div>
      </div>
    `;

    // Hook Mark complete checkbox
    const chk = document.getElementById("chk-lesson-complete");
    if (chk) {
      chk.addEventListener("change", (e) => {
        if (!enrollment) return;
        if (e.target.checked) {
          if (!enrollment.completedLessons.includes(lessonKey)) {
            enrollment.completedLessons.push(lessonKey);
          }
        } else {
          enrollment.completedLessons = enrollment.completedLessons.filter(k => k !== lessonKey);
        }
        this.saveState();
        this.renderCourseDetails(container);
      });
    }
  }

  // --- RENDER: Quiz Player ---
  renderQuizPlayer(container) {
    const course = this.state.courses.find(c => c.id === this.activeCourseId);
    if (!course || !course.quiz) {
      container.innerHTML = `<h2>Quiz not found</h2>`;
      return;
    }

    const enrollment = this.state.enrollments.find(e => e.studentId === "student-alex" && e.courseId === course.id);
    if (this.currentRole === "student" && !enrollment) {
      container.innerHTML = `<h2>Please enroll in this course first to take the quiz.</h2>`;
      return;
    }

    // Reset answers
    this.quizAnswers = {};

    container.innerHTML = `
      <div class="view-header">
        <div class="view-title">
          <a style="color:var(--secondary); text-decoration:none; font-size:13px; font-weight:600; cursor:pointer;" 
             onclick="window.app.navigateTo('course-detail', {courseId: '${course.id}'})">
            ← Cancel Exam
          </a>
          <h1 style="margin-top:6px;">${course.quiz.title}</h1>
          <p>Complete all questions. You need 80% to pass and earn your certificate.</p>
        </div>
      </div>

      <div class="quiz-container" id="quiz-player-content">
        ${course.quiz.questions.map((q, idx) => `
          <div class="quiz-question-box fade-in" style="animation-delay: ${idx * 0.1}s;">
            <div class="question-text">Q${idx + 1}: ${q.question}</div>
            <div class="options-list">
              ${q.options.map((opt, optIdx) => `
                <div class="option-item" data-q-idx="${idx}" data-opt-idx="${optIdx}" onclick="window.app.selectQuizOption(${idx}, ${optIdx})">
                  <div class="option-bullet" id="bullet-${idx}-${optIdx}">
                    ${String.fromCharCode(65 + optIdx)}
                  </div>
                  <div style="font-size: 14px;">${opt}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}

        <div style="margin-top:20px; text-align:right;">
          <button class="btn btn-primary" style="padding:14px 28px; font-size:14px;" onclick="window.app.submitQuiz()">
            Submit Assessment
          </button>
        </div>
      </div>
    `;
  }

  selectQuizOption(qIdx, optIdx) {
    this.quizAnswers[qIdx] = optIdx;
    
    // Clear select styling in option block
    document.querySelectorAll(`.option-item[data-q-idx="${qIdx}"]`).forEach(item => {
      item.classList.remove("selected");
    });
    
    // Add active styling
    const target = document.querySelector(`.option-item[data-q-idx="${qIdx}"][data-opt-idx="${optIdx}"]`);
    if (target) target.classList.add("selected");
  }

  submitQuiz() {
    const course = this.state.courses.find(c => c.id === this.activeCourseId);
    if (!course || !course.quiz) return;

    // Validate that all questions are answered
    const totalQ = course.quiz.questions.length;
    for (let i = 0; i < totalQ; i++) {
      if (this.quizAnswers[i] === undefined) {
        alert(`Please answer question ${i + 1} before submitting!`);
        return;
      }
    }

    // Grade quiz
    let correct = 0;
    course.quiz.questions.forEach((q, idx) => {
      if (this.quizAnswers[idx] === q.correctAnswer) {
        correct++;
      }
    });

    const scorePercent = Math.round((correct / totalQ) * 100);
    const pass = scorePercent >= 80;

    // Update state
    if (this.currentRole === "student") {
      const enrollment = this.state.enrollments.find(e => e.studentId === "student-alex" && e.courseId === course.id);
      if (enrollment) {
        enrollment.quizScore = scorePercent;
        this.saveState();
      }
    }

    // Show result view
    const container = document.getElementById("quiz-player-content");
    if (!container) return;

    container.innerHTML = `
      <div class="section-card fade-in" style="max-width: 600px; margin: 0 auto; text-align: center; padding: 40px;">
        <div style="font-size: 64px; margin-bottom: 20px;">
          ${pass ? '🏆' : '✏️'}
        </div>
        <h2 style="font-family: var(--font-display); color: white; margin-bottom: 10px;">
          ${pass ? 'Congratulations! You Passed!' : 'Core Assessment Review'}
        </h2>
        <p style="color: var(--text-muted); margin-bottom: 24px;">
          You scored <strong style="color: ${pass ? 'var(--success)' : 'var(--danger)'}; font-size: 20px;">${scorePercent}%</strong> 
          (${correct} out of ${totalQ} correct).
        </p>

        <div style="background: var(--bg-secondary); border: 1px solid var(--glass-border); border-radius: var(--border-radius-md); padding: 16px; margin-bottom: 30px; text-align: left; font-size: 13px;">
          <h4 style="margin-bottom: 10px; color: white;">Review Summary:</h4>
          ${course.quiz.questions.map((q, idx) => {
            const userAns = this.quizAnswers[idx];
            const isCorrect = userAns === q.correctAnswer;
            return `
              <div style="margin-bottom: 8px; border-left: 2px solid ${isCorrect ? 'var(--success)' : 'var(--danger)'}; padding-left: 10px;">
                <strong>Q${idx + 1}: ${q.question}</strong><br>
                <span>Your Answer: ${q.options[userAns]} ${isCorrect ? '✓' : '✗'}</span><br>
                ${!isCorrect ? `<span style="color: var(--text-muted);">Correct Answer: ${q.options[q.correctAnswer]}</span>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <div style="display: flex; gap: 12px; justify-content: center;">
          <button class="btn btn-secondary" onclick="window.app.navigateTo('course-detail', {courseId: '${course.id}'})">
            Back to Syllabus
          </button>
          ${pass && this.currentRole === "student" ? `
            <button class="btn btn-success" onclick="window.app.navigateTo('certificate-viewer', {courseId: '${course.id}'})">
              Generate Certificate
            </button>
          ` : `
            <button class="btn btn-primary" onclick="window.app.navigateTo('quiz-player', {courseId: '${course.id}'})">
              Retake Exam
            </button>
          `}
        </div>
      </div>
    `;
  }

  // --- RENDER: Certificate Viewer ---
  renderCertificateViewer(container) {
    const course = this.state.courses.find(c => c.id === this.activeCourseId);
    if (!course) return;

    container.innerHTML = `
      <div class="view-header">
        <div class="view-title">
          <a style="color:var(--secondary); text-decoration:none; font-size:13px; font-weight:600; cursor:pointer;" 
             onclick="window.app.navigateTo('dashboard')">
            ← Dashboard
          </a>
          <h1 style="margin-top:6px;">Certificate of Completion</h1>
          <p>Well done, you have unlocked and earned an official course completion certificate.</p>
        </div>
      </div>

      <div class="certificate-preview-box">
        <div class="certificate-template" id="cert-card-render">
          <div class="cert-header">CERTIFICATE OF COMPLETION</div>
          <div class="cert-sub">This is proudly presented to</div>
          
          <div class="cert-body">
            <div class="cert-name">${this.currentUser.name}</div>
            <div style="margin-top: 10px;">for successfully qualifying and completing the advanced curriculum in</div>
            <div class="cert-course">${course.title}</div>
            <div class="cert-date">Accredited on July 13, 2026</div>
          </div>

          <div class="cert-signature-row">
            <div class="cert-sig">
              <span style="font-family: 'Outfit'; font-style: italic; color: white;">Sarah Jenkins</span><br>
              Dean of Curriculum
            </div>
            <div class="cert-sig">
              <span style="font-family: 'Outfit'; font-style: italic; color: white;">Marcus Aurelius</span><br>
              LMS Lead Admin
            </div>
          </div>

          <div class="cert-badge-gold"></div>
        </div>
      </div>

      <div style="text-align:center;">
        <button class="btn btn-primary" onclick="window.print()">
          Print / PDF Export
        </button>
      </div>
    `;
  }

  // --- RENDER: Discussion Forum View ---
  renderDiscussions(container, activeThreadId = "thread-1") {
    this.activeThreadId = activeThreadId;
    const thread = this.state.forumThreads.find(t => t.id === activeThreadId);

    container.innerHTML = `
      <div class="view-header">
        <div class="view-title">
          <h1>Discussion Boards</h1>
          <p>Share code queries, get feedback, and connect with peers.</p>
        </div>
        <button class="btn btn-primary" onclick="window.app.openNewThreadModal()">
          New Topic Thread
        </button>
      </div>

      <div class="forum-layout">
        <!-- Threads Sidebar -->
        <div class="threads-sidebar">
          <h4 style="font-family:var(--font-display); color:white; margin-bottom:10px;">Topic Feeds</h4>
          <div class="thread-list">
            ${this.state.forumThreads.map(th => `
              <div class="thread-item-nav ${th.id === activeThreadId ? 'active' : ''}" 
                   onclick="window.app.navigateTo('discussions', {threadId: '${th.id}'})">
                <div class="thread-nav-title">${th.title}</div>
                <div class="thread-nav-meta">By ${th.author} • ${th.date}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Active Thread Display -->
        <div class="forum-main-card">
          ${thread ? `
            <div class="post-card">
              <div class="post-header">
                <div class="user-avatar" style="width:34px; height:34px; font-size:12px;">${thread.author.split(' ').map(n=>n[0]).join('')}</div>
                <div>
                  <strong style="color:white; font-size:14px;">${thread.author}</strong>
                  <div style="font-size:11px; color:var(--text-muted);">${thread.date}</div>
                </div>
              </div>
              <h3 style="color:white; font-family:var(--font-display); margin-bottom:10px;">${thread.title}</h3>
              <div class="post-content">${thread.content}</div>
            </div>

            <!-- Replies -->
            <div class="replies-section">
              ${thread.replies.map(rep => `
                <div class="reply-card">
                  <div class="post-header" style="margin-bottom:8px;">
                    <div class="user-avatar" style="width:28px; height:28px; font-size:11px; background:${rep.role === 'instructor' ? 'var(--secondary)' : 'var(--primary)'}">${rep.author.split(' ').map(n=>n[0]).join('')}</div>
                    <div>
                      <strong style="color:white; font-size:13px;">${rep.author}</strong> 
                      ${rep.role === 'instructor' ? `<span style="background:rgba(6,182,212,0.15); color:var(--secondary); font-size:9px; padding:2px 6px; border-radius:4px; font-weight:600; text-transform:uppercase; margin-left:6px;">Staff</span>` : ''}
                      <span style="font-size:10px; color:var(--text-muted); margin-left:8px;">${rep.date}</span>
                    </div>
                  </div>
                  <div class="post-content" style="font-size:13px; margin:0;">${rep.content}</div>
                </div>
              `).join('')}

              <!-- Write Reply Box -->
              <div style="margin-top:10px;">
                <textarea id="forum-reply-input" class="form-control" rows="3" placeholder="Post a helpful reply as ${this.currentUser.name}..."></textarea>
                <div style="text-align:right; margin-top:8px;">
                  <button class="btn btn-primary" onclick="window.app.submitForumReply()">Post Reply</button>
                </div>
              </div>
            </div>
          ` : `
            <div style="text-align:center; padding:40px; color:var(--text-muted);">Select a thread topic to view posts.</div>
          `}
        </div>
      </div>
    `;
  }

  submitForumReply() {
    const input = document.getElementById("forum-reply-input");
    if (!input || !input.value.trim()) return;

    const thread = this.state.forumThreads.find(t => t.id === this.activeThreadId);
    if (!thread) return;

    thread.replies.push({
      author: this.currentUser.name,
      role: this.currentUser.role,
      date: new Date().toISOString().split('T')[0],
      content: input.value
    });

    this.saveState();
    this.navigateTo("discussions", { threadId: this.activeThreadId });
  }

  // --- RENDER: Inbox/Messaging View ---
  renderInbox(container, contactId = "instructor-sarah") {
    this.activeContactId = contactId;
    const activeContact = this.state.users.find(u => u.id === contactId) || this.state.users.find(u => u.id !== this.currentUser.id);
    
    if (!activeContact) {
      container.innerHTML = `<h2>Inbox - No other contacts available.</h2>`;
      return;
    }

    // Find message history
    let chatGroup = this.state.messages.find(m => 
      m.participants.includes(this.currentUser.id) && m.participants.includes(activeContact.id)
    );

    if (!chatGroup) {
      chatGroup = { id: `msg-group-${Date.now()}`, participants: [this.currentUser.id, activeContact.id], history: [] };
      this.state.messages.push(chatGroup);
      this.saveState();
    }

    container.innerHTML = `
      <div class="view-header">
        <div class="view-title">
          <h1>Direct Messages</h1>
          <p>Communicate directly with students and instructors.</p>
        </div>
      </div>

      <div class="messaging-layout">
        <!-- Contacts Sidebar -->
        <div class="contacts-card">
          <h4 style="font-family:var(--font-display); color:white; margin-bottom:12px;">Contacts</h4>
          <div style="display:flex; flex-direction:column; gap:6px; overflow-y:auto;">
            ${this.state.users.filter(u => u.id !== this.currentUser.id).map(contact => `
              <div class="contact-item ${contact.id === activeContact.id ? 'active' : ''}" 
                   onclick="window.app.navigateTo('inbox', {contactId: '${contact.id}'})">
                <div class="user-avatar" style="width:30px; height:30px; font-size:11px;">
                  ${contact.name.split(' ').map(n=>n[0]).join('')}
                </div>
                <div>
                  <div style="font-size:13px; font-weight:600; color:white;">${contact.name}</div>
                  <div style="font-size:10px; color:var(--text-muted); text-transform:uppercase;">${contact.role}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Chat Frame -->
        <div class="chat-card">
          <div class="chat-header">
            <strong style="color:white; font-size:15px;">${activeContact.name}</strong>
            <span style="font-size:11px; color:var(--text-muted); text-transform:uppercase; margin-left:8px;">(${activeContact.role})</span>
          </div>

          <div class="chat-history" id="chat-history-scroll">
            ${chatGroup.history.length === 0 ? `
              <div style="text-align:center; color:var(--text-muted); margin-top:40px;">No messages yet. Send a query to start the conversation!</div>
            ` : chatGroup.history.map(msg => {
              const isSent = msg.sender === this.currentUser.id;
              return `
                <div class="chat-bubble ${isSent ? 'sent' : 'received'}">
                  ${msg.content}
                </div>
              `;
            }).join('')}
          </div>

          <div class="chat-input-bar">
            <input type="text" id="chat-msg-input" placeholder="Type a message as ${this.currentUser.name}...">
            <button class="btn btn-primary" onclick="window.app.sendChatMessage('${chatGroup.id}')">Send</button>
          </div>
        </div>
      </div>
    `;

    // Scroll chat to bottom
    const history = document.getElementById("chat-history-scroll");
    if (history) {
      history.scrollTop = history.scrollHeight;
    }

    // Add keyboard Enter hook
    document.getElementById("chat-msg-input")?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.sendChatMessage(chatGroup.id);
      }
    });
  }

  sendChatMessage(groupId) {
    const input = document.getElementById("chat-msg-input");
    if (!input || !input.value.trim()) return;

    const chatGroup = this.state.messages.find(m => m.id === groupId);
    if (!chatGroup) return;

    chatGroup.history.push({
      sender: this.currentUser.id,
      content: input.value,
      timestamp: new Date().toISOString()
    });

    this.saveState();
    this.navigateTo("inbox", { contactId: this.activeContactId });
  }

  // --- RENDER: Course Editor (Instructor / Admin role) ---
  renderCourseEditor(container) {
    const isNew = !this.activeCourseId;
    const course = isNew ? {
      id: `course-${Date.now()}`,
      title: "",
      description: "",
      instructor: this.currentUser.name,
      bannerClass: "course-banner-gradient-1",
      icon: "📚",
      category: "Development",
      duration: "4 weeks",
      modules: [],
      quiz: { title: "Assessment Quiz", questions: [] }
    } : this.state.courses.find(c => c.id === this.activeCourseId);

    if (!course) {
      container.innerHTML = `<h2>Course editor error: Course not found</h2>`;
      return;
    }

    container.innerHTML = `
      <div class="view-header">
        <div class="view-title">
          <a style="color:var(--secondary); text-decoration:none; font-size:13px; font-weight:600; cursor:pointer;" onclick="window.app.navigateTo('dashboard')">
            ← Cancel
          </a>
          <h1 style="margin-top:6px;">${isNew ? 'Create Course Curriculum' : 'Edit Course Settings'}</h1>
          <p>Modify basic metadata, structure course modules, lessons, and exam quiz questions.</p>
        </div>
      </div>

      <div class="section-card" style="max-width: 700px; margin-bottom: 24px;">
        <h3 class="section-card-title" style="margin-bottom: 16px;">General Information</h3>
        <form id="course-editor-form">
          <div class="form-group">
            <label>Course Title</label>
            <input type="text" id="edit-course-title" class="form-control" value="${course.title}" placeholder="e.g. Mastering Python Programming" required>
          </div>
          <div class="form-group">
            <label>Short Description</label>
            <textarea id="edit-course-desc" class="form-control" rows="3" placeholder="Brief pitch explaining target outcomes..." required>${course.description}</textarea>
          </div>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
            <div class="form-group">
              <label>Category</label>
              <select id="edit-course-category" class="form-control" style="background:var(--bg-primary);">
                <option value="Development" ${course.category === 'Development' ? 'selected' : ''}>Development</option>
                <option value="Design" ${course.category === 'Design' ? 'selected' : ''}>Design</option>
                <option value="Backend" ${course.category === 'Backend' ? 'selected' : ''}>Backend</option>
                <option value="Business" ${course.category === 'Business' ? 'selected' : ''}>Business</option>
              </select>
            </div>
            <div class="form-group">
              <label>Expected Duration (Weeks)</label>
              <input type="text" id="edit-course-duration" class="form-control" value="${course.duration}" placeholder="e.g. 5 weeks">
            </div>
          </div>
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
            <div class="form-group">
              <label>Banner Gradient Color Class</label>
              <select id="edit-course-banner" class="form-control" style="background:var(--bg-primary);">
                <option value="course-banner-gradient-1" ${course.bannerClass === 'course-banner-gradient-1' ? 'selected' : ''}>Purple Indigo Glow</option>
                <option value="course-banner-gradient-2" ${course.bannerClass === 'course-banner-gradient-2' ? 'selected' : ''}>Warm Amber Sunset</option>
                <option value="course-banner-gradient-3" ${course.bannerClass === 'course-banner-gradient-3' ? 'selected' : ''}>Emerald Teal Splash</option>
              </select>
            </div>
            <div class="form-group">
              <label>Banner Emoji Icon</label>
              <input type="text" id="edit-course-icon" class="form-control" value="${course.icon}" placeholder="e.g. 🐍">
            </div>
          </div>
        </form>
      </div>

      <div class="section-card" style="max-width: 700px; margin-bottom: 24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h3 class="section-card-title">Syllabus Modules (${course.modules.length})</h3>
          <button class="btn btn-secondary" onclick="window.app.addEditorModule('${course.id}')">+ Add Module</button>
        </div>

        <div id="editor-modules-list" style="display:flex; flex-direction:column; gap:14px;">
          ${course.modules.length === 0 ? `
            <div style="text-align:center; padding:20px; color:var(--text-muted); font-size:13px;">No syllabus modules created. Add a module to start adding lessons.</div>
          ` : course.modules.map((mod, modIdx) => `
            <div style="background:var(--bg-secondary); border:1px solid var(--glass-border); padding:16px; border-radius:var(--border-radius-md);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <strong style="color:white; font-size:14px;">Module ${modIdx + 1}: ${mod.title}</strong>
                <button class="btn btn-danger btn-icon-only" style="width:28px; height:28px;" onclick="window.app.deleteEditorModule('${course.id}', ${modIdx})">
                  <svg viewBox="0 0 24 24"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke-linecap="round"/></svg>
                </button>
              </div>
              
              <!-- Lessons list in module -->
              <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
                ${mod.lessons.map((les, lesIdx) => `
                  <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-tertiary); padding:8px 12px; border-radius:6px; font-size:12px;">
                    <span>${les.title} (${les.type})</span>
                    <button class="btn btn-danger btn-icon-only" style="width:22px; height:22px;" onclick="window.app.deleteEditorLesson('${course.id}', ${modIdx}, ${lesIdx})">
                      <svg viewBox="0 0 24 24"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke-linecap="round"/></svg>
                    </button>
                  </div>
                `).join('')}
              </div>
              <button class="btn btn-secondary" style="font-size:11px; padding:6px 12px;" onclick="window.app.openAddLessonModal('${course.id}', ${modIdx})">+ Add Lesson</button>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="section-card" style="max-width: 700px; margin-bottom:24px;">
        <h3 class="section-card-title" style="margin-bottom:16px;">Core Exam Assessment (${course.quiz?.questions.length || 0} Questions)</h3>
        <div style="display:flex; flex-direction:column; gap:12px;">
          ${course.quiz?.questions.map((q, qIdx) => `
            <div style="background:var(--bg-secondary); border:1px solid var(--glass-border); padding:14px; border-radius:var(--border-radius-sm); font-size:13px;">
              <div style="display:flex; justify-content:space-between; color:white; font-weight:600; margin-bottom:6px;">
                <span>Q${qIdx + 1}: ${q.question}</span>
                <button class="btn btn-danger btn-icon-only" style="width:24px; height:24px;" onclick="window.app.deleteEditorQuizQuestion('${course.id}', ${qIdx})">
                  <svg viewBox="0 0 24 24"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke-linecap="round"/></svg>
                </button>
              </div>
              <span style="font-size:11px; color:var(--text-muted);">Answer options: ${q.options.join(', ')} (Correct: Index ${q.correctAnswer})</span>
            </div>
          `).join('')}
          <button class="btn btn-secondary" onclick="window.app.openAddQuestionModal('${course.id}')">+ Add Question</button>
        </div>
      </div>

      <div style="display:flex; gap:16px; max-width:700px; justify-content:flex-end;">
        <button class="btn btn-secondary" onclick="window.app.navigateTo('dashboard')">Cancel</button>
        <button class="btn btn-primary" onclick="window.app.saveCourseEdits('${course.id}', ${isNew})">Save Course</button>
      </div>
    `;
  }

  saveCourseEdits(courseId, isNew) {
    const title = document.getElementById("edit-course-title")?.value.trim();
    const desc = document.getElementById("edit-course-desc")?.value.trim();
    const category = document.getElementById("edit-course-category")?.value;
    const duration = document.getElementById("edit-course-duration")?.value.trim();
    const banner = document.getElementById("edit-course-banner")?.value;
    const icon = document.getElementById("edit-course-icon")?.value.trim();

    if (!title || !desc) {
      alert("Please fill in Title and Description!");
      return;
    }

    if (isNew) {
      const newCourse = {
        id: courseId,
        title,
        description: desc,
        instructor: this.currentUser.name,
        bannerClass: banner,
        icon: icon || "📚",
        category,
        duration: duration || "4 weeks",
        modules: [],
        quiz: { title: "Assessment Quiz", questions: [] }
      };
      this.state.courses.push(newCourse);
    } else {
      const course = this.state.courses.find(c => c.id === courseId);
      if (course) {
        course.title = title;
        course.description = desc;
        course.category = category;
        course.duration = duration || "4 weeks";
        course.bannerClass = banner;
        course.icon = icon || "📚";
      }
    }

    this.saveState();
    alert("Course saved successfully!");
    this.navigateTo("dashboard");
  }

  addEditorModule(courseId) {
    const course = this.state.courses.find(c => c.id === courseId);
    if (!course) {
      // If saving unsaved course modules, we must ensure it exists in state first, or prompt save.
      alert("Please enter title and Save the course details first before adding modules.");
      return;
    }
    const name = prompt("Enter Module Name:");
    if (name && name.trim()) {
      course.modules.push({
        title: name.trim(),
        lessons: []
      });
      this.saveState();
      this.navigateTo("course-editor", { courseId });
    }
  }

  deleteEditorModule(courseId, index) {
    const course = this.state.courses.find(c => c.id === courseId);
    if (course && confirm("Delete module and all its lessons?")) {
      course.modules.splice(index, 1);
      this.saveState();
      this.navigateTo("course-editor", { courseId });
    }
  }

  // --- RENDER: Admin Console View ---
  renderAdminConsole(container) {
    container.innerHTML = `
      <div class="view-header">
        <div class="view-title">
          <h1>System Control Console</h1>
          <p>Global LMS database and system role allocations.</p>
        </div>
      </div>

      <div class="section-card" style="margin-bottom: 24px;">
        <h3 class="section-card-title" style="margin-bottom: 16px;">Global User Accounts</h3>
        <div style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse; text-align:left; font-size:13px;">
            <thead>
              <tr style="border-bottom: 1px solid var(--glass-border); color:white;">
                <th style="padding:10px;">Name</th>
                <th style="padding:10px;">Email</th>
                <th style="padding:10px;">Assigned Role</th>
                <th style="padding:10px; text-align:right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${this.state.users.map(u => `
                <tr style="border-bottom: 1px solid rgba(255,255,255,0.02);">
                  <td style="padding:12px; color:white; font-weight:600;">${u.name}</td>
                  <td style="padding:12px; color:var(--text-muted);">${u.email}</td>
                  <td style="padding:12px;">
                    <span style="background:${u.role === 'admin' ? 'rgba(245,158,11,0.15)' : u.role === 'instructor' ? 'rgba(6,182,212,0.15)' : 'rgba(99,102,241,0.15)'}; 
                                 color:${u.role === 'admin' ? 'var(--warning)' : u.role === 'instructor' ? 'var(--secondary)' : 'var(--primary)'}; 
                                 font-weight:600; text-transform:uppercase; font-size:10px; padding:2px 6px; border-radius:4px;">
                      ${u.role}
                    </span>
                  </td>
                  <td style="padding:12px; text-align:right;">
                    <button class="btn btn-secondary" style="font-size:11px; padding:4px 8px;" onclick="window.app.promoteUserRole('${u.id}')">
                      Alter Role
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-card">
        <h3 class="section-card-title" style="margin-bottom: 16px;">Course Enrollments & Database Dumps</h3>
        <div style="background:var(--bg-secondary); border:1px solid var(--glass-border); border-radius:6px; padding:16px;">
          <h4 style="color:white; font-size:14px; margin-bottom:10px;">LocalStorage Engine</h4>
          <p style="font-size:12px; color:var(--text-muted); margin-bottom:14px;">The LMS state has been saved in LocalStorage. You can reset database to seeds if needed.</p>
          <button class="btn btn-danger" onclick="window.app.resetToSeeds()">
            Factory Wipe & Reset seeds
          </button>
        </div>
      </div>
    `;
  }

  promoteUserRole(userId) {
    const user = this.state.users.find(u => u.id === userId);
    if (!user) return;
    const roleOptions = ["student", "instructor", "admin"];
    const currentIdx = roleOptions.indexOf(user.role);
    const nextIdx = (currentIdx + 1) % roleOptions.length;
    user.role = roleOptions[nextIdx];
    this.saveState();
    this.navigateTo("admin");
  }

  resetToSeeds() {
    if (confirm("Wipe all LocalStorage edits and seed standard database?")) {
      localStorage.removeItem("lms_app_state");
      this.loadState();
      this.switchRole("student");
      alert("Database reset to defaults!");
    }
  }

  // --- MODAL HELPERS ---
  openAnnouncementModal() {
    const modal = document.getElementById("modal-announcement");
    if (modal) modal.classList.add("active");
  }

  closeModals() {
    document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("active"));
  }

  submitAnnouncement() {
    const title = document.getElementById("ann-title-input")?.value.trim();
    const tag = document.getElementById("ann-tag-input")?.value;
    const desc = document.getElementById("ann-desc-input")?.value.trim();

    if (!title || !desc) {
      alert("Fill out all announcement details!");
      return;
    }

    this.state.announcements.unshift({
      id: `ann-${Date.now()}`,
      title,
      desc,
      date: new Date().toISOString().split('T')[0],
      sender: this.currentUser.name,
      tag
    });

    this.saveState();
    this.closeModals();
    this.navigateTo("dashboard");
  }

  openNewThreadModal() {
    const container = document.getElementById("discussions-course-select");
    if (container) {
      container.innerHTML = this.state.courses.map(c => `
        <option value="${c.id}">${c.title}</option>
      `).join('');
    }
    const modal = document.getElementById("modal-thread");
    if (modal) modal.classList.add("active");
  }

  submitNewThread() {
    const title = document.getElementById("thread-title-input")?.value.trim();
    const courseId = document.getElementById("discussions-course-select")?.value;
    const content = document.getElementById("thread-desc-input")?.value.trim();

    if (!title || !content) {
      alert("Please fill in topic title and details!");
      return;
    }

    const newId = `thread-${Date.now()}`;
    this.state.forumThreads.unshift({
      id: newId,
      title,
      courseId,
      author: this.currentUser.name,
      date: new Date().toISOString().split('T')[0],
      content,
      replies: []
    });

    this.saveState();
    this.closeModals();
    this.navigateTo("discussions", { threadId: newId });
  }

  openAddLessonModal(courseId, moduleIdx) {
    this.activeCourseId = courseId;
    this.activeLessonModuleIndex = moduleIdx;
    const modal = document.getElementById("modal-lesson");
    if (modal) modal.classList.add("active");
  }

  submitAddLesson() {
    const title = document.getElementById("lesson-title-input")?.value.trim();
    const type = document.getElementById("lesson-type-input")?.value;
    const duration = document.getElementById("lesson-dur-input")?.value.trim();
    const content = document.getElementById("lesson-desc-input")?.value.trim();

    if (!title || !content) {
      alert("Please fill in lesson title and details!");
      return;
    }

    const course = this.state.courses.find(c => c.id === this.activeCourseId);
    const mod = course?.modules[this.activeLessonModuleIndex];
    if (mod) {
      mod.lessons.push({
        title,
        type,
        duration: duration || "10 mins",
        content,
        mediaUrl: type === 'video' ? 'sample-video' : ''
      });
      this.saveState();
      this.closeModals();
      this.navigateTo("course-editor", { courseId: this.activeCourseId });
    }
  }

  deleteEditorLesson(courseId, modIdx, lesIdx) {
    const course = this.state.courses.find(c => c.id === courseId);
    const mod = course?.modules[modIdx];
    if (mod && confirm("Remove this lesson?")) {
      mod.lessons.splice(lesIdx, 1);
      this.saveState();
      this.navigateTo("course-editor", { courseId });
    }
  }

  openAddQuestionModal(courseId) {
    this.activeCourseId = courseId;
    const modal = document.getElementById("modal-question");
    if (modal) modal.classList.add("active");
  }

  submitAddQuestion() {
    const qtext = document.getElementById("q-text-input")?.value.trim();
    const optA = document.getElementById("q-optA-input")?.value.trim();
    const optB = document.getElementById("q-optB-input")?.value.trim();
    const optC = document.getElementById("q-optC-input")?.value.trim();
    const optD = document.getElementById("q-optD-input")?.value.trim();
    const correctVal = parseInt(document.getElementById("q-correct-input")?.value);

    if (!qtext || !optA || !optB || !optC || !optD) {
      alert("Fill in the question title and all 4 answers!");
      return;
    }

    const course = this.state.courses.find(c => c.id === this.activeCourseId);
    if (course) {
      if (!course.quiz) {
        course.quiz = { title: "Assessment Exam", questions: [] };
      }
      course.quiz.questions.push({
        question: qtext,
        options: [optA, optB, optC, optD],
        correctAnswer: correctVal
      });
      this.saveState();
      this.closeModals();
      this.navigateTo("course-editor", { courseId: this.activeCourseId });
    }
  }

  deleteEditorQuizQuestion(courseId, qIdx) {
    const course = this.state.courses.find(c => c.id === courseId);
    if (course && course.quiz && confirm("Delete quiz question?")) {
      course.quiz.questions.splice(qIdx, 1);
      this.saveState();
      this.navigateTo("course-editor", { courseId });
    }
  }
}

// Initialize Application once DOM fully loads
window.addEventListener("DOMContentLoaded", () => {
  window.app = new LMSApp();
});
