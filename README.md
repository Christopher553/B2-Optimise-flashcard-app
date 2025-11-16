# English Learning Flashcards App

A comprehensive flashcard application for learning English vocabulary, phrasal verbs, collocations, word formation, word patterns, and idioms across 12 units.

## Features

- **12 Learning Units** with progressive difficulty
- **6 Circle Types** per unit (not all units have all types):
  - **Topic Vocabulary** - Nouns, verbs, adjectives with meanings and Bulgarian translations
  - **Phrasal Verbs** - Multi-word verbs with meanings and translations
  - **Collocations** - Common word combinations with meanings and translations
  - **Word Formation** - Base words with their derivatives (nouns, verbs, adjectives, adverbs)
  - **Word Patterns** - Grammar patterns with example sentences and translations
  - **Idioms** - Idiomatic expressions with meanings and translations

- **Progress Tracking**: Complete each circle 5 times to reach 100% (20% per completion)
- **Unlock System**: Must complete previous circles to 100% before unlocking next ones
- **Flashcard Features**:
  - Click to flip cards with smooth 3D animations
  - Shuffle cards option for randomized learning
  - Restart from beginning option
  - Progress counter showing current card position
  - Back to menu button

- **Modern UI** with gradient backgrounds and responsive design
- **Local Storage** to automatically save progress
- **Reset Progress** with confirmation dialog to start fresh

## Unit Content Overview

- **Unit 1**: Entertainment/TV vocabulary, phrasal verbs, collocations, word formation
- **Unit 2**: Education vocabulary, phrasal verbs, word formation, word patterns
- **Unit 3**: Technology/Science vocabulary, phrasal verbs, collocations, word formation
- **Unit 4**: Crime/Justice vocabulary, phrasal verbs, collocations, word formation
- **Unit 5**: Sports vocabulary, phrasal verbs, word formation, word patterns
- **Unit 6**: Employment/Work vocabulary, phrasal verbs, collocations, word formation
- **Unit 7**: Arts vocabulary, phrasal verbs, collocations
- **Unit 8**: General vocabulary, phrasal verbs, word patterns
- **Unit 9**: Communication vocabulary, phrasal verbs
- **Unit 10**: Business/Finance vocabulary, phrasal verbs, collocations
- **Unit 11**: Travel vocabulary, phrasal verbs
- **Unit 12**: General vocabulary, phrasal verbs, idioms

## Setup

1. Open `index.html` in a web browser (Chrome, Firefox, Safari, Edge)
2. No installation or server required - runs entirely in the browser
3. Start with Unit 1 - Topic Vocabulary (unlocked by default)
4. Complete circles 5 times each to unlock the next circle/unit

## How to Use

### Main Menu
- View all 12 units with their circles
- Each circle shows completion percentage (0%, 20%, 40%, 60%, 80%, 100%)
- Locked circles appear dimmed and cannot be clicked
- Click **Reset Progress** button to clear all progress (with confirmation)

### Flashcard Session
1. **Click a Circle**: Start flashcard session (if unlocked)
2. **Click Card Front**: Shows the word/phrase to learn
3. **Click to Flip**: Reveals meaning, translation, or derivatives
4. **Next Button**: Appears after flipping, moves to next card
5. **Complete Session**: Button appears on last card, adds 20% progress
6. **Shuffle**: Randomize card order during session
7. **Start from Beginning**: Reset to first card in current session
8. **Back to Menu**: Return to main menu without completing session

### Progress System
- Each circle requires 5 completions to reach 100%
- Must complete previous circle to 100% before next unlocks
- Must complete all circles in a unit before next unit unlocks
- Progress is automatically saved to browser localStorage

## File Structure

```
flashcard-app/
├── index.html      - Main application structure and HTML
├── styles.css      - Modern UI styling with animations
├── data.js         - Complete flashcard data for all 12 units
├── app.js          - Main application logic and functionality
└── README.md       - This documentation file
```

## Technical Details

- **Pure JavaScript** - No frameworks required
- **CSS3 Animations** - Smooth 3D card flip effects
- **LocalStorage API** - Persistent progress tracking
- **Responsive Design** - Works on desktop, tablet, and mobile

## Browser Compatibility

Works in all modern browsers with JavaScript enabled:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Tips for Learning

1. Complete each circle multiple times to reinforce learning
2. Use the shuffle feature to test your knowledge randomly
3. Focus on one unit at a time before moving to the next
4. Review word formations to understand word families
5. Pay attention to word patterns for grammar usage
6. Practice idioms and collocations for natural English
