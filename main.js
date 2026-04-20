class LottoDisplay extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.numbers = [];
    }

    connectedCallback() {
        this.render();
    }

    static get observedAttributes() {
        return ['numbers'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'numbers') {
            this.numbers = JSON.parse(newValue);
            this.render();
        }
    }

    render() {
        const numberColors = [
            '#fbc400',
            '#69c8f2',
            '#ff7272',
            '#aaa',
            '#b0d840',
        ];

        this.shadowRoot.innerHTML = `
            <style>
                .lotto-numbers {
                    display: flex;
                    justify-content: center;
                    gap: 10px;
                    flex-wrap: wrap;
                }
                .lotto-number {
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: white;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
                    transition: transform 0.3s ease;
                }
                .lotto-number:hover {
                    transform: scale(1.1);
                }
            </style>
            <div class="lotto-numbers">
                ${this.numbers.map((num, index) => {
                    let color;
                    if (num <= 10) color = numberColors[0];
                    else if (num <= 20) color = numberColors[1];
                    else if (num <= 30) color = numberColors[2];
                    else if (num <= 40) color = numberColors[3];
                    else color = numberColors[4];

                    return `<div class="lotto-number" style="background-color: ${color}">${num}</div>`;
                 }).join('')}
            </div>
        `;
    }
}

customElements.define('lotto-display', LottoDisplay);

const generateBtn = document.getElementById('generate-btn');
const lottoDisplay = document.querySelector('lotto-display');
const historyContainer = document.getElementById('history');

let history = [];

function generateNumbers() {
    const newNumbers = new Set();
    while (newNumbers.size < 6) {
        const randomNum = Math.floor(Math.random() * 45) + 1;
        newNumbers.add(randomNum);
    }
    const sortedNumbers = Array.from(newNumbers).sort((a, b) => a - b);
    
    lottoDisplay.setAttribute('numbers', JSON.stringify(sortedNumbers));

    addToHistory(sortedNumbers);
}

function addToHistory(numbers) {
    if(history.length >= 5) {
        history.pop();
    }
    history.unshift(numbers);
    renderHistory();
}

function renderHistory() {
    historyContainer.innerHTML = history
        .map(numbers => `<div class="history-item">${numbers.join(', ')}</div>`)
        .join('');
}

generateBtn.addEventListener('click', generateNumbers);

// Initial generation
generateNumbers();
