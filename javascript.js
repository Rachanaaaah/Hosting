document.addEventListener('DOMContentLoaded', function () {
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Login
  const user = document.getElementById('txtuser');
  const pass = document.getElementById('txtpwd');
  const btnlogin = document.getElementById('btnlogin');
  const error = document.getElementById('error');

  if (btnlogin) {
    btnlogin.addEventListener('click', function () {
      if (user.value === 'admin' && pass.value === '123') {
        window.location = 'index.html';
      } else {
        error.innerText = 'Invalid username and password';
        user.value = '';
        pass.value = '';
      }
    });
  }

  // Search modal logic using Bootstrap Modal API
  const searchIcon = document.getElementById('searchIcon');
  const searchModalEl = document.getElementById('searchOverlay');

  if (searchIcon && searchModalEl) {
    const bootstrapModal = new bootstrap.Modal(searchModalEl);

    searchIcon.addEventListener('click', function (e) {
      e.preventDefault();
      bootstrapModal.show();
    });
  }
});

// Focus search input when search modal is shown
document.addEventListener('shown.bs.modal', function (event) {
  if (event.target.id === 'searchOverlay') {
    const input = document.querySelector('#searchOverlay input');
    if (input) input.focus();
  }
});

const backButton = document.querySelector('.back');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 150) {
      backButton.style.display = 'flex';
    } else {
      backButton.style.display = 'none';
    }
  });
