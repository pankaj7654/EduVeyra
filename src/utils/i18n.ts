export type AppLanguage = 'en' | 'hi';

/**
 * Comprehensive English -> Hindi translation map covering all public pages,
 * auth screens, CS Notes (21 tabs), Jobs Portal, Student Dashboard, and Admin CMS pages.
 */
export const HI_DICTIONARY: Record<string, string> = {
  // Navigation & Header
  'Projects': 'प्रोजेक्ट्स',
  'Academic Projects': 'अकादमिक प्रोजेक्ट्स',
  'Interview Prep': 'इंटरव्यू तैयारी',
  'CS Notes': 'सीएस नोट्स',
  'Jobs Portal': 'जॉब्स पोर्टल',
  'About Us': 'हमारे बारे में',
  'Support': 'सहायता',
  'Home': 'होम',
  'Login': 'लॉगिन',
  'Sign In': 'साइन इन',
  'Student Sign In': 'छात्र साइन इन',
  'Register': 'रजिस्टर',
  'Register Free': 'मुफ़्त रजिस्टर करें',
  'Sign Out': 'साइन आउट',
  'Log Out': 'लॉग आउट',
  'Student Dashboard': 'छात्र डैशबोर्ड',
  'Student Portal': 'छात्र पोर्टल',
  'Admin CMS Dashboard': 'एडमिन सीएमएस डैशबोर्ड',
  'Admin Dashboard': 'एडमिन डैशबोर्ड',
  'Admin Portal Login': 'एडमिन पोर्टल लॉगिन',
  'Student Login': 'छात्र लॉगिन',

  // Home / Hero
  'Learn. Build. Prepare. Succeed.': 'सीखें। बनाएं। तैयारी करें। सफल हों।',
  'Explore Academic Projects': 'अकादमिक प्रोजेक्ट्स देखें',
  'Browse Projects': 'प्रोजेक्ट्स ब्राउज़ करें',
  'Explore CS Notes': 'सीएस नोट्स देखें',
  'Browse CS Notes': 'सीएस नोट्स ब्राउज़ करें',
  'Explore Jobs': 'नौकरियाँ देखें',
  'Explore Interview Prep': 'इंटरव्यू तैयारी देखें',
  'Start Learning Free': 'मुफ़्त सीखना शुरू करें',
  'View All Projects': 'सभी प्रोजेक्ट्स देखें',
  'View All Notes': 'सभी नोट्स देखें',
  'View All Jobs': 'सभी नौकरियाँ देखें',
  'Featured Academic Projects': 'प्रमुख अकादमिक प्रोजेक्ट्स',
  'Featured CS Notes': 'प्रमुख सीएस नोट्स',
  'Latest Job Vacancies': 'नवीनतम जॉब वेकेंसी',
  'Why Students Choose EduVeyra': 'छात्र EduVeyra क्यों चुनते हैं',
  'Free Projects': 'मुफ़्त प्रोजेक्ट्स',
  'Paid Projects': 'पेड प्रोजेक्ट्स',
  'Active Students': 'सक्रिय छात्र',
  'Curated Projects': 'क्यूरेटेड प्रोजेक्ट्स',
  'Interview Questions': 'इंटरव्यू प्रश्न',
  'Job Listings': 'जॉब लिस्टिंग्स',
  'Curated Guides': 'क्यूरेटेड गाइड्स',
  'Topics & Tracks': 'विषय और ट्रैक्स',
  'Student Downloads': 'छात्र डाउनलोड्स',

  // CS Notes 21 Tabs & Controls
  'All': 'सभी',
  'Core CS': 'कोर सीएस',
  'Placement Preparation': 'प्लेसमेंट तैयारी',
  'University Exam': 'विश्वविद्यालय परीक्षा',
  'Python': 'पायथन',
  'Django': 'जैंगो',
  'Flask': 'फ्लास्क',
  'Fast API': 'फास्ट एपीआई',
  'Data Structure': 'डेटा स्ट्रक्चर',
  'Data Structures & Algorithms': 'डेटा स्ट्रक्चर्स और एल्गोरिद्म',
  'React': 'रिएक्ट',
  'Web Technology': 'वेब टेक्नोलॉजी',
  'DBMS & SQL': 'डीबीएमएस और एसक्यूएल',
  'SQLite': 'एसक्यूलाइट',
  'MongoDB': 'मोंगोडीबी',
  'Operating System': 'ऑपरेटिंग सिस्टम',
  'Operating Systems': 'ऑपरेटिंग सिस्टम',
  'Computer Networks': 'कंप्यूटर नेटवर्क्स',
  'Object Oriented': 'ऑब्जेक्ट ओरिएंटेड',
  'Object-Oriented Programming': 'ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग',
  'System Design': 'सिस्टम डिज़ाइन',
  'Software Engineering': 'सॉफ्टवेयर इंजीनियरिंग',
  'Compiler Design & TOC': 'कंपाइलर डिज़ाइन और टीओसी',
  'Digital Electronic Design & DED': 'डिजिटल इलेक्ट्रॉनिक डिज़ाइन (DED)',
  'Computer Science Revision Library': 'कंप्यूटर साइंस रिवीजन लाइब्रेरी',
  'CS Notes, Core Concepts & Exam Handbooks': 'सीएस नोट्स, कोर कॉन्सेप्ट्स और परीक्षा हैंडबुक्स',
  'Free Access': 'मुफ़्त एक्सेस',
  'Premium Note': 'प्रीमियम नोट',
  'Free': 'मुफ़्त',
  'FREE': 'मुफ़्त',
  'Paid': 'पेड',
  'All Notes': 'सभी नोट्स',
  'Free Only': 'केवल मुफ़्त',
  'Paid Only': 'केवल पेड',
  'Read Free': 'मुफ़्त पढ़ें',
  'Read Notes': 'नोट्स पढ़ें',
  'Read Full Note': 'पूरा नोट पढ़ें',
  'Preview & Unlock': 'प्रीव्यू और अनलॉक',
  'Unlock Full Note': 'पूरा नोट अनलॉक करें',
  'Unlocked': 'अनलॉक किया गया',
  'Download': 'डाउनलोड',
  'Download Notes': 'नोट्स डाउनलोड करें',
  'Download Study Guide': 'स्टडी गाइड डाउनलोड करें',
  'Download Revision Sheet': 'रिवीजन शीट डाउनलोड करें',
  'Bookmark': 'बुकमार्क',
  'Bookmarked': 'बुकमार्क किया गया',
  'Save': 'सेव करें',
  'Saved': 'सेव किया गया',
  'Beginner': 'प्रारंभिक',
  'Intermediate': 'मध्यम',
  'Advanced': 'उन्नत',
  'All Levels': 'सभी स्तर',
  'Reset Filters': 'फ़िल्टर रीसेट करें',
  'No CS Notes matched this filter': 'इस फ़िल्टर से कोई सीएस नोट्स नहीं मिले',
  'Try switching to All or clearing your search keywords.': 'कृपया "सभी" टैब चुनें या खोज शब्द साफ़ करें।',
  'Exam & Viva Key Takeaways': 'परीक्षा और वाइवा मुख्य बिंदु',

  // Projects Page
  'Academic Project Marketplace': 'अकादमिक प्रोजेक्ट मार्केटप्लेस',
  'All Categories': 'सभी श्रेणियाँ',
  'Final-Year': 'फाइनल-ईयर',
  'Major': 'मेजर',
  'Minor': 'माइनर',
  'All Prices': 'सभी कीमतें',
  'View Details': 'विवरण देखें',
  'Buy Now': 'अभी खरीदें',
  'Download ZIP': 'ZIP डाउनलोड करें',
  'Download Free ZIP': 'मुफ़्त ZIP डाउनलोड करें',
  'Purchased': 'खरीदा गया',
  'Source Code': 'सोर्स कोड',
  'Documentation': 'डॉक्यूमेंटेशन',
  'Project Overview': 'प्रोजेक्ट अवलोकन',
  'Key Features': 'मुख्य विशेषताएँ',
  'Tech Stack': 'टेक स्टैक',
  'Student Reviews': 'छात्र समीक्षाएँ',

  // Interview Prep
  'Interview Preparation': 'इंटरव्यू की तैयारी',
  'HR Questions': 'एचआर प्रश्न',
  'Technical Questions': 'तकनीकी प्रश्न',
  'HR & Behavioral': 'एचआर और व्यवहारिक',
  'Technical': 'तकनीकी',
  'Show Answer': 'उत्तर देखें',
  'Hide Answer': 'उत्तर छिपाएँ',
  'Model Answer': 'आदर्श उत्तर',
  'Pro Tip': 'प्रो टिप',

  // Jobs Portal
  'Career & Job Portal': 'करियर और जॉब पोर्टल',
  'Job Vacancies & Internships': 'जॉब वेकेंसी और इंटर्नशिप',
  'Private Jobs': 'प्राइवेट जॉब्स',
  'Private Tech': 'प्राइवेट टेक',
  'Private Tech Companies': 'प्राइवेट टेक कंपनियाँ',
  'Government Jobs': 'सरकारी नौकरियाँ',
  'Government & PSU': 'सरकारी और पीएसयू',
  'Private Internship': 'प्राइवेट इंटर्नशिप',
  'Government Internship': 'सरकारी इंटर्नशिप',
  'Contract Basis Job': 'कॉन्ट्रैक्ट आधारित नौकरी',
  'Apply Now': 'अभी आवेदन करें',
  'Applied': 'आवेदन किया गया',
  'View Notification PDF': 'नोटिफिकेशन PDF देखें',
  'Job Notification (PDF)': 'जॉब नोटिफिकेशन (PDF)',
  'Short Notification': 'संक्षिप्त सूचना',
  'View Short Notice': 'संक्षिप्त सूचना देखें',
  'Prep Kit ZIP': 'तैयारी किट ZIP',
  'Deadline': 'अंतिम तिथि',
  'Eligibility': 'पात्रता',
  'Location': 'स्थान',

  // About Us & Support
  'Our Mission': 'हमारा मिशन',
  'Our Vision': 'हमारा विज़न',
  'Our Story': 'हमारी कहानी',
  'Core Values': 'मुख्य मूल्य',
  'Help & Support Center': 'सहायता और समर्थन केंद्र',
  '24x7 Student Support': '24x7 छात्र सहायता',
  'Submit a Support Ticket': 'सपोर्ट टिकट सबमिट करें',
  'Submit Ticket': 'टिकट सबमिट करें',
  'Frequently Asked Questions': 'अक्सर पूछे जाने वाले प्रश्न',
  'Contact Us': 'संपर्क करें',

  // Auth Pages
  'Email Address': 'ईमेल पता',
  'Password': 'पासवर्ड',
  'Forgot Password?': 'पासवर्ड भूल गए?',
  'Create Account': 'खाता बनाएं',
  'Full Name': 'पूरा नाम',
  'Phone Number': 'फ़ोन नंबर',
  'College / University': 'कॉलेज / विश्वविद्यालय',
  'Course': 'कोर्स',
  'Branch': 'ब्रांच',
  'Semester': 'सेमेस्टर',
  'Graduation Year': 'स्नातक वर्ष',
  'Remember me': 'मुझे याद रखें',
  'Back to Home': 'होम पर वापस जाएं',

  // Student Dashboard
  'My Purchases': 'मेरी खरीदारी',
  'Saved Projects': 'सेव किए गए प्रोजेक्ट्स',
  'Bookmarked Notes': 'बुकमार्क किए गए नोट्स',
  'My Applications': 'मेरे आवेदन',
  'Support Tickets': 'सपोर्ट टिकट्स',
  'Profile Settings': 'प्रोफ़ाइल सेटिंग्स',
  'Update Profile': 'प्रोफ़ाइल अपडेट करें',

  // Admin Dashboard & CMS
  'Admin-Only Dynamic Content Control': 'केवल एडमिन डायनामिक कंटेंट नियंत्रण',
  'Platform CMS, Assets & ZIP Manager': 'प्लेटफ़ॉर्म सीएमएस, एसेट्स और ZIP मैनेजर',
  'Edit Site & About Us': 'साइट और हमारे बारे में संपादित करें',
  'Add CS Note': 'सीएस नोट जोड़ें',
  'Add Project': 'प्रोजेक्ट जोड़ें',
  'Add Job': 'जॉब जोड़ें',
  'Add Question': 'प्रश्न जोड़ें',
  'Add New Note': 'नया नोट जोड़ें',
  'Edit Page & Tabs': 'पेज और टैब्स संपादित करें',
  'Overview': 'अवलोकन',
  'Site & About CMS': 'साइट और अबाउट सीएमएस',
  'Site Content CMS': 'साइट कंटेंट सीएमएस',
  'CS Notes Manager': 'सीएस नोट्स मैनेजर',
  'Projects Manager': 'प्रोजेक्ट्स मैनेजर',
  'Interview Bank': 'इंटरव्यू बैंक',
  'Interview Q&A': 'इंटरव्यू प्रश्न-उत्तर',
  'Jobs & Internships': 'जॉब्स और इंटर्नशिप',
  'Orders & Revenue': 'ऑर्डर और राजस्व',
  'Orders': 'ऑर्डर',
  'Tickets': 'टिकट्स',
  'Students': 'छात्र',
  'Total Revenue': 'कुल राजस्व',
  'Registered Students': 'पंजीकृत छात्र',
  'Published Projects': 'प्रकाशित प्रोजेक्ट्स',
  'Published Notes': 'प्रकाशित नोट्स',
  'Active Vacancies': 'सक्रिय वेकेंसी',
  'Open Tickets': 'खुले टिकट्स',
  'Save Changes': 'बदलाव सेव करें',
  'Save All Changes': 'सभी बदलाव सेव करें',
  'Reset Defaults': 'डिफ़ॉल्ट रीसेट करें',
  'Cancel': 'रद्द करें',
  'Close': 'बंद करें',
  'Edit': 'संपादित करें',
  'Delete': 'हटाएं',
  'Publish': 'प्रकाशित करें',
  'Unpublish': 'अप्रकाशित करें',
  'Published': 'प्रकाशित',
  'Draft': 'ड्राफ्ट',
  'Active': 'सक्रिय',
  'Closed': 'बंद',
  'Status': 'स्थिति',
  'Actions': 'कार्रवाई',
  'Title': 'शीर्षक',
  'Subject': 'विषय',
  'Category': 'श्रेणी',
  'Price': 'कीमत',
  'Access / Price': 'एक्सेस / कीमत',
  'Downloads': 'डाउनलोड्स',
  'Header & Nav': 'हेडर और नेविगेशन',
  'Home Page': 'होम पेज',
  'About Us Page': 'हमारे बारे में पेज',
  'CS Notes Page & Tabs': 'सीएस नोट्स पेज और टैब्स',
  'Section Headers': 'सेक्शन हेडर',
  'Footer & Policies': 'फ़ुटर और नीतियाँ',
  'Administrator Access Only': 'केवल एडमिनिस्ट्रेटर एक्सेस',
  'Go to Admin Sign In': 'एडमिन साइन इन पर जाएं',

  // Footer
  'CS Notes Library': 'सीएस नोट्स लाइब्रेरी',
  'Projects & Career': 'प्रोजेक्ट्स और करियर',
  'Account Portals': 'अकाउंट पोर्टल्स',
  'Legal & Compliance': 'कानूनी और अनुपालन',
  'Privacy Policy': 'गोपनीयता नीति',
  'Terms of Service': 'सेवा की शर्तें',
  'Refund Policy': 'रिफंड नीति',
  'Browse All CS Notes →': 'सभी सीएस नोट्स देखें →',
  'DBMS & SQL Normalization': 'डीबीएमएस और एसक्यूएल नॉर्मलाइजेशन',
  'Operating Systems Notes': 'ऑपरेटिंग सिस्टम नोट्स',
  'Computer Networks & TCP/IP': 'कंप्यूटर नेटवर्क्स और TCP/IP',
};

