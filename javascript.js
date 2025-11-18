"use strict;"
const etchContainer = document.querySelector(".etch-container");
const sizeSelector = document.querySelector(".grid-size-selector");
const resetButton = document.querySelector(".reset-button");

const colorPickerButton = document.querySelector(".colorchooser-input"); // the invisible input button
const colorPickerDisplay = document.querySelector(".solid");
const rainbowButton = document.querySelector(".rainbowmode");
const eraserButton = document.querySelector(".eraser");

const DEFAULT_SIZE = 16;
const DEFAULT_MODE = "solid";
const DEFAULT_COLOR = "#000000";

let size, mode, color;

// setup defaults
setSize(DEFAULT_SIZE); // also creates the grid
setColor(DEFAULT_COLOR); // also sets mode

sizeSelector.value = size;
colorPickerButton.value = color;

let paintingEnabled = false; // true when mouse is down, false otherwise

sizeSelector.addEventListener("input", (event) => {
  event.target.reportValidity();
  event.target.reportValidity();
  if (!event.target.validity.valid) return; // don't let the user spawn two million event listeners. it's already bad enough I'm using two per cell.
  setSize(event.target.value);  
})

colorPickerDisplay.addEventListener("click", () => {
  colorPickerButton.focus();
  colorPickerButton.click();
})

colorPickerButton.addEventListener("input", (event) =>
{
  setColor(event.target.value)
})

rainbowButton.addEventListener("click", (event) => {
  resetSelection(event.target);
  mode = "rainbow";
})

eraserButton.addEventListener("click", (event) =>
{
  resetSelection(event.target);
  mode = "eraser";
})

resetButton.addEventListener("click", () => {
  createGrid(size);
})

window.addEventListener("mouseup", () =>
{
  paintingEnabled = false;
})

window.addEventListener("mousedown", () => {
    paintingEnabled = true;
})

function setSize(newSize)
{
  size = newSize;
  createGrid(size);
}

function setColor(newColor)
{
  color = newColor;
  mode = "solid";
  resetSelection(colorPickerDisplay)
  document.documentElement.style.setProperty("--cell-color", color);
}

function randomColor()
{
  let random = Math.floor(Math.random() * 0xFFFFFF);
  let randomString = random.toString(16);
  return `#${randomString}`;
}

function resetSelection(element)
{
  colorPickerDisplay.classList.remove("selected");
  rainbowButton.classList.remove("selected");
  eraserButton.classList.remove("selected");

  element.classList.add("selected");
}

function createGrid(size)
{
  elementSizePercentage = 100/size;
  document.documentElement.style.setProperty("--cell-size", `${elementSizePercentage}%`)
  // destroy old grid
  destroyGrid(etchContainer);
  for (let x = 0; x < size**2; x++)
  {
    let cell = document.createElement("div");
    cell.classList += "cell";
    cell.addEventListener("mouseenter", paintCell);
    cell.addEventListener("mousedown", paintCell)
    etchContainer.appendChild(cell);
  }
}

function destroyGrid()
{
  while (etchContainer.firstChild)
  {
    etchContainer.firstChild.removeEventListener("hover", paintCell);
    etchContainer.firstChild.removeEventListener("mousedown", paintCell);
    etchContainer.removeChild(etchContainer.firstChild);
  }
}

function paintCell(event)
{
  if (!paintingEnabled && event.type === "mouseenter") return;
  if (mode === "solid")
  {
      event.target.style.backgroundColor = color;
  }
  if (mode === "rainbow")
  {
    event.target.style.backgroundColor = randomColor();
  }
  if (mode === "eraser")
  {
    event.target.style.removeProperty('background-color');
  }
}