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
  icon: 'cpu' | 'database' | 'layout' | 'boxes';
  skills: string[];
}

export type ProjectCategoryId = 'all' | 'ai-chatbot' | 'cv-ml' | 'web';

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: LocalizedText;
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
  displayValue: string;
  href: string;
  copyValue?: string;
  copyLabel?: LocalizedText;
  actionLabel?: LocalizedText;
  external?: boolean;
  icon: 'phone' | 'mail' | 'facebook' | 'github';
}

export const PROFILE_INFO = {
  brand: 'VUXN.AI',
  name: 'Nguyễn Xuân Vũ',
  role: 'AI & Web Application Developer',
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
      en: 'I am Nguyen Xuan Vu, building my Artificial Intelligence foundation at Pacific University while designing and engineering complete web applications.'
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
    productTag: { vi: 'Tư duy sản phẩm', en: 'Product Mindset' },
    productTitle: {
      vi: 'Chủ động trọn quy trình kỹ thuật',
      en: 'End-to-End Technical Delivery'
    },
    productDesc: {
      vi: 'Thực hiện liền mạch từ xử lý dữ liệu, thiết kế kiến trúc AI và Backend API, hoàn thiện giao diện Frontend cho đến đóng gói triển khai ổn định với Docker và Vercel.',
      en: 'Handling the full lifecycle from data preparation, AI & Backend API architecture, and polished Frontend UI to containerized deployment on Docker and Vercel.'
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
  services: {
    eyebrow: { vi: '02. Giải pháp & Lĩnh vực', en: '02. Solutions & Focus' },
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
    eyebrow: { vi: '03. Hệ sinh thái Kỹ năng', en: '03. Tech Ecosystem' },
    title: {
      vi: 'Công nghệ và công cụ sử dụng thường xuyên',
      en: 'Technologies & Tools I Build With'
    },
    subtitle: {
      vi: 'Bộ công nghệ thực chiến xuyên suốt từ huấn luyện mô hình AI, xây dựng luồng RAG/SQL đến phát triển giao diện tương tác và triển khai hệ thống.',
      en: 'A practical stack covering AI model training, RAG/SQL pipelines, interactive web interfaces, and containerized deployment.'
    },
    countSuffix: { vi: 'công nghệ', en: 'technologies' }
  },
  projects: {
    eyebrow: { vi: '04. Dự án tiêu biểu', en: '04. Selected Projects' },
    title: {
      vi: 'Những sản phẩm đã thiết kế và phát triển',
      en: 'Products Built for Real-World Use Cases'
    },
    subtitle: {
      vi: 'Bấm vào từng dự án để xem rõ bài toán, giải pháp kỹ thuật, truy cập trang web chạy thực tế hoặc xem mã nguồn trên GitHub.',
      en: 'Select any project to explore the problem statement, technical architecture, live web demo, or GitHub repository.'
    },
    showingPrefix: { vi: 'Hiển thị', en: 'Showing' },
    showingSuffix: { vi: 'dự án', en: 'projects' },
    featuredBadge: { vi: 'Dự án nổi bật', en: 'Featured Project' },
    featuredHighlightsTitle: { vi: 'Điểm nhấn kỹ thuật', en: 'Architecture Highlights' },
    featuredFooterLeft: { vi: 'Hệ thống AI Full-stack', en: 'Full-stack AI System' },
    featuredFooterStatus: { vi: 'Sẵn sàng vận hành', en: 'Production-Ready' },
    viewDetailsFeatured: { vi: 'Xem chi tiết kiến trúc', en: 'Inspect Architecture' },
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
    eyebrow: { vi: '05. Liên hệ & Hợp tác', en: '05. Contact & Collaboration' },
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
      en: '© 2026 Nguyen Xuan Vu. Designed & built with product focus.'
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
  { id: 'services', label: { vi: 'Lĩnh vực', en: 'Solutions' }, code: '02' },
  { id: 'skills', label: { vi: 'Kỹ năng', en: 'Skills' }, code: '03' },
  { id: 'projects', label: { vi: 'Dự án', en: 'Projects' }, code: '04' },
  { id: 'contact', label: { vi: 'Liên hệ', en: 'Contact' }, code: '05' }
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
    id: 'ai-llm-cv',
    title: { vi: 'AI, LLM & Computer Vision', en: 'AI, LLM & Computer Vision' },
    icon: 'cpu',
    skills: [
      'Python',
      'PyTorch',
      'TensorFlow/Keras',
      'Scikit-learn',
      'OpenCV',
      'YOLOv8',
      'RAG Architecture',
      'Text-to-SQL',
      'Groq API',
      'Ollama',
      'Hugging Face'
    ]
  },
  {
    id: 'backend-db',
    title: { vi: 'Backend & Cơ sở dữ liệu', en: 'Backend & Databases' },
    icon: 'database',
    skills: ['FastAPI', 'Flask', 'PostgreSQL', 'SQLite', 'RESTful API', 'RBAC']
  },
  {
    id: 'frontend-ui',
    title: { vi: 'Frontend & Giao diện', en: 'Frontend & UI' },
    icon: 'layout',
    skills: [
      'React',
      'TypeScript',
      'Vite',
      'Three.js',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS'
    ]
  },
  {
    id: 'devops-tools',
    title: { vi: 'DevOps & Công cụ', en: 'DevOps & Tooling' },
    icon: 'boxes',
    skills: ['Docker', 'Git / GitHub', 'GitHub Actions', 'Vercel', 'C#', 'C++']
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
    id: 'moto-chatbot',
    title: {
      vi: 'AI Chatbot Bán Hàng & Tra Cứu Xe Máy (RAG + SQL)',
      en: 'Motorcycle Sales & Lookup AI Chatbot (RAG + SQL)'
    },
    category: 'ai-chatbot',
    categoryLabel: { vi: 'AI & Chatbot', en: 'AI & Chatbot' },
    featured: true,
    summary: {
      vi: 'Hệ thống trợ lý AI toàn diện cho showroom xe máy, kết hợp truy xuất tài liệu (RAG) và truy vấn cơ sở dữ liệu SQL. Phát triển full-stack bằng React, TypeScript, Vite, Python, PostgreSQL và Docker; tích hợp phân quyền RBAC, Citation Panel truy vết nguồn trích dẫn, lịch sử hội thoại và bảng quản trị phản hồi.',
      en: 'End-to-end AI sales assistant for a motorcycle showroom combining document RAG and live SQL querying. Built full-stack with React, TypeScript, Vite, Python, PostgreSQL, and Docker; features RBAC, a source Citation Panel, conversation history, and an admin monitoring dashboard.'
    },
    problem: {
      vi: 'Showroom xe máy cần tư vấn nhanh cho khách về thông số kỹ thuật, chính sách bảo hành, trả góp song song với tra cứu giá bán và tồn kho theo thời gian thực — trong khi dữ liệu nằm tách biệt giữa tài liệu văn bản và bảng quan hệ SQL.',
      en: 'Motorcycle showrooms need instant answers on specs, warranties, and financing alongside live pricing and inventory lookups—data split between unstructured policy documents and relational SQL tables.'
    },
    solution: {
      vi: 'Thiết kế hệ thống full-stack định tuyến linh hoạt giữa tìm kiếm ngữ nghĩa (RAG) và truy vấn SQL an toàn trên PostgreSQL. Giao diện React + TypeScript tích hợp Citation Panel cho phép đối chiếu trực tiếp tài liệu gốc, đi kèm phân quyền RBAC và bảng theo dõi phản hồi.',
      en: 'Architected a full-stack hybrid router combining semantic RAG retrieval and safe PostgreSQL querying, paired with a React + TypeScript UI featuring a Citation Panel for instant source verification, RBAC permissions, and feedback analytics.'
    },
    highlights: {
      vi: [
        'Định tuyến truy vấn lai RAG + Text-to-SQL xử lý mượt cả câu hỏi chính sách lẫn tra cứu giá bán, tồn kho.',
        'Citation Panel hiển thị trực tiếp đoạn tài liệu gốc giúp kiểm chứng độ chính xác của câu trả lời.',
        'Phân quyền RBAC theo vai trò, lưu lịch sử hội thoại và dashboard quản trị giám sát phản hồi.',
        'Đóng gói trọn bộ Frontend (React/Vite), Backend (Python) và PostgreSQL với Docker.'
      ],
      en: [
        'Hybrid RAG + Text-to-SQL routing handles both policy inquiries and live pricing/stock lookups.',
        'Interactive Citation Panel surfaces source passages to verify response accuracy.',
        'Role-based access control (RBAC), persistent chat history, and admin feedback monitoring.',
        'Fully containerized stack (React/Vite, Python API, PostgreSQL) via Docker.'
      ]
    },
    tech: ['React', 'TypeScript', 'Vite', 'Python', 'PostgreSQL', 'RAG + SQL', 'RBAC', 'Docker'],
    privateNote: {
      vi: 'Hệ thống triển khai riêng — có thể liên hệ để xem demo trực tiếp.',
      en: 'Private production deployment — reach out for a live walkthrough.'
    }
  },
  {
    id: 'enterprise-chatbot',
    title: {
      vi: 'AI Chatbot Doanh Nghiệp',
      en: 'Enterprise CRM & Inventory AI Chatbot'
    },
    category: 'ai-chatbot',
    categoryLabel: { vi: 'AI & Chatbot', en: 'AI & Chatbot' },
    summary: {
      vi: 'Ứng dụng web hỗ trợ quản lý CRM và kho hàng dùng Flask, SQLite, Groq LLM (Llama 3.3), kết hợp RAG tài liệu nội bộ và truy vấn SQL bằng ngôn ngữ tự nhiên.',
      en: 'Web application for CRM and inventory operations powered by Flask, SQLite, and Groq LLM (Llama 3.3), combining internal document RAG with natural-language SQL queries.'
    },
    problem: {
      vi: 'Nhân sự vận hành CRM và kho hàng thường mất nhiều bước lọc thủ công khi cần tra cứu chéo khách hàng, đơn hàng, tồn kho và quy trình nội bộ.',
      en: 'CRM and warehouse teams spend excessive time manually filtering across customer records, orders, inventory tables, and internal SOP documents.'
    },
    solution: {
      vi: 'Xây dựng ứng dụng web Flask kết nối Groq LLM (Llama 3.3), kết hợp truy xuất tài liệu nội bộ (RAG) và chuyển câu hỏi tiếng Việt tự nhiên thành truy vấn SQL trên SQLite.',
      en: 'Built a lightweight Flask web app integrating Groq LLM (Llama 3.3) to combine semantic RAG lookups with natural-language-to-SQL execution over SQLite.'
    },
    highlights: {
      vi: [
        'Phản hồi tốc độ cao nhờ suy luận qua Groq API với mô hình Llama 3.3.',
        'Kết hợp tra cứu ngữ nghĩa từ tài liệu (RAG) và truy vấn dữ liệu CRM/kho hàng trực tiếp bằng SQL.',
        'Cấu trúc Flask gọn nhẹ, dễ tùy biến bảng dữ liệu theo nhu cầu từng doanh nghiệp.'
      ],
      en: [
        'Low-latency responses powered by Groq API inference with Llama 3.3.',
        'Unified RAG document lookup and live SQL querying for CRM & warehouse tables.',
        'Clean Flask architecture that adapts easily to custom business schemas.'
      ]
    },
    tech: ['Flask', 'SQLite', 'Groq LLM', 'Llama 3.3', 'RAG & SQL'],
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
    displayValue: '0918 287 215',
    href: 'tel:0918287215',
    copyValue: '0918287215',
    copyLabel: { vi: 'số điện thoại', en: 'phone number' },
    icon: 'phone'
  },
  {
    id: 'email',
    label: { vi: 'Email', en: 'Email' },
    displayValue: 'xuanvu10092004@gmail.com',
    href: 'mailto:xuanvu10092004@gmail.com',
    copyValue: 'xuanvu10092004@gmail.com',
    copyLabel: { vi: 'địa chỉ email', en: 'email address' },
    icon: 'mail'
  },
  {
    id: 'facebook',
    label: { vi: 'Facebook', en: 'Facebook' },
    displayValue: 'Nguyễn Xuân Vũ',
    href: 'https://www.facebook.com/share/1KgDTvT3j2/?mibextid=wwXIfr',
    actionLabel: { vi: 'Mở trang', en: 'Open Profile' },
    external: true,
    icon: 'facebook'
  },
  {
    id: 'github',
    label: { vi: 'GitHub', en: 'GitHub' },
    displayValue: 'xuanvu10092004-ai',
    href: 'https://github.com/xuanvu10092004-ai',
    actionLabel: { vi: 'Mở GitHub', en: 'Open GitHub' },
    external: true,
    icon: 'github'
  }
];