// Build case-insensitive lookup map for fast matching
const LOWER_HI_MAP: Record<string, string> = {};
for (const [en, hi] of Object.entries(HI_DICTIONARY)) {
  LOWER_HI_MAP[en.toLowerCase()] = hi;
}

export function translateText(input: string, language: AppLanguage): string {
  if (language === 'en') return input;
  const trimmed = input.trim();
  if (!trimmed) return input;

  const exact = HI_DICTIONARY[trimmed] ?? LOWER_HI_MAP[trimmed.toLowerCase()];
  if (exact) {
    return input.replace(trimmed, exact);
  }

  // Handle patterns like "Browse All CS Notes →" or "Unlock ₹149"
  const unlockMatch = trimmed.match(/^Unlock\s+(₹[\d,]+)$/i);
  if (unlockMatch) {
    return input.replace(trimmed, `अनलॉक करें ${unlockMatch[1]}`);
  }
  const paidMatch = trimmed.match(/^(₹[\d,]+)\s+Paid$/i);
  if (paidMatch) {
    return input.replace(trimmed, `${paidMatch[1]} पेड`);
  }
  const guidesMatch = trimmed.match(/^(\d+)\s+guides?$/i);
  if (guidesMatch) {
    return input.replace(trimmed, `${guidesMatch[1]} गाइड्स`);
  }
  const pagesMatch = trimmed.match(/^(\d+)\s+pages?$/i);
  if (pagesMatch) {
    return input.replace(trimmed, `${pagesMatch[1]} पृष्ठ`);
  }

  return input;
}

const originalTextNodes = new WeakMap<Text, string>();
const originalPlaceholders = new WeakMap<HTMLElement, string>();

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'INPUT', 'SELECT', 'SVG', 'NOSCRIPT']);

function shouldSkipElement(el: Element | null): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (SKIP_TAGS.has(curr.tagName)) return true;
    if (curr.getAttribute('data-no-translate') === 'true') return true;
    curr = curr.parentElement;
  }
  return false;
}

export function applyDomLanguage(root: HTMLElement, language: AppLanguage): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const textNode = node as Text;
    if (shouldSkipElement(textNode.parentElement)) continue;

    if (!originalTextNodes.has(textNode)) {
      originalTextNodes.set(textNode, textNode.nodeValue || '');
    }

    const original = originalTextNodes.get(textNode) || '';
    if (language === 'en') {
      if (textNode.nodeValue !== original) {
        textNode.nodeValue = original;
      }
    } else {
      const translated = translateText(original, 'hi');
      if (translated !== original && textNode.nodeValue !== translated) {
        textNode.nodeValue = translated;
      }
    }
  }

  // Also translate search input placeholders cleanly
  const inputs = root.querySelectorAll<HTMLInputElement>('input[placeholder]');
  inputs.forEach((inp) => {
    if (inp.getAttribute('data-no-translate') === 'true') return;
    if (!originalPlaceholders.has(inp)) {
      originalPlaceholders.set(inp, inp.placeholder);
    }
    const orig = originalPlaceholders.get(inp) || '';
    if (language === 'en') {
      if (inp.placeholder !== orig) inp.placeholder = orig;
    } else {
      const hiPlaceholder = translatePlaceholder(orig);
      if (inp.placeholder !== hiPlaceholder) inp.placeholder = hiPlaceholder;
    }
  });
}

function translatePlaceholder(orig: string): string {
  const lower = orig.toLowerCase();
  if (lower.includes('search') && (lower.includes('python') || lower.includes('note') || lower.includes('dsa'))) {
    return 'पायथन, जैंगो, डीएसए, डीबीएमएस, रिएक्ट, नोट्स खोजें...';
  }
  if (lower.includes('search') && lower.includes('project')) {
    return 'प्रोजेक्ट, टेक स्टैक या विषय खोजें...';
  }
  if (lower.includes('search') && (lower.includes('job') || lower.includes('company') || lower.includes('role'))) {
    return 'जॉब, कंपनी, इंटर्नशिप या भूमिका खोजें...';
  }
  if (lower.includes('search') && lower.includes('question')) {
    return 'इंटरव्यू प्रश्न या विषय खोजें...';
  }
  return translateText(orig, 'hi');
}
