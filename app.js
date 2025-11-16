// Main Application Logic
class FlashcardApp {
    constructor() {
        this.currentMode = null; // 'vocabulary' or 'grammar'
        this.currentUnit = null;
        this.currentCircleType = null;
        this.currentCards = [];
        this.currentCardIndex = 0;
        this.isFlipped = false;
        this.shuffled = false;
        
        this.init();
    }
    
    init() {
        initializeProgress();
        this.bindEvents();
        this.showModeSelection();
    }
    
    bindEvents() {
        // Navigation between vocabulary and grammar
        document.getElementById('vocabulary-nav-btn').addEventListener('click', () => {
            this.selectMode('vocabulary');
            this.updateNavButtons('vocabulary');
        });
        
        document.getElementById('grammar-nav-btn').addEventListener('click', () => {
            this.selectMode('grammar');
            this.updateNavButtons('grammar');
        });

        // Mode selection events
        document.getElementById('vocabulary-mode-btn').addEventListener('click', () => {
            this.selectMode('vocabulary');
            this.updateNavButtons('vocabulary');
        });
        
        document.getElementById('grammar-mode-btn').addEventListener('click', () => {
            this.selectMode('grammar');
            this.updateNavButtons('grammar');
        });
        
        document.getElementById('back-to-mode').addEventListener('click', () => {
            this.showModeSelection();
        });
        
        // Unit menu events
        document.getElementById('reset-progress-btn').addEventListener('click', () => {
            this.showResetModal();
        });
        
        // Flashcard screen events
        document.getElementById('back-to-units').addEventListener('click', () => {
            this.showUnitMenu();
        });
        
        document.getElementById('shuffle-btn').addEventListener('click', () => {
            this.shuffleCards();
        });
        
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.restartSession();
        });
        
        document.getElementById('flashcard').addEventListener('click', () => {
            this.flipCard();
        });
        
        document.getElementById('next-btn').addEventListener('click', () => {
            this.nextCard();
        });
        
        document.getElementById('complete-session-btn').addEventListener('click', () => {
            this.completeSession();
        });
        
        // Modal events
        document.getElementById('confirm-reset').addEventListener('click', () => {
            this.resetProgress();
        });
        
        document.getElementById('cancel-reset').addEventListener('click', () => {
            this.hideResetModal();
        });
    }
    
    updateNavButtons(activeMode) {
        const vocabBtn = document.getElementById('vocabulary-nav-btn');
        const grammarBtn = document.getElementById('grammar-nav-btn');
        
        if (activeMode === 'vocabulary') {
            vocabBtn.classList.add('active');
            grammarBtn.classList.remove('active');
            document.body.classList.remove('grammar-mode');
        } else {
            vocabBtn.classList.remove('active');
            grammarBtn.classList.add('active');
            document.body.classList.add('grammar-mode');
        }
    }
    
    selectMode(mode) {
        this.currentMode = mode;
        document.getElementById('mode-title').textContent = mode === 'vocabulary' ? 'Vocabulary' : 'Grammar';
        this.renderUnits();
        this.showUnitMenu();
    }
    
    renderUnits() {
        const container = document.getElementById('units-container');
        container.innerHTML = '';
        
        const data = this.currentMode === 'vocabulary' ? flashcardData : grammarData;
        
        for (let unit = 1; unit <= 12; unit++) {
            const unitData = data[unit];
            if (!unitData) continue;
            
            const unitDiv = document.createElement('div');
            unitDiv.className = 'unit';
            
            const unitTitle = document.createElement('h3');
            unitTitle.textContent = `Unit ${unit}`;
            unitDiv.appendChild(unitTitle);
            
            const circlesContainer = document.createElement('div');
            circlesContainer.className = 'circles-container';
            
            if (this.currentMode === 'vocabulary') {
                // Create circles for each available type in this unit
                Object.keys(unitData).forEach(circleType => {
                    const circle = this.createCircle(unit, circleType);
                    circlesContainer.appendChild(circle);
                });
            } else {
                // Grammar mode: create circles for part1 and part2
                if (unitData.part1) {
                    const circle = this.createGrammarCircle(unit, 'part1', unitData.part1.title);
                    circlesContainer.appendChild(circle);
                }
                if (unitData.part2) {
                    const circle = this.createGrammarCircle(unit, 'part2', unitData.part2.title);
                    circlesContainer.appendChild(circle);
                }
            }
            
            unitDiv.appendChild(circlesContainer);
            container.appendChild(unitDiv);
        }
    }
    
    createCircle(unit, circleType) {
        const circle = document.createElement('div');
        circle.className = 'circle';
        circle.setAttribute('data-type', circleType.includes('grammar') ? 'grammar' : 'vocabulary');
        
        const completionCount = getCompletionCount(unit, circleType);
        
        const label = document.createElement('div');
        label.className = 'circle-label';
        label.textContent = circleTypes[circleType] || circleType;
        
        const progressDiv = document.createElement('div');
        progressDiv.className = 'circle-progress';
        progressDiv.textContent = `${completionCount}x`;
        
        circle.appendChild(label);
        circle.appendChild(progressDiv);
        
        circle.addEventListener('click', () => {
            this.startFlashcards(unit, circleType);
        });
        
        return circle;
    }
    
    createGrammarCircle(unit, part, title) {
        const circle = document.createElement('div');
        circle.className = 'circle';
        circle.setAttribute('data-type', 'grammar');
        
        const completionCount = getCompletionCount(unit, part);
        
        const label = document.createElement('div');
        label.className = 'circle-label';
        label.textContent = title;
        
        const progressDiv = document.createElement('div');
        progressDiv.className = 'circle-progress';
        progressDiv.textContent = `${completionCount}x`;
        
        circle.appendChild(label);
        circle.appendChild(progressDiv);
        
        circle.addEventListener('click', () => {
            this.startGrammarCards(unit, part);
        });
        
        return circle;
    }
    
    
    startFlashcards(unit, circleType) {
        this.currentUnit = unit;
        this.currentCircleType = circleType;
        this.currentCards = [...flashcardData[unit][circleType]];
        this.currentCardIndex = 0;
        this.isFlipped = false;
        this.shuffled = false;
        
        document.getElementById('current-topic').textContent = circleTypes[circleType];
        this.showFlashcardScreen();
        this.displayCard();
    }
    
    startGrammarCards(unit, part) {
        this.currentUnit = unit;
        this.currentCircleType = part;
        const grammarPart = grammarData[unit][part];
        this.currentCards = grammarPart.content;
        this.currentCardIndex = 0;
        this.isFlipped = false;
        this.shuffled = false;
        
        document.getElementById('current-topic').textContent = grammarPart.title;
        this.showFlashcardScreen();
        this.displayGrammarCard();
    }
    
    displayCard() {
        if (this.currentMode === 'grammar') {
            this.displayGrammarCard();
            return;
        }
        
        if (this.currentCardIndex >= this.currentCards.length) {
            this.showCompleteButton();
            return;
        }
        
        const card = this.currentCards[this.currentCardIndex];
        const flashcard = document.getElementById('flashcard');
        const frontContent = document.getElementById('front-content');
        const backContent = document.getElementById('back-content');
        const flashcardFront = flashcard.querySelector('.flashcard-front');
        const flashcardBack = flashcard.querySelector('.flashcard-back');
        
        // Disable animation temporarily on both sides
        flashcardFront.style.transition = 'none';
        flashcardBack.style.transition = 'none';
        
        // Reset flip state
        flashcard.classList.remove('flipped');
        this.isFlipped = false;
        
        // Hide next button initially
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('complete-session-btn').style.display = 'none';
        
        // Re-enable animation after reset
        setTimeout(() => {
            flashcardFront.style.transition = '';
            flashcardBack.style.transition = '';
        }, 50);
        
        // Display front content based on card type
        frontContent.innerHTML = `<div class="word">${card.word}</div>`;
        
        // Display back content based on card type
        if (this.currentCircleType === 'word_formation') {
            backContent.innerHTML = `
                <div class="word">${card.word}</div>
                <div class="derivatives">
                    <h4>Derivatives:</h4>
                    ${card.derivatives.map(derivative => 
                        `<div class="derivative-item">${derivative}</div>`
                    ).join('')}
                </div>
            `;
        } else if (this.currentCircleType === 'word_patterns') {
            backContent.innerHTML = `
                <div class="word">${card.word}</div>
                <div class="example-sentence">${card.example}</div>
                <div class="translation">${card.translation}</div>
            `;
        } else {
            // Regular vocabulary, phrasal verbs, collocations, idioms
            backContent.innerHTML = `
                <div class="word">${card.word}</div>
                <div class="meaning">${card.meaning}</div>
                <div class="translation">${card.translation}</div>
            `;
        }
        
        // Update counter
        document.getElementById('card-counter').textContent = 
            `${this.currentCardIndex + 1} / ${this.currentCards.length}`;
    }
    
    displayGrammarCard() {
        if (this.currentCardIndex >= this.currentCards.length) {
            this.showCompleteButton();
            return;
        }
        
        const card = this.currentCards[this.currentCardIndex];
        const flashcard = document.getElementById('flashcard');
        const frontContent = document.getElementById('front-content');
        const backContent = document.getElementById('back-content');
        const flashcardFront = flashcard.querySelector('.flashcard-front');
        const flashcardBack = flashcard.querySelector('.flashcard-back');
        
        // Disable animation temporarily
        flashcardFront.style.transition = 'none';
        flashcardBack.style.transition = 'none';
        
        // Reset flip state
        flashcard.classList.remove('flipped');
        this.isFlipped = false;
        
        // Hide next button initially
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('complete-session-btn').style.display = 'none';
        
        // Re-enable animation after reset
        setTimeout(() => {
            flashcardFront.style.transition = '';
            flashcardBack.style.transition = '';
        }, 50);
        
        // Display front: topic
        frontContent.innerHTML = `<div class="grammar-topic">${card.topic || 'Grammar Point'}</div>`;
        
        // Display back: explanation and examples
        const examplesHTML = card.examples && card.examples.length > 0 
            ? `<div class="grammar-examples">
                <h4>Examples:</h4>
                ${card.examples.map(ex => `<div class="example-item">• ${ex}</div>`).join('')}
               </div>`
            : '';
        
        backContent.innerHTML = `
            <div class="grammar-topic">${card.topic || 'Grammar Point'}</div>
            ${card.explanation ? `<div class="grammar-explanation">${card.explanation}</div>` : ''}
            ${examplesHTML}
        `;
        
        // Update counter
        document.getElementById('card-counter').textContent = 
            `${this.currentCardIndex + 1} / ${this.currentCards.length}`;
    }
    
    flipCard() {
        const flashcard = document.getElementById('flashcard');
        
        if (this.isFlipped) {
            // Flip back to front
            flashcard.classList.remove('flipped');
            this.isFlipped = false;
            // Hide buttons when flipping back
            document.getElementById('next-btn').style.display = 'none';
            document.getElementById('complete-session-btn').style.display = 'none';
        } else {
            // Flip to back
            flashcard.classList.add('flipped');
            this.isFlipped = true;
            
            // Show next button after flip
            setTimeout(() => {
                if (this.currentCardIndex < this.currentCards.length - 1) {
                    document.getElementById('next-btn').style.display = 'block';
                } else {
                    document.getElementById('complete-session-btn').style.display = 'block';
                }
            }, 300);
        }
    }
    
    nextCard() {
        if (!this.isFlipped) return;
        
        this.currentCardIndex++;
        this.displayCard();
    }
    
    shuffleCards() {
        // Fisher-Yates shuffle
        for (let i = this.currentCards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.currentCards[i], this.currentCards[j]] = [this.currentCards[j], this.currentCards[i]];
        }
        
        this.currentCardIndex = 0;
        this.shuffled = true;
        this.displayCard();
    }
    
    restartSession() {
        if (this.currentMode === 'vocabulary') {
            this.currentCards = [...flashcardData[this.currentUnit][this.currentCircleType]];
        } else {
            this.currentCards = grammarData[this.currentUnit][this.currentCircleType].content;
        }
        this.currentCardIndex = 0;
        this.shuffled = false;
        this.displayCard();
    }
    
    completeSession() {
        // Increment completion count
        if (!userProgress[this.currentUnit]) {
            userProgress[this.currentUnit] = {};
        }
        if (!userProgress[this.currentUnit][this.currentCircleType]) {
            userProgress[this.currentUnit][this.currentCircleType] = { completions: 0 };
        }
        
        userProgress[this.currentUnit][this.currentCircleType].completions++;
        
        saveProgress();
        this.showUnitMenu(); // Go back to unit selection
        this.renderUnits(); // Refresh the display
    }
    
    
    showCompleteButton() {
        document.getElementById('next-btn').style.display = 'none';
        document.getElementById('complete-session-btn').style.display = 'block';
    }
    
    showModeSelection() {
        document.getElementById('mode-selection').classList.add('active');
        document.getElementById('unit-menu').classList.remove('active');
        document.getElementById('flashcard-screen').classList.remove('active');
    }
    
    showUnitMenu() {
        document.getElementById('mode-selection').classList.remove('active');
        document.getElementById('unit-menu').classList.add('active');
        document.getElementById('flashcard-screen').classList.remove('active');
    }
    
    showFlashcardScreen() {
        document.getElementById('mode-selection').classList.remove('active');
        document.getElementById('unit-menu').classList.remove('active');
        document.getElementById('flashcard-screen').classList.add('active');
    }
    
    showResetModal() {
        document.getElementById('reset-modal').classList.add('active');
    }
    
    hideResetModal() {
        document.getElementById('reset-modal').classList.remove('active');
    }
    
    resetProgress() {
        localStorage.removeItem('flashcardProgress');
        userProgress = {};
        initializeProgress();
        this.renderUnits();
        this.hideResetModal();
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FlashcardApp();
});
