// elementos DOM
const loadingScreen = document.getElementById('loading');
const themeBtn = document.getElementById('theme-btn');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const playBtn = document.getElementById('play-btn');
const muteBtn = document.getElementById('mute-btn');
const volumeSlider = document.getElementById('volume-slider');
const progressBar = document.getElementById('progress');
const progressContainer = document.querySelector('.progress-bar');
const timeCurrent = document.getElementById('time-current');
const timeTotal = document.getElementById('time-total');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const albumArt = document.getElementById('album-art');
const currentShowName = document.getElementById('current-show-name');
const nextShowsContainer = document.getElementById('next-shows');
const listenPlayBtn = document.getElementById('listen-play-btn');
const listenersCount = document.getElementById('listeners-count');
const audio = document.getElementById('radio-audio');

let isPlaying = false;
let isMuted = false;
let currentVolume = 70;

// programacao da radio Elite
const programming = {
    // dias da semana: 0=dom, 1=seg, ..., 6 = sab
    schedule: [
        // dom
        [
            { time: '00:00', program: 'Sem Pausa!', duration: '2h' },
            { time: '02:00', program: 'Super Elite', duration: '40min' },
            { time: '05:45', program: 'Acústicas da Elite', duration: '15min' },
            { time: '06:00', program: 'Baú Elite', duration: '1h' },
            { time: '12:00', program: 'As Elites', duration: '1h' },
            { time: '17:00', program: 'As Elites', duration: '1h' },
            { time: '22:00', program: 'Baú Elite', duration: '1h' }
        ],
        // seg (igual a seg)
        [
            { time: '00:00', program: 'Sem Pausa!', duration: '2h' },
            { time: '05:45', program: 'Acústicas da Elite', duration: '15min' },
            { time: '07:00', program: 'Baú Elite', duration: '1h' },
            { time: '12:00', program: 'As Elites', duration: '1h' },
            { time: '17:00', program: 'As Elites', duration: '1h' },
            { time: '20:40', program: 'Acústicas da Elite', duration: '15min' },
            { time: '22:00', program: 'Baú Elite', duration: '1h' }
        ],
        // ter (igual a seg)
        [
            { time: '00:00', program: 'Sem Pausa!', duration: '2h' },
            { time: '05:45', program: 'Acústicas da Elite', duration: '15min' },
            { time: '07:00', program: 'Baú Elite', duration: '1h' },
            { time: '12:00', program: 'As Elites', duration: '1h' },
            { time: '17:00', program: 'As Elites', duration: '1h' },
            { time: '20:40', program: 'Acústicas da Elite', duration: '15min' },
            { time: '22:00', program: 'Baú Elite', duration: '1h' }
        ],
        // quar (igual a seg)
        [
            { time: '00:00', program: 'Sem Pausa!', duration: '2h' },
            { time: '05:45', program: 'Acústicas da Elite', duration: '15min' },
            { time: '07:00', program: 'Baú Elite', duration: '1h' },
            { time: '12:00', program: 'As Elites', duration: '1h' },
            { time: '17:00', program: 'As Elites', duration: '1h' },
            { time: '20:40', program: 'Acústicas da Elite', duration: '15min' },
            { time: '22:00', program: 'Baú Elite', duration: '1h' }
        ],
        // quin (igual a seg)
        [
            { time: '00:00', program: 'Sem Pausa!', duration: '2h' },
            { time: '05:45', program: 'Acústicas da Elite', duration: '15min' },
            { time: '07:00', program: 'Baú Elite', duration: '1h' },
            { time: '12:00', program: 'As Elites', duration: '1h' },
            { time: '17:00', program: 'As Elites', duration: '1h' },
            { time: '20:40', program: 'Acústicas da Elite', duration: '15min' },
            { time: '22:00', program: 'Baú Elite', duration: '1h' }
        ],
        // sex (igual a seg)
        [
            { time: '00:00', program: 'Sem Pausa!', duration: '2h' },
            { time: '05:45', program: 'Acústicas da Elite', duration: '15min' },
            { time: '07:00', program: 'Baú Elite', duration: '1h' },
            { time: '12:00', program: 'As Elites', duration: '1h' },
            { time: '17:00', program: 'As Elites', duration: '1h' },
            { time: '20:40', program: 'Acústicas da Elite', duration: '15min' },
            { time: '22:00', program: 'Baú Elite', duration: '1h' }
        ],
        // sab
        [
            { time: '00:00', program: 'Sem Pausa!', duration: '2h' },
            { time: '05:45', program: 'Acústicas da Elite', duration: '15min' },
            { time: '06:00', program: 'Baú Elite', duration: '1h' },
            { time: '12:00', program: 'As Elites', duration: '1h' },
            { time: '17:00', program: 'As Elites', duration: '1h' },
            { time: '22:00', program: 'Club de Elite', duration: '2h' }
        ]
    ],
    
    // programas que se repetem ao longo do dia
    multipleTimes: [
        '3 Elites',
        'Cover Elite',
        'Super Elite'
    ]
};

