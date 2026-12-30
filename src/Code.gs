/**
 * Smart Walk-in Interview System – STRUCTURE ONLY (showcase).
 * The real implementation is not published. Functions below show the design.
 */

/** Form submit trigger: add the candidate to the queue and send the number. */
function onCheckIn(e) {
  // 1. read form answers (name, email, role ...)
  // 2. next queue number for today
  // 3. append row: number | name | email | role | time | status = "Waiting"
  // 4. email: "Your number is N"
}

/** Edit trigger on the HR sheet: HR ticked "Done" for a candidate. */
function onInterviewDone(e) {
  // 1. mark the row Done
  // 2. callNext_()
}

/** First Waiting -> "come in now"; the one after -> "you're next". */
function callNext_() {
  // ...
}

/** Mail templates (number, come in now, you're next). */
function sendMail_(to, template, data) {
  // ...
}
