/**
 * Represents a duration of time, stored internally as total seconds.
 * Immutable: all operations return a new instance.
 */

//  TODO - You need to export your class to use it

class Duration {
  /**
   * Total duration in seconds.
   * @type {number}
   * @private
   */
  _totalSeconds;
  

  /**
   * Creates a new Duration object.
   * @param {number} [seconds=0] - The number of seconds.
   */
  constructor(seconds = 0) {
     // YOUR CODE
     this._totalSeconds = seconds
  }

  /**
   * Creates a new Duration from a number of minutes and seconds.
   * @param {number} [minutes=0] - The number of minutes.
   * @param {number} [seconds=0] - The number of seconds.
   * @returns {Duration} A new Duration instance.
   */
  static fromMinutesAndSeconds(minutes = 0, seconds = 0) {
     // YOUR CODE
     const totalminute = minutes * 60;
     seconds+=totalminute;
     return new Duration(seconds);
  }

  /**
   * Returns a new Duration by adding another duration.
   * @param {Duration} other - Another duration to add.
   * @returns {Duration} A new Duration representing the sum.
   */
  plus = (other) => {
         // YOUR CODE
         const newplus = this._totalSeconds+ other._totalSeconds;
         return new Duration(newplus);
  };

  // YOUR COMMENT
  minus = (other) => {
         // YOUR CODE
      const newminus = this._totalSeconds - other._totalSeconds;
      return new Duration(newminus);
  };

  /**
   * Converts the duration into a human-readable string, e.g., "2m 30s".
   * @returns {string} The formatted duration string.
   */
  toString = () => {
        // YOUR CODE
        // use Math.floor for convert string
      const minute = Math.floor(this._totalSeconds/60);
      const second = this._totalSeconds % 60;
      return `Convert: ${minute}m ${second}s`;
  };
}
export default Duration;