// start
document.addEventListener('DOMContentLoaded', function() {
    // simular loading
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        initializeRadio();
    }, 2000);

    // volume inicial
    audio.volume = currentVolume / 100;
    volumeSlider.value = currentVolume;

    // navegacao
    setupNavigation();

    // configuracao do player
    setupPlayer();

    // verifica tema escolhido
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // atualiza o contador de ouvintes
    updateListenersCount();
});

// radio start
function initializeRadio() {
    updateCurrentProgramming();
    setInterval(updateCurrentProgramming, 60000); // atualizar a cada minuto
    setInterval(updateListenersCount, 30000); // atualizar ouvintes a cada 30 segundos
}

// configurar navegacao
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // tira classe active de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // coloca classe active ao link clicado
            this.classList.add('active');
            
            // mostra secao correspondente
            const targetId = this.getAttribute('href').substring(1);
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });
        });
    });
}

// cofiguracao player
function setupPlayer() {
    // play-pause
    playBtn.addEventListener('click', togglePlay);
    listenPlayBtn.addEventListener('click', togglePlay);
    
    // controles de volume
    volumeSlider.addEventListener('input', function() {
        currentVolume = this.value;
        audio.volume = currentVolume / 100;
        updateVolumeIcon();
    });
    
    muteBtn.addEventListener('click', toggleMute);
    
    // barrinha de progresso
    progressContainer.addEventListener('click', setProgress);
    
    // update progresso
    audio.addEventListener('timeupdate', updateProgress);
    
    // quando áudio terminar
    audio.addEventListener('ended', function() {
        audio.currentTime = 0;
        if (isPlaying) {
            audio.play();
        }
    });
}

// toggle de play-pause
function togglePlay() {
    if (isPlaying) {
        pauseAudio();
    } else {
        playAudio();
    }
}

// reproduzir audio
function playAudio() {
    const streamUrl = 'http://stream.radioreklama.bg:80/radio1128'; // url da radio
    
    // se ja tiver carregado, so dar play
    if (audio.src && audio.src !== '') {
        audio.play().then(() => {
            isPlaying = true;
            updatePlayButtons();
        }).catch(error => {
            console.error('Erro ao reproduzir áudio:', error);
            // simular playback
            simulatePlayback();
        });
    } else {
        // Carregar o stream
        audio.src = streamUrl;
        audio.play().then(() => {
            isPlaying = true;
            updatePlayButtons();
        }).catch(error => {
            console.error('Erro ao carregar stream:', error);
            // simular playback
            simulatePlayback();
        });
    }
}

// pausa
function pauseAudio() {
    audio.pause();
    isPlaying = false;
    updatePlayButtons();
}

// atualiza botoes play-pause
function updatePlayButtons() {
    if (isPlaying) {
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        listenPlayBtn.innerHTML = '<i class="fas fa-pause"></i><span>Ouvindo Agora</span>';
        listenPlayBtn.style.background = '#28a745';
    } else {
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        listenPlayBtn.innerHTML = '<i class="fas fa-play"></i><span>Ouvir Agora</span>';
        listenPlayBtn.style.background = '';
    }
}

// Toggle de mutar
function toggleMute() {
    isMuted = !isMuted;
    audio.muted = isMuted;
    updateVolumeIcon();
}

// atualiza icone de volume
function updateVolumeIcon() {
    if (isMuted || currentVolume === 0) {
        muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    } else if (currentVolume < 50) {
        muteBtn.innerHTML = '<i class="fas fa-volume-down"></i>';
    } else {
        muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    }
}

// atualiza barrinha de progresso
function updateProgress() {
    const { currentTime, duration } = audio;
    const progressPercent = (currentTime / duration) * 100 || 0;
    progressBar.style.width = `${progressPercent}%`;
    
    // atualiza tempos
    timeCurrent.textContent = formatTime(currentTime);
    timeTotal.textContent = duration ? formatTime(duration) : '--:--';
}

// define progresso ao clicar na barra
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    
    if (duration) {
        audio.currentTime = (clickX / width) * duration;
    }
}

