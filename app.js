// The deploy writes deploy.json: when it published, and from which version.
const line = document.getElementById('published');
fetch('./deploy.json', { cache: 'no-store' })
  .then((answer) => (answer.ok ? answer.json() : Promise.reject(answer.status)))
  .then(({ source, published_at: at }) => {
    line.textContent = `Published ${new Date(at).toLocaleString()}, version ${source}.`;
  })
  .catch(() => { line.textContent = 'Not published yet: this is a copy on a computer.'; });
