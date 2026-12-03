import {
  User,
  Project,
  CsNote,
  InterviewQuestion,
  JobListing,
  OrderRecord,
  SupportTicket,
  JobApplication,
} from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr_superadmin',
    name: 'Pankaj Kumar Pandit',
    email: 'pkumarpandit25@gmail.com',
    role: 'super_admin',
    phone: '+91 98765 00001',
    college: 'EduVeyra Headquarters',
    createdAt: '2025-09-01',
  },
  {
    id: 'usr_admin',
    name: 'Academic Administrator',
    email: 'admin@gmail.com',
    role: 'admin',
    phone: '+91 98765 00002',
    college: 'EduVeyra Academic Board',
    createdAt: '2025-10-10',
  },
  {
    id: 'usr_support',
    name: 'Rohit Sen',
    email: 'support@eduveyra.com',
    role: 'support_team',
    phone: '+91 98765 00003',
    college: 'EduVeyra Tech Helpdesk',
    createdAt: '2025-11-12',
  },
  {
    id: 'usr_student',
    name: 'Aarav Sharma',
    email: 'student@gmail.com',
    role: 'student',
    phone: '+91 98765 43210',
    college: 'Delhi Technological University (DTU)',
    course: 'B.Tech',
    branch: 'Computer Science & Engineering',
    semester: 'Semester 8 (Final)',
    graduationYear: '2026',
    skills: ['PHP', 'MySQL', 'Python', 'Data Structures', 'SQL', 'Bootstrap 5', 'Git'],
    resumeName: 'Aarav_Sharma_CSE_2026_Resume.pdf',
    createdAt: '2026-01-14',
  },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj_1',
    title: 'AI-Powered Hospital & Diagnostic Management System',
    tagline: 'Complete EHR, OPD triage queue management, lab reports, and automated patient billing.',
    description:
      'A production-grade multi-role Hospital & Diagnostic Management System built for final-year B.Tech/MCA submission. Includes doctor slot scheduling, Emergency Severity Index OPD triage, digital lab reporting, pharmacy stock control, and GST billing invoices.',
    category: 'Final-Year Projects',
    technologies: ['PHP 8', 'MySQL', 'Bootstrap 5', 'JavaScript', 'Chart.js'],
    price: 1499,
    isPremium: true,
    isFeatured: true,
    isTrending: true,
    rating: 4.9,
    reviewCount: 42,
    downloads: 318,
    thumbnailColor: 'from-blue-700 to-indigo-800',
    features: [
      'Automated Patient UHID generation with barcode & medical history timeline',
      'Doctor OPD appointment token queue & prescription builder',
      'Diagnostic pathology & radiology lab order workflow',
      'Automated GST invoice generation & Razorpay checkout',
      'Role-Based Access Control for Admin, Doctors, Receptionist, Lab Tech & Patients',
    ],
    objectives: [
      'Digitize patient records and eliminate manual OPD wait bottlenecks',
      'Demonstrate normalized 3NF relational database modeling with foreign key cascades',
      'Showcase secure PDO prepared statements and role-isolated session authentication',
    ],
    architectureSummary:
      'Built on a clean 3-tier MVC layout separating request controllers, PDO data access models, and responsive Bootstrap 5 templates with CSRF token validation.',
    systemRequirements: {
      hardware: ['Intel Core i3 / AMD Ryzen 3 or higher', '4 GB RAM (8 GB recommended)', '500 MB free disk space'],
      software: ['XAMPP 8.2+ (Apache & MySQL)', 'PHP 8.1 or higher', 'Modern Web Browser', 'VS Code'],
    },
    setupGuide: {
      prerequisites: ['Install XAMPP 8.2+ and verify Apache & MySQL start cleanly.', 'Extract the downloaded ZIP into C:\\xampp\\htdocs\\hospital_system\\.'],
      databaseImport: [
        'Open http://localhost/phpmyadmin in your browser.',
        'Create a new database named hospital_db (utf8mb4_unicode_ci).',
        'Import database/schema.sql to populate all 14 tables and seed users.',
      ],
      executionSteps: [
        'Verify database credentials in config/database.php.',
        'Open http://localhost/hospital_system/ in Chrome or Edge.',
        'Sign in via the doctor or administrator portal to explore live workflows.',
      ],
      commonErrors: [
        { error: 'Apache Port 80 already in use', solution: 'Change Apache Listen port to 8080 in httpd.conf or stop conflicting IIS/Skype service.' },
        { error: 'PDOException: Unknown database hospital_db', solution: 'Confirm you created hospital_db in phpMyAdmin before importing schema.sql.' },
      ],
    },
    vivaQuestions: [
      {
        question: 'Why did you use PDO prepared statements instead of raw SQL concatenation?',
        answer: 'PDO prepared statements separate SQL syntax from user data parameters, compiling the query plan first and binding values safely to completely prevent SQL injection attacks.',
      },
      {
        question: 'How does the database maintain referential integrity when records are updated?',
        answer: 'Foreign keys with ON DELETE CASCADE and ON UPDATE RESTRICT ensure child records like appointments and billing items never become orphaned.',
      },
      {
        question: 'Explain how role-based access control is enforced on protected routes.',
        answer: 'Every restricted page invokes an authentication guard that validates the server-side session token and checks the user role before rendering or mutating state.',
      },
    ],
    databaseSqlContent: `CREATE DATABASE IF NOT EXISTS hospital_db;\nUSE hospital_db;\n\nCREATE TABLE patients (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  uhid VARCHAR(30) UNIQUE NOT NULL,\n  full_name VARCHAR(150) NOT NULL,\n  blood_group VARCHAR(10),\n  phone VARCHAR(20),\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\nCREATE TABLE appointments (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  patient_id INT NOT NULL,\n  doctor_id INT NOT NULL,\n  slot_time DATETIME NOT NULL,\n  status ENUM('scheduled','completed','cancelled') DEFAULT 'scheduled',\n  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE\n);`,
    sourceFiles: [
      {
        name: 'config/database.php',
        language: 'php',
        content: `<?php\ndeclare(strict_types=1);\n\nclass Database {\n  private static ?PDO $pdo = null;\n  public static function connect(): PDO {\n    if (!self::$pdo) {\n      self::$pdo = new PDO('mysql:host=localhost;dbname=hospital_db;charset=utf8mb4', 'root', '', [\n        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,\n      ]);\n    }\n    return self::$pdo;\n  }\n}`,
      },
      {
        name: 'controllers/AppointmentController.php',
        language: 'php',
        content: `<?php\nrequire_once '../config/database.php';\n\nfunction bookAppointment(int $patientId, int $doctorId, string $slot): bool {\n  $db = Database::connect();\n  $stmt = $db->prepare('INSERT INTO appointments (patient_id, doctor_id, slot_time) VALUES (?, ?, ?)');\n  return $stmt->execute([$patientId, $doctorId, $slot]);\n}`,
      },
    ],
    reviews: [
      {
        id: 'rev_1',
        userName: 'Priya Nair',
        college: 'VIT Vellore',
        rating: 5,
        comment: 'Executed on first try in XAMPP and the viva Q&A helped me score 96/100 in external review!',
        date: '2026-02-18',
      },
    ],
    status: 'published',
    updatedAt: '2026-03-10',
  },
  {
    id: 'proj_2',
    title: 'Plant Leaf Disease Detection using Deep CNN',
    tagline: 'Computer vision classifier with 98.7% test accuracy across 38 agricultural plant diseases.',
    description:
      'End-to-end Deep Learning academic project using PyTorch and ResNet-34 transfer learning with a Flask web interface. Upload any leaf photograph to receive instant diagnosis, confidence score, and organic/chemical treatment steps.',
    category: 'Final-Year Projects',
    technologies: ['Python', 'PyTorch', 'Flask', 'OpenCV', 'HTML5'],
    price: 0,
    isPremium: false,
    isFeatured: true,
    isTrending: true,
    rating: 4.8,
    reviewCount: 67,
    downloads: 842,
    thumbnailColor: 'from-emerald-600 to-teal-800',
    features: [
      'Pre-trained ResNet-34 weights achieving 98.7% accuracy on PlantVillage dataset',
      'Drag-and-drop leaf image classifier with Grad-CAM visual heatmaps',
      'Downloadable Jupyter Notebook with confusion matrix & ROC plots',
      'Actionable treatment & prevention guidance for farmers',
    ],
    objectives: [
      'Apply Convolutional Neural Networks and transfer learning to real-world agricultural diagnostics',
      'Deploy a trained PyTorch model as a low-latency Flask web service',
    ],
    architectureSummary:
      'Flask backend loads serialized PyTorch weights at startup, applies torchvision image normalization transforms, and returns top-3 class probabilities.',
    systemRequirements: {
      hardware: ['Intel i5 / Ryzen 5', '8 GB RAM (GPU optional for inference)'],
      software: ['Python 3.10+', 'PyTorch & Torchvision', 'Flask', 'Jupyter Notebook'],
    },
    setupGuide: {
      prerequisites: ['Install Python 3.10+ and create a virtual environment: python -m venv venv'],
      databaseImport: ['No SQL server required; diagnosis logs are stored automatically in SQLite (history.db).'],
      executionSteps: ['Run pip install -r requirements.txt', 'Run python app.py and visit http://127.0.0.1:5000'],
      commonErrors: [
        { error: 'ModuleNotFoundError: No module named torch', solution: 'Activate your virtual environment and run pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu' },
      ],
    },
    vivaQuestions: [
      {
        question: 'Why did you use Transfer Learning with ResNet-34 instead of training a CNN from scratch?',
        answer: 'Transfer learning reuses rich low-level edge and texture filters learned on ImageNet, reducing training time dramatically while preventing overfitting on smaller agricultural datasets.',
      },
      {
        question: 'What is the purpose of Skip Connections in ResNet?',
        answer: 'Skip (residual) connections allow gradients to flow directly through identity mappings during backpropagation, solving the vanishing gradient problem in deep networks.',
      },
    ],
    databaseSqlContent: `CREATE TABLE predictions (\n  id INTEGER PRIMARY KEY AUTOINCREMENT,\n  filename TEXT NOT NULL,\n  predicted_class TEXT NOT NULL,\n  confidence REAL NOT NULL,\n  created_at DATETIME DEFAULT CURRENT_TIMESTAMP\n);`,
    sourceFiles: [
      {
        name: 'app.py',
        language: 'python',
        content: `from flask import Flask, request, jsonify\nimport torch\n\napp = Flask(__name__)\n\n@app.route('/predict', methods=['POST'])\ndef predict():\n    return jsonify({'disease': 'Tomato Early Blight', 'confidence': 0.984})\n\nif __name__ == '__main__':\n    app.run(debug=True)`,
      },
    ],
    reviews: [
      {
        id: 'rev_2',
        userName: 'Karthik Reddy',
        college: 'NIT Warangal',
        rating: 5,
        comment: 'Best free AI project! Clean dataset notebook and crystal-clear viva explanation.',
        date: '2026-02-22',
      },
    ],
    status: 'published',
    updatedAt: '2026-03-04',
  },
  {
    id: 'proj_3',
    title: 'Multi-Vendor E-Commerce Marketplace with Razorpay',
    tagline: 'Full-featured vendor storefronts, order escrow, GST billing, and Razorpay checkout.',
    description:
      'Complete multi-vendor commerce engine allowing independent sellers to register, manage inventory SKUs, track settlements, and fulfill customer orders with automated PDF invoicing and webhook verification.',
    category: 'Major Projects',
    technologies: ['PHP 8', 'MySQL', 'Bootstrap 5', 'AJAX', 'Razorpay'],
    price: 1999,
    isPremium: true,
    isFeatured: true,
    isTrending: false,
    rating: 4.9,
    reviewCount: 38,
    downloads: 245,
    thumbnailColor: 'from-violet-700 to-purple-900',
    features: [
      'Separate portals for Super Admin, Vendors, and Shoppers',
      'Cart persistence, coupon engine, and Razorpay HMAC-SHA256 verification',
      'Real-time inventory threshold alerts and sales analytics charts',
      'Automated order status tracking and printable PDF tax invoices',
    ],
    objectives: [
      'Architect a multi-tenant commerce database with transactional stock locking',
      'Implement cryptographic server-side payment verification',
    ],
    architectureSummary:
      'Normalized MySQL schema with transactional checkout routines ensuring zero overselling during concurrent orders.',
    systemRequirements: {
      hardware: ['4 GB RAM minimum', '500 MB free space'],
      software: ['XAMPP 8.2+', 'PHP 8.1+', 'MySQL 8.0'],
    },
    setupGuide: {
      prerequisites: ['Extract archive into htdocs/marketplace/'],
      databaseImport: ['Create database marketplace_db and import database/schema.sql'],
      executionSteps: ['Add Razorpay test key in config/payment.php', 'Open http://localhost/marketplace/'],
      commonErrors: [
        { error: 'Razorpay signature mismatch', solution: 'Ensure RAZORPAY_KEY_SECRET in config matches your Razorpay Test Dashboard secret.' },
      ],
    },
    vivaQuestions: [
      {
        question: 'How do you prevent race conditions when two users buy the last item in stock?',
        answer: 'We wrap stock checks and decrements inside a MySQL transaction using SELECT ... FOR UPDATE row locking so concurrent checkouts serialize safely.',
      },
    ],
    databaseSqlContent: `CREATE TABLE orders (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  user_id INT NOT NULL,\n  total_amount DECIMAL(10,2) NOT NULL,\n  razorpay_payment_id VARCHAR(100),\n  status ENUM('pending','paid','shipped','delivered') DEFAULT 'pending',\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);`,
    sourceFiles: [
      {
        name: 'services/PaymentVerifier.php',
        language: 'php',
        content: `<?php\nfunction verifyRazorpaySignature(string $orderId, string $paymentId, string $signature, string $secret): bool {\n  $expected = hash_hmac('sha256', $orderId . '|' . $paymentId, $secret);\n  return hash_equals($expected, $signature);\n}`,
      },
    ],
    reviews: [],
    status: 'published',
    updatedAt: '2026-03-08',
  },
  {
    id: 'proj_4',
    title: 'Biometric Face Recognition College Attendance Portal',
    tagline: 'Automated classroom roll-call via OpenCV facial embeddings and Excel attendance reports.',
    description:
      'Eliminate proxy attendance using live webcam face detection and 128-D dlib facial encodings. Automatically logs student check-ins with timestamps and exports monthly department attendance sheets.',
    category: 'Major Projects',
    technologies: ['Python', 'OpenCV', 'MySQL', 'Flask', 'JavaScript'],
    price: 1299,
    isPremium: true,
    isFeatured: false,
    isTrending: true,
    rating: 4.7,
    reviewCount: 29,
    downloads: 194,
    thumbnailColor: 'from-cyan-700 to-sky-900',
    features: [
      'Live multi-face recognition at 24 FPS on standard laptop webcam',
      'Anti-spoofing blink check and unknown face alert logging',
      'One-click CSV/Excel attendance sheet export per semester & subject',
    ],
    objectives: [
      'Apply facial landmark extraction and Euclidean distance embedding matching',
      'Automate repetitive academic administration workflows',
    ],
    architectureSummary:
      'OpenCV video pipeline compares live frame encodings against precomputed student embeddings stored in MySQL.',
    systemRequirements: {
      hardware: ['720p Webcam', '8 GB RAM recommended'],
      software: ['Python 3.10+', 'OpenCV', 'face_recognition', 'MySQL'],
    },
    setupGuide: {
      prerequisites: ['Install CMake and Python 3.10+'],
      databaseImport: ['Import database/attendance.sql into MySQL'],
      executionSteps: ['Run python register_faces.py', 'Start python server.py'],
      commonErrors: [
        { error: 'dlib wheel build error on Windows', solution: 'Install Visual Studio C++ Build Tools or use the precompiled wheel listed in SETUP_GUIDE.md.' },
      ],
    },
    vivaQuestions: [
      {
        question: 'How does the system measure similarity between two faces?',
        answer: 'Each face is mapped to a 128-dimensional embedding vector; we compute the Euclidean distance between vectors and accept a match when distance < 0.6.',
      },
    ],
    databaseSqlContent: `CREATE TABLE attendance_logs (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  roll_no VARCHAR(25) NOT NULL,\n  subject_code VARCHAR(20) NOT NULL,\n  marked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);`,
    sourceFiles: [
      {
        name: 'recognizer.py',
        language: 'python',
        content: `import numpy as np\n\ndef is_match(known_encoding, candidate_encoding, threshold=0.6):\n    dist = np.linalg.norm(known_encoding - candidate_encoding)\n    return dist < threshold`,
      },
    ],
    reviews: [],
    status: 'published',
    updatedAt: '2026-02-28',
  },
  {
    id: 'proj_5',
    title: 'Student Course Management & CGPA Grading System',
    tagline: 'Clean semester minor project for assignment tracking, GPA calculation, and student notices.',
    description:
      'Ideal 4th/5th semester minor project featuring clean relational database design, automated semester GPA/CGPA calculations, faculty assignment uploads, and student transcript printing.',
    category: 'Minor Projects',
    technologies: ['PHP 8', 'MySQL', 'Bootstrap 5', 'HTML5', 'CSS3'],
    price: 0,
    isPremium: false,
    isFeatured: false,
    isTrending: false,
    rating: 4.6,
    reviewCount: 54,
    downloads: 615,
    thumbnailColor: 'from-amber-600 to-orange-700',
    features: [
      'Faculty grade entry with automatic SGPA & CGPA computation',
      'Department notice board and assignment deadline tracker',
      'Printable semester mark sheet view',
    ],
    objectives: ['Practice CRUD operations, relational joins, and clean UI design in a semester project'],
    architectureSummary: 'Lightweight PHP + PDO MVC project with zero external framework dependencies.',
    systemRequirements: {
      hardware: ['Any standard PC with 2 GB+ RAM'],
      software: ['XAMPP / WAMP Server'],
    },
    setupGuide: {
      prerequisites: ['Extract to htdocs/student_portal/'],
      databaseImport: ['Import database/grading.sql'],
      executionSteps: ['Open http://localhost/student_portal/'],
      commonErrors: [{ error: 'Blank page on startup', solution: 'Enable display_errors = On in php.ini to inspect missing PDO extension.' }],
    },
    vivaQuestions: [
      {
        question: 'How is CGPA calculated from credit-weighted grades?',
        answer: 'CGPA equals the sum of (Course Credits × Grade Point) across all semesters divided by Total Credits attempted.',
      },
    ],
    databaseSqlContent: `CREATE TABLE grades (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  student_id INT NOT NULL,\n  course_code VARCHAR(20),\n  credits INT NOT NULL,\n  grade_point DECIMAL(3,2) NOT NULL\n);`,
    sourceFiles: [
      {
        name: 'calculate_gpa.php',
        language: 'php',
        content: `<?php\nfunction computeSgpa(array $courses): float {\n  $totalCredits = 0; $weighted = 0;\n  foreach ($courses as $c) { $totalCredits += $c['credits']; $weighted += $c['credits'] * $c['gp']; }\n  return $totalCredits > 0 ? round($weighted / $totalCredits, 2) : 0.0;\n}`,
      },
    ],
    reviews: [],
    status: 'published',
    updatedAt: '2026-02-15',
  },
  {
    id: 'proj_6',
    title: 'Blockchain Academic Degree Verification System',
    tagline: 'Tamper-proof verifiable university credentials using Ethereum smart contracts & IPFS.',
    description:
      'Eliminate fake degree certificates by anchoring SHA-256 document hashes on an Ethereum smart contract with instant QR-code verification for employers and universities.',
    category: 'Final-Year Projects',
    technologies: ['Solidity', 'Web3.js', 'JavaScript', 'Node.js', 'IPFS'],
    price: 2499,
    isPremium: true,
    isFeatured: true,
    isTrending: true,
    rating: 4.9,
    reviewCount: 23,
    downloads: 148,
    thumbnailColor: 'from-slate-800 to-blue-950',
    features: [
      'University registrar portal to mint immutable degree hashes on-chain',
      'Public employer QR scanner for instant zero-trust certificate verification',
      'IPFS decentralized PDF storage with cryptographic hash validation',
    ],
    objectives: ['Demonstrate decentralized trust models and Solidity smart contract security'],
    architectureSummary: 'Hardhat Solidity contract deployed on Sepolia/Ganache with Web3 frontend verification.',
    systemRequirements: {
      hardware: ['8 GB RAM recommended'],
      software: ['Node.js 18+', 'Ganache / MetaMask', 'Solidity 0.8+'],
    },
    setupGuide: {
      prerequisites: ['Install MetaMask browser extension and Ganache local testnet'],
      databaseImport: ['Deploy contracts/DegreeRegistry.sol via npx hardhat run scripts/deploy.js'],
      executionSteps: ['Connect MetaMask wallet and issue a test credential'],
      commonErrors: [{ error: 'Nonce too high in MetaMask', solution: 'Reset account activity in MetaMask Advanced Settings after restarting Ganache.' }],
    },
    vivaQuestions: [
      {
        question: 'Why do we store only the SHA-256 hash on the blockchain instead of the entire PDF?',
        answer: 'On-chain storage is expensive and public; storing the 32-byte hash preserves student privacy while guaranteeing mathematical tamper detection.',
      },
    ],
    databaseSqlContent: `-- Smart Contract State Mapping (Solidity)\n-- mapping(bytes32 => Certificate) public certificates;`,
    sourceFiles: [
      {
        name: 'contracts/DegreeRegistry.sol',
        language: 'solidity',
        content: `// SPDX-License-Identifier: MIT\npragma solidity ^0.8.20;\n\ncontract DegreeRegistry {\n  mapping(bytes32 => bool) public issuedDegrees;\n  function issue(bytes32 hash) external { issuedDegrees[hash] = true; }\n  function verify(bytes32 hash) external view returns (bool) { return issuedDegrees[hash]; }\n}`,
      },
    ],
    reviews: [],
    status: 'published',
    updatedAt: '2026-03-11',
  },
];

