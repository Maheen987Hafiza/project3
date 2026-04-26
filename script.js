document.addEventListener('DOMContentLoaded', function () {
  const scrollLinks = document.querySelectorAll('a.nav-link, .list-group-item');
  scrollLinks.forEach(link => {
    if (link.hash && document.querySelector(link.hash)) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        document.querySelector(this.hash).scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });
});
