export function getHighPriorityAssignments(assignments) {
  return assignments.filter((assignment) => assignment.priority === "High");
}

export function getAssignmentsByCourse(assignments, courseName) {
  return assignments.filter((assignment) => assignment.course === courseName);
}

export function getCompletedPercentage(assignments) {
  if (assignments.length === 0) return 0;

  const completedCount = assignments.filter(
    (assignment) => assignment.status === "Completed"
  ).length;

  return (completedCount / assignments.length) * 100;
}

export function searchAssignments(assignments, keyword) {
  const lowerKeyword = keyword.toLowerCase();
  return assignments.filter((assignment) =>
    assignment.title.toLowerCase().includes(lowerKeyword)
  );
}