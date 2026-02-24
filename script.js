const JOBS_PER_PAGE = 12;
let allJobs = [];
let filtered = [];
let shown = 0;

const grid = document.getElementById('jobsGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const searchBtn = document.getElementById('searchBtn');
const chk = document.getElementById('chk');

chk.addEventListener('change', () => {
	document.body.classList.toggle('dark');
});

fetch('data.json')
	.then(r => r.json())
	.then(data => {
		allJobs = data;
		filtered = allJobs;
		renderJobs();
	});

function getFiltered() {
	const title = document.getElementById('searchTitle').value.toLowerCase();
	const location = document.getElementById('searchLocation').value.toLowerCase();
	const fullTime = document.getElementById('fullTimeOnly').checked;

	return allJobs.filter(job => {
		const matchTitle = !title ||
			job.position.toLowerCase().includes(title) ||
			job.company.toLowerCase().includes(title);
		const matchLocation = !location ||
			job.location.toLowerCase().includes(location);
		const matchFullTime = !fullTime || job.contract === 'Full Time';
		return matchTitle && matchLocation && matchFullTime;
	});
}

searchBtn.addEventListener('click', () => {
	filtered = getFiltered();
	shown = 0;
	grid.innerHTML = '';
	renderJobs();
});

['searchTitle', 'searchLocation'].forEach(id => {
	document.getElementById(id).addEventListener('keydown', e => {
		if (e.key === 'Enter') searchBtn.click();
	});
});

function renderJobs() {
	const next = filtered.slice(shown, shown + JOBS_PER_PAGE);

	next.forEach(job => {
		const card = document.createElement('div');
		card.className = 'job-card';
		card.innerHTML = `
      <div class="card-logo" style="background:${job.logoBackground}">
        <img src="${job.logo}" alt="${job.company} logo" />
      </div>
      <p class="card-meta">${job.postedAt} <span>•</span> ${job.contract}</p>
      <h2 class="card-title">${job.position}</h2>
      <p class="card-company">${job.company}</p>
      <p class="card-location">${job.location}</p>
    `;
		grid.appendChild(card);
	});

	shown += next.length;

	if (shown >= filtered.length) {
		loadMoreBtn.classList.add('hidden');
	} else {
		loadMoreBtn.classList.remove('hidden');
	}
}

loadMoreBtn.addEventListener('click', renderJobs);