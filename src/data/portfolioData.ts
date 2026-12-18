export type Language = 'vi' | 'en';

export interface LocalizedText {
  vi: string;
  en: string;
}

export interface NavItem {
  id: string;
  label: LocalizedText;
  code: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: LocalizedText;
  duration: LocalizedText;
  highlights: {
    vi: string[];
    en: string[];
  };
  tags: string[];
}

export interface ServiceItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
  icon: 'bot' | 'globe' | 'eye';
}

export interface WorkflowStep {
  number: string;
  title: LocalizedText;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  icon: 'cpu' | 'database' | 'layout';
  skills: string[];
}

export type ProjectCategoryId = 'all' | 'ai-chatbot' | 'cv-ml' | 'web';

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: LocalizedText;
  image: string;
  featured?: boolean;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  highlights: {
    vi: string[];
    en: string[];
  };
  tech: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  privateNote?: LocalizedText;
}

export interface ContactChannel {
  id: string;
  label: LocalizedText;
  displayValue: LocalizedText;
  href: string;
  copyValue?: string;
  copyLabel?: LocalizedText;
  actionLabel?: LocalizedText;
  external?: boolean;
  icon: 'phone' | 'mail' | 'facebook' | 'github';
}

export const PROFILE_INFO = {
  brand: 'VUXN.AI',
  name: {
    vi: 'Nguyễn Xuân Vũ',
    en: 'NGUYEN XUAN VU'
  },
  cardName: {
    vi: 'NGUYỄN XUÂN VŨ',
    en: 'NGUYEN XUAN VU'
  },
  role: 'AI & Web Application Developer',
  pageTitle: {
    vi: 'Nguyễn Xuân Vũ | VUXN.AI — AI & Web Application Developer',
    en: 'NGUYEN XUAN VU | VUXN.AI — AI & Web Application Developer'
  },
  portraitPath: '/images/profile.jpg',
  location: 'Nha Trang · Remote'
};

