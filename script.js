document.getElementById('submit').addEventListener('click', () => {
  let sum = 0;
  for(let i=1;i<=5;i++){
    let val = parseInt(document.getElementById('q'+i).value);
    if(!val || val<1) val = 1;
    sum += val;
  }

  // Punktzahl 5-25 → Animation 1-21
  let animIndex = Math.round((sum - 5) / 20 * 20) + 1;
  if(animIndex > 21) animIndex = 21;

  let video = document.getElementById('animation');
  video.src = `videos/anim${animIndex}.mp4`;
  video.style.display = 'block';
  video.play();

  document.getElementById('questions').style.display = 'none';
});
