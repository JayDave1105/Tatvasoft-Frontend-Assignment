document.addEventListener('DOMContentLoaded', function () {

  // ✅ FIX: use CLASS selector, not ID
  const tabsSection = document.querySelector('.tabs-section');
  if (!tabsSection) return;

  const buttons = tabsSection.querySelectorAll('[data-bs-toggle="collapse"]');
  const collapses = tabsSection.querySelectorAll('.collapse');

  // Detect initially open tab (from HTML)
  let activeCollapse = tabsSection.querySelector('.collapse.show');

  /* --------------------------------
     INITIAL LAYOUT + ACTIVE BUTTON
  ---------------------------------- */
  if (activeCollapse) {
    collapses.forEach(collapse => {
      const li = collapse.closest('.list-group-item');

      if (collapse === activeCollapse) {
        li.style.display = '';
        li.style.flex = '1';
      } else {
        li.style.display = 'none';
      }
    });

    buttons.forEach(btn => {
      if (btn.getAttribute('data-bs-target') === `#${activeCollapse.id}`) {
        btn.classList.add('active');
      }
    });
  }

  /* --------------------------------
     PREVENT ACTIVE TAB FROM CLOSING
  ---------------------------------- */
  collapses.forEach(collapse => {
    collapse.addEventListener('hide.bs.collapse', function (e) {
      if (collapse === activeCollapse) {
        e.preventDefault();
      }
    });
  });

  /* --------------------------------
     TAB SWITCHING LOGIC
  ---------------------------------- */
  buttons.forEach(button => {
    button.addEventListener('click', function (e) {
      const target = tabsSection.querySelector(
        this.getAttribute('data-bs-target')
      );

      // Clicking active tab → do nothing
      if (target === activeCollapse) {
        e.preventDefault();
        return;
      }

      buttons.forEach(btn => btn.classList.remove('active'));

      collapses.forEach(collapse => {
        const li = collapse.closest('.list-group-item');
        const instance =
          bootstrap.Collapse.getInstance(collapse) ||
          new bootstrap.Collapse(collapse, { toggle: false });

        if (collapse === target) {
          instance.show();
          li.style.display = '';
          li.style.flex = '1';
          activeCollapse = collapse;
          button.classList.add('active');
        } else {
          instance.hide();
          li.style.display = 'none';
          li.style.flex = '';
        }
      });
    });
  });

});
