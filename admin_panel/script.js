document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('.sidebar ul li a');
    const sections = document.querySelectorAll('main section');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Deactivate all links
            links.forEach(l => l.classList.remove('active'));

            // Activate the clicked link
            this.classList.add('active');

            // Hide all sections
            sections.forEach(s => s.classList.add('hidden'));

            // Show the target section
            const targetId = this.getAttribute('href').substring(1);
            document.getElementById(targetId).classList.remove('hidden');
        });
    });
});
