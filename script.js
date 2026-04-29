document.addEventListener('DOMContentLoaded', function() {
  var btns = document.querySelectorAll('.add-btn');
    var tstEl = document.getElementById('cartToast');
  var msg = document.getElementById('toastMessage');
    
  var tst = new bootstrap.Toast(tstEl, {
      delay: 2500
  });

    btns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
          var crd = this.closest('.p-crd');
            var pName = crd.querySelector('.p-nm').textContent;
            
          msg.innerHTML = "<strong>" + pName + "</strong> added to cart!";
            tst.show();
            
          var oldTxt = this.textContent;
            this.textContent = 'Added';
          this.classList.replace('btn-primary', 'btn-success');
            
          setTimeout(function() {
              btn.textContent = oldTxt;
                btn.classList.replace('btn-success', 'btn-primary');
          }, 2000)
        });
  });
})