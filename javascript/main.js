import { assignments } from "./assignments.js";
import {
  getHighPriorityAssignments,
  getAssignmentsByCourse,
  getCompletedPercentage,
  searchAssignments,
} from "./assignmentUtils.js";

console.log("High priority assignments:");
console.log(getHighPriorityAssignments(assignments));

console.log("Assignments by coursename:");
console.log(getAssignmentsByCourse(assignments, "Web Programming"));

console.log("Completed assignments:");
console.log(getCompletedPercentage(assignments));

console.log("Search assignments:");
console.log(searchAssignments(assignments, "database"));