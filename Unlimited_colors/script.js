const randomColor = () => {
    const hex = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += hex[Math.floor(Math.random() * 16)]; // Fixed from 15 to 16
    }
    return color;
  };

  let intervalId = null;

  const startBtn = document.getElementById('start');
  const stopBtn = document.getElementById('stop');

  startBtn.addEventListener('click', () => {
    if (!intervalId) {
      intervalId = setInterval(() => {
        document.body.style.backgroundColor = randomColor();
      }, 1000);
    }
  });

  stopBtn.addEventListener('click', () => {
    clearInterval(intervalId);
    intervalId = null;
  });