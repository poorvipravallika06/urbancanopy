document.getElementById("landForm").addEventListener("submit", function(event){
  event.preventDefault();

  const name = document.getElementById("name").value;
  const location = document.getElementById("location").value;
  const size = document.getElementById("size").value;
  const ngo = document.getElementById("ngo").value;

  const landList = document.getElementById("landList");
  const listItem = document.createElement("li");
  listItem.textContent = `${name} has offered ${size} land at ${location} (Preferred NGO: ${ngo})`;
  landList.appendChild(listItem);

  alert("✅ Land details submitted successfully!");
  this.reset();
});
