const DATA = {
    jobs: [
        {
            id: 1,
            title: "Human Resource",
            company: "Google",
            location: "Mountain View, CA",
            type: "Full-time",
            salary: "$150k - $200k",
            logo: "G",
            tags: ["React", "TypeScript", "Tailwind"]
        },
        {
            id: 2,
            title: "Backend Engineer",
            company: "Amazon",
            location: "Seattle, WA",
            type: "Remote",
            salary: "$140k - $190k",
            logo: "A",
            tags: ["Java", "AWS", "Microservices"]
        },
        {
            id: 3,
            title: "Data Scientist",
            company: "Meta",
            location: "Menlo Park, CA",
            type: "Full-time",
            salary: "$160k - $210k",
            logo: "M",
            tags: ["Python", "PyTorch", "SQL"]
        },
        {
            id: 4,
            title: "Software Engineer intern",
            company: "Microsoft",
            location: "Redmond, WA",
            type: "Internship",
            salary: "$8k/month",
            logo: "MS",
            tags: ["C#", ".NET", "Azure"]
        },
        {
            id: 5,
            title: "Full Stack Developer",
            company: "Netflix",
            location: "Los Gatos, CA",
            type: "Full-time",
            salary: "$180k - $250k",
            logo: "N",
            tags: ["Node.js", "React", "GraphQL"]
        },
        {
            id: 6,
            title: "DevOps Engineer",
            company: "Apple",
            location: "Cupertino, CA",
            type: "Full-time",
            salary: "$160k - $220k",
            logo: "A",
            tags: ["Kubernetes", "Docker", "CI/CD"]
        }
    ],
    prepCategories: [
        {
            id: "aptitude",
            title: "Aptitude",
            description: "Master quantitative and logical reasoning.",
            topics: ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability", "Data Interpretation"]
        },
        {
            id: "dsa",
            title: "Data Structures & Algorithms",
            description: "Core algorithms and data structures for coding rounds.",
            topics: ["Arrays", "Linked Lists", "Trees", "Graphs", "DP"]
        },
        {
            id: "technical",
            title: "Technical Knowledge",
            description: "OS, DBMS, Networking, and Core Languages.",
            topics: ["Operating Systems", "DBMS", "Computer Networks", "System Design"]
        },
        {
            id: "hr",
            title: "HR Interview",
            description: "Behavioral questions and cultural fit preparation.",
            topics: ["Intro & Background", "Strengths & Weaknesses", "Behavioral Scenarios", "Company Research"]
        }
    ],
    companies: [
        {
            id: "google",
            name: "Google",
            rounds: 5,
            process: "Online Test -> 3-4 Technical Rounds -> HR/Googliness Round",
            syllabus: "DSA, System Design, Coding speed",
            eligibility: "7.0+ CGPA, No active backlogs"
        },
        {
            id: "amazon",
            name: "Amazon",
            rounds: 4,
            process: "OA -> 2 Technical Rounds -> Bar Raiser Round",
            syllabus: "DSA, Leadership Principles, Core subjects",
            eligibility: "6.5+ CGPA"
        },
        {
            id: "microsoft",
            name: "Microsoft",
            rounds: 4,
            process: "Online OA -> 3 Rounds of Technical Interviews",
            syllabus: "Data Structures, Algorithms, OS, OOPS",
            eligibility: "7.5+ CGPA"
        },
        {
            id: "netflix",
            name: "Netflix",
            rounds: 4,
            process: "Recruiter Call -> Technical Screen -> Onsite (Cultural Fit Focus)",
            syllabus: "System Design, Microservices, React Performance",
            eligibility: "Relevant Industrial Experience"
        },
        {
            id: "tcs",
            name: "TCS",
            rounds: 3,
            process: "NQT Exam -> Technical Interview -> HR Round",
            syllabus: "Aptitude, Basic Coding, Core Engineering",
            eligibility: "60% aggregate in X, XII & Grad"
        }
    ],
    dsaSheet: [
        { id: 1, topic: "Arrays", question: "Two Sum", difficulty: "Easy", link: "#" },
        { id: 2, topic: "Arrays", question: "Best Time to Buy and Sell Stock", difficulty: "Easy", link: "#" },
        { id: 3, topic: "Strings", question: "Valid Anagram", difficulty: "Easy", link: "#" },
        { id: 4, topic: "Strings", question: "Longest Substring Without Repeating Characters", difficulty: "Medium", link: "#" },
        { id: 5, topic: "Linked List", question: "Reverse a Linked List", difficulty: "Easy", link: "#" },
        { id: 6, topic: "Linked List", question: "Detect Loop in Linked List", difficulty: "Medium", link: "#" },
        { id: 7, topic: "Trees", question: "Maximum Depth of Binary Tree", difficulty: "Easy", link: "#" },
        { id: 8, topic: "Trees", question: "Validate Binary Search Tree", difficulty: "Medium", link: "#" },
        { id: 9, topic: "DP", question: "Climbing Stairs", difficulty: "Easy", link: "#" },
        { id: 10, topic: "DP", question: "Longest Increasing Subsequence", difficulty: "Hard", link: "#" },
        { id: 11, topic: "Graphs", question: "Course Schedule", difficulty: "Medium", link: "#" },
        { id: 12, topic: "Graphs", question: "Number of Islands", difficulty: "Medium", link: "#" },
        { id: 13, topic: "Arrays", question: "Container With Most Water", difficulty: "Medium", link: "#" },
        { id: 14, topic: "DP", question: "Coin Change", difficulty: "Medium", link: "#" }
    ]
};