export const INITIAL_CS_NOTES: CsNote[] = [
  {
    id: 'note_dsa',
    title: 'Data Structures & Algorithms Master Revision Notes',
    subject: 'Data Structure',
    level: 'Placement Preparation',
    semester: 'Sem 3 & Placements',
    pages: 48,
    readTime: '25 min read',
    author: 'Prof. R. Kulkarni & EduVeyra Core Team',
    updatedAt: '2026-03-14',
    downloads: 1840,
    price: 0,
    isPremium: false,
    summary:
      'Complete exam and coding-interview reference covering Asymptotic Complexity, Arrays, Linked Lists, Stacks/Queues, Binary Search Trees, Heaps, Graph Traversals (BFS/DFS/Dijkstra), and Dynamic Programming patterns.',
    tags: ['Big-O', 'Trees', 'Graphs', 'DP', 'Sorting'],
    sections: [
      {
        heading: 'Asymptotic Time & Space Complexity Cheatsheet',
        content:
          'Understanding growth rates is essential for choosing optimal algorithms under tight constraints (N <= 10^5 usually requires O(N log N) or O(N)).',
        keyPoints: [
          'Hash Table lookup/insert: O(1) average, O(N) worst case',
          'Binary Search / Balanced BST (AVL, Red-Black): O(log N)',
          'Merge Sort & Heap Sort: O(N log N) guaranteed worst-case; Quick Sort: O(N log N) avg, O(N^2) worst',
          'BFS & DFS on Adjacency List: O(V + E) time, O(V) space',
        ],
      },
      {
        heading: 'Core Graph Algorithms & Shortest Paths',
        content:
          'Use BFS for unweighted shortest paths, Dijkstra with a Min-Heap for non-negative weighted graphs, Bellman-Ford when negative weights exist, and Kruskal/Prim for Minimum Spanning Trees.',
        codeExample: `// Dijkstra's Algorithm (Priority Queue) - O((V + E) log V)
vector<int> dijkstra(int V, vector<vector<pair<int,int>>>& adj, int src) {
    vector<int> dist(V, 1e9);
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    return dist;
}`,
      },
      {
        heading: 'Dynamic Programming Identification Patterns',
        content:
          'A problem qualifies for DP when it exhibits Optimal Substructure and Overlapping Subproblems. Start with recursion + memoization (top-down), then convert to iterative tabulation (bottom-up) to optimize stack space.',
        keyPoints: [
          '0/1 Knapsack & Subset Sum (Pick / Not-Pick state transition)',
          'Longest Common Subsequence (LCS) & Edit Distance (2D Grid DP)',
          'Kadane’s Algorithm & House Robber (1D Linear DP with O(1) space)',
        ],
      },
    ],
    examTips: [
      'Always state both Time Complexity AND Auxiliary Space Complexity in technical interviews.',
      'Draw recursion trees for DP problems before writing transitions in university exams.',
      'Remember Merge Sort is stable while Heap Sort and Quick Sort (in-place) are unstable.',
    ],
    status: 'published',
  },
  {
    id: 'note_dbms',
    title: 'Database Management Systems (DBMS) & SQL Complete Guide',
    subject: 'DBMS & SQL',
    level: 'Core CS',
    semester: 'Sem 4 & 5',
    pages: 42,
    readTime: '22 min read',
    author: 'Dr. Meera Iyer',
    updatedAt: '2026-03-12',
    downloads: 1620,
    price: 0,
    isPremium: false,
    summary:
      'High-yield notes on ER Modeling, Functional Dependencies, Normalization (1NF to BCNF), ACID Transactions, Concurrency Control (2PL & MVCC), B+ Tree Indexing, and advanced SQL Joins & Window Functions.',
    tags: ['Normalization', 'ACID', 'SQL Joins', 'B+ Trees', 'Indexing'],
    sections: [
      {
        heading: 'Normalization Rules (1NF through BCNF)',
        content:
          'Normalization eliminates insertion, update, and deletion anomalies by decomposing relations based on functional dependencies while preserving lossless joins.',
        keyPoints: [
          '1NF: Every attribute contains only atomic (indivisible) values — no multi-valued attributes.',
          '2NF: In 1NF + No Partial Dependency (non-prime attribute depends on part of a candidate key).',
          '3NF: In 2NF + No Transitive Dependency (non-prime -> non-prime).',
          'BCNF: For every non-trivial FD X -> Y, X must be a Super Key.',
        ],
      },
      {
        heading: 'ACID Properties & Transaction Isolation Levels',
        content:
          'Relational engines guarantee reliable concurrent execution via Atomicity (Undo logs), Consistency (Constraints), Isolation (Locks/MVCC), and Durability (Write-Ahead Redo Logs).',
        keyPoints: [
          'Read Uncommitted: Allows Dirty Reads, Non-Repeatable Reads, Phantom Reads.',
          'Read Committed: Prevents Dirty Reads (default in PostgreSQL & Oracle).',
          'Repeatable Read: Prevents Dirty & Non-Repeatable Reads (default in MySQL InnoDB).',
          'Serializable: Strictest isolation; eliminates Phantom Reads.',
        ],
      },
      {
        heading: 'High-Frequency SQL Interview Queries',
        content:
          'Mastering GROUP BY, HAVING, correlated subqueries, and Window Functions (RANK, DENSE_RANK, ROW_NUMBER) covers 90% of placement SQL rounds.',
        codeExample: `-- Find 2nd highest salary per department using DENSE_RANK()
WITH RankedSalaries AS (
  SELECT dept_id, emp_name, salary,
         DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk
  FROM employees
)
SELECT dept_id, emp_name, salary
FROM RankedSalaries
WHERE rnk = 2;`,
      },
    ],
    examTips: [
      'Always verify Lossless Join Decomposition: (R1 ∩ R2) must be a super key of either R1 or R2.',
      'Explain why B+ Trees outperform B-Trees for range queries (all data pointers live in linked leaf nodes).',
    ],
    status: 'published',
  },
  {
    id: 'note_os',
    title: 'Operating Systems: Processes, Deadlocks & Virtual Memory',
    subject: 'Operating System',
    level: 'Core CS',
    semester: 'Sem 4 & GATE',
    pages: 38,
    readTime: '20 min read',
    author: 'Prof. S. Deshmukh',
    updatedAt: '2026-03-11',
    downloads: 1415,
    price: 99,
    isPremium: true,
    summary:
      'Crisp, diagram-ready notes on Process vs Thread lifecycles, CPU Scheduling (FCFS, SJF, SRTF, Round Robin), Synchronization (Mutex & Semaphores), Banker’s Algorithm, Paging, TLB, and Thrashing.',
    tags: ['Scheduling', 'Deadlock', 'Paging', 'Semaphores', 'Virtual Memory'],
    sections: [
      {
        heading: 'CPU Scheduling Algorithms Comparison',
        content:
          'Schedulers balance CPU utilization, throughput, turnaround time (Completion - Arrival), waiting time (Turnaround - Burst), and response time.',
        keyPoints: [
          'FCFS: Non-preemptive, suffers from Convoy Effect.',
          'SJF / SRTF: Provably minimum average waiting time, can cause starvation of long jobs.',
          'Round Robin: Preemptive with Time Quantum q; optimal for interactive time-sharing systems.',
        ],
      },
      {
        heading: 'Coffman’s 4 Necessary Conditions for Deadlock',
        content:
          'A deadlock occurs if and only if ALL four conditions hold simultaneously. Breaking any single condition prevents deadlock.',
        keyPoints: [
          '1. Mutual Exclusion — At least one non-shareable resource.',
          '2. Hold and Wait — Process holds resources while waiting for additional ones.',
          '3. No Preemption — Resources cannot be forcibly taken away.',
          '4. Circular Wait — Closed chain of processes waiting on each other.',
        ],
      },
      {
        heading: 'Paging, Effective Memory Access Time (EMAT) & Page Replacement',
        content:
          'Paging eliminates external fragmentation by dividing logical memory into Pages and physical memory into equal-sized Frames, accelerated via a hardware TLB cache.',
        codeExample: `// Effective Memory Access Time (with TLB hit ratio h)
EMAT = h * (TLB_time + Mem_time) + (1 - h) * (TLB_time + 2 * Mem_time)

// Page Replacement Policies:
// FIFO (suffers from Belady's Anomaly)
// Optimal (theoretical benchmark, replaces farthest future use)
// LRU (Least Recently Used — practical stack/counter implementation)`,
      },
    ],
    examTips: [
      'Memorize the distinction between Process (isolated address space, heavy context switch) and Thread (shared heap/code, private stack/registers).',
      'Practice at least two Banker’s Algorithm safety sequence tables before university finals.',
    ],
    status: 'published',
  },
  {
    id: 'note_cn',
    title: 'Computer Networks: OSI Layers, TCP/IP & Subnetting',
    subject: 'Computer Networks',
    level: 'University Exam',
    semester: 'Sem 5 & Placements',
    pages: 36,
    readTime: '18 min read',
    author: 'EduVeyra Networking Faculty',
    updatedAt: '2026-03-09',
    downloads: 1290,
    price: 0,
    isPremium: false,
    summary:
      'Complete breakdown of the 7-layer OSI model, IPv4 CIDR subnetting shortcuts, TCP 3-Way Handshake & Congestion Control (AIMD), DNS resolution flow, HTTP/HTTPS TLS handshake, and Routing protocols.',
    tags: ['OSI Model', 'TCP/IP', 'Subnetting', 'HTTP/TLS', 'DNS'],
    sections: [
      {
        heading: 'OSI 7-Layer Reference Model & Protocol Mapping',
        content:
          'Each layer encapsulates the PDU from the layer above with its own header (Data -> Segment -> Packet -> Frame -> Bits).',
        keyPoints: [
          'Layer 7 (Application): HTTP, HTTPS, DNS, SMTP, FTP, SSH',
          'Layer 4 (Transport): TCP (reliable, connection-oriented), UDP (fast, connectionless)',
          'Layer 3 (Network): IPv4/IPv6, ICMP, OSPF, BGP — Logical addressing & routing',
          'Layer 2 (Data Link): Ethernet, ARP, MAC addresses, Switch, CRC error detection',
        ],
      },
      {
        heading: 'TCP 3-Way Handshake & Congestion Control',
        content:
          'TCP establishes reliable full-duplex connections using SYN -> SYN-ACK -> ACK, and regulates throughput using Flow Control (rwnd) and Congestion Control (cwnd: Slow Start, Congestion Avoidance, Fast Retransmit).',
        codeExample: `Client                      Server
  | ---- SYN (seq=x) --------> |
  | <--- SYN-ACK (seq=y,ack=x+1) |
  | ---- ACK (ack=y+1) ------> |
  [ Connection Established — Full Duplex ]`,
      },
    ],
    examTips: [
      'For CIDR /n subnetting: Total IPs = 2^(32 - n), Usable Hosts = 2^(32 - n) - 2 (excluding Network ID & Broadcast ID).',
      'Be ready to trace "What happens when you type google.com in a browser?" (DNS -> TCP -> TLS -> HTTP GET -> Rendering).',
    ],
    status: 'published',
  },
  {
    id: 'note_oops',
    title: 'Object-Oriented Programming (OOPs) & SOLID Design Patterns',
    subject: 'Object Oriented',
    level: 'Placement Preparation',
    semester: 'Sem 3 & Interviews',
    pages: 30,
    readTime: '16 min read',
    author: 'Pankaj Kumar Pandit',
    updatedAt: '2026-03-15',
    downloads: 1530,
    price: 0,
    isPremium: false,
    summary:
      'Interview-focused OOPs notes covering the 4 Pillars, Compile-time vs Runtime Polymorphism (vtable/vptr), Abstract Classes vs Interfaces, SOLID principles, and Singleton/Factory/Observer patterns.',
    tags: ['OOPs', 'SOLID', 'Design Patterns', 'Polymorphism', 'Java/C++'],
    sections: [
      {
        heading: 'The 4 Pillars of OOP with Real-World Analogies',
        content:
          'Object-Oriented design models modular software entities that bundle state and behavior while controlling visibility and extensibility.',
        keyPoints: [
          'Encapsulation: Binding data & methods together with access modifiers (private/protected/public).',
          'Abstraction: Hiding complex implementation details behind clean interfaces.',
          'Inheritance: Reusing & extending base class behavior (IS-A relationship; prefer Composition HAS-A when flexibility matters).',
          'Polymorphism: Method Overloading (compile-time) vs Method Overriding (runtime dynamic dispatch).',
        ],
      },
      {
        heading: 'SOLID Principles for Clean Architecture',
        content:
          'Applying SOLID keeps enterprise codebases testable, decoupled, and resilient to requirement changes.',
        keyPoints: [
          'S — Single Responsibility Principle: A class should have one reason to change.',
          'O — Open/Closed Principle: Open for extension, closed for modification.',
          'L — Liskov Substitution Principle: Subtypes must be substitutable for their base types.',
          'I — Interface Segregation: Prefer small, focused interfaces over fat monolithic ones.',
          'D — Dependency Inversion: Depend on abstractions, not concrete implementations.',
        ],
      },
    ],
    examTips: [
      'Clearly explain the Diamond Problem in Multiple Inheritance and how C++ virtual inheritance or Java interfaces solve it.',
      'Know the difference between Shallow Copy and Deep Copy in copy constructors.',
    ],
    status: 'published',
  },
  {
    id: 'note_sysdesign',
    title: 'System Design Primer for Freshers & SDE-1 Interviews',
    subject: 'System Design',
    level: 'Placement Preparation',
    semester: 'Final Year & SDE-1',
    pages: 34,
    readTime: '20 min read',
    author: 'EduVeyra Architecture Guild',
    updatedAt: '2026-03-13',
    downloads: 1180,
    price: 199,
    isPremium: true,
    summary:
      'Practical architectural concepts made simple: Vertical vs Horizontal Scaling, Load Balancers, CDN, Caching (Redis Cache-Aside / Write-Through), Database Sharding, CAP Theorem, and Message Queues.',
    tags: ['Scaling', 'Caching', 'Load Balancer', 'CAP Theorem', 'Microservices'],
    sections: [
      {
        heading: 'Core Building Blocks of Scalable Web Systems',
        content:
          'Scaling from 100 users to 10M users follows predictable milestones: stateless app servers behind a Load Balancer, Read Replicas, Redis Caching, CDN for static assets, and async queues for heavy jobs.',
        keyPoints: [
          'Load Balancing Algorithms: Round Robin, Least Connections, Consistent Hashing.',
          'Caching Eviction Policies: LRU (Least Recently Used), LFU, TTL expiry.',
          'CAP Theorem: Under a Network Partition (P), choose Consistency (CP) or Availability (AP).',
        ],
      },
      {
        heading: 'Designing a URL Shortener (TinyURL) Blueprint',
        content:
          'Use Base62 encoding ([a-zA-Z0-9]) over a distributed counter or Snowflake ID generator to produce 7-character short keys supporting 62^7 (~3.5 trillion) URLs, backed by Redis cache + 302/301 HTTP redirects.',
        codeExample: `// Base62 Encoding Concept
chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
function encodeBase62(id):
  res = ""
  while id > 0:
    res = chars[id % 62] + res
    id = floor(id / 62)
  return res`,
      },
    ],
    examTips: [
      'Always start a system design answer by clarifying Functional Requirements, Non-Functional Requirements (Latency/Availability), and Read:Write ratio.',
    ],
    status: 'published',
  },
  {
    id: 'note_se',
    title: 'Software Engineering, SDLC & UML Modeling Notes',
    subject: 'Software Engineering',
    level: 'University Exam',
    semester: 'Sem 5 & 6',
    pages: 28,
    readTime: '15 min read',
    author: 'Prof. Ananya Verma',
    updatedAt: '2026-03-02',
    downloads: 940,
    price: 0,
    isPremium: false,
    summary:
      'Concise semester exam notes covering Waterfall, Spiral, Agile Scrum rituals, Functional vs Non-Functional Requirements, UML Diagrams (Use Case, Class, Sequence), Cohesion/Coupling, and White-Box vs Black-Box Testing.',
    tags: ['SDLC', 'Agile', 'UML', 'Testing', 'COCOMO'],
    sections: [
      {
        heading: 'Cohesion vs Coupling & Software Quality',
        content:
          'Well-engineered modules exhibit High Cohesion (elements within a module strongly belong together) and Low Coupling (minimal inter-module dependency).',
        keyPoints: [
          'Best Cohesion: Functional Cohesion; Worst: Coincidental Cohesion.',
          'Best Coupling: Data Coupling; Worst: Content Coupling.',
          'Testing Pyramid: Unit Tests -> Integration Tests -> System Tests -> Acceptance (UAT).',
        ],
      },
    ],
    examTips: [
      'Remember Cyclomatic Complexity V(G) = E - N + 2P (or Number of Predicate Nodes + 1) for white-box basis path testing questions.',
    ],
    status: 'published',
  },
  {
    id: 'note_toc',
    title: 'Theory of Computation & Compiler Design Quick Notes',
    subject: 'Compiler Design & TOC',
    level: 'Core CS',
    semester: 'Sem 6 & GATE',
    pages: 32,
    readTime: '18 min read',
    author: 'Dr. Vikram Joshi',
    updatedAt: '2026-02-26',
    downloads: 865,
    price: 119,
    isPremium: true,
    summary:
      'Chomsky Hierarchy, DFA/NFA equivalence, Pumping Lemma, Context-Free Grammars, Pushdown Automata, Turing Machines, and the 6 Phases of a Compiler (Lexical, Syntax LL(1)/LR, Semantic, Code Gen).',
    tags: ['Automata', 'DFA/NFA', 'CFG', 'Parsing', 'Compilers'],
    sections: [
      {
        heading: 'Chomsky Hierarchy & Automaton Mapping',
        content:
          'Every formal language class corresponds to a well-defined abstract machine model with increasing computational power.',
        keyPoints: [
          'Type 3 (Regular Languages) -> Finite Automata (DFA / NFA)',
          'Type 2 (Context-Free Languages) -> Pushdown Automata (PDA)',
          'Type 1 (Context-Sensitive) -> Linear Bounded Automata (LBA)',
          'Type 0 (Recursively Enumerable) -> Turing Machine (TM)',
        ],
      },
    ],
    examTips: [
      'Memorize Closure Properties table (Regular languages are closed under all ops; CFLs are NOT closed under Intersection and Complementation).',
    ],
    status: 'published',
  },
  {
    id: 'note_python',
    title: 'Python Programming: Core, OOP, Generators & Async Guide',
    subject: 'Python',
    level: 'Core CS',
    semester: 'Sem 2 & Placements',
    pages: 40,
    readTime: '20 min read',
    author: 'EduVeyra Python Faculty',
    updatedAt: '2026-03-18',
    downloads: 1740,
    price: 0,
    isPremium: false,
    summary:
      'Complete Python 3 revision notes covering data types, list/dict comprehensions, decorators, generators, context managers, GIL, OOP magic methods, and standard library modules.',
    tags: ['Python 3', 'Decorators', 'Generators', 'Asyncio', 'Collections'],
    sections: [
      {
        heading: 'Iterators, Generators & Decorators',
        content:
          'Generators compute values lazily using yield, keeping memory O(1) for large streams. Decorators wrap functions to inject logging, auth checks, or caching cleanly.',
        codeExample: `def memoize(fn):
    cache = {}
    def wrapper(*args):
        if args not in cache:
            cache[args] = fn(*args)
        return cache[args]
    return wrapper`,
      },
    ],
    examTips: [
      'Explain mutable vs immutable objects (list/dict vs tuple/str/int) and why mutable default function arguments cause bugs.',
    ],
    status: 'published',
  },
  {
    id: 'note_django',
    title: 'Django & Django REST Framework (DRF) Production Handbook',
    subject: 'Django',
    level: 'Placement Preparation',
    semester: 'Project & Backend Track',
    pages: 46,
    readTime: '24 min read',
    author: 'Pankaj Kumar Pandit',
    updatedAt: '2026-03-19',
    downloads: 1120,
    price: 149,
    isPremium: true,
    summary:
      'Deep-dive Django MVT architecture, ORM query optimization (select_related / prefetch_related), custom User models, middleware, JWT auth, and Django REST Framework serializers & ViewSets.',
    tags: ['Django', 'DRF', 'ORM', 'JWT', 'PostgreSQL'],
    sections: [
      {
        heading: 'Eliminating N+1 Queries with Django ORM',
        content:
          'Use select_related for ForeignKey/OneToOne SQL JOINs and prefetch_related for ManyToMany/reverse relations to cut database round-trips dramatically.',
        codeExample: `# Single JOIN query instead of N+1 queries
orders = Order.objects.select_related('customer').prefetch_related('items')`,
      },
    ],
    examTips: [
      'Be ready to explain Django Middleware execution order and CSRF protection mechanics in backend interviews.',
    ],
    status: 'published',
  },
  {
    id: 'note_flask',
    title: 'Flask Microframework & Blueprints Quick Revision Notes',
    subject: 'Flask',
    level: 'Placement Preparation',
    semester: 'Web Lab & Projects',
    pages: 26,
    readTime: '14 min read',
    author: 'EduVeyra Backend Team',
    updatedAt: '2026-03-17',
    downloads: 890,
    price: 0,
    isPremium: false,
    summary:
      'Build clean modular Python web apps and REST APIs with Flask application factories, Blueprints, Jinja2 templates, Flask-SQLAlchemy, and Gunicorn deployment.',
    tags: ['Flask', 'Blueprints', 'SQLAlchemy', 'Jinja2', 'REST API'],
    sections: [
      {
        heading: 'Application Factory & Modular Blueprints',
        content:
          'Splitting routes into Flask Blueprints keeps growing APIs organized, testable, and reusable across dev and production configs.',
        codeExample: `from flask import Flask, Blueprint, jsonify

api = Blueprint('api', __name__, url_prefix='/api/v1')

@api.get('/health')
def health():
    return jsonify(status='ok')`,
      },
    ],
    examTips: [
      'Know the difference between Application Context (current_app, g) and Request Context (request, session).',
    ],
    status: 'published',
  },
  {
    id: 'note_fastapi',
    title: 'Fast API: Async Python APIs, Pydantic v2 & OAuth2 Mastery',
    subject: 'Fast API',
    level: 'Placement Preparation',
    semester: 'Modern Backend Track',
    pages: 34,
    readTime: '18 min read',
    author: 'EduVeyra Backend Team',
    updatedAt: '2026-03-20',
    downloads: 1050,
    price: 129,
    isPremium: true,
    summary:
      'High-speed ASGI API development with FastAPI, Pydantic v2 schemas, Dependency Injection (Depends), async SQLAlchemy, OAuth2 Bearer JWT auth, and auto-generated Swagger OpenAPI docs.',
    tags: ['FastAPI', 'Pydantic', 'ASGI', 'Async', 'OAuth2'],
    sections: [
      {
        heading: 'Type-Safe Endpoints & Dependency Injection',
        content:
          'FastAPI leverages Python type hints for automatic request parsing, validation, serialization, and interactive OpenAPI documentation.',
        codeExample: `from fastapi import FastAPI, Depends
from pydantic import BaseModel

app = FastAPI()

class NoteIn(BaseModel):
    title: str
    price: int = 0

@app.post('/notes')
async def create_note(payload: NoteIn):
    return {'created': payload.title, 'is_paid': payload.price > 0}`,
      },
    ],
    examTips: [
      'Understand when to use async def vs standard def endpoints in FastAPI so blocking I/O does not stall the event loop.',
    ],
    status: 'published',
  },
  {
    id: 'note_react',
    title: 'React 19, Hooks, Context & Performance Patterns Handbook',
    subject: 'React',
    level: 'Placement Preparation',
    semester: 'Frontend & Full-Stack',
    pages: 44,
    readTime: '22 min read',
    author: 'EduVeyra Frontend Guild',
    updatedAt: '2026-03-21',
    downloads: 1680,
    price: 149,
    isPremium: true,
    summary:
      'Master JSX reconciliation, Virtual DOM fiber, useState/useEffect/useMemo/useCallback/useRef, custom hooks, Context API state patterns, React Router, and TypeScript component typing.',
    tags: ['React', 'Hooks', 'TypeScript', 'State', 'Virtual DOM'],
    sections: [
      {
        heading: 'Hooks Rules, Reconciliation & Memoization',
        content:
          'Always call hooks at the top level of functional components, provide stable keys in lists, and apply useMemo/useCallback selectively when referential stability prevents expensive child re-renders.',
        codeExample: `const filtered = useMemo(
  () => items.filter((item) => item.title.toLowerCase().includes(query)),
  [items, query]
);`,
      },
    ],
    examTips: [
      'Be ready to explain why array index keys break component state during insertions or reordering.',
    ],
    status: 'published',
  },
  {
    id: 'note_webtech',
    title: 'Web Technology: HTML5, CSS3, Modern JS ES6+ & HTTP Notes',
    subject: 'Web Technology',
    level: 'University Exam',
    semester: 'Sem 4 & 5',
    pages: 36,
    readTime: '18 min read',
    author: 'Prof. Ananya Verma',
    updatedAt: '2026-03-16',
    downloads: 1390,
    price: 0,
    isPremium: false,
    summary:
      'Complete university and placement reference for semantic HTML5, CSS Flexbox & Grid, JavaScript Event Loop, Promises & async/await, DOM delegation, CORS, Cookies vs LocalStorage, and XSS/CSRF security.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Event Loop', 'CORS'],
    sections: [
      {
        heading: 'JavaScript Event Loop: Microtasks vs Macrotasks',
        content:
          'After synchronous call stack code finishes, the engine drains the entire Microtask Queue (Promise.then, queueMicrotask) before running the next Macrotask (setTimeout, UI events).',
        keyPoints: [
          'Call Stack -> Microtask Queue (Promises) -> Macrotask Queue (setTimeout, I/O)',
          'Use HttpOnly + SameSite cookies for session tokens to mitigate XSS theft.',
        ],
      },
    ],
    examTips: [
      'Practice tracing console.log order questions mixing synchronous code, Promise.resolve().then(), and setTimeout(..., 0).',
    ],
    status: 'published',
  },
  {
    id: 'note_sqlite',
    title: 'SQLite Embedded Database Design & WAL Optimization Guide',
    subject: 'SQLite',
    level: 'Core CS',
    semester: 'Mobile & Python Projects',
    pages: 22,
    readTime: '12 min read',
    author: 'Dr. Meera Iyer',
    updatedAt: '2026-03-14',
    downloads: 780,
    price: 0,
    isPremium: false,
    summary:
      'Zero-configuration relational storage with SQLite: dynamic type affinity, Write-Ahead Logging (WAL), foreign key PRAGMAs, indexing, EXPLAIN QUERY PLAN, and Python sqlite3 transactions.',
    tags: ['SQLite', 'WAL Mode', 'SQL', 'Embedded DB', 'PRAGMA'],
    sections: [
      {
        heading: 'Enabling Foreign Keys & WAL Mode in SQLite',
        content:
          'WAL mode allows concurrent readers while a writer commits changes, making SQLite fast and resilient for desktop, mobile, and small-to-medium web workloads.',
        codeExample: `PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;
PRAGMA synchronous = NORMAL;`,
      },
    ],
    examTips: [
      'Remember SQLite enforces foreign keys only when PRAGMA foreign_keys = ON is enabled per connection.',
    ],
    status: 'published',
  },
  {
    id: 'note_mongodb',
    title: 'MongoDB NoSQL Schema Design & Aggregation Pipeline Notes',
    subject: 'MongoDB',
    level: 'Placement Preparation',
    semester: 'MERN & NoSQL Track',
    pages: 32,
    readTime: '17 min read',
    author: 'EduVeyra Data Engineering Team',
    updatedAt: '2026-03-19',
    downloads: 1140,
    price: 99,
    isPremium: true,
    summary:
      'BSON document modeling (Embedding vs Referencing), compound & TTL indexes, Aggregation Pipeline stages ($match, $group, $lookup, $project), replica sets, and horizontal sharding.',
    tags: ['MongoDB', 'NoSQL', 'Aggregation', 'Indexing', 'Mongoose'],
    sections: [
      {
        heading: 'Aggregation Pipeline & Indexing Strategy',
        content:
          'Place $match and $sort stages at the beginning of aggregation pipelines so MongoDB can satisfy them directly from compound B-Tree indexes.',
        codeExample: `db.orders.aggregate([
  { $match: { status: "completed" } },
  { $group: { _id: "$course", totalRevenue: { $sum: "$amount" } } },
  { $sort: { totalRevenue: -1 } }
]);`,
      },
    ],
    examTips: [
      'Embed related data that is always read together (bounded size); reference data that grows unboundedly or is shared across many documents.',
    ],
    status: 'published',
  },
  {
    id: 'note_ded',
    title: 'Digital Electronic Design (DED): Logic Gates, K-Maps & FSMs',
    subject: 'Digital Electronic Design & DED',
    level: 'University Exam',
    semester: 'Sem 3 & GATE',
    pages: 38,
    readTime: '20 min read',
    author: 'Prof. R. Narayanan',
    updatedAt: '2026-03-18',
    downloads: 960,
    price: 0,
    isPremium: false,
    summary:
      'Number systems & 2’s complement arithmetic, Boolean algebra, SOP/POS minimization using 4-variable Karnaugh Maps, Multiplexers/Decoders, SR/JK/D/T Flip-Flops, Counters, Shift Registers, and Mealy vs Moore FSMs.',
    tags: ['K-Map', 'Flip-Flops', 'MUX', 'Counters', 'Boolean Algebra'],
    sections: [
      {
        heading: 'Combinational vs Sequential Circuits & Flip-Flop Excitation',
        content:
          'Combinational outputs depend strictly on present inputs (Adders, MUX, Encoders), whereas Sequential circuits incorporate memory feedback (Flip-Flops, Counters, Registers) governed by clock edges.',
        keyPoints: [
          'NAND and NOR are Universal Gates — any Boolean function can be realized using only NAND or only NOR.',
          'Race-around condition in JK Flip-Flop is resolved by Master-Slave JK or edge-triggering.',
          'Moore FSM output depends only on Present State; Mealy FSM depends on Present State + Present Input.',
        ],
      },
    ],
    examTips: [
      'Always circle the largest possible power-of-2 groups (8, 4, 2, 1) on K-Maps including wrap-around corners and Don’t-Care (X) cells.',
    ],
    status: 'published',
  },
];

