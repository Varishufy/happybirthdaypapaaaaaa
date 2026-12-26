(() => {
  const defaults = music.getAttribute('src')
  const songs = {home: defaults, fun:'assets/akele.mp3', bless:'assets/father-saab.mp3'}
  const scenes = ['fun','bless'].map(id => document.getElementById(id))
  const header = document.querySelector('header')
  let current = 'home', saved = 0, manualPause = false, sequence = 0
  function scene() {
    const middle = (innerHeight + header.getBoundingClientRect().bottom) / 2
    return scenes.find(section => {
      const r = section.getBoundingClientRect()
      return r.top <= middle && r.bottom > middle
    })?.id || 'home'
  }
  function play() {
    const ticket = ++sequence
    music.play().then(() => {
      if(ticket === sequence) setAudioState(!music.paused)
    }).catch(() => {
      if(ticket === sequence) setAudioState(false)
    })
  }
  function update(retry = false) {
    const next = scene()
    if (next !== current) {
      if(current === 'home' && music.currentTime > 0) saved = music.currentTime
      ++sequence
      music.pause()
      current = next
      music.src = songs[next]
      music.load()
      music.currentTime = next === 'home' ? saved : next === 'bless' ? 38 : 0
      if(!manualPause) play()
    } else if(retry && !manualPause && music.paused) play()
  }
  toggle.addEventListener('click', () => {
    manualPause = !music.paused
    if(manualPause) { ++sequence; music.pause(); setAudioState(false) }
    else update(true)
  })
  for (const type of ['click','touchend','keydown']) document.addEventListener(type, e => {
    if(!toggle.contains(e.target)) update(true)
  }, {capture:true, passive:true})
  for(const type of ['scroll','resize','pageshow','hashchange','load']) window.addEventListener(type,()=>update(),{passive:true})
  new ResizeObserver(()=>update()).observe(document.body)
  music.addEventListener('playing',()=>setAudioState(true))
  music.addEventListener('pause',()=>{if(music.paused)setAudioState(false)})
  update(true)
})()
