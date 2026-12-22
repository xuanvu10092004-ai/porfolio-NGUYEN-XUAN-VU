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

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  icon: 'cpu' | 'database' | 'layout';
  skills: string[];
}

export type ProjectCategoryId = 'all' | 'ai-chatbot' | 'cv-ml' | 'web' | 'software';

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

export interface KnowledgeItem {
  name: LocalizedText;
  description: LocalizedText;
}

export interface KnowledgeGroup {
  id: string;
  label: LocalizedText;
  shortTab: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: KnowledgeItem[];
  footerBadge: LocalizedText;
  tags: string[];
  icon: 'brain' | 'database' | 'sigma' | 'code';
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
      vi: 'Đưa công nghệ AI vào những sản phẩm web dễ dùng',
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
    styleTag: { vi: 'Dấu ấn', en: 'Credentials' },
    certTitle: {
      vi: 'Gemini Certified University Student',
      en: 'Gemini Certified University Student'
    },
    certSub: {
      vi: 'Google for Education · 2026',
      en: 'Google for Education · 2026'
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
  knowledge: {
    eyebrow: { vi: '03. Kiến thức chuyên ngành', en: '03. Academic Knowledge' },
    title: {
      vi: 'Nền tảng kiến thức chuyên ngành',
      en: 'Academic Knowledge & AI Curriculum'
    },
    subtitle: {
      vi: 'Hệ thống học phần cốt lõi về Trí tuệ nhân tạo, Dữ liệu, Toán nền tảng và Kỹ thuật phần mềm được tích lũy bài bản tại giảng đường đại học.',
      en: 'Core university coursework spanning Artificial Intelligence, Data Science, Foundational Math, and Software Engineering.'
    },
    prevAria: { vi: 'Nhóm kiến thức trước', en: 'Previous knowledge group' },
    nextAria: { vi: 'Nhóm kiến thức tiếp theo', en: 'Next knowledge group' },
    dragHint: {
      vi: '← Bấm nút, kéo hoặc chọn thẻ để xoay 360° →',
      en: '← Click arrows, drag, or select a card to rotate 360° →'
    }
  },
  skills: {
    eyebrow: { vi: '04. Hệ sinh thái kỹ năng', en: '04. Tech Ecosystem' },
    title: {
      vi: 'Kỹ năng chuyên môn và công nghệ thực chiến',
      en: 'Core Technical Skills & Stack'
    },
    subtitle: {
      vi: 'Tập trung vào phát triển ứng dụng AI, xử lý & chuẩn hóa dữ liệu, cơ sở dữ liệu vector và lập trình web full-stack.',
      en: 'Focused on AI application development, data processing & vector databases, and full-stack web software engineering.'
    },
    countSuffix: { vi: 'kỹ năng', en: 'skills' }
  },
  services: {
    eyebrow: { vi: '05. Giải pháp & Lĩnh vực', en: '05. Solutions & Focus' },
    title: {
      vi: 'Lĩnh vực triển khai và giá trị mang lại',
      en: 'Core Capabilities & Practical Delivery'
    },
    subtitle: {
      vi: 'Đồng hành xây dựng các sản phẩm web và AI ứng dụng, cân bằng giữa độ chính xác kỹ thuật, giao diện chỉn chu và khả năng vận hành lâu dài.',
      en: 'Partnering to build applied AI systems and modern websites that balance technical reliability, crisp interfaces, and real operational value.'
    }
  },
  projects: {
    eyebrow: { vi: '06. Dự án tiêu biểu', en: '06. Featured Projects' },
    title: {
      vi: 'Dự án tiêu biểu',
      en: 'Featured Projects'
    },
    subtitle: {
      vi: 'Kéo, vuốt hoặc bấm chọn thẻ để xoay vòng 3D, khám phá các giải pháp AI, Thị giác máy tính và Ứng dụng web thực tế.',
      en: 'Drag, swipe, or click to rotate the 3D carousel and explore applied AI, Computer Vision, and Web projects.'
    },
    dragHint: {
      vi: '← Kéo hoặc bấm thẻ để xoay 360° →',
      en: '← Drag or click cards to rotate 360° →'
    },
    prevAria: { vi: 'Dự án trước', en: 'Previous project' },
    nextAria: { vi: 'Dự án tiếp theo', en: 'Next project' },
    privateBadge: { vi: 'Nội bộ / Demo', en: 'Private / Demo' },
    showingPrefix: { vi: 'Hiển thị', en: 'Showing' },
    showingSuffix: { vi: 'dự án', en: 'projects' },
    featuredBadge: { vi: 'Nổi bật', en: 'Featured' },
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
    eyebrow: { vi: '07. Liên hệ & Hợp tác', en: '07. Contact & Collaboration' },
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
  { id: 'knowledge', label: { vi: 'Kiến thức', en: 'Knowledge' }, code: '03' },
  { id: 'skills', label: { vi: 'Kỹ năng', en: 'Skills' }, code: '04' },
  { id: 'services', label: { vi: 'Lĩnh vực', en: 'Solutions' }, code: '05' },
  { id: 'projects', label: { vi: 'Dự án', en: 'Projects' }, code: '06' },
  { id: 'contact', label: { vi: 'Liên hệ', en: 'Contact' }, code: '07' }
];

export const KNOWLEDGE_GROUPS: KnowledgeGroup[] = [
  {
    id: 'ai-ml-dl',
    label: { vi: '01 / 04 · AI, HỌC MÁY & HỌC SÂU', en: '01 / 04 · AI, ML & DEEP LEARNING' },
    shortTab: { vi: 'AI & Học sâu', en: 'AI & Deep Learning' },
    title: { vi: 'AI, Machine Learning & Deep Learning', en: 'AI, Machine Learning & Deep Learning' },
    subtitle: {
      vi: 'Nền tảng thuật toán trí tuệ nhân tạo, khai phá dữ liệu và các kiến trúc mạng nơ-ron học sâu từ cơ bản đến nâng cao.',
      en: 'Foundational AI algorithms, classical data mining, and deep neural architectures from fundamentals to advanced models.'
    },
    items: [
      { name: { vi: 'Trí tuệ nhân tạo', en: 'Artificial Intelligence' }, description: { vi: 'Thuật toán tìm kiếm (BFS, DFS, UCS, A*, Heuristic), tìm kiếm đối kháng (Minimax, Alpha-Beta), bài toán thỏa mãn ràng buộc (CSP) và suy diễn logic.', en: 'Search algorithms (BFS, DFS, UCS, A*, Heuristics), adversarial search (Minimax, Alpha-Beta), CSP, knowledge representation & logical inference.' } },
      { name: { vi: 'Học máy & Khai phá dữ liệu', en: 'Machine Learning & Data Mining' }, description: { vi: 'Học có giám sát (Regression, Decision Tree, Random Forest, SVM, KNN, Naive Bayes), học không giám sát (K-Means, PCA), khai phá luật kết hợp và đánh giá mô hình (Cross-Validation, F1, ROC-AUC).', en: 'Supervised learning (Regression, Trees, Random Forest, SVM, KNN, Naive Bayes), unsupervised learning (K-Means, PCA), association rules, and evaluation (Cross-Validation, F1, ROC-AUC).' } },
      { name: { vi: 'Học sâu 1', en: 'Deep Learning 1' }, description: { vi: 'Mạng nơ-ron đa tầng (MLP), lan truyền ngược (Backpropagation), hàm kích hoạt/mất mát, tối ưu hóa (SGD, Adam), chống overfitting (Dropout, BatchNorm, L1/L2) và mạng tích chập (CNN).', en: 'Multi-layer Perceptrons (MLP), Backpropagation, activation/loss functions, optimizers (SGD, Adam), regularization (Dropout, BatchNorm, L1/L2), and Convolutional Neural Networks (CNN).' } },
      { name: { vi: 'Học sâu 2', en: 'Deep Learning 2' }, description: { vi: 'Mạng xử lý chuỗi (RNN, LSTM, GRU), cơ chế Attention & kiến trúc Transformer, Transfer Learning, nhận diện & phân đoạn ảnh (Object Detection, Segmentation) và mô hình sinh cơ bản.', en: 'Sequence models (RNN, LSTM, GRU), Attention & Transformers, Transfer Learning, advanced vision (Object Detection, Segmentation), and generative model fundamentals.' } },
      { name: { vi: 'Chuyên đề AI & Khoa học dữ liệu', en: 'Special Topics in AI & Data Science' }, description: { vi: 'Chuyên đề AI & Khoa học dữ liệu hiện đại, đánh giá độ tin cậy, đạo đức AI và kiến trúc hệ thống AI thế hệ mới.', en: 'Modern AI paradigms, model reliability, AI ethics, and contemporary intelligent system architectures.' } },
      { name: { vi: 'Công nghệ mới nổi', en: 'Emerging Technologies' }, description: { vi: 'Cập nhật xu hướng công nghệ mới nổi và cách kết hợp nền tảng công nghệ hiện đại vào bài toán thực tiễn.', en: 'Tracking emerging computing trends and integrating modern technological paradigms.' } }
    ],
    footerBadge: { vi: '06 Học phần chuyên sâu · Search · ML · CNN · RNN · Transformer', en: '06 Core Courses · Search · ML · CNN · RNN · Transformer' },
    tags: ['AI & Search', 'Machine Learning', 'Deep Learning'],
    icon: 'brain'
  },
  {
    id: 'data-databases',
    label: { vi: '02 / 04 · DỮ LIỆU & CƠ SỞ DỮ LIỆU', en: '02 / 04 · DATA SCIENCE & DATABASES' },
    shortTab: { vi: 'Khoa học Dữ liệu', en: 'Data & Databases' },
    title: { vi: 'Khoa học Dữ liệu & Cơ sở Dữ liệu', en: 'Data Science, Big Data & Databases' },
    subtitle: { vi: 'Quy trình thu thập, làm sạch, phân tích khám phá dữ liệu, xử lý dữ liệu lớn phân tán và thiết kế hệ quản trị CSDL chuẩn mực.', en: 'End-to-end data acquisition, cleaning, exploratory analysis, distributed big data processing, and relational database design.' },
    items: [
      { name: { vi: 'Lập trình cho AI & Khoa học dữ liệu', en: 'Programming for AI & Data Science' }, description: { vi: 'Tính toán mảng đa chiều, đại số vector hóa và xây dựng pipeline thực nghiệm bằng hệ sinh thái Python (NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn).', en: 'Vectorized numerical computing and experimental pipelines with the Python scientific stack (NumPy, Pandas, Matplotlib, Seaborn, Scikit-learn).' } },
      { name: { vi: 'Thu thập và Phân tích dữ liệu', en: 'Data Collection & Analysis' }, description: { vi: 'Khai thác dữ liệu đa nguồn (CSV, JSON, API, Web), làm sạch dữ liệu (xử lý khuyết thiếu, ngoại lai), trích xuất đặc trưng (Feature Engineering) và phân tích khám phá (EDA).', en: 'Multi-source data extraction (CSV, JSON, APIs, Web), cleaning (missing values, outliers), Feature Engineering, and Exploratory Data Analysis (EDA).' } },
      { name: { vi: 'Nhập môn Khoa học dữ liệu & Dữ liệu lớn', en: 'Intro to Data Science & Big Data' }, description: { vi: 'Quy trình Khoa học dữ liệu (CRISP-DM), đặc trưng Big Data (5Vs), hệ thống lưu trữ phân tán (HDFS), mô hình MapReduce và nền tảng Hadoop/Spark.', en: 'CRISP-DM lifecycle, Big Data 5Vs, distributed storage (HDFS), MapReduce paradigm, and distributed processing foundations (Hadoop, Spark).' } },
      { name: { vi: 'Cơ sở dữ liệu & Hệ quản trị CSDL', en: 'Databases & DBMS' }, description: { vi: 'Thiết kế mô hình thực thể kết hợp (ERD), đại số quan hệ, chuẩn hóa lược đồ (1NF–3NF/BCNF), truy vấn SQL nâng cao (JOIN, Subquery, Index, View, Transaction).', en: 'Entity-Relationship modeling (ERD), relational algebra, schema normalization (1NF–3NF/BCNF), and SQL querying (JOIN, Subqueries, Indexing, Views, Transactions).' } }
    ],
    footerBadge: { vi: '04 Học phần dữ liệu · EDA · Big Data · Relational DB · SQL', en: '04 Data Courses · EDA · Big Data · Relational DB · SQL' },
    tags: ['Data Science', 'Big Data', 'Databases'],
    icon: 'database'
  },
  {
    id: 'math-ai',
    label: { vi: '03 / 04 · TOÁN NỀN TẢNG CHO AI', en: '03 / 04 · MATHEMATICS FOR AI' },
    shortTab: { vi: 'Toán cho AI', en: 'Math for AI' },
    title: { vi: 'Toán Học Nền Tảng cho AI & ML', en: 'Mathematical Foundations for AI & ML' },
    subtitle: { vi: 'Cơ sở toán học vững chắc giúp hiểu sâu cơ chế huấn luyện, hội tụ, tối ưu hóa và suy luận xác suất trong mô hình học máy.', en: 'Rigorous mathematical foundations behind model training, convergence, optimization, and probabilistic inference.' },
    items: [
      { name: { vi: 'Đại số tuyến tính (Toán cho AI & ML)', en: 'Linear Algebra (Math for AI & ML)' }, description: { vi: 'Không gian vector, phép biến đổi tuyến tính, phép toán ma trận, trị riêng & vector riêng, phân rã ma trận (Eigen, SVD) cho giảm chiều và biểu diễn dữ liệu.', en: 'Vector spaces, linear transformations, matrix calculus, eigenvalues/eigenvectors, and matrix decompositions (Eigen, SVD) for representation & dimensionality reduction.' } },
      { name: { vi: 'Giải tích & Tối ưu hóa (Toán cho AI & ML)', en: 'Calculus & Optimization (Math for AI & ML)' }, description: { vi: 'Đạo hàm riêng, quy tắc chuỗi (Chain Rule), Gradient, ma trận Jacobian/Hessian, tối ưu hóa lồi và nguyên lý hoạt động của Gradient Descent.', en: 'Partial derivatives, Chain Rule, Gradients, Jacobian/Hessian matrices, convex optimization, and Gradient Descent mechanics.' } },
      { name: { vi: 'Xác suất thống kê', en: 'Probability & Statistics' }, description: { vi: 'Biến ngẫu nhiên rời rạc & liên tục, các phân phối xác suất chuẩn/nhị thức/Poisson, định lý Bayes, kỳ vọng/phương sai/hiệp phương sai, ước lượng MLE/MAP và kiểm định giả thuyết.', en: "Discrete & continuous random variables, key distributions (Normal, Binomial, Poisson), Bayes' Theorem, expectation/covariance, MLE/MAP estimation, and hypothesis testing." } },
      { name: { vi: 'Toán rời rạc', en: 'Discrete Mathematics' }, description: { vi: 'Logic mệnh đề & vị từ, lý thuyết tập hợp & ánh xạ, tổ hợp, quy nạp toán học, lý thuyết đồ thị và cây ứng dụng trong phân tích thuật toán.', en: 'Propositional & predicate logic, set theory & relations, combinatorics, mathematical induction, graph theory, and trees.' } }
    ],
    footerBadge: { vi: '03 Học phần toán học · Linear Algebra · Calculus · Bayes · Graph', en: '03 Math Courses · Linear Algebra · Calculus · Bayes · Graph' },
    tags: ['Linear Algebra', 'Optimization', 'Probability'],
    icon: 'sigma'
  },
  {
    id: 'programming-software',
    label: { vi: '04 / 04 · LẬP TRÌNH & KỸ THUẬT PHẦN MỀM', en: '04 / 04 · PROGRAMMING & SOFTWARE ENG' },
    shortTab: { vi: 'Kỹ thuật Phần mềm', en: 'Software Eng' },
    title: { vi: 'Lập Trình & Kỹ Thuật Phần Mềm', en: 'Programming & Software Engineering' },
    subtitle: { vi: 'Tư duy thuật toán, kiến trúc hướng đối tượng, quy trình kỹ nghệ phần mềm và công nghệ web để xây dựng hệ thống hoàn chỉnh.', en: 'Algorithmic problem-solving, object-oriented design, engineering workflows, and web fundamentals for production-ready systems.' },
    items: [
      { name: { vi: 'Lập trình Python', en: 'Python Programming' }, description: { vi: 'Cú pháp cốt lõi, cấu trúc điều khiển, hàm, xử lý tệp tin & ngoại lệ, lập trình hàm cơ bản và tổ chức cấu trúc module/package sạch sẽ.', en: 'Core syntax, control flow, functions, file & exception handling, functional basics, and clean module/package architecture.' } },
      { name: { vi: 'Cấu trúc dữ liệu & Giải thuật', en: 'Data Structures & Algorithms' }, description: { vi: 'Phân tích độ phức tạp (Big-O), mảng, danh sách liên kết, Stack/Queue, cây nhị phân tìm kiếm (BST), Hash Table, đồ thị, sắp xếp/tìm kiếm, đệ quy và quy hoạch động.', en: 'Big-O complexity analysis, arrays, linked lists, stacks/queues, Binary Search Trees (BST), hash tables, graphs, sorting/searching, recursion, and dynamic programming.' } },
      { name: { vi: 'Lập trình hướng đối tượng (OOP)', en: 'Object-Oriented Programming (OOP)' }, description: { vi: 'Bốn tính chất cốt lõi (Đóng gói, Kế thừa, Đa hình, Trừu tượng), thiết kế Class/Interface và tư duy tổ chức mã nguồn dễ mở rộng.', en: 'Encapsulation, Inheritance, Polymorphism, Abstraction, clean class/interface modeling, and maintainable code design.' } },
      { name: { vi: 'Kỹ thuật phần mềm', en: 'Software Engineering' }, description: { vi: 'Vòng đời phát triển phần mềm (SDLC), quy trình Agile/Scrum, phân tích yêu cầu & biểu đồ UML, kiểm thử phần mềm và quản lý mã nguồn với Git.', en: 'Software Development Life Cycle (SDLC), Agile/Scrum practices, requirement analysis & UML modeling, software testing, and Git version control.' } },
      { name: { vi: 'Công nghệ Web', en: 'Web Technologies' }, description: { vi: 'Giao thức HTTP/HTTPS, kiến trúc Client–Server, thao tác DOM, HTML5/CSS3/JavaScript, thiết kế Responsive và giao tiếp RESTful API.', en: 'HTTP/HTTPS, Client–Server architecture, DOM manipulation, HTML5/CSS3/JavaScript, responsive UI design, and RESTful API communication.' } }
    ],
    footerBadge: { vi: '05 Học phần nền tảng · Python · DSA · OOP · SDLC · Web', en: '05 Core Courses · Python · DSA · OOP · SDLC · Web' },
    tags: ['Python', 'Algorithms', 'Software Engineering'],
    icon: 'code'
  }
];

/* Chronological order from oldest to newest (Gravity Global -> SweetSoft) */
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'gravity-global',
    role: {
      vi: 'Cộng tác viên QC & Hỗ trợ nội dung',
      en: 'QC & Content Operations Support'
    },
    company: {
      vi: 'Gravity Global – Team QC',
      en: 'Gravity Global – QC Team'
    },
    duration: {
      vi: '10/2024 - 05/2025',
      en: 'Oct 2024 - May 2025'
    },
    highlights: {
      vi: [
        'Tham gia làm việc sớm từ năm 2 đại học trong môi trường dự án thực tế tại team QC.',
        'Thực hiện rà soát mã nguồn cơ bản (code review) và kiểm tra tầng hiển thị (view layer/UI) để phát hiện lỗi giao diện, bố cục và hiển thị trên website.',
        'Thực hiện nhập liệu, xử lý và cắt/tối ưu hình ảnh (crop/resize) cùng cập nhật nội dung theo đúng yêu cầu từng dự án.',
        'Chủ động hỗ trợ linh hoạt các đầu việc vận hành phát sinh trong nhóm, phối hợp cùng các thành viên để đảm bảo tiến độ bàn giao.'
      ],
      en: [
        'Gained early industry experience during sophomore year working inside a professional QC team.',
        'Performed basic code reviews and checked the view layer/UI to identify website interface, layout, and rendering issues.',
        'Entered and processed data, cropped/resized images, and updated content to meet project requirements.',
        'Flexibly supported cross-team operational and ad-hoc tasks, collaborating closely with team members to meet delivery schedules.'
      ]
    },
    tags: ['QC', 'View Layer QA', 'UI Testing', 'Code Review', 'Image Processing', 'Content Operations', 'Team Collaboration']
  },
  {
    id: 'sweetsoft',
    role: {
      vi: 'Thực tập sinh Phát triển ứng dụng AI',
      en: 'AI Application Developer Intern'
    },
    company: {
      vi: 'SweetSoft',
      en: 'SweetSoft'
    },
    duration: {
      vi: '09/2026 - 12/2026',
      en: 'Sep 2026 - Dec 2026'
    },
    highlights: {
      vi: [
        'Trong thời gian thực tập tại SweetSoft, tự nghiên cứu và xây dựng đồ án cá nhân Honda AI Assistant hỗ trợ tra cứu dữ liệu khách hàng, sản phẩm và tồn kho cho đại lý xe máy.',
        'Triển khai kiến trúc RAG kết hợp PostgreSQL + pgvector, tích hợp LLM API và chuyển đổi câu hỏi thành truy vấn Text-to-SQL.',
        'Tự thu thập, làm sạch và chuẩn hóa dữ liệu từ Excel; triển khai cơ chế phân quyền Admin/Staff (RBAC) và kiểm thử truy xuất tài liệu, cơ sở dữ liệu cũng như kiểm soát quyền truy cập.',
        'Tự phát triển trọn gói cả Backend (Python, FastAPI) và Frontend (React, TypeScript); quản lý mã nguồn và lịch sử phiên bản bằng Git và GitHub.'
      ],
      en: [
        'During the internship at SweetSoft, independently researched and built the personal Honda AI Assistant project to help motorcycle dealerships look up customer, product, and inventory data.',
        'Implemented a RAG architecture with PostgreSQL + pgvector, integrated an LLM API, and converted questions into Text-to-SQL queries.',
        'Independently collected, cleaned, and standardized Excel data; implemented Admin/Staff role-based access control (RBAC) and tested document retrieval, database access, and permission controls.',
        'Independently developed the complete Backend (Python, FastAPI) and Frontend (React, TypeScript), managing source code and version history with Git and GitHub.'
      ]
    },
    tags: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'pgvector', 'RAG', 'Text-to-SQL', 'RBAC', 'Git/GitHub']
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

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-app-dev',
    title: {
      vi: 'Phát triển ứng dụng AI',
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
      vi: 'Dữ liệu & Cơ sở dữ liệu',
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
      vi: 'Phát triển Web & Phần mềm',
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
  { id: 'cv-ml', label: { vi: 'Thị giác & Học máy', en: 'Computer Vision & ML' } },
  { id: 'web', label: { vi: 'Phát triển Web', en: 'Web Development' } },
  { id: 'software', label: { vi: 'Phần mềm & Giải thuật', en: 'Software & Algorithms' } }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'honda-ai-assistant',
    title: {
      vi: 'Honda AI Assistant – Trợ Lý AI Chatbot RAG Đại Lý Xe Máy',
      en: 'Honda AI Assistant – Local RAG & SQL Dealership Chatbot'
    },
    category: 'ai-chatbot',
    categoryLabel: { vi: 'AI & Chatbot', en: 'AI & Chatbot' },
    image: '/images/projects/honda-ai.png',
    featured: true,
    summary: {
      vi: 'Hệ thống trợ lý cố vấn nghiệp vụ nội bộ cho đại lý Honda HEAD, kết hợp RAG tài liệu nghiệp vụ và truy vấn SQL tồn kho 3 chi nhánh (NT01, NT02, CR01), chạy 100% AI cục bộ.',
      en: 'Internal dealership AI advisor for Honda HEAD combining business-document RAG and controlled SQL inventory querying across 3 branches (NT01, NT02, CR01), running 100% locally.'
    },
    problem: {
      vi: 'Đại lý cần tra cứu chính xác sản phẩm, tồn kho 3 chi nhánh và tài liệu nghiệp vụ doanh nghiệp trong hệ thống hỏi đáp an toàn, hoàn toàn cục bộ.',
      en: 'The dealership needs accurate product and 3-branch inventory lookup plus grounded business-document Q&A through a secure, fully local system.'
    },
    solution: {
      vi: 'Xây dựng chatbot nội bộ bằng FastAPI, React 19 và PostgreSQL, kết hợp truy vấn SQL có allowlist, RAG tài liệu, Ollama cục bộ và phân quyền RBAC.',
      en: 'Built an internal chatbot with FastAPI, React 19, and PostgreSQL, combining allowlist-controlled SQL, document RAG, local Ollama AI, and RBAC.'
    },
    highlights: {
      vi: [
        'Tra cứu sản phẩm & tồn kho 3 chi nhánh (SQL chỉ đọc an toàn): Tra cứu 58+ mẫu xe (SP0001–SP0058+), so sánh xe, kiểm kê 3 kho (NT01 Nha Trang Trung Tâm, NT02 Nha Trang Bắc, CR01 Cam Ranh), gợi ý thay thế 2 tầng; truy vấn tham số hóa theo allowlist chống SQL injection.',
        'Hỏi đáp nghiệp vụ có căn cứ (RAG & Hybrid SQL+RAG): Trả lời quy trình bán hàng, bảo hành, bảo dưỡng 6 kỳ, trả góp, đăng ký biển số từ bộ tài liệu HEAD-* đã duyệt; kèm Source Panel xác thực JWT kiểm chứng tệp/phiên bản/đoạn trích (không lộ storage_path) và tự từ chối an toàn khi thiếu căn cứ.',
        'Thêm xe & Trừ/Nhập tồn kho qua hội thoại (Đồng bộ 2 đích PostgreSQL ↔ Excel): Hỗ trợ câu lệnh tự nhiên có màn hình Preview chỉnh sửa, xác nhận token, backup có timestamp, chống âm kho và dùng SAVEPOINT tự hoàn tác nếu tệp Excel đang khóa.',
        'Quản trị & Phân quyền RBAC (Admin / Staff): Xác thực JWT HS256 + Argon2id, vòng đời tài liệu RAG (upload → process → approve → replace → revoke), lịch sử riêng tư, phản hồi và giám sát độ trễ/lỗi.',
        'Kết quả kiểm thử thực tế: Hoàn tất 33/33 test case (TC001–TC033), 188/188 unit test Backend & 52/52 test RBAC PASS; đánh giá 40 câu đóng băng đạt Retrieval Hit 90.0% (mở rộng 93.3%), Từ chối an toàn 100%, Xác minh nguồn DB 100%, độ trễ SQL 0.2–0.6s và RAG/Hybrid 1–6s trên GPU cục bộ.'
      ],
      en: [
        'Multi-Branch Product & Inventory Lookup (Safe Read-Only SQL): Queries 58+ motorcycle models (SP0001–SP0058+), vehicle comparisons, and stock across 3 branches (NT01, NT02, CR01) with 2-tier fallback suggestions and allowlist-parameterized SQL against injection.',
        'Grounded Policy Q&A (RAG & Hybrid SQL+RAG): Answers sales, warranty, 6-stage maintenance, installment, and registration workflows from approved HEAD-* documents with a JWT-authenticated Source Panel (zero storage_path leakage) and safe abstention.',
        'Conversational Product Creation & Stock Updates (2-Way PostgreSQL ↔ Excel Sync): Natural-language add/sell/restock flow with editable Preview, token confirmation, timestamped Excel backup, anti-negative stock guard, and PostgreSQL SAVEPOINT rollback on locked Excel files.',
        'RBAC Management (Admin / Staff): JWT HS256 + Argon2id authentication, full RAG document lifecycle (upload → process → approve → replace → revoke), per-user private history, quality feedback, and latency/error monitoring.',
        'Verified Test Results: 33/33 test cases, 188/188 Backend unit tests & 52/52 RBAC tests PASSED; 40-query frozen benchmark achieved 90.0% Retrieval Hit (93.3% extended), 100% Safe Abstention, 100% DB Source Verifiability, 0.2–0.6s SQL latency and 1–6s local GPU RAG/Hybrid latency.'
      ]
    },
    tech: [
      'Python 3.13', 'FastAPI', 'Pydantic v2', 'Uvicorn', 'psycopg v3', 'openpyxl',
      'React 19', 'TypeScript', 'Vite 7', 'React Router', 'Lucide Icons',
      'PostgreSQL 17.12', 'pgvector 0.8.7', 'Ollama (qwen2.5:3b)',
      'paraphrase-multilingual-MiniLM-L12-v2', 'Scikit-learn', 'RAG + SQL', 'RBAC'
    ],
    githubUrl: 'https://github.com/xuanvu10092004-ai/chatbot_phuc_vu_ban_xe_may',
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
  },
  {
    id: 'hand-gesture-control',
    title: {
      vi: 'Hand Gesture Control – Điều Khiển Đa Phương Tiện Bằng Cử Chỉ Tay',
      en: 'Hand Gesture Control – Webcam Media Controller'
    },
    category: 'cv-ml',
    categoryLabel: { vi: 'Computer Vision', en: 'Computer Vision' },
    image: '/images/projects/hand-gesture-control.png',
    summary: {
      vi: 'Ứng dụng Python nhận diện cử chỉ một bàn tay qua webcam bằng MediaPipe HandLandmarker (21 landmarks) để điều khiển âm lượng và phát/tạm dừng theo thời gian thực, không cần dataset riêng.',
      en: 'Real-time Python application detecting single-hand gestures via MediaPipe HandLandmarker (21 landmarks) to control system volume and media playback without requiring a custom dataset.'
    },
    problem: {
      vi: 'Cần một công cụ điều khiển đa phương tiện không chạm qua webcam chạy nhẹ trực tiếp trên CPU Windows, không phụ thuộc dataset huấn luyện riêng và tránh lỗi gửi lặp phím liên tục.',
      en: 'Need a touchless webcam media controller that runs lightly on Windows CPU without a custom training dataset while preventing repeated key-press triggers.'
    },
    solution: {
      vi: 'Kết hợp MediaPipe HandLandmarker (chế độ VIDEO, nạp model qua model_asset_buffer bytes), phân loại cử chỉ bằng quy tắc hình học tọa độ pixel và math.hypot, kết hợp PyAutoGUI có cooldown và kiểm tra cạnh chuyển cử chỉ.',
      en: 'Combines MediaPipe HandLandmarker (VIDEO mode, loaded via model_asset_buffer bytes), pixel-coordinate geometric rules with math.hypot, and PyAutoGUI automation with cooldowns and gesture-edge detection.'
    },
    highlights: {
      vi: [
        'Kiến trúc MediaPipe Tasks API (VIDEO mode): Sử dụng HandLandmarker (1 bàn tay, 21 landmarks) với timestamp tăng đơn điệu từ time.monotonic_ns(). Nạp hand_landmarker.task qua model_asset_buffer (bytes) để tránh lỗi đường dẫn Unicode tiếng Việt trên Windows.',
        'Phân loại cử chỉ không cần dataset: Suy luận trực tiếp trên CPU từ model pretrained kết hợp quy tắc hình học tọa độ pixel và khoảng cách Euclid (math.hypot) giữa đầu ngón cái (landmark 4) và ngón trỏ (landmark 8).',
        'Điều khiển đa phương tiện & chống lặp lệnh: Hỗ trợ tăng/giảm âm lượng (distance > 120px / < 40px, cooldown 0.15s), Play/Pause (giơ ngón trỏ + giữa [0, 1, 1, 0, 0], cooldown 1.0s) và Mute/Unmute (nắm tay, cooldown 1.0s) qua PyAutoGUI, kèm kiểm tra cạnh chuyển cử chỉ.',
        'Hiển thị HUD trực quan: Vẽ trực tiếp bộ xương 21 khớp lên khung hình lật gương cùng chỉ số FPS, loại bàn tay, cử chỉ hiện tại và trạng thái lệnh; cấu trúc gọn gồm main.py và hand_detector.py.'
      ],
      en: [
        'MediaPipe Tasks API (VIDEO Mode): Uses HandLandmarker (1 hand, 21 landmarks) with strictly monotonic timestamps from time.monotonic_ns(), loading hand_landmarker.task via model_asset_buffer to prevent Unicode path issues on Windows.',
        'Dataset-Free Geometric Classification: Runs lightweight CPU inference on pretrained landmarks using pixel-coordinate finger-state rules and Euclidean distance (math.hypot) between thumb tip (4) and index tip (8).',
        'Media Automation & Anti-Repeat Cooldowns: Sends volumeup (> 120px), volumedown (< 40px, 0.15s cooldown), playpause (index + middle fingers, 1.0s cooldown), and volumemute (closed fist, 1.0s cooldown) via PyAutoGUI with gesture-edge detection.',
        'Real-Time OpenCV HUD: Renders the 21-point hand skeleton on mirrored webcam frames alongside live FPS, detected gesture, and command status in a clean modular structure (main.py, hand_detector.py).'
      ]
    },
    tech: ['Python', 'OpenCV', 'MediaPipe Tasks', 'PyAutoGUI', '21 Landmarks'],
    githubUrl: 'https://github.com/xuanvu10092004-ai/Ung-dung-Python-nhan-dien-cu-chi-mot-ban-tay-qua-webcam'
  },
  {
    id: 'drowsiness-posture',
    title: {
      vi: 'Phát Hiện Buồn Ngủ & Nhắc Tư Thế Ngồi Thời Gian Thực',
      en: 'Real-Time Drowsiness & Posture Alert System'
    },
    category: 'cv-ml',
    categoryLabel: { vi: 'Computer Vision', en: 'Computer Vision' },
    image: '/images/projects/drowsiness-posture.png',
    summary: {
      vi: 'Ứng dụng Python dùng webcam và MediaPipe Face Landmarker tính các chỉ số EAR, MAR, góc nghiêng và tỷ lệ gục đầu để cảnh báo buồn ngủ và tư thế ngồi sai cục bộ trên máy.',
      en: 'Local Python webcam app powered by MediaPipe Face Landmarker that computes EAR, MAR, head tilt, and head droop ratios to detect fatigue signs and poor sitting posture.'
    },
    problem: {
      vi: 'Người học tập và làm việc lâu trước máy tính dễ rơi vào trạng thái buồn ngủ hoặc ngồi lệch/gục đầu; cần hệ thống cảnh báo thời gian thực hoạt động hoàn toàn cục bộ, bảo mật và không báo nhầm khi chớp mắt.',
      en: 'Users working long hours at a desk are prone to fatigue and poor posture; a real-time alert system is needed that runs strictly on-device without false alarms from normal blinking.'
    },
    solution: {
      vi: 'Sử dụng MediaPipe FaceLandmarker (chế độ VIDEO) tính bộ chỉ số EAR, MAR, góc nghiêng mắt và tỷ lệ gục đầu, kết hợp bộ đếm thời gian duy trì, ưu tiên cảnh báo và âm thanh winsound.Beep() đa luồng.',
      en: 'Uses MediaPipe FaceLandmarker (VIDEO mode) to compute EAR, MAR, eye-line tilt, and head droop ratios with continuous-duration timers, alert priority, and threaded winsound.Beep() notifications.'
    },
    highlights: {
      vi: [
        'MediaPipe Face Landmarker & Xử lý cục bộ bảo mật: Dùng FaceLandmarker (Tasks API, chế độ VIDEO, 1 khuôn mặt), nạp face_landmarker.task qua model_asset_buffer tránh lỗi đường dẫn tiếng Việt. Toàn bộ khung hình xử lý trực tiếp trên máy, không ghi video hay gửi lên máy chủ.',
        'Bộ chỉ số hình học chuẩn hóa (metrics.py): Tính EAR (Eye Aspect Ratio trung bình 2 mắt từ 6 điểm/mắt), MAR (Mouth Aspect Ratio từ landmark 13, 14, 78, 308), góc nghiêng đầu qua hai khóe mắt ngoài và tỷ lệ gục đầu dựa trên vị trí chóp mũi so với trục mắt–cằm.',
        'Hệ thống ngưỡng, thời gian giữ & cảnh báo ưu tiên: Tránh báo nhầm khi chớp mắt nhanh bằng bộ đếm liên tục (DROWSY: EAR < 0.22 trong 2.0s; YAWNING: MAR > 0.60 trong 1.0s; BAD POSTURE: nghiêng > 25° hoặc gục > 0.62 trong 2.5s), ưu tiên DROWSY > YAWNING > BAD POSTURE.',
        'HUD trực quan & âm thanh đa luồng: Hiển thị chỉ số thời gian thực, thanh tiến độ EAR và phát âm thanh cảnh báo qua winsound.Beep() ở luồng riêng (cooldown 3.0s) để không gây giật hình; tách rõ 3 module main.py, face_detector.py, metrics.py.'
      ],
      en: [
        'Local MediaPipe Face Landmarker Pipeline: Runs FaceLandmarker (RunningMode.VIDEO, single face) loaded via model_asset_buffer for Unicode path safety on Windows. Processes all frames strictly on-device with no video recording or cloud upload.',
        'Normalized Geometric Metrics (metrics.py): Computes average 6-point EAR (Eye Aspect Ratio), MAR (Mouth Aspect Ratio), eye-line head tilt angle, and normalized nose-to-chin head droop ratio without requiring a custom dataset.',
        'Sustained Thresholds & Priority Alerts: Filters brief blinks using continuous timers (DROWSY: EAR < 0.22 for 2.0s; YAWNING: MAR > 0.60 for 1.0s; BAD POSTURE: tilt > 25° or droop > 0.62 for 2.5s) with DROWSY > YAWNING > BAD POSTURE priority.',
        'Non-Blocking Audio & Live HUD: Renders eye/mouth contours, metrics, and an EAR duration progress bar on OpenCV HUD while triggering threaded winsound.Beep() alerts (3.0s cooldown) across clean modules (main.py, face_detector.py, metrics.py).'
      ]
    },
    tech: ['Python', 'OpenCV', 'MediaPipe FaceLandmarker', 'NumPy', 'EAR / MAR'],
    githubUrl: 'https://github.com/xuanvu10092004-ai/Phat-hien-buon-ngu-va-nhac-tu-the-ngoi'
  },
  {
    id: 'smart-hospital-csharp',
    title: {
      vi: 'Hệ Thống Quản Lý Bệnh Viện Thông Minh (C# DSA)',
      en: 'Smart Hospital Management System (C# DSA)'
    },
    category: 'software',
    categoryLabel: { vi: 'Software & Algorithms', en: 'Software & Algorithms' },
    image: '/images/projects/smart-hospital-csharp.png',
    summary: {
      vi: 'Ứng dụng Console C# (.NET) mô phỏng quản lý bệnh viện thông minh, tự cài đặt 100% cấu trúc dữ liệu và thuật toán nâng cao (BST, Queue, Stack, Dijkstra, Prim MST) không dùng thư viện ngoài.',
      en: 'C# (.NET) Console application simulating hospital operations with 100% custom-implemented data structures and graph algorithms (BST, Queue, Stack, Dijkstra, Prim MST) using zero external libraries.'
    },
    problem: {
      vi: 'Cần mô phỏng trọn vẹn nghiệp vụ quản lý hồ sơ bệnh nhân, hàng đợi khám, lịch sử khám, tìm kiếm trên dữ liệu lớn và tối ưu đường đi/mạng nội bộ 30 khoa bệnh viện bằng cấu trúc dữ liệu và giải thuật tự cài đặt.',
      en: 'Needed a complete simulation of patient records, examination queues, visit history, large-scale search, and 30-department path/network optimization built entirely with custom data structures and algorithms.'
    },
    solution: {
      vi: 'Xây dựng ứng dụng Console C# (.NET SDK 6.0+) phân tầng rõ ràng, tự cài đặt BST, Queue FIFO, Stack LIFO, Quick Sort, Binary Search cùng đồ thị Ma trận kề 30×30 chạy Dijkstra và Prim MST, lưu trữ tệp TXT.',
      en: 'Built a cleanly layered C# (.NET SDK 6.0+) console application implementing BST, FIFO Queue, LIFO Stack, Quick Sort, Binary Search, and a 30×30 adjacency matrix running Dijkstra and Prim MST with TXT persistence.'
    },
    highlights: {
      vi: [
        'Tự cài đặt cấu trúc dữ liệu cốt lõi (Zero external libraries): Xây dựng hoàn toàn bằng C# thuần gồm BST (BST.cs) quản lý hồ sơ bệnh nhân (Insert/Search/Delete/Print), Queue FIFO (Queue.cs) quản lý hàng đợi khám bệnh và Stack LIFO (Stack.cs) lưu lịch sử khám gần nhất.',
        'Sắp xếp, tìm kiếm & kiểm thử dữ liệu lớn: Cài đặt Quick Sort (Sorting.cs theo thời gian đăng ký và theo ID) kết hợp Binary Search (Searching.cs) tra cứu nhanh theo mã bệnh nhân; tích hợp chức năng sinh ngẫu nhiên 5.000 bệnh nhân lưu trữ qua tệp patients.txt (FileManager.cs).',
        'Thuật toán đồ thị trên 30 khoa bệnh viện: Biểu diễn sơ đồ bệnh viện bằng Ma trận kề 30×30 (GraphManager.cs, đọc từ graph.txt hoặc sinh ngẫu nhiên), áp dụng Dijkstra tìm đường ngắn nhất giữa các khoa và Prim MST thiết kế cây khung nhỏ nhất kết nối mạng nội bộ 30 khoa.',
        'Kiến trúc phân tầng sạch sẽ: Tổ chức mã nguồn rõ ràng theo chức năng (Models/Patiens.cs, DataStructures/, Algorithms/, Hospital/HospitalSystem.cs, Program.cs), vận hành nhẹ trên .NET SDK 6.0+ không phụ thuộc cơ sở dữ liệu ngoài.'
      ],
      en: [
        'From-Scratch Core Data Structures: Implemented natively in C# without external libraries — Binary Search Tree (BST.cs) for patient records, FIFO Queue (Queue.cs) for examination queues, and LIFO Stack (Stack.cs) for recent visit history.',
        'Sorting, Searching & Scale Testing: Implements Quick Sort (by registration time and ID) and Binary Search by ID, backed by TXT persistence (patients.txt) and a built-in generator producing 5,000 random patient records.',
        "30-Department Hospital Graph Algorithms: Models a 30×30 adjacency matrix (GraphManager.cs, loaded from graph.txt or auto-generated) running Dijkstra's algorithm for shortest paths across departments and Prim's MST for optimal internal network layout.",
        'Clean Modular Architecture: Separates Models, DataStructures, Algorithms, HospitalSystem (CRUD), and FileManager cleanly on .NET SDK 6.0+.'
      ]
    },
    tech: ['C# (.NET)', 'BST / Queue / Stack', 'Dijkstra & Prim MST', 'Quick Sort', 'Binary Search'],
    githubUrl: 'https://github.com/xuanvu10092004-ai/HE-THONG-QUAN-LY-BENH-VIEN-THONG-MINH/tree/main'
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