export const INITIAL_INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq_1',
    type: 'hr',
    category: 'Self-Introduction',
    question: 'Tell me about yourself and walk me through your academic projects.',
    tip: 'Use Present-Past-Future (60-90 seconds). Highlight 1 strong technical project with quantifiable impact.',
    answer:
      'I am a final-year B.Tech Computer Science student at DTU with strong hands-on foundations in full-stack development, DBMS, and Data Structures. Recently, I built an AI-Powered Hospital Management System with normalized MySQL schemas and role-based authentication that streamlined patient triage. I am now eager to contribute to scalable engineering teams as a Software Engineer.',
    difficulty: 'Beginner',
    companyTags: ['TCS', 'Infosys', 'Amazon', 'Google'],
  },
  {
    id: 'iq_2',
    type: 'hr',
    category: 'Problem Solving & Teamwork',
    question: 'Describe a difficult technical bug or team conflict you faced during a project.',
    tip: 'Structure cleanly using STAR: Situation, Task, Action, Result.',
    answer:
      'During final-year testing of our e-commerce marketplace, concurrent checkout requests caused double-booking on limited stock items. I profiled the queries, researched MySQL isolation levels, and introduced transactional SELECT ... FOR UPDATE row locking, bringing concurrency failures down to zero during load tests.',
    difficulty: 'Intermediate',
    companyTags: ['Microsoft', 'Atlassian', 'Flipkart'],
  },
  {
    id: 'iq_3',
    type: 'hr',
    category: 'Strengths & Weaknesses',
    question: 'What are your greatest strengths and one area you are actively improving?',
    tip: 'Choose a genuine technical strength and a non-fatal growth area backed by concrete improvement steps.',
    answer:
      'My strength is systematic debugging and writing clean, well-documented code. An area I have been improving is estimating effort for unfamiliar third-party integrations—I now break tasks into smaller spikes and prototype early so schedules stay predictable.',
    difficulty: 'Beginner',
    companyTags: ['Wipro', 'Cognizant', 'Accenture'],
  },
  {
    id: 'iq_4',
    type: 'technical',
    category: 'DBMS & SQL',
    question: 'What is the difference between Clustered and Non-Clustered Indexes?',
    answer:
      'A Clustered Index determines the physical storage order of data rows in a table (so a table can have only one, typically the Primary Key). A Non-Clustered Index is a separate B+ Tree structure containing key values and pointers (or primary key references) to the actual rows; a table can have multiple non-clustered indexes.',
    difficulty: 'Intermediate',
    companyTags: ['Amazon', 'Oracle', 'Paytm'],
  },
  {
    id: 'iq_5',
    type: 'technical',
    category: 'Operating Systems',
    question: 'Explain the difference between a Mutex and a Semaphore.',
    answer:
      'A Mutex is a locking mechanism with strict ownership—only the thread that acquires the mutex can release it, protecting mutual exclusion for a single resource. A Semaphore is a signaling mechanism (binary or counting) without ownership, allowing one thread to signal another or coordinating access to N identical resource instances.',
    difficulty: 'Intermediate',
    companyTags: ['Google', 'Qualcomm', 'Cisco'],
  },
  {
    id: 'iq_6',
    type: 'technical',
    category: 'Backend & Security',
    question: 'How do PDO Prepared Statements prevent SQL Injection?',
    answer:
      'Prepared statements send the parameterized SQL template to the database engine first so the parser compiles the query structure independently. User-supplied input is transmitted separately as bound parameters and treated strictly as literal data—never executable SQL syntax.',
    difficulty: 'Beginner',
    companyTags: ['Infosys', 'Zoho', 'Razorpay'],
  },
  {
    id: 'iq_7',
    type: 'technical',
    category: 'Computer Networks',
    question: 'Why does TCP use a 3-Way Handshake instead of a 2-Way Handshake?',
    answer:
      'A 3-way handshake ensures both client and server synchronize Initial Sequence Numbers (ISNs) and confirm bidirectional readiness. With only 2 messages, delayed duplicate SYN packets from previous sessions could cause the server to allocate half-open connections indefinitely.',
    difficulty: 'Advanced',
    companyTags: ['Cisco', 'Cloudflare', 'Amazon'],
  },
];

