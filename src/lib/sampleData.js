/**
 * Clearly labelled sample data for:
 * 1. The Landing page interactive preview (always labelled "Sample").
 * 2. Optional user-triggered demo seeding inside an empty account.
 * Never loaded automatically for a fresh real user account.
 */
export function getSampleDataset(now = new Date()) {
  const offsetIso = (days, hour = 17, minute = 0) => {
    const d = new Date(now);
    d.setDate(d.getDate() + days);
    d.setHours(hour, minute, 0, 0);
    return d.toISOString();
  };

  const subjects = [
    { id: 'sample-sub-math', name: 'Linear Algebra', credits: 3, weakness: 4 },
    { id: 'sample-sub-prog', name: 'Programming Systems', credits: 4, weakness: 3 },
    { id: 'sample-sub-net', name: 'Computer Networks', credits: 2, weakness: 2 },
    { id: 'sample-sub-hci', name: 'Human-Computer Interaction', credits: 3, weakness: 3 },
  ];

  const tasks = [
    {
      id: 'sample-task-1',
      subject_id: 'sample-sub-math',
      title: 'Linear Algebra midterm exam',
      type: 'exam',
      due_at: offsetIso(3, 9, 30),
      done: false,
      done_at: null,
    },
    {
      id: 'sample-task-2',
      subject_id: 'sample-sub-prog',
      title: 'Programming Systems final exam',
      type: 'exam',
      due_at: offsetIso(20, 14, 0),
      done: false,
      done_at: null,
    },
    {
      id: 'sample-task-3',
      subject_id: 'sample-sub-net',
      title: 'Networks routing assignment',
      type: 'assignment',
      due_at: offsetIso(10, 23, 59),
      done: false,
      done_at: null,
    },
    {
      id: 'sample-task-4',
      subject_id: 'sample-sub-hci',
      title: 'Usability heuristic review',
      type: 'assignment',
      due_at: offsetIso(6, 18, 0),
      done: false,
      done_at: null,
    },
    {
      id: 'sample-task-5',
      subject_id: 'sample-sub-net',
      title: 'Subnetting practice worksheet',
      type: 'assignment',
      due_at: offsetIso(-1, 17, 0),
      done: true,
      done_at: offsetIso(-1, 15, 0),
    },
  ];

  const userSkills = [
    { id: 'sample-skill-1', name: 'HTML and CSS', source: 'catalog', status: 'done', position: 0 },
    { id: 'sample-skill-2', name: 'JavaScript', source: 'catalog', status: 'done', position: 1 },
    { id: 'sample-skill-3', name: 'Git', source: 'catalog', status: 'learning', position: 2 },
    { id: 'sample-skill-4', name: 'React', source: 'catalog', status: 'todo', position: 3 },
    { id: 'sample-skill-5', name: 'Databases', source: 'catalog', status: 'todo', position: 4 },
    { id: 'sample-skill-6', name: 'Deployment', source: 'catalog', status: 'todo', position: 5 },
  ];

  const studyLogs = [
    { id: 'sample-log-1', task_id: 'sample-task-1', subject_id: 'sample-sub-math', minutes: 45, logged_at: offsetIso(-5, 19, 0) },
    { id: 'sample-log-2', task_id: 'sample-task-2', subject_id: 'sample-sub-prog', minutes: 60, logged_at: offsetIso(-4, 20, 0) },
    { id: 'sample-log-3', task_id: 'sample-task-3', subject_id: 'sample-sub-net', minutes: 30, logged_at: offsetIso(-3, 18, 0) },
    { id: 'sample-log-4', task_id: 'sample-task-1', subject_id: 'sample-sub-math', minutes: 90, logged_at: offsetIso(-2, 16, 0) },
    { id: 'sample-log-5', task_id: 'sample-task-5', subject_id: 'sample-sub-net', minutes: 45, logged_at: offsetIso(-1, 14, 0) },
    { id: 'sample-log-6', task_id: 'sample-task-1', subject_id: 'sample-sub-math', minutes: 30, logged_at: offsetIso(0, 10, 0) },
  ];

  return {
    profile: {
      name: 'Maya',
      field: 'Information Technology and Computer Science',
      job_role: 'Web developer',
      free_minutes: 240,
      onboarding_completed: true,
    },
    subjects,
    tasks,
    userSkills,
    completedSkills: userSkills.filter((s) => s.status === 'done').map((s) => s.name),
    studyLogs,
  };
}
