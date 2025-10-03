let rods = {};
let numDisks = 3;

function setupRods() {
  rods = {
    A: document.getElementById('rodA'),
    B: document.getElementById('rodB'),
    C: document.getElementById('rodC'),
  };
  
  // Clear all rods
  for (let key in rods) {
    rods[key].innerHTML = '';
  }
}

function createDisks(n) {
  for (let i = n; i >= 1; i--) {
    const disk = document.createElement('div');
    disk.classList.add('disk');
    disk.dataset.size = i;
    disk.style.width = `${i * 20 + 40}px`;
    rods.A.appendChild(disk);
  }
}

function getTopDisk(rodName) {
  return rods[rodName].querySelector('.disk:last-child');
}

function getDiskCount(rodName) {
  return rods[rodName].querySelectorAll('.disk').length;
}

function moveDisk(from, to) {
  return new Promise(resolve => {
    const disk = getTopDisk(from);
    const targetHeight = getDiskCount(to);
    rods[to].appendChild(disk);
    setTimeout(resolve, 1000);
  });
}

async function hanoi(n, from, to, aux) {
  if (n === 1) {
    await moveDisk(from, to);
  } else {
    await hanoi(n - 1, from, aux, to);
    await moveDisk(from, to);
    await hanoi(n - 1, aux, to, from);
  }
}

function startHanoi() {
  numDisks = parseInt(document.getElementById('diskCount').value);
  if (isNaN(numDisks) || numDisks < 1 || numDisks > 8) {
    alert("Please enter a number between 1 and 8.");
    return;
  }
  setupRods();
  createDisks(numDisks);
  setTimeout(() => hanoi(numDisks, 'A', 'C', 'B'), 500);
}

