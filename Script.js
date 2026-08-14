const display = document.getElementById('display');
let currentInput = '0';
let shouldResetDisplay = false;

function updateDisplay() {
  display.value = currentInput;
}

function appendValue(value) {
  const isOperator = ['+', '-', '*', '/'].includes(value);

  if (shouldResetDisplay) {
    currentInput = isOperator ? currentInput : '';
    shouldResetDisplay = false;
  }

  if (currentInput === '0' && value !== '.' && !isOperator) {
    currentInput = value;
  } else if (isOperator && ['+', '-', '*', '/'].includes(currentInput.slice(-1))) {
    // replace the last operator instead of stacking two in a row
    currentInput = currentInput.slice(0, -1) + value;
  } else {
    currentInput += value;
  }

  updateDisplay();
}

function clearDisplay() {
  currentInput = '0';
  updateDisplay();
}

function deleteLast() {
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : '0';
  updateDisplay();
}

function calculateResult() {
  try {
    // only allow numbers and basic math operators for safety
    if (!/^[0-9+\-*/.\s]+$/.test(currentInput)) {
      throw new Error('Invalid input');
    }
    const result = Function('"use strict"; return (' + currentInput + ')')();
    currentInput = String(result);
    shouldResetDisplay = true;
    updateDisplay();
  } catch (error) {
    currentInput = 'Error';
    shouldResetDisplay = true;
    updateDisplay();
  }
}

// allow keyboard input too
document.addEventListener('keydown', (e) => {
  if (/[0-9]/.test(e.key)) appendValue(e.key);
  else if (['+', '-', '*', '/', '.'].includes(e.key)) appendValue(e.key);
  else if (e.key === 'Enter' || e.key === '=') calculateResult();
  else if (e.key === 'Backspace') deleteLast();
  else if (e.key === 'Escape') clearDisplay();
});
