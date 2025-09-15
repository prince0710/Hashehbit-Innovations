function createDiv(width, height, text) {
    const div = document.createElement("div");
  
    div.style.width = width + "px";
    div.style.height = height + "px";
    div.style.borderRadius = "12px";
    div.style.border = "1px solid #ccc";
    div.style.background = "#f9f9f9";
    div.style.margin = "10px";
    div.style.display = "inline-flex";
    div.style.justifyContent = "center";
    div.style.alignItems = "center";
    div.style.fontFamily = "Arial, sans-serif";
    div.style.fontWeight = "bold";
    div.style.color = "#333";
  
    div.textContent = text;
    document.getElementById("container").appendChild(div);
  }
  
  window.createDiv = createDiv;
  