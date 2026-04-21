document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#home form"); // More specific selector
  form.addEventListener("submit", handleSearch);

  const clearButton = document.getElementById("clear-button");
  clearButton.addEventListener("click", clearResult);
})

function searchword(Definition, partOfSpeech, example, synonyms) {
  return {
    Definition,
    partOfSpeech,
    example,  
    synonyms
  };
}

function handleSearch(event) {
  event.preventDefault(); // prevent form submission refresh  
  const input = document.getElementById("search-input").value.trim().toLowerCase();
  if (!input) {
    alert("Please enter a word to search.");
    return;
  }
  fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${input}`)
    .then(response => response.json())
    .then(data => {
      if (data.title === "No Definitions Found") {
        alert("No definitions found for the entered word.");
        return;
      }
      const wordData = data[0]; // API returns an array
      const definition = wordData.meanings[0].definitions[0].definition || "N/A";
      const partOfSpeech = wordData.meanings[0].partOfSpeech || "N/A";
      const example = wordData.meanings[0].definitions[0].example || "N/A";
      const synonyms = (wordData.meanings[0].definitions[0].synonyms || []).join(", ") || "N/A";
      const result = searchword(definition, partOfSpeech, example, synonyms);
      renderResult(result);
    }
    )
    .catch(error => {
      console.error('Error fetching data:', error);
      alert("An error occurred while fetching the word data. Please try again.");
    });
}


function saveResult(result) {
  // Implementation for saving result
  localStorage.setItem("lastResult", JSON.stringify(result));
}

function loadResult() {
  // Implementation for loading result
  const storedResult = localStorage.getItem("lastResult");
  if (storedResult) {
    return JSON.parse(storedResult);
  }
  return null;
} 

function BuildresultTable(result) {
  document.getElementById("defination").textContent = result.Definition;
  document.getElementById("synonym").textContent = result.synonyms;
  document.getElementById("part-of-speech").textContent = result.partOfSpeech;
  document.getElementById("example").textContent = result.example;
}

function renderResult(result) {
  BuildresultTable(result);
  saveResult(result);
}

function clearResult() {
  document.getElementById("defination").textContent = "";
  document.getElementById("synonym").textContent = "";
  document.getElementById("part-of-speech").textContent = "";
  document.getElementById("example").textContent = "";
  localStorage.removeItem("lastResult");
}




