export interface Character {
  name: string;
  age: string;
  physicalDescription: string;
  clothing: string;
  personalityTraits: string[];
  emotionalExpressions: string[];
  colorPalette: string[];
}

export interface Scene {
  sceneNumber: number;
  backgroundDescription: string;
  characterPositionAndExpression: string;
  cameraFraming: string;
  animationMovement: string;
  durationSeconds: number;
  narration: string;
}

export interface Episode {
  title: string;
  description: {
    summary: string;
    overview: string;
    moral: string;
    ageRange: string;
    hashtags: string[];
  };
  script: {
    hook: string;
    setup: string;
    conflict: string;
    turningPoint: string;
    resolution: string;
    moral: string;
  };
  storyboard: Scene[];
  characterDesignSheet: Character[];
  thumbnailConcept: {
    mainCharacterEmotion: string;
    backgroundConcept: string;
    textOverlay: string;
    visualFocalPoint: string;
  };
  soundDesignPlan: {
    backgroundMusicMood: string;
    soundEffects: string[];
    audioNormalization: string;
  };
}
