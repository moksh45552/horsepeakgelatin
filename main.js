(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.querySelector(".mobile-nav");

  if (toggle && mobileNav) {
    toggle.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Keyboard-accessible comparison tabs.
  var tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab) {
    tabs.forEach(function (item) {
      var selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    });
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (event) {
      var next;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === 'Home') next = tabs[0];
      if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) { event.preventDefault(); selectTab(next); next.focus(); }
    });
  });
  if (toggle && mobileNav) {
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  // Show the destination notice before following an order link.
  var orderLinks = document.querySelectorAll('a[data-purchase-link]');
  if (orderLinks.length) {
    var dialog = document.createElement('dialog');
    dialog.className = 'order-notice';
    dialog.setAttribute('aria-labelledby', 'order-notice-title');
    dialog.setAttribute('aria-describedby', 'order-notice-description');
    dialog.innerHTML = '<div class="order-notice-content">' +
      '<div class="order-notice-icon" aria-hidden="true">!</div>' +
      '<h2 id="order-notice-title">Before you continue</h2>' +
      '<p id="order-notice-description">Depending on your location and trademark requirements, the product name and label may differ. Please check the product details on the next page before ordering.</p>' +
      '<p class="order-notice-timer">Redirecting in <strong id="order-countdown">5</strong> seconds…</p>' +
      '<button type="button" class="order-notice-cancel">Cancel</button></div>';
    document.body.appendChild(dialog);
    var countdown = dialog.querySelector('#order-countdown');
    var cancel = dialog.querySelector('.order-notice-cancel');
    var timer = null;
    var redirectTimer = null;
    var trigger = null;
    function clearOrderTimers() {
      clearInterval(timer);
      clearTimeout(redirectTimer);
      timer = redirectTimer = null;
    }
    cancel.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('close', function () {
      clearOrderTimers();
      if (trigger) trigger.focus();
    });
    orderLinks.forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        if (dialog.open) return;
        var destination = link.href;
        var deadline = Date.now() + 5000;
        trigger = link;
        countdown.textContent = '5';
        dialog.showModal();
        cancel.focus();
        timer = setInterval(function () {
          countdown.textContent = String(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
        }, 250);
        redirectTimer = setTimeout(function () {
          clearOrderTimers();
          window.location.assign(destination);
        }, 5000);
      });
    });
  }
})();