export const UI_COPY = {
  nav: {
    cta: { vi: 'Hợp tác ngay', en: 'Collaborate' },
    mobileNote: { vi: 'Nha Trang · Làm việc trực tiếp & từ xa', en: 'Nha Trang · On-site & Remote' },
    mobileCta: { vi: 'Trao đổi hợp tác', en: 'Start a Conversation' },
    openMenu: { vi: 'Mở menu điều hướng', en: 'Open navigation menu' },
    closeMenu: { vi: 'Đóng menu điều hướng', en: 'Close navigation menu' }
  },
  hero: {
    status: {
      vi: 'Sẵn sàng hợp tác dự án AI & Web',
      en: 'Available for AI & Web Collaboration'
    },
    description: {
      vi: 'Mình thiết kế và phát triển các hệ thống AI ứng dụng (Chatbot RAG/SQL, Computer Vision) kết hợp xây dựng website hiện đại, gọn gàng và sẵn sàng đưa vào vận hành thực tế.',
      en: 'Designing and building applied AI systems (RAG/SQL Chatbots, Computer Vision) alongside clean, modern web applications ready for real-world deployment.'
    },
    ctaPrimary: { vi: 'Khám phá dự án', en: 'Explore Projects' },
    ctaSecondary: { vi: 'Trao đổi hợp tác', en: 'Get in Touch' },
    metrics: {
      projectsLabel: { vi: 'Dự án thực tế', en: 'Hands-on Projects' },
      solutionsValue: { vi: 'AI · Web', en: 'AI · Web' },
      solutionsLabel: { vi: 'Thiết kế & phát triển trọn gói', en: 'End-to-End Solutions' },
      locationLabel: { vi: 'Linh hoạt trực tiếp & từ xa', en: 'On-site & Remote' }
    },
    lanyardHint: {
      vi: 'Kéo hoặc xoay thẻ để tương tác',
      en: 'Drag or tilt the card to interact'
    }
  },
  about: {
    eyebrow: { vi: '01. Giới thiệu', en: '01. About' },
    title: {
      vi: 'Đưa công nghệ AI vào những sản phẩm Web dễ dùng',
      en: 'Turning AI Capabilities into Practical Web Products'
    },
    subtitle: {
      vi: 'Kết hợp nền tảng Trí tuệ Nhân tạo và tư duy làm sản phẩm web để giải quyết gọn gàng những bài toán thực tế của người dùng và doanh nghiệp.',
      en: 'Combining Artificial Intelligence foundations with product-focused web engineering to solve real business and user problems.'
    },
    mainTag: { vi: 'Định hướng kỹ thuật', en: 'Engineering Focus' },
    mainTitle: {
      vi: 'Giao thoa giữa AI ứng dụng và phát triển Web hoàn chỉnh',
      en: 'Bridging Applied AI with Full-Cycle Web Engineering'
    },
    mainP1: {
      vi: 'Mình là Nguyễn Xuân Vũ, xây dựng nền tảng chuyên sâu về Trí tuệ Nhân tạo tại Đại học Thái Bình Dương và mở rộng trực tiếp sang thiết kế, lập trình ứng dụng Web.',
      en: 'I am NGUYEN XUAN VU, building my Artificial Intelligence foundation at Pacific University while designing and engineering complete web applications.'
    },
    mainP2: {
      vi: 'Thay vì chỉ dừng ở mô hình thử nghiệm, mình tập trung tích hợp Chatbot RAG/SQL và Computer Vision vào giao diện trực quan, tốc độ nhanh và dễ sử dụng trong công việc hằng ngày.',
      en: 'Rather than stopping at experimental notebooks, I package RAG/SQL chatbots and computer vision models into fast, intuitive web interfaces built for everyday operations.'
    },
    highlight1: {
      vi: 'Kết hợp LLM, RAG và truy vấn SQL có đối chiếu nguồn rõ ràng.',
      en: 'Combining LLMs, RAG, and SQL querying with transparent source citations.'
    },
    highlight2: {
      vi: 'Giao diện tinh gọn, phản hồi mượt và tối ưu hiển thị trên mọi thiết bị.',
      en: 'Minimalist UI, responsive layouts, and smooth performance on every screen.'
    },
    careerTag: { vi: 'Định hướng nghề nghiệp', en: 'Career Focus' },
    careerTitle: {
      vi: 'AI Engineering · Generative AI & RAG',
      en: 'AI Engineering · Generative AI & RAG'
    },
    careerDesc: {
      vi: 'Mong muốn phát triển chuyên sâu trong lĩnh vực AI Engineering, đặc biệt là AI Application Development, Generative AI và RAG. Có kinh nghiệm thực hành xây dựng chatbot, tích hợp mô hình AI và xử lý dữ liệu; sẵn sàng tham gia các dự án thực tế để nâng cao kỹ năng lập trình và phát triển giải pháp AI phục vụ doanh nghiệp.',
      en: 'Focused on growing in AI Engineering, specifically AI Application Development, Generative AI, and RAG. Hands-on experience building chatbots, integrating LLM APIs, and processing structured/unstructured data; eager to contribute to real-world projects and deliver practical AI solutions for businesses.'
    },
    styleTag: { vi: 'Dấu ấn & Phong cách', en: 'Credentials & Craft' },
    certTitle: {
      vi: 'Gemini Certified University Student',
      en: 'Gemini Certified University Student'
    },
    certSub: {
      vi: 'Google for Education · 2026',
      en: 'Google for Education · 2026'
    },
    styleDesc: {
      vi: 'Ưu tiên thiết kế sạch sẽ, mã nguồn mạch lạc, trải nghiệm mượt mà và cấu trúc mô-đun dễ bảo trì, mở rộng về lâu dài.',
      en: 'Prioritizing clean design, readable code, fluid UX, and modular architectures that stay easy to maintain and scale.'
    }
  },
  experience: {
    eyebrow: { vi: '02. Kinh nghiệm làm việc', en: '02. Experience' },
    title: {
      vi: 'Hành trình trải nghiệm dự án thực tế',
      en: 'Hands-On Industry Experience'
    },
    subtitle: {
      vi: 'Những cột mốc làm việc trực tiếp trong môi trường dự án thực tế từ kiểm thử nội dung đến phát triển ứng dụng AI full-stack cho doanh nghiệp.',
      en: 'Key milestones working directly inside production project teams—from quality & content operations to full-stack enterprise AI development.'
    }
  },
  services: {
    eyebrow: { vi: '03. Giải pháp & Lĩnh vực', en: '03. Solutions & Focus' },
    title: {
      vi: 'Lĩnh vực triển khai và giá trị mang lại',
      en: 'Core Capabilities & Practical Delivery'
    },
    subtitle: {
      vi: 'Đồng hành xây dựng các sản phẩm Web và AI ứng dụng, cân bằng giữa độ chính xác kỹ thuật, giao diện chỉn chu và khả năng vận hành lâu dài.',
      en: 'Partnering to build applied AI systems and modern websites that balance technical reliability, crisp interfaces, and real operational value.'
    },
    workflowLabel: { vi: 'Quy trình thực hiện', en: 'Delivery Workflow' },
    workflowCount: { vi: '04 bước', en: '04 steps' }
  },
  skills: {
    eyebrow: { vi: '04. Hệ sinh thái Kỹ năng', en: '04. Tech Ecosystem' },
    title: {
      vi: 'Kỹ năng chuyên môn và công nghệ thực chiến',
      en: 'Core Technical Skills & Stack'
    },
    subtitle: {
      vi: 'Tập trung vào phát triển ứng dụng AI, xử lý & chuẩn hóa dữ liệu, cơ sở dữ liệu vector và lập trình Web Full-stack.',
      en: 'Focused on AI application development, data processing & vector databases, and full-stack web software engineering.'
    },
    countSuffix: { vi: 'kỹ năng', en: 'skills' }
  },
  projects: {
    pill3d: {
      vi: 'TRẢI NGHIỆM 3D INTERACTIVE',
      en: '3D INTERACTIVE SHOWCASE'
    },
    eyebrow: { vi: '05. Dự Án Tiêu Biểu', en: '05. Featured Projects' },
    title: {
      vi: 'Dự Án Tiêu Biểu',
      en: 'Featured Projects'
    },
    subtitle: {
      vi: 'Kéo, vuốt hoặc bấm để xoay vòng tròn 3D khám phá các giải pháp AI, Chatbot và Ứng dụng Web thực tiễn.',
      en: 'Drag, swipe, or click to rotate the 3D carousel and explore applied AI, Chatbot, and Web projects.'
    },
    dragHint: {
      vi: '← Kéo hoặc click để xoay 360° →',
      en: '← Drag or click to rotate 360° →'
    },
    prevAria: { vi: 'Dự án trước', en: 'Previous project' },
    nextAria: { vi: 'Dự án tiếp theo', en: 'Next project' },
    privateBadge: { vi: 'Private / Demo', en: 'Private / Demo' },
    showingPrefix: { vi: 'Hiển thị', en: 'Showing' },
    showingSuffix: { vi: 'dự án', en: 'projects' },
    featuredBadge: { vi: 'Featured', en: 'Featured' },
    featuredHighlightsTitle: { vi: 'Điểm nhấn kỹ thuật', en: 'Architecture Highlights' },
    featuredFooterLeft: { vi: 'Hệ thống AI Full-stack', en: 'Full-stack AI System' },
    featuredFooterStatus: { vi: 'Sẵn sàng vận hành', en: 'Production-Ready' },
    viewDetailsFeatured: { vi: 'Xem chi tiết', en: 'View Details' },
    viewDetails: { vi: 'Xem chi tiết', en: 'View Details' },
    liveSite: { vi: 'Xem web', en: 'Live Site' },
    github: { vi: 'GitHub', en: 'GitHub' },
    modal: {
      closeAria: { vi: 'Đóng cửa sổ chi tiết dự án', en: 'Close project details modal' },
      problemHeading: { vi: 'Bài toán đặt ra', en: 'The Challenge' },
      solutionHeading: { vi: 'Kiến trúc & Giải pháp kỹ thuật', en: 'Architecture & Solution' },
      techHeading: { vi: 'Công nghệ sử dụng', en: 'Tech Stack' },
      openLiveDemo: { vi: 'Mở trang web thực tế', en: 'Open Live Website' },
      openGithub: { vi: 'Xem mã nguồn GitHub', en: 'View on GitHub' },
      discussSolution: { vi: 'Trao đổi về giải pháp này', en: 'Discuss This Solution' }
    }
  },
  contact: {
    eyebrow: { vi: '06. Liên hệ & Hợp tác', en: '06. Contact & Collaboration' },
    heading: {
      vi: 'Có ý tưởng về Website hoặc giải pháp AI? Hãy trao đổi cùng mình.',
      en: 'Have an idea for a Website or AI solution? Let’s talk.'
    },
    subtitle: {
      vi: 'Mình luôn sẵn sàng lắng nghe bài toán, cùng phân tích phương án kỹ thuật và đồng hành xây dựng sản phẩm Web, AI Chatbot hoặc hệ thống dữ liệu phù hợp nhu cầu thực tế.',
      en: 'Always open to discussing your requirements, shaping practical technical architectures, and collaborating on Web, AI Chatbot, or data-driven products.'
    },
    copy: { vi: 'Sao chép', en: 'Copy' },
    copied: { vi: 'Đã chép', en: 'Copied' },
    copiedToastPrefix: { vi: 'Đã sao chép', en: 'Copied' },
    copyError: { vi: 'Không thể sao chép, vui lòng thử lại', en: 'Could not copy, please try again' }
  },
  footer: {
    copyright: {
      vi: '© 2026 Nguyễn Xuân Vũ. Thiết kế và phát triển hướng sản phẩm.',
      en: '© 2026 NGUYEN XUAN VU. Designed & built with product focus.'
    },
    meta: {
      vi: 'AI & Web Application Developer · Nha Trang',
      en: 'AI & Web Application Developer · Nha Trang'
    },
    backToTop: { vi: 'Lên đầu trang', en: 'Back to top' }
  }
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: { vi: 'Trang chủ', en: 'Home' }, code: '00' },
  { id: 'about', label: { vi: 'Giới thiệu', en: 'About' }, code: '01' },
  { id: 'experience', label: { vi: 'Kinh nghiệm', en: 'Experience' }, code: '02' },
  { id: 'services', label: { vi: 'Lĩnh vực', en: 'Solutions' }, code: '03' },
  { id: 'skills', label: { vi: 'Kỹ năng', en: 'Skills' }, code: '04' },
  { id: 'projects', label: { vi: 'Dự án', en: 'Projects' }, code: '05' },
  { id: 'contact', label: { vi: 'Liên hệ', en: 'Contact' }, code: '06' }
];

/* Chronological order from oldest to newest (Gravity Global -> SweetSoft) */
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'gravity-global',
    role: {
      vi: 'Cộng tác viên QC & Hỗ trợ Nội dung (QC & Content Operations Support)',
      en: 'QC & Content Operations Support'
    },
    company: {
      vi: 'Gravity Global – Team QC',
      en: 'Gravity Global – QC Team'
    },
    duration: {
      vi: '10/2024 – 12/2024',
      en: 'Oct 2024 – Dec 2024'
    },
    highlights: {
      vi: [
        'Tham gia làm việc sớm từ năm 2 đại học trong môi trường dự án thực tế tại team QC.',
        'Thực hiện nhập liệu, cập nhật và rà soát tính chính xác của nội dung (content) theo yêu cầu từng dự án.',
        'Chủ động hỗ trợ linh hoạt các đầu việc vận hành phát sinh trong nhóm, phối hợp cùng các thành viên để đảm bảo tiến độ bàn giao.'
      ],
      en: [
        'Gained early industry experience during sophomore year working inside a professional QC team.',
        'Managed content entry, formatting, and accuracy checks across project deliverables.',
        'Flexibly supported cross-team operational and ad-hoc tasks, collaborating closely with team members to meet delivery schedules.'
      ]
    },
    tags: ['QC', 'Content Operations', 'Data Accuracy', 'Team Collaboration']
  },
  {
    id: 'sweetsoft',
    role: {
      vi: 'Thực tập sinh Phát triển Ứng dụng AI (AI Application Developer Intern)',
      en: 'AI Application Developer Intern'
    },
    company: {
      vi: 'SweetSoft',
      en: 'SweetSoft'
    },
    duration: {
      vi: '09/2026 – 12/2026 (3 tháng)',
      en: 'Sep 2026 – Dec 2026 (3 months)'
    },
    highlights: {
      vi: [
        'Tham gia phát triển hệ thống Honda AI Assistant hỗ trợ tra cứu dữ liệu khách hàng, sản phẩm và tồn kho cho đại lý xe máy.',
        'Nghiên cứu và triển khai kiến trúc RAG kết hợp PostgreSQL + pgvector, tích hợp LLM API và tính năng Text-to-SQL.',
        'Thu thập, xử lý, chuẩn hóa dữ liệu từ Excel; xây dựng cơ chế phân quyền Admin/Staff (RBAC) và thực hiện kiểm thử cơ sở dữ liệu, truy xuất tài liệu, kiểm soát quyền truy cập.',
        'Tham gia phát triển Backend (Python, Flask) và Frontend (React, TypeScript), quản lý mã nguồn bằng Git/GitHub.'
      ],
      en: [
        'Developed Honda AI Assistant, an AI-powered chatbot for motorcycle dealership customer, product, and inventory lookup.',
        'Researched and implemented RAG architecture with PostgreSQL + pgvector, LLM API integration, and Text-to-SQL querying.',
        'Collected, cleaned, and standardized Excel datasets; built Admin/Staff RBAC and conducted database, retrieval, and access-control testing.',
        'Contributed to Backend (Python, Flask) and Frontend (React, TypeScript) development using Git/GitHub workflows.'
      ]
    },
    tags: ['Python', 'Flask', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'RAG', 'Text-to-SQL', 'RBAC']
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-rag-sql',
    title: {
      vi: 'AI Chatbot & Hệ thống RAG/SQL',
      en: 'AI Chatbots & RAG/SQL Systems'
    },
    description: {
      vi: 'Xây dựng trợ lý AI hỏi đáp theo tài liệu nội bộ và cơ sở dữ liệu bán hàng/doanh nghiệp, hỗ trợ trích dẫn nguồn (Citation) minh bạch và phân quyền người dùng chặt chẽ.',
      en: 'Building AI assistants grounded in internal documents and business SQL databases, complete with transparent source citations and role-based access control.'
    },
    tags: ['RAG Pipeline', 'Text-to-SQL', 'Citation & RBAC'],
    icon: 'bot'
  },
  {
    id: 'modern-web',
    title: {
      vi: 'Website & Web App Hiện Đại',
      en: 'Modern Websites & Web Apps'
    },
    description: {
      vi: 'Thiết kế và lập trình Landing Page giới thiệu thương hiệu, sản phẩm, dự án bất động sản và ứng dụng web tương tác cao bằng React, TypeScript, hiển thị chuẩn trên mọi thiết bị.',
      en: 'Designing and developing brand landing pages, real estate showcases, and interactive web applications using React and TypeScript with crisp responsive layouts.'
    },
    tags: ['React / TypeScript', 'Responsive UI', 'High Performance'],
    icon: 'globe'
  },
  {
    id: 'cv-ml',
    title: {
      vi: 'Computer Vision & Machine Learning',
      en: 'Computer Vision & Machine Learning'
    },
    description: {
      vi: 'Phát triển mô hình nhận diện hình ảnh (YOLOv8, CNN), phân tích dữ liệu dự đoán và đóng gói thành dịch vụ API hoặc giao diện web dễ tích hợp vào vận hành thực tế.',
      en: 'Developing image recognition models (YOLOv8, CNN) and predictive ML pipelines, packaged cleanly into APIs or intuitive web interfaces ready for production use.'
    },
    tags: ['YOLOv8 / CNN', 'Predictive ML', 'REST API'],
    icon: 'eye'
  }
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  { number: '01', title: { vi: 'Phân tích bài toán', en: 'Problem Discovery' } },
  { number: '02', title: { vi: 'Thiết kế kiến trúc & UI', en: 'Architecture & UI Design' } },
  { number: '03', title: { vi: 'Lập trình & Tích hợp', en: 'Build & Integration' } },
  { number: '04', title: { vi: 'Triển khai & Tối ưu', en: 'Deploy & Optimize' } }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-app-dev',
    title: {
      vi: 'Phát triển Ứng dụng AI (AI Application Development)',
      en: 'AI Application Development'
    },
    icon: 'cpu',
    skills: [
      'Python',
      'Flask',
      'Large Language Models (LLM)',
      'Groq API',
      'Retrieval-Augmented Generation (RAG)',
      'Text-to-SQL',
      'Chatbot Architecture'
    ]
  },
  {
    id: 'data-database',
    title: {
      vi: 'Dữ liệu & Cơ sở dữ liệu (Data & Database)',
      en: 'Data & Database'
    },
    icon: 'database',
    skills: [
      'Excel Data Processing & Standardization',
      'SQLite',
      'MySQL / MariaDB',
      'PostgreSQL',
      'pgvector (Vector Search)',
      'SQL Querying',
      'Data & Access Control Testing (RBAC)'
    ]
  },
  {
    id: 'web-software-dev',
    title: {
      vi: 'Phát triển Web & Phần mềm (Web & Software Development)',
      en: 'Web & Software Development'
    },
    icon: 'layout',
    skills: [
      'Python (Flask Backend)',
      'React',
      'TypeScript',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Git & GitHub'
    ]
  }
];