// format de tempo
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// atualiza programacao atual
function updateCurrentProgramming() {
    const now = new Date();
    const currentDay = now.getDay(); // 0 = Domingo, 1 = Segunda, etc.
    const currentTime = now.getHours().toString().padStart(2, '0') + ':' + 
                       now.getMinutes().toString().padStart(2, '0');
    
    const todaySchedule = programming.schedule[currentDay];
    let currentProgram = 'Programação Musical';
    let nextShows = [];
    
    // encontra programa atual
    for (let i = 0; i < todaySchedule.length; i++) {
        const program = todaySchedule[i];
        
        if (currentTime >= program.time) {
            currentProgram = program.program;
            
            // Próximos programas (os 3 seguintes)
            for (let j = i + 1; j < Math.min(i + 4, todaySchedule.length); j++) {
                nextShows.push(todaySchedule[j]);
            }
        }
    }
    
    // se n achar programa atual, usar o primeiro do dia
    if (currentProgram === 'Programação Musical' && todaySchedule.length > 0) {
        currentProgram = todaySchedule[0].program;
        nextShows = todaySchedule.slice(1, 4);
    }
    
    // add programas que ocorrem varias vezes
    programming.multipleTimes.forEach(program => {
        if (!nextShows.some(show => show.program === program)) {
            nextShows.push({
                time: 'Várias vezes',
                program: program,
                duration: 'Variável'
            });
        }
    });
    
    // limite a 3 próximos programas
    nextShows = nextShows.slice(0, 3);
    
    // update da UI
    currentShowName.textContent = currentProgram;
    updateNextShows(nextShows);
    
    // atualiza informações da faixa
    updateTrackInfo(currentProgram);
}

//update proximos programas
function updateNextShows(shows) {
    nextShowsContainer.innerHTML = '';
    
    if (shows.length === 0) {
        nextShowsContainer.innerHTML = '<p>Nenhum programa agendado</p>';
        return;
    }
    
    shows.forEach(show => {
        const showElement = document.createElement('div');
        showElement.className = 'next-show';
        showElement.innerHTML = `
            <div class="next-show-time">${show.time}</div>
            <div class="next-show-name">${show.program}</div>
            <div class="next-show-duration">${show.duration}</div>
        `;
        nextShowsContainer.appendChild(showElement);
    });
}

// update infos da faixa
function updateTrackInfo(program) {
    const trackInfo = {
        '3 Elites': { title: 'As 3 Mais Pedidas', artist: 'Diversos Artistas' },
        'Baú Elite': { title: 'Clássicos do Baú', artist: 'Sucessos da Elite' },
        'Club de Elite': { title: 'Noite Eletrônica', artist: 'DJ Elite' },
        'Cover Elite': { title: 'Versões Exclusivas', artist: 'Diversos Artistas' },
        'Acústicas da Elite': { title: 'Sessão Acústica', artist: 'Elite Unplugged' },
        'Sem Pausa!': { title: '2h Sem Parar', artist: 'Rádio Elite' },
        'Super Elite': { title: '40min de Música', artist: 'Programação Elite' },
        'As Elites': { title: 'Chart da Elite', artist: 'Top Músicas' }
    };
    
    const info = trackInfo[program] || { title: 'Programação Elite', artist: 'Rádio Elite' };
    
    trackTitle.textContent = info.title;
    trackArtist.textContent = info.artist;
}

// update contador de ouvintes
function updateListenersCount() {
    // simulando variacao de ouvintes
    const baseListeners = 1247;
    const variation = Math.floor(Math.random() * 50) - 25; // ±25 ouvintes
    const currentListeners = Math.max(1000, baseListeners + variation);
    
    listenersCount.textContent = currentListeners.toLocaleString();
}

// simula reproducao
function simulatePlayback() {
    isPlaying = true;
    updatePlayButtons();
    
    // simula progresso do audio
    let currentTime = 0;
    const duration = 240; // 4 minutos
    
    const playbackInterval = setInterval(() => {
        if (!isPlaying) {
            clearInterval(playbackInterval);
            return;
        }
        
        currentTime += 1;
        if (currentTime >= duration) {
            currentTime = 0;
        }
        
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
        timeCurrent.textContent = formatTime(currentTime);
        timeTotal.textContent = formatTime(duration);
    }, 1000);
}

// toggle de tema
themeBtn.addEventListener('click', function() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});

// aplicar tema
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // update icone do button
    const icon = theme === 'light' ? 'fa-moon' : 'fa-sun';
    themeBtn.innerHTML = `<i class="fas ${icon}"></i>`;
}