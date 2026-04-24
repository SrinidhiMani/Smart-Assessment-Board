const subjects = {
  DSA: {
    en: "Data Structures and Algorithms covers arrays, linked lists, trees, graphs, sorting, searching, recursion, dynamic programming, and complexity analysis.",
    hi: "Data Structures and Algorithms mein arrays, linked lists, trees, graphs, sorting, searching, recursion, dynamic programming aur complexity analysis shamil hote hain.",
  },
  DBMS: {
    en: "DBMS covers relational models, SQL, indexing, normalization, transactions, concurrency, and recovery concepts.",
    hi: "DBMS mein relational model, SQL, indexing, normalization, transactions, concurrency aur recovery concepts shamil hain.",
  },
  Networks: {
    en: "Computer Networks covers OSI/TCP-IP layers, routing, switching, transport protocols, congestion control, and network security.",
    hi: "Computer Networks mein OSI/TCP-IP layers, routing, switching, transport protocols, congestion control aur network security shamil hai.",
  },
};

async function translateText(text, target = "en") {
  if (target === "en") return text;
  return `[${target}] ${text}`;
}

function getSubjectSummary(subject, language = "en") {
  const entry = subjects[subject];
  if (!entry) {
    return "Syllabus summary unavailable for this subject.";
  }
  return entry[language] || entry.en;
}

module.exports = {
  translateText,
  getSubjectSummary,
};