// Toggle QR popup on click
document.addEventListener("DOMContentLoaded", function () {
  const chatIcon = document.getElementById("chatIcon");
  const popup = document.getElementById("chatPopup");

  if (chatIcon && popup) {
    chatIcon.addEventListener("click", function () {
      popup.classList.toggle("active");
    });
  }
});
// =======================Number===================
const counters = document.querySelectorAll('.counter, .counters');

  counters.forEach(counter => {
    const target = +counter.textContent;
    let current = 0;
    const duration = 2000;
    const interval = 20; 
    const steps = duration / interval;
    const increment = Math.ceil(target / 90);

    counter.textContent = '0'; 

    const timer = setInterval(() => {
      current += increment;

      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, interval);
  });
//===============================Configure=================================
let Radio1 = document.getElementById('Radio1');
let Radio2 = document.getElementById('Radio2');
let Radio3 = document.getElementById('Radio3');

let regionEU = document.getElementById('regionEU');
let regionSG = document.getElementById('regionSG');
let regionKH = document.getElementById('regionKH');
let regionJP = document.getElementById('regionJP');
let regionIN = document.getElementById('regionIN');
let regionAU = document.getElementById('regionAU');

let result = document.getElementById('result');
let term = document.getElementById('term');
let regionPrice = document.getElementById('regionPrice');
let save = document.getElementById('save');
let termPrice = 1.25;
let termMonths = 3;
let regionUnitPrice = 2.8;
let save1 = 0.00;
let save2 = 0.00;

function updateRegionTotal() {
  const total = (termMonths * regionUnitPrice).toFixed(2);
  regionPrice.innerText = `$${total}`;
}

function onCheckedRadio1() {
  Radio1.checked = true;
  Radio2.checked = false;
  Radio3.checked = false;
  result.innerText = '' + Radio1.value;
  termPrice = 1.25;
  termMonths = 3;
  term.innerText = `$${termPrice.toFixed(2)}`;
  updateRegionTotal();
}

function onCheckedRadio2() {
  Radio1.checked = false;
  Radio2.checked = true;
  Radio3.checked = false;
  result.innerText = '' + Radio2.value;
  termPrice = 2.5;
  termMonths = 6;
  save.innerText = `$${save1.toFixed(2)}`;
  term.innerText = `$${termPrice.toFixed(2)}`;
  updateRegionTotal();
}

function onCheckedRadio3() {
  Radio1.checked = false;
  Radio2.checked = false;
  Radio3.checked = true;
  result.innerText = '' + Radio3.value;
  termPrice = 5.0;
  termMonths = 12;
  save.innerText = `$${save2.toFixed(2)}`;
  term.innerText = `$${termPrice.toFixed(2)}`;
  updateRegionTotal();
}

function clearAllRegions() {
  regionEU.checked = false;
  regionSG.checked = false;
  regionKH.checked = false;
  regionJP.checked = false;
  regionIN.checked = false;
  regionAU.checked = false;
}

function onCheckedRegionEU() {
  clearAllRegions();
  regionEU.checked = true;
  regionUnitPrice = 0.0;
  updateRegionTotal();
}

function onCheckedRegionSG() {
  clearAllRegions();
  regionSG.checked = true;
  regionUnitPrice = 2.8;
  updateRegionTotal();
}

function onCheckedRegionKH() {
  clearAllRegions();
  regionKH.checked = true;
  regionUnitPrice = 4.8;
  updateRegionTotal();
}

function onCheckedRegionJP() {
  clearAllRegions();
  regionJP.checked = true;
  regionUnitPrice = 1.8;
  updateRegionTotal();
}

function onCheckedRegionIN() {
  clearAllRegions();
  regionIN.checked = true;
  regionUnitPrice = 1.46;
  updateRegionTotal();
}

function onCheckedRegionAU() {
  clearAllRegions();
  regionAU.checked = true;
  regionUnitPrice = 1.29;
  updateRegionTotal();
}

onCheckedRadio3();
onCheckedRegionEU();
// ==============================================================

let storageSSD = document.getElementById('storageSSD');
let storageNVMe = document.getElementById('storageNVMe');
let storagePrice = document.getElementById('storagePrice');

let storageMonthly = 0.0;

function updateStoragePrice() {
  let total = storageMonthly * termMonths;
  storagePrice.innerText = '$' + total.toFixed(2);
}
function onCheckedStorageSSD() {
  storageSSD.checked = true;
  storageNVMe.checked = false;
  storageMonthly = 0.0;
  updateStoragePrice();
}

function onCheckedStorageNVMe() {
  storageSSD.checked = false;
  storageNVMe.checked = true;
  storageMonthly = 3.69;
  updateStoragePrice();
}

onCheckedStorageSSD();
// ====================================================================
let months = 3;

let imgUbuntu = document.getElementById('imgUbuntu');
let imgWindows = document.getElementById('imgWindows');
let imgCpanel = document.getElementById('imgCpanel');
let imgDocker = document.getElementById('imgDocker');
let imgPlesk = document.getElementById('imgPlesk');

let imagePrice = document.getElementById('imagePrice');
let imageMonthly = 0;

function updateImagePrice() {
  let total = imageMonthly * months;
  imagePrice.innerText = '$' + total.toFixed(2);
}

function selectUbuntu() {
  imgUbuntu.checked = true;
  imgWindows.checked = false;
  imgCpanel.checked = false;
  imgDocker.checked = false;
  imgPlesk.checked = false;
  imageMonthly = 0;
  updateImagePrice();
}

function selectWindows() {
  imgUbuntu.checked = false;
  imgWindows.checked = true;
  imgCpanel.checked = false;
  imgDocker.checked = false;
  imgPlesk.checked = false;
  imageMonthly = 13.59;
  updateImagePrice();
}

function selectCpanel() {
  imgUbuntu.checked = false;
  imgWindows.checked = false;
  imgCpanel.checked = true;
  imgDocker.checked = false;
  imgPlesk.checked = false;
  imageMonthly = 35.59;
  updateImagePrice();
}

function selectDocker() {
  imgUbuntu.checked = false;
  imgWindows.checked = false;
  imgCpanel.checked = false;
  imgDocker.checked = true;
  imgPlesk.checked = false;
  imageMonthly = 0;
  updateImagePrice();
}

function selectPlesk() {
  imgUbuntu.checked = false;
  imgWindows.checked = false;
  imgCpanel.checked = false;
  imgDocker.checked = false;
  imgPlesk.checked = true;
  imageMonthly = 32.69;
  updateImagePrice();
}
selectUbuntu();
// ===========================================================

let netIP = document.getElementById('netIP');
let netSSL = document.getElementById('netSSL');
let netWildcard = document.getElementById('netWildcard');
let networkPrice = document.getElementById('networkPrice');

function selectNetIP() {
  netIP.checked = true;
  netSSL.checked = false;
  netWildcard.checked = false;
  networkPrice.innerText = '$0.00';
}

function selectNetSSL() {
  netIP.checked = false;
  netSSL.checked = true;
  netWildcard.checked = false;
  networkPrice.innerText = '$118.89';
}

function selectNetWildcard() {
  netIP.checked = false;
  netSSL.checked = false;
  netWildcard.checked = true;
  networkPrice.innerText = '$389.59';
}
selectNetIP();
const terms = [Radio1, Radio2, Radio3];

function selectTerm(selected) {
  terms.forEach(term => {
    term.checked = (term === selected);
  });
  if (selected === Radio1) onCheckedRadio1();
  else if (selected === Radio2) onCheckedRadio2();
  else if (selected === Radio3) onCheckedRadio3();
  selectRegion(regionEU);
  onCheckedRegionEU();
  resetAllOptions();
  document.getElementById('totalPrice').innerText = '$0.00';
}
const regions = [regionEU, regionSG, regionKH, regionJP, regionIN, regionAU];
function selectRegion(selected) {
  regions.forEach(region => {
    region.checked = (region === selected);
  });
  if (selected === regionEU) onCheckedRegionEU();
  else if (selected === regionSG) onCheckedRegionSG();
  else if (selected === regionKH) onCheckedRegionKH();
  else if (selected === regionJP) onCheckedRegionJP();
  else if (selected === regionIN) onCheckedRegionIN();
  else if (selected === regionAU) onCheckedRegionAU();;
}
function resetAllOptions() {
  onCheckedStorageSSD();
  selectUbuntu();
  selectNetIP();
}
terms.forEach(term => {
  term.addEventListener('change', function () {
    if (this.checked) {
      selectTerm(this);
    }
  });
});
regions.forEach(region => {
  region.addEventListener('change', function () {
    if (this.checked) {
      selectRegion(this);
    }
  });
});

window.addEventListener('load', () => {
  selectTerm(Radio3); 
  selectRegion(regionEU);
});
// ===========================================================
function calculateTotalPrice() {
  console.log('calculateTotalPrice called');
  const regionSelected = [...regions].some(r => r.checked);
  const storageSelected = storageSSD.checked || storageNVMe.checked;
  const imageSelected = imgUbuntu.checked || imgWindows.checked || imgCpanel.checked || imgDocker.checked || imgPlesk.checked;
  const networkSelected = netIP.checked || netSSL.checked || netWildcard.checked;

  const errorMessage = document.getElementById('errorMessage');

  if (!regionSelected || !storageSelected || !imageSelected || !networkSelected) {
    console.log('Missing required selections - skipping error message display');
    document.getElementById('totalPrice').innerText = '$5.00';
    return;
  }
  if (errorMessage) errorMessage.innerText = '';

  let term = termPrice;
  let region = parseFloat(regionPrice.innerText.replace('$', ''));
  let storage = parseFloat(storagePrice.innerText.replace('$', ''));
  let image = parseFloat(imagePrice.innerText.replace('$', ''));
  let network = 0.0;
  if (netSSL.checked) {
    network = 118.89;
  } else if (netWildcard.checked) {
    network = 389.59;
  }
  const setupFee = 2.27;
  const total = term + region + storage + image + network + setupFee;
  document.getElementById('totalPrice').innerText = `$${total.toFixed(2)}`;
}