import { Duration } from "./Duration.js";

/**
 * Represents a single race result for a participant.
 */
export class RaceResult {
  /**
   * The ID of the participant.
   * @type {string}
   * @private
   */
  _participantId;

  /**
   * The type of sport (e.g., "swim", "run").
   * @type {string}
   * @private
   */
  _sport;

  /**
   * The duration of the race.
   * @type {Duration}
   * @private
   */
  _duration;

  /**
   * Creates a new RaceResult.
   * @param {string} participantId - The participant's ID.
   * @param {string} sport - The sport type.
   * @param {Duration} duration - The time duration for this result.
   */
  constructor(participantId, sport, duration) {
    this._participantId = participantId;
    this._sport = sport;
    this._duration = duration;
  }

  /**
   * Gets the participant ID.
   * @returns {string}
   */
  get participantId() {
    return this._participantId;
  }

  /**
   * Gets the sport type.
   * @returns {string}
   */
  get sport() {
    return this._sport;
  }

  /**
   * Gets the duration.
   * @returns {Duration}
   */
  get duration() {
    return this._duration;
  }
}