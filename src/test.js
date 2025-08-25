import moment from "moment";

export function testAlert(s) {
  alert("Test Alert" + s);
}

export const testString = " Hallo";

export function dateTest(date) {
  return moment(date).daysInMonth();
}
