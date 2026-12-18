/* KANATU GLASS LTD - mobile menu toggle, hero slider, scroll reveal, FAQ accordion */
(function () {
  var b = document.querySelector(".burger"),
    m = document.querySelector(".menu");
  if (b)
    b.onclick = function () {
      m.classList.toggle("open");
    };
  var s = document.querySelectorAll(".slide"),
    d = document.querySelector(".dots"),
    i = 0,
    t;
  function go(n) {
    s[i].classList.remove("on");
    d.children[i].classList.remove("on");
    i = n % s.length;
    s[i].classList.add("on");
    d.children[i].classList.add("on");
    clearInterval(t);
    t = setInterval(function () {
      go(i + 1);
    }, 6000);
  }
  if (s.length) {
    s.forEach(function (_, k) {
      var e = document.createElement("b");
      e.onclick = function () {
        go(k);
      };
      d.appendChild(e);
    });
    s[0].classList.add("on");
    d.children[0].classList.add("on");
    t = setInterval(function () {
      go(i + 1);
    }, 6000);
  }
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".rv").forEach(function (e) {
    io.observe(e);
  });
  document.querySelectorAll(".faq details").forEach(function (x) {
    x.addEventListener("toggle", function () {
      if (x.open)
        document.querySelectorAll(".faq details").forEach(function (y) {
          if (y !== x) y.open = false;
        });
    });
  });
})();
