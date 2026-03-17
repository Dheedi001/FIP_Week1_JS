// 1. SCOPE, LET, & CONST
// Use 'const' for data that won't change. This is the "Advanced" standard.

const technologies = [
    { id: 1, name: "React", type: "Library", difficulty: 3 },
    { id: 2, name: "JavaScript", type: "Language", difficulty: 4 },
    { id: 3, name: "HTML/CSS", type: "Foundation", difficulty: 2 },
    { id: 4, name: "Node.js", type: "Runtime", difficulty: 5 }
];

// 2. ARROW FUNCTIONS
// Using arrow syntax for the main rendering logic.
const displayTech = (items) => {
    const listContainer = document.getElementById('techList');
    
    // Clear previous results
    listContainer.innerHTML = "";

    // 3. ARRAY METHODS: .map() and .forEach()
    // .map() transforms our objects into HTML strings.
    const htmlItems = items.map(tech => {
        return `<li><strong>${tech.name}</strong> - ${tech.type}</li>`;
    });

    // .forEach() injects the strings into the webpage.
    htmlItems.forEach(item => {
        listContainer.innerHTML += item;
    });

    // 4. ARRAY METHODS: .reduce()
    // Calculate total difficulty score of displayed items.
    const totalDifficulty = items.reduce((acc, tech) => acc + tech.difficulty, 0);
    console.log(`Total Difficulty Level of current list: ${totalDifficulty}`);
};

// 5. ARRAY METHODS: .filter()
// Logic for searching through the array.
const handleSearch = (event) => {
    const searchTerm = event.target.value.toLowerCase();
    
    const filteredResults = technologies.filter(tech => 
        tech.name.toLowerCase().includes(searchTerm)
    );
    
    // Re-render the UI with filtered data
    displayTech(filteredResults);
};

// INITIALIZATION & EVENT LISTENERS
document.getElementById('searchInput').addEventListener('input', handleSearch);

// Show the full list and the table in the console on start
console.table(technologies); // Showing study outcome through console
displayTech(technologies);