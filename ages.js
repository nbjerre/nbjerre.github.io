// Use age milestones instead of storing birth dates in the CV.
const milestones = {
  parent: { year: 2027, month: 6, day: 13, age: 34 },
  son: { year: 2027, month: 6, day: 1, age: 5 },
  daughter: { year: 2027, month: 2, day: 1, age: 2 }
}

const calendar = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Copenhagen', year: 'numeric', month: 'numeric', day: 'numeric'
})

function updateAges(now = new Date()) {
  const today = Object.fromEntries(calendar.formatToParts(now).map(p => [p.type, Number(p.value)]))
  for (const element of document.querySelectorAll('[data-age]')) {
    const { year, month, day, age } = milestones[element.dataset.age]
    const before = today.month < month || (today.month === month && today.day < day)
    const value = String(age + today.year - year - Number(before))
    if (element.textContent !== value) element.textContent = value
  }
}

updateAges()
window.addEventListener('pageshow', () => updateAges())
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateAges()
})
setInterval(updateAges, 60000)
