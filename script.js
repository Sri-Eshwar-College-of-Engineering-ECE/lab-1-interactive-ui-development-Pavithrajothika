const container = document.getElementById("data-container");

// Fetch API (Promise)
fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())   // Promise
  .then(data => displayData(data))     // Async handling
  .catch(error => console.log(error));

function displayData(data) {
  data.slice(0, 9).forEach(item => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.body}</p>
    `;

    container.appendChild(card);
  });
}