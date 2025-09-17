const teamNameElem = document.getElementById('team-name');
const membersContainer = document.getElementById('members');

async function loadTeam() {
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error('Gagal memuat data kelompok');
    const data = await res.json();

    // Set nama kelompok
    teamNameElem.textContent = data.teamName;

    // Kosongkan container anggota dulu
    membersContainer.innerHTML = '';

    // Buat kartu anggota
    data.members.forEach(member => {
      const card = document.createElement('article');
      card.classList.add('member-card');

      // Ambil inisial (2 huruf pertama dari nama)
      const initials = member.name.split(' ').map(n => n[0]).join('').toUpperCase();

      card.innerHTML = `
        <div class="member-initials">${initials}</div>
        <h3 class="member-name">${member.name}</h3>
        <p class="member-role">${member.role}</p>
        <p class="member-description">${member.description}</p>
      `;

      membersContainer.appendChild(card);
    });
  } catch (err) {
    membersContainer.innerHTML = `<p style="color:#ff6b6b;">${err.message}</p>`;
  }
}

document.addEventListener('DOMContentLoaded', loadTeam);