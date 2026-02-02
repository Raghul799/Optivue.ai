/**
 * App.tsx
 * 
 * MAIN APPLICATION ENTRY POINT
 * 
 * FLOW:
 * 1. Welcome page shows first
 * 2. Click "Next" → Story mode with 4 cards showing page screenshots
 * 3. Click card → Opens the real interactive page
 * 4. Complete all 4 cards → Return to Welcome page
 * 
 * The entire app is wrapped in StoryExperience which manages:
 * - View mode switching (welcome → story-cards → page-view)
 * - Card completion tracking
 * - Navigation between views
 */

import { StoryExperience } from './components/story';

function App() {
  return <StoryExperience />;
}

export default App;

