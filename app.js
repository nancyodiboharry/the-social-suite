const titles = {
  overview: ['Overview', 'Good morning, Jamie', "Here's what's happening with your projects."],
  projects: ['My projects', 'Your projects', 'A closer look at the work we're doing together.'],
  tasks: ['Tasks', 'Your tasks', 'Keep track of the next steps for your projects.'],
  calendar: ['Content calendar', 'Your content calendar', 'See what is planned for your social channels.'],
  reports: ['Reports', 'Your reports', 'Review updates and performance reports from your team.'],
  billing: ['Billing', 'Your billing', 'View invoices and payment information.']
};
const descriptions = {
  projects: 'Your active projects and their progress will appear here.',
  tasks: 'Your assigned tasks, due dates and approvals will appear here.',
  calendar: 'Your scheduled posts and content approvals will appear here.',
  reports: 'Your campaign reports and downloadable files will appear here.',
  billing: 'Your invoices, payment history and outstanding balances will appear here.'
};
function showView(view) {
  const safeView = titles[view] ? view : 'overview';
  document.querySelectorAll('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.view === safeView));
  document.getElementById('overview-view').classList.toggle('active-view', safeView === 'overview');
  document.getElementById('placeholder-view').classList.toggle('active-view', safeView !== 'overview');
  document.getElementById('breadcrumb-current').textContent = titles[safeView][0];
  document.getElementById('page-title').textContent = titles[safeView][1];
  document.getElementById('page-description').textContent = titles[safeView][2];
  if (safeView !== 'overview') {
    document.getElementById('placeholder-title').textContent = titles[safeView][0];
    document.getElementById('placeholder-description').textContent = descriptions[safeView];
  }
}
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
document.querySelectorAll('[data-jump]').forEach(button => button.addEventListener('click', () => showView(button.dataset.jump)));
document.getElementById('message-button').addEventListener('click', () => {
  window.location.href = 'mailto:hello@thesocialsuite.co?subject=Client%20portal%20support';
});
const hour = new Date().getHours();
document.getElementById('date-label').textContent = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date()).toUpperCase();
document.getElementById('page-title').innerHTML = `${hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'}, Jamie <span>✦</span>`;