export const PROJECT_FILTERS: { id: ProjectCategoryId; label: LocalizedText }[] = [
  { id: 'all', label: { vi: 'Tất cả', en: 'All' } },
  { id: 'ai-chatbot', label: { vi: 'AI & Chatbot', en: 'AI & Chatbot' } },
  { id: 'cv-ml', label: { vi: 'Computer Vision & ML', en: 'Computer Vision & ML' } },
  { id: 'web', label: { vi: 'Web Development', en: 'Web Development' } }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'honda-ai-assistant',
    title: {
      vi: 'Honda AI Assistant – Hệ thống trợ lý AI đại lý xe máy',
      en: 'Honda AI Assistant – Motorcycle Dealership AI System'
    },
    category: 'ai-chatbot',
    categoryLabel: { vi: 'AI & Chatbot', en: 'AI & Chatbot' },
    image: '/images/projects/honda-ai.png',
    featured: true,
    summary: {
      vi: 'Hệ thống chatbot hỗ trợ tra cứu dữ liệu khách hàng, sản phẩm và tồn kho cho đại lý xe máy. Ứng dụng kiến trúc RAG kết hợp PostgreSQL + pgvector, xây dựng phân quyền Admin/Staff (RBAC) và kiểm thử toàn diện cơ sở dữ liệu, truy xuất tài liệu cùng kiểm soát quyền truy cập.',
      en: 'AI chatbot system for motorcycle dealerships supporting customer, product, and inventory lookup. Implements RAG architecture with PostgreSQL + pgvector, Admin/Staff RBAC, and thorough database, document retrieval, and access-control testing.'
    },
    problem: {
      vi: 'Đại lý xe máy cần tra cứu nhanh thông tin khách hàng, dòng xe, chính sách dịch vụ và tồn kho với phân tách quyền truy cập chặt chẽ giữa quản trị viên và nhân viên.',
      en: 'Motorcycle dealerships require rapid lookup across customer records, vehicle catalog, policies, and live inventory while enforcing strict data access boundaries between Admins and Staff.'
    },
    solution: {
      vi: 'Nghiên cứu và xây dựng hệ thống trợ lý AI full-stack bằng Python (Flask) và React (TypeScript), ứng dụng kiến trúc RAG trên PostgreSQL + pgvector, kết hợp phân quyền Admin/Staff (RBAC) và quy trình kiểm thử chặt chẽ cho cơ sở dữ liệu, truy xuất tài liệu và kiểm soát truy cập.',
      en: 'Built a full-stack dealership AI assistant with Python (Flask) and React (TypeScript), combining RAG over PostgreSQL + pgvector with Admin/Staff RBAC and comprehensive testing across database integrity, document retrieval, and access control.'
    },
    highlights: {
      vi: [
        'Hệ thống chatbot hỗ trợ tra cứu dữ liệu khách hàng, sản phẩm và tồn kho cho đại lý xe máy.',
        'Nghiên cứu và ứng dụng kiến trúc RAG kết hợp PostgreSQL + pgvector cho tìm kiếm ngữ nghĩa chính xác.',
        'Xây dựng cơ chế phân quyền Admin/Staff (RBAC) kiểm soát phạm vi dữ liệu theo vai trò.',
        'Thực hiện kiểm thử cơ sở dữ liệu, truy xuất tài liệu và kiểm soát quyền truy cập toàn diện.'
      ],
      en: [
        'AI-powered chatbot enabling customer, product, and inventory lookup for motorcycle dealerships.',
        'Researched and implemented RAG architecture backed by PostgreSQL + pgvector vector search.',
        'Built Admin/Staff role-based access control (RBAC) to govern operational data access.',
        'Executed thorough testing covering database queries, document retrieval, and access controls.'
      ]
    },
    tech: ['Python', 'Flask', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'RAG', 'RBAC'],
    privateNote: {
      vi: 'Hệ thống triển khai riêng — có thể liên hệ để xem demo trực tiếp.',
      en: 'Private production deployment — reach out for a live walkthrough.'
    }
  },
  {
    id: 'enterprise-chatbot',
    title: {
      vi: 'Chatbot AI doanh nghiệp',
      en: 'Enterprise AI Chatbot'
    },
    category: 'ai-chatbot',
    categoryLabel: { vi: 'AI & Chatbot', en: 'AI & Chatbot' },
    image: '/images/projects/enterprise-chatbot.png',
    summary: {
      vi: 'Xây dựng chatbot hỗ trợ tra cứu và quản lý dữ liệu doanh nghiệp. Tích hợp LLM (Groq API), kiến trúc RAG truy xuất tài liệu nội bộ và Text-to-SQL trên SQLite giúp truy vấn thông tin nhanh chóng.',
      en: 'Enterprise chatbot supporting business data lookup and management. Integrates Groq API LLMs, internal document RAG, and natural-language Text-to-SQL over SQLite for fast information retrieval.'
    },
    problem: {
      vi: 'Nhân sự vận hành doanh nghiệp mất nhiều bước lọc thủ công khi cần tra cứu chéo giữa tài liệu quy trình nội bộ và cơ sở dữ liệu nghiệp vụ.',
      en: 'Business teams spend excessive manual effort cross-referencing internal SOP documents with structured operational database tables.'
    },
    solution: {
      vi: 'Phát triển ứng dụng web Python (Flask) tích hợp Groq API (LLM), kết hợp kiến trúc RAG truy xuất tài liệu nội bộ và Text-to-SQL kết nối SQLite để xử lý dữ liệu và phản hồi nhanh bằng ngôn ngữ tự nhiên.',
      en: 'Developed a Python (Flask) web application integrating Groq API LLMs with internal document RAG and natural-language Text-to-SQL connected to SQLite for fast data processing and querying.'
    },
    highlights: {
      vi: [
        'Xây dựng chatbot hỗ trợ tra cứu và quản lý dữ liệu doanh nghiệp trực quan.',
        'Tích hợp LLM (Groq API), kiến trúc RAG truy xuất tài liệu nội bộ và Text-to-SQL bằng ngôn ngữ tự nhiên.',
        'Kết nối cơ sở dữ liệu SQLite, xử lý dữ liệu và hỗ trợ truy vấn thông tin nhanh chóng.'
      ],
      en: [
        'Built an intuitive chatbot for enterprise data lookup and management.',
        'Integrated Groq API LLMs with internal document RAG and natural-language Text-to-SQL.',
        'Connected SQLite database with streamlined data processing for fast query responses.'
      ]
    },
    tech: ['Python', 'Flask', 'Groq API', 'LLM', 'RAG', 'Text-to-SQL', 'SQLite'],
    githubUrl: 'https://github.com/xuanvu10092004-ai/AI-Chatbot-Doanh-Nghi-p'
  },
  {
    id: 'traffic-signs',
    title: {
      vi: 'Nhận Diện Biển Báo Giao Thông (52 Classes)',
      en: 'Vietnamese Traffic Sign Detection (52 Classes)'
    },
    category: 'cv-ml',
    categoryLabel: { vi: 'Computer Vision & ML', en: 'Computer Vision & ML' },
    image: '/images/projects/traffic-sign.png',
    summary: {
      vi: 'Mô hình thị giác máy tính nhận diện 52 loại biển báo giao thông đường bộ Việt Nam sử dụng YOLOv8-Large và Python.',
      en: 'Computer vision detection model classifying 52 Vietnamese road traffic sign categories using YOLOv8-Large and Python.'
    },
    problem: {
      vi: 'Biển báo giao thông đường bộ Việt Nam có nhiều nhóm hình dạng dễ nhầm lẫn và thường bị ảnh hưởng bởi ánh sáng, góc chụp lẫn khoảng cách thực tế.',
      en: 'Vietnamese road signs include many visually similar classes and are challenging to detect reliably across varying lighting, angles, and distances.'
    },
    solution: {
      vi: 'Triển khai quy trình tiền xử lý dữ liệu hình ảnh và huấn luyện mô hình phát hiện đối tượng YOLOv8-Large bằng Python để nhận diện đồng thời 52 loại biển báo với độ ổn định cao.',
      en: 'Built an image preprocessing and training pipeline with YOLOv8-Large in Python to detect and classify all 52 traffic sign classes with strong real-world accuracy.'
    },
    highlights: {
      vi: [
        'Bao phủ nhận diện đa lớp cho 52 loại biển báo giao thông đường bộ Việt Nam.',
        'Đánh giá mô hình bằng các chỉ số chuẩn mAP, Precision, Recall và tối ưu xử lý ảnh với OpenCV.',
        'Mã nguồn tổ chức rõ ràng, thuận tiện đóng gói thành API suy luận thời gian thực.'
      ],
      en: [
        'Multi-class detection spanning 52 Vietnamese traffic sign categories.',
        'Validated with standard mAP, Precision, and Recall metrics alongside OpenCV processing.',
        'Modular Python codebase ready for real-time inference API integration.'
      ]
    },
    tech: ['YOLOv8-Large', 'Python', 'PyTorch', 'OpenCV', 'Computer Vision'],
    githubUrl: 'https://github.com/xuanvu10092004-ai/du-an-nhan-dien-bien-bao-giao-thong-duong-bo'
  },
  {
    id: 'breast-cancer-ml',
    title: {
      vi: 'Dự Đoán Rủi Ro Bệnh Lý',
      en: 'Medical Risk Assessment & Breast Cancer Prediction'
    },
    category: 'cv-ml',
    categoryLabel: { vi: 'Computer Vision & ML', en: 'Computer Vision & ML' },
    image: '/images/projects/disease-risk.png',
    summary: {
      vi: 'Hệ thống Machine Learning phân tích dữ liệu y tế và dự đoán rủi ro ung thư vú nhằm hỗ trợ sàng lọc sớm.',
      en: 'Machine learning pipeline analyzing clinical diagnostic features to assess breast cancer risk and support early screening.'
    },
    problem: {
      vi: 'Bài toán hỗ trợ sàng lọc sớm đòi hỏi khai thác hiệu quả các chỉ số đặc trưng lâm sàng và hạn chế tối đa tỷ lệ bỏ sót các trường hợp nguy cơ cao.',
      en: 'Early medical screening requires extracting reliable signal from diagnostic indicators while minimizing false negatives on high-risk cases.'
    },
    solution: {
      vi: 'Thực hiện phân tích khám phá dữ liệu (EDA), chuẩn hóa đặc trưng và đối chiếu nhiều thuật toán học máy trên Scikit-learn nhằm tối ưu độ nhạy và độ tin cậy.',
      en: 'Conducted exploratory data analysis (EDA), feature scaling, and comparative benchmarking across Scikit-learn classifiers to optimize sensitivity and reliability.'
    },
    highlights: {
      vi: [
        'Quy trình làm sạch, chuẩn hóa dữ liệu và chọn lọc đặc trưng có kiểm chứng.',
        'Đánh giá mô hình theo các tiêu chí phù hợp y tế như Recall, F1-score và ROC-AUC.',
        'Cung cấp kết quả dự đoán trực quan hỗ trợ tham khảo trong sàng lọc sớm.'
      ],
      en: [
        'Structured data cleaning, normalization, and validated feature selection.',
        'Evaluated with healthcare-appropriate metrics including Recall, F1-score, and ROC-AUC.',
        'Clear risk prediction output tailored for early screening reference.'
      ]
    },
    tech: ['Python', 'Scikit-learn', 'Machine Learning', 'Data Analysis'],
    githubUrl:
      'https://github.com/xuanvu10092004-ai/He-thong-Danh-gia-va-Du-doan-Riu-ro-Benh-ly-Chan-doan-ung-thu-vu-'
  },
  {
    id: 'traditional-sauce-web',
    title: {
      vi: 'Website Quảng Bá Sản Phẩm Mắm Truyền Thống',
      en: 'Traditional Fish Sauce Brand & Catalog Website'
    },
    category: 'web',
    categoryLabel: { vi: 'Web Development', en: 'Web Development' },
    image: '/images/projects/mam-website.png',
    summary: {
      vi: 'Website giới thiệu thương hiệu và danh mục sản phẩm mắm truyền thống trực quan, gọn gàng, tối ưu trải nghiệm xem và đặt hàng nhanh trên điện thoại.',
      en: 'Clean brand showcase and product catalog website for traditional fish sauce, optimized for intuitive mobile browsing and quick ordering.'
    },
    problem: {
      vi: 'Thương hiệu đặc sản truyền thống cần một website rõ nguồn gốc, trình bày gọn danh mục sản phẩm và giúp khách dễ dàng đặt hàng ngay trên điện thoại.',
      en: 'A traditional specialty brand needed an approachable web storefront highlighting heritage, product lines, and frictionless mobile ordering.'
    },
    solution: {
      vi: 'Thiết kế và lập trình website giới thiệu với bố cục trực quan, phân cấp sản phẩm rõ ràng, tốc độ tải nhanh và tối ưu hiển thị mượt trên smartphone.',
      en: 'Designed and developed a fast-loading, mobile-first product showcase with clear visual hierarchy and direct customer order actions.'
    },
    highlights: {
      vi: [
        'Danh mục sản phẩm bố trí mạch lạc, nổi bật hình ảnh và thông tin đặc trưng.',
        'Thiết kế Responsive tối ưu cho trải nghiệm duyệt và đặt hàng trên điện thoại.',
        'Triển khai trực tuyến ổn định trên Vercel với tốc độ tải trang nhanh.'
      ],
      en: [
        'Well-structured product showcase highlighting photography and key details.',
        'Responsive mobile-first layout built for smooth browsing and ordering.',
        'Deployed live on Vercel with fast page loads.'
      ]
    },
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Vercel'],
    githubUrl: 'https://github.com/xuanvu10092004-ai/website_quang_cao_mam',
    liveDemoUrl: 'https://websitequangcaomam.vercel.app/'
  },
  {
    id: 'real-estate-web',
    title: {
      vi: 'Website Dự Án Tòa Nhà Bất Động Sản',
      en: 'Real Estate Tower Project Landing Page'
    },
    category: 'web',
    categoryLabel: { vi: 'Web Development', en: 'Web Development' },
    image: '/images/projects/bds-website.png',
    summary: {
      vi: 'Landing page giới thiệu dự án bất động sản, trình bày rõ thông tin mặt bằng, tiện ích và hỗ trợ khách hàng liên hệ tư vấn thuận tiện.',
      en: 'Real estate project landing page presenting floor plans, amenities, project highlights, and direct consultation inquiries.'
    },
    problem: {
      vi: 'Dự án bất động sản cần một trang giới thiệu tập trung giúp khách hàng nắm nhanh vị trí, mặt bằng tầng, hệ thống tiện ích và để lại thông tin tư vấn.',
      en: 'A real estate development needed a focused landing page where prospective buyers can review location, floor plans, and amenities and request consultations effortlessly.'
    },
    solution: {
      vi: 'Xây dựng Landing Page cấu trúc theo hành trình tìm hiểu dự án với mặt bằng, tiện ích trực quan cùng các điểm chạm liên hệ tư vấn rõ ràng.',
      en: 'Engineered a conversion-focused landing page structured around the buyer journey—overview, floor plans, amenities, and consultation touchpoints.'
    },
    highlights: {
      vi: [
        'Bố cục mạch lạc theo từng phần nội dung: tổng quan, mặt bằng, tiện ích và tư vấn.',
        'Giao diện hiện đại, dễ đọc và tương thích mượt trên cả máy tính lẫn điện thoại.',
        'Đang vận hành trực tuyến trên Vercel, dễ dàng cập nhật thông tin dự án mới.'
      ],
      en: [
        'Clear section flow covering project overview, floor plans, amenities, and inquiries.',
        'Modern, readable interface tailored for both desktop and mobile visitors.',
        'Live on Vercel and structured for straightforward content updates.'
      ]
    },
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Landing Page', 'Vercel'],
    githubUrl: 'https://github.com/xuanvu10092004-ai/toa_nha_BDS',
    liveDemoUrl: 'https://toanhabds.vercel.app/'
  }
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'phone',
    label: { vi: 'Điện thoại', en: 'Phone' },
    displayValue: { vi: '0918 287 215', en: '0918 287 215' },
    href: 'tel:0918287215',
    copyValue: '0918287215',
    copyLabel: { vi: 'số điện thoại', en: 'phone number' },
    icon: 'phone'
  },
  {
    id: 'email',
    label: { vi: 'Email', en: 'Email' },
    displayValue: { vi: 'xuanvu10092004@gmail.com', en: 'xuanvu10092004@gmail.com' },
    href: 'mailto:xuanvu10092004@gmail.com',
    copyValue: 'xuanvu10092004@gmail.com',
    copyLabel: { vi: 'địa chỉ email', en: 'email address' },
    icon: 'mail'
  },
  {
    id: 'facebook',
    label: { vi: 'Facebook', en: 'Facebook' },
    displayValue: { vi: 'Nguyễn Xuân Vũ', en: 'NGUYEN XUAN VU' },
    href: 'https://www.facebook.com/share/1KgDTvT3j2/?mibextid=wwXIfr',
    actionLabel: { vi: 'Mở trang', en: 'Open Profile' },
    external: true,
    icon: 'facebook'
  },
  {
    id: 'github',
    label: { vi: 'GitHub', en: 'GitHub' },
    displayValue: { vi: 'xuanvu10092004-ai', en: 'xuanvu10092004-ai' },
    href: 'https://github.com/xuanvu10092004-ai',
    actionLabel: { vi: 'Mở GitHub', en: 'Open GitHub' },
    external: true,
    icon: 'github'
  }
];
