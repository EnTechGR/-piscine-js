/**
 * Global array to keep track of the bricks in the tower.
 * This is used to easily access and manipulate bricks.
 */
const bricks = [];

/**
 * Builds a brick tower with the specified number of bricks.
 * Each brick is added to the page at a 100ms interval.
 * Bricks in the middle column are marked as 'foundation'.
 * @param {number} amount - The total number of bricks to build.
 */
function build(amount) {
  const body = document.querySelector('body');
  let brickCount = 0;

  /**
   * Interval function to add bricks one by one.
   */
  const intervalId = setInterval(() => {
    if (brickCount < amount) {
      brickCount++;
      const brick = document.createElement('div');
      brick.id = `brick-${brickCount}`;
      brick.textContent = `Brick ${brickCount}`; // Add text content for visibility

      // Determine if the brick is in the middle column (foundation)
      // Since it's a 3-column tower, bricks with IDs (mod 3) of 2 will be in the middle column.
      // For example, brick-2, brick-5, brick-8, etc.
      if (brickCount % 3 === 2) {
        brick.dataset.foundation = 'true';
      }

      body.append(brick);
      bricks.push(brick); // Add the brick to our global array for easy access
    } else {
      clearInterval(intervalId); // Stop the interval once all bricks are built
    }
  }, 100); // 100ms interval for adding each brick
}

/**
 * Repairs bricks based on their IDs.
 * Sets the 'repaired' custom attribute to 'in progress' for foundation bricks
 * and 'true' for other bricks.
 * @param {...string} ids - A variable number of brick IDs to repair.
 */
function repair(...ids) {
  ids.forEach(id => {
    const brick = document.getElementById(id);
    if (brick) {
      if (brick.dataset.foundation === 'true') {
        brick.dataset.repaired = 'in progress';
      } else {
        brick.dataset.repaired = 'true';
      }
    } else {
      console.warn(`Brick with ID ${id} not found.`);
    }
  });
}

/**
 * Destroys the last brick in the tower.
 * Removes the last added brick from the DOM and the `bricks` array.
 */
function destroy() {
  if (bricks.length > 0) {
    const lastBrick = bricks.pop(); // Get and remove the last brick from the array
    lastBrick.remove(); // Remove the brick from the DOM
  } else {
    console.log("No bricks left to destroy!");
  }
}

// Export the functions so they can be imported by build-brick-and-break.html
export { build, repair, destroy };
