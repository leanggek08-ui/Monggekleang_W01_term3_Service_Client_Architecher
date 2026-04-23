class Duration{
    constructor(seconds=0){
        this._totalSeconds = seconds;
    }
    static fromMinutesAndSeconds(minutes = 0, second =0){
        return new Duration(minutes* 60 + second);

    }
    toString = () =>{
        const minutes = Math.floor(this._totalSeconds/60);
        const seconds = this._totalSecond % 60;
        return `${minutes}m ${seconds}s`;
    }
    plus = (other) => {
    return new Duration(this._totalSeconds + other._totalSeconds);
  }
    minus = (other) => {
    return new Duration(this._totalSeconds - other._totalSeconds);
  }

}

export default Duration;

