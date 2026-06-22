function showSection(id, btn) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if (btn) btn.classList.add('active');
}

// Typing animation
const roles = ['Full-Stack Developer', 'UI/UX Enthusiast', 'Open Source Contributor', 'Problem Solver'];
let ri = 0, ci = 0, del = false;
const target = document.getElementById('typeTarget');
function type() {
    const r = roles[ri];
    target.textContent = del ? r.slice(0, ci--) : r.slice(0, ci++);
    if (!del && ci > r.length) { del = true; setTimeout(type, 1200); return; }
    if (del && ci < 0) { del = false; ri = (ri + 1) % roles.length; }
    setTimeout(type, del ? 60 : 100);
}
type();

// Avatar upload
document.getElementById('avatarInput').addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
        const prev = document.getElementById('avatarPreview');
        prev.style.background = 'none';
        prev.innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;" alt="Profile photo"/>`;
    };
    reader.readAsDataURL(file);
});
