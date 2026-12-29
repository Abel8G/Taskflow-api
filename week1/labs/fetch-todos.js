
const response = await fetch(
    'https://jsonplaceholder.typicode.com/todos'
);

if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
}

const todos = await response.json();

console.log('Fetched todos:');
console.log(todos);