export const INITIAL_JOBS: JobListing[] = [
  {
    id: 'job_1',
    title: 'Software Development Engineer (SDE-1 Freshers)',
    company: 'Infosys Digital & Engineering',
    type: 'private',
    location: 'Bengaluru / Pune (Hybrid)',
    salary: '₹6.25 - 9.5 LPA',
    batch: '2025 & 2026 Graduates',
    qualification: 'B.Tech / B.E. / MCA (60%+ aggregate)',
    deadline: 'April 20, 2026',
    skills: ['DSA', 'DBMS', 'Java / Python / PHP', 'REST APIs', 'Git'],
    description:
      'Join the core digital engineering unit building cloud-native enterprise web portals and distributed backend APIs.',
    applyUrl: 'https://www.infosys.com/careers/',
    status: 'active',
  },
  {
    id: 'job_2',
    title: 'Associate Full-Stack Engineer',
    company: 'Zoho Corporation',
    type: 'private',
    location: 'Chennai / Coimbatore',
    salary: '₹7.0 - 10.0 LPA',
    batch: '2026 Passouts',
    qualification: 'B.Tech CS/IT, MCA, BCA',
    deadline: 'April 28, 2026',
    skills: ['OOPs', 'SQL', 'JavaScript', 'Problem Solving', 'System Design'],
    description:
      'Work directly with product teams to craft fast, reliable web applications used by millions of businesses globally.',
    applyUrl: 'https://www.zoho.com/careers/',
    status: 'active',
  },
  {
    id: 'job_3',
    title: 'Scientist / Engineer ‘SC’ (Computer Science)',
    company: 'ISRO (Indian Space Research Organisation)',
    type: 'government',
    location: 'Bengaluru / Sriharikota',
    salary: 'Level 10 (₹56,100 – ₹1,77,500/mo)',
    batch: '65% Aggregate or 6.84 CGPA',
    qualification: 'B.E. / B.Tech in Computer Science & Engineering',
    deadline: 'May 15, 2026',
    skills: ['Operating Systems', 'Computer Networks', 'C/C++', 'Compilers', 'DBMS'],
    description:
      'Contribute to mission-critical satellite ground-station software, telemetry pipelines, and real-time flight systems.',
    applyUrl: 'https://www.isro.gov.in/Careers.html',
    status: 'active',
  },
  {
    id: 'job_4',
    title: 'Management Trainee (Information Technology)',
    company: 'Coal India Limited (Maharatna PSU)',
    type: 'government',
    location: 'Kolkata / Pan-India',
    salary: 'E-2 Grade (₹50,000 – ₹1,60,000/mo)',
    batch: 'GATE CS Qualified / Freshers',
    qualification: 'B.E./B.Tech in CS/IT or MCA (60%+)',
    deadline: 'May 30, 2026',
    skills: ['DBMS', 'Computer Networks', 'Cybersecurity', 'ERP Systems'],
    description:
      'Lead digital transformation, enterprise database administration, and network infrastructure across PSU operations.',
    applyUrl: 'https://www.coalindia.in/career-cil/',
    status: 'active',
  },
  {
    id: 'job_5',
    title: 'Software Engineering Summer Intern (6 Months)',
    company: 'Razorpay Technologies',
    type: 'private_internship',
    location: 'Bengaluru (On-Site / Hybrid)',
    salary: '₹45,000 / month Stipend',
    batch: '2026 & 2027 Batch Students',
    qualification: 'Pursuing B.Tech / B.E. / MCA in CS/IT',
    deadline: 'May 12, 2026',
    skills: ['React / TypeScript', 'Node.js / Go', 'SQL', 'DSA', 'REST APIs'],
    description:
      'Collaborate with payments engineering pods to build merchant dashboard workflows, webhook reliability tools, and automated test suites with PPO opportunity.',
    applyUrl: 'https://razorpay.com/jobs/',
    status: 'active',
  },
  {
    id: 'job_6',
    title: 'Backend & Cloud Engineering Intern',
    company: 'Swiggy Engineering',
    type: 'private_internship',
    location: 'Bengaluru / Remote',
    salary: '₹35,000 / month Stipend',
    batch: 'Pre-Final & Final Year',
    qualification: 'B.Tech / MCA / BCA with strong coding portfolio',
    deadline: 'May 22, 2026',
    skills: ['Java / Python', 'Redis', 'Docker', 'DBMS', 'Microservices'],
    description:
      'Work alongside senior platform engineers on high-throughput order dispatch services, telemetry dashboards, and API latency optimization.',
    applyUrl: 'https://careers.swiggy.com/',
    status: 'active',
  },
  {
    id: 'job_7',
    title: 'DRDO Computer Science Research Internship',
    company: 'DRDO (Defence Research & Development Organisation)',
    type: 'government_internship',
    location: 'New Delhi / Hyderabad / Bengaluru',
    salary: '₹10,000 / month + Completion Certificate',
    batch: '3rd & 4th Year Engineering Students',
    qualification: 'B.E. / B.Tech in CSE / IT / AI (Min 7.5 CGPA)',
    deadline: 'May 25, 2026',
    skills: ['C/C++', 'Python', 'Machine Learning', 'Cybersecurity', 'Linux'],
    description:
      'Hands-on paid research internship across DRDO laboratories focusing on secure communications, computer vision, and embedded systems.',
    applyUrl: 'https://www.drdo.gov.in/',
    status: 'active',
  },
  {
    id: 'job_8',
    title: 'Digital India Student Internship Scheme (MeitY)',
    company: 'National Informatics Centre (NIC) – Govt. of India',
    type: 'government_internship',
    location: 'New Delhi / State Centres',
    salary: '₹10,000 / month Stipend',
    batch: '2026 & 2027 Undergraduates',
    qualification: 'B.Tech / B.E. / MCA (60%+ Marks)',
    deadline: 'June 05, 2026',
    skills: ['PHP / Java', 'PostgreSQL / MySQL', 'Web Security', 'Cloud Hosting'],
    description:
      'Official Ministry of Electronics & IT internship developing citizen e-governance portals, open API integrations, and digital public infrastructure.',
    applyUrl: 'https://www.meity.gov.in/',
    status: 'active',
  },
  {
    id: 'job_9',
    title: 'Full-Stack Web Developer (12-Month Contract)',
    company: 'Digital India Corporation (MeitY)',
    type: 'contract',
    location: 'New Delhi (On-Site)',
    salary: '₹55,000 – ₹70,000 / month Consolidated',
    batch: '0 – 2 Years Experience / Freshers',
    qualification: 'B.Tech / B.E. / MCA in CS/IT',
    deadline: 'June 10, 2026',
    skills: ['PHP 8', 'MySQL', 'Bootstrap 5', 'JavaScript', 'REST APIs'],
    description:
      'Renewable 1-year contract position maintaining national academic and citizen service portals with full ownership of database queries and security audits.',
    applyUrl: 'https://dic.gov.in/careers/',
    status: 'active',
  },
  {
    id: 'job_10',
    title: 'Junior Cloud & Database Support Engineer (Contract)',
    company: 'BECIL (Broadcast Engineering Consultants India Ltd.)',
    type: 'contract',
    location: 'Noida / Mumbai / Remote',
    salary: '₹42,000 / month (6-Month Renewable)',
    batch: '2024 – 2026 Graduates',
    qualification: 'B.Tech / BCA / MCA / B.Sc IT',
    deadline: 'June 18, 2026',
    skills: ['SQL', 'Linux Admin', 'AWS Basics', 'Ticketing & Monitoring'],
    description:
      'Project-based contract assignment supporting enterprise application deployments, automated backups, and server health monitoring.',
    applyUrl: 'https://www.becil.com/vacancies',
    status: 'active',
  },
];

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ORD-2026-8921',
    userId: 'usr_student',
    userName: 'Aarav Sharma',
    userEmail: 'student@gmail.com',
    projectId: 'proj_1',
    projectTitle: 'AI-Powered Hospital & Diagnostic Management System',
    amount: 1499,
    paymentId: 'pay_Rzp981234EDU',
    status: 'completed',
    date: '2026-03-10',
  },
  {
    id: 'ORD-2026-8922',
    userId: 'usr_neha',
    userName: 'Neha Patel',
    userEmail: 'neha.patel@gmail.com',
    projectId: 'proj_3',
    projectTitle: 'Multi-Vendor E-Commerce Marketplace with Razorpay',
    amount: 1999,
    paymentId: 'pay_Rzp981449EDU',
    status: 'completed',
    date: '2026-03-12',
  },
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'TKT-9842',
    userId: 'usr_student',
    userName: 'Aarav Sharma',
    userEmail: 'student@gmail.com',
    subject: 'XAMPP Apache port 80 conflict on Windows 11',
    category: 'Project Setup',
    priority: 'Medium',
    message: 'Apache fails to start because port 80 is occupied by World Wide Web Publishing Service.',
    status: 'Resolved',
    adminReply: 'Update Listen 80 to Listen 8080 in httpd.conf or stop the W3SVC service in services.msc. Tested and confirmed working!',
    createdAt: '2026-03-09',
  },
];

export const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'APP-4401',
    jobId: 'job_1',
    jobTitle: 'Software Development Engineer (SDE-1 Freshers)',
    company: 'Infosys Digital & Engineering',
    userId: 'usr_student',
    userName: 'Aarav Sharma',
    appliedAt: '2026-03-11',
    status: 'Under Review',
  },
];
