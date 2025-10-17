// Door image URLs
let botDoorPath = 'https://content.codecademy.com/projects/chore-door/images/robot.svg';
let beachDoorPath = 'https://content.codecademy.com/projects/chore-door/images/beach.svg';
let spaceDoorPath = 'https://content.codecademy.com/projects/chore-door/images/space.svg';
let closedDoorPath = 'https://content.codecademy.com/projects/chore-door/images/closed_door.svg';

// Access the door image elements and start button from the DOM
let doorImage1 = document.getElementById('door1');
let doorImage2 = document.getElementById('door2');
let doorImage3 = document.getElementById('door3');
let startButton = document.getElementById('start');

// Game state variables
let numClosedDoors = 3;
let openDoor1;
let openDoor2;
let openDoor3;
let currentlyPlaying = true;

/**
 * Checks if a door has been clicked/opened already
 * @param {HTMLElement} door - door image element
 * @returns {boolean} true if door is still closed, false otherwise
 */
const isClicked = (door) => {
  return door.src.includes('closed_door.svg');


};

/**
 * Checks if the door contains the ChoreBot
 * @param {HTMLElement} door - door image element
 * @returns {boolean} true if door has the bot, false otherwise
 */
const isBot = (door) => {
  return door.src.includes('robot.svg');
};

/**
 * Handles game progression when a door is opened
 * @param {HTMLElement} door - door image element
 */
const playDoor = (door) => {
  numClosedDoors--;
  if (numClosedDoors === 0) {
    gameOver('win');
  } else if (isBot(door)) {
    gameOver('lose');
  }
};

/**
 * Ends the game and updates the start button message
 * @param {string} status - 'win' or 'lose'
 */
const gameOver = (status) => {
  if (status === 'win') {
    startButton.innerHTML = 'You win! Play again?';
  } else {
    startButton.innerHTML = 'Almost never happened! Play again?';
  }
  currentlyPlaying = false;
};

/**
 * Randomly assigns the ChoreBot behind one of the doors
 */
const randomChoreDoorGenerator = () => {
  const choreDoor = Math.floor(Math.random() * numClosedDoors);
  
  if (choreDoor === 0) {
    openDoor1 = botDoorPath;
    openDoor2 = beachDoorPath;
    openDoor3 = spaceDoorPath;
  } else if (choreDoor === 1) {
    openDoor1 = beachDoorPath;
    openDoor2 = botDoorPath;
    openDoor3 = spaceDoorPath;
  } else {
    openDoor1 = beachDoorPath;
    openDoor2 = spaceDoorPath;
    openDoor3 = botDoorPath;
  }
};

/**
 * Resets the game to the starting state
 */
const startRound = () => {
  doorImage1.src = closedDoorPath;
  doorImage2.src = closedDoorPath;
  doorImage3.src = closedDoorPath;
  numClosedDoors = 3;
  currentlyPlaying = true;
  startButton.innerHTML = 'Good luck!';
  randomChoreDoorGenerator();
};

// Door click event handlers
doorImage1.onclick = () => {
  if (currentlyPlaying && isClicked(doorImage1)) {
    doorImage1.src = openDoor1;
    playDoor(doorImage1);
  }
};

doorImage2.onclick = () => {
  if (currentlyPlaying && isClicked(doorImage2)) {
    doorImage2.src = openDoor2;
    playDoor(doorImage2);
  }
};

doorImage3.onclick = () => {
  if (currentlyPlaying && isClicked(doorImage3)) {
    doorImage3.src = openDoor3;
    playDoor(doorImage3);
  }
};

// Start button event handler - restarts game when not currently playing
startButton.onclick = () => {
  if (!currentlyPlaying) {
    startRound();
  }
};

// Initialize the first round when page loads
startRound();





















