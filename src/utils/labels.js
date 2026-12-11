// "should_do" -> "Should Do" (fallback for any value not listed below)
function titleCase(value) {
  return String(value)
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

const PRIORITY_LABELS = {
  important: 'Important',
  should_do: 'Should Do',
  later: 'Later',
};

const TYPE_LABELS = {
    assignment: 'Assignment',
    test: 'Test',
    study: 'Studying',
    project: 'Project',
    misc: 'Miscellaneous',
    chores: 'Chores',
    collegeApps: 'College Applications'
};

export const CLASS_NAMES = {
  '': 'N/A',
  cs: 'Advanced Topics',
  physics: 'AP Physics C',
  wbl: 'Work Based Learning',
  linAlg: 'Linear Algebra',
  research: 'AP Research',
  psychology: 'AP Psychology',
};

export const classLabel = value => CLASS_NAMES[value ?? ''] ?? value;
export const priorityLabel = value => (value ? PRIORITY_LABELS[value] ?? titleCase(value) : '');
export const typeLabel = value => (value ? TYPE_LABELS[value] ?? titleCase(value) : '');
