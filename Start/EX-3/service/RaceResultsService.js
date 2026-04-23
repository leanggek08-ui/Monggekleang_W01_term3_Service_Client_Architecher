import fs from "fs";
import { Duration } from "../model/Duration.js";
import { RaceResult } from "../model/RaceResult.js";

/**
 * Service that manages a list of race results.
 * Supports adding, saving, loading, and querying race results.
 */
export class RaceResultsService {
  /**
   * The list of race results.
   * @type {RaceResult[]}
   * @private
   */
  _raceResults = [];

  /**
   * Gets the full list of race results.
   * @returns {RaceResult[]}
   */
  get raceResults() {
    return this._raceResults;
  }

  /**
   * Adds a new race result to the race list.
   * @param {RaceResult} result - The race result to add.
   */
  addRaceResult(result) {
    this._raceResults.push(result);
  }

  /**
   * Saves the race results list to a JSON file.
   * @param {string} filePath - The path to the file data should be saved.
   */
  saveToFile(filePath) {
    // Convert each RaceResult to a plain object for JSON serialization
    const data = this._raceResults.map((r) => ({
      participantId: r.participantId,
      sport: r.sport,
      totalSeconds: r.duration.totalSeconds,
    }));

    // Ensure the directory exists
    const dir = filePath.substring(0, filePath.lastIndexOf("/"));
    if (dir && !fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
    console.log(`Race results saved to ${filePath}`);
  }

  /**
   * Loads the race results list from a JSON file.
   * @param {string} filePath - The path to the file to load data from.
   * @returns {boolean} True if loading was successful, false otherwise.
   */
  loadFromFile(filePath) {
    try {
      const raw = fs.readFileSync(filePath, "utf8");
      const parsed = JSON.parse(raw);

      // Re-hydrate plain objects back into RaceResult instances
      this._raceResults = parsed.map(
        (item) =>
          new RaceResult(
            item.participantId,
            item.sport,
            new Duration(item.totalSeconds)
          )
      );

      console.log(`Loaded ${this._raceResults.length} race results from ${filePath}`);
      return true;
    } catch (error) {
      console.error("Error loading race results:", error.message);
      return false;
    }
  }

  /**
   * Retrieves the race time for a given participant and sport.
   * @param {string} participantId - Participant ID.
   * @param {string} sport - Sport name.
   * @returns {Duration|null} Duration if found, else null.
   */
  getTimeForParticipant(participantId, sport) {
    const result = this._raceResults.find(
      (r) => r.participantId === participantId && r.sport === sport
    );
    return result ? result.duration : null;
  }

  /**
   * Computes total time for a given participant by summing their race times.
   * @param {string} participant_id - The ID of the participant.
   * @returns {Duration} The total Duration object.
   */
  getTotalTimeForParticipant(participant_id) {
    const results = this._raceResults.filter(
      (r) => r.participantId === participant_id
    );

    if (results.length === 0) return new Duration(0);

    return results.reduce(
      (total, r) => total.plus(r.duration),
      new Duration(0)
    );
  }
}