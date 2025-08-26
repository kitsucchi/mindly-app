document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENTS ---
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');
    const bottomNav = document.getElementById('bottom-nav');
    const navButtons = document.querySelectorAll('.nav-btn');
    const pages = document.querySelectorAll('main > div');
    
    // --- INITIALIZATION ---
    // Simulate app loading
    setTimeout(() => {
        splashScreen.classList.add('fade-out');
        mainContent.style.display = 'block';
        bottomNav.style.display = 'flex';
    }, 2000);

    // --- NAVIGATION ---
    const showPage = (pageId) => {
        pages.forEach(page => {
            page.classList.remove('page-active');
            page.style.display = 'none';
        });
        const activePage = document.getElementById(pageId);
        if (activePage) {
            activePage.classList.add('page-active');
        }
    };

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const pageId = `page-${button.dataset.page}`;
            
            // Update button styles
            navButtons.forEach(btn => {
                btn.classList.remove('text-sky-500');
                btn.classList.add('text-slate-400');
                btn.querySelector('i').classList.replace('ph-bold', 'ph-fill');
            });
            button.classList.add('text-sky-500');
            button.classList.remove('text-slate-400');
            button.querySelector('i').classList.replace('ph-fill', 'ph-bold');
            
            showPage(pageId);
        });
    });
    // Set initial active page
    showPage('page-home');
    document.querySelector('.nav-btn[data-page="home"] i').classList.replace('ph-fill', 'ph-bold');


    // --- SCREEN TIME TRACKER ---
    const screenTimeDisplay = document.getElementById('screen-time-display');
    const modalScreenTime = document.getElementById('modal-screen-time');
    const emotionalInsightBtn = document.getElementById('emotional-insight-btn');
    const emotionalInsightModal = document.getElementById('emotional-insight-modal');
    const closeInsightModalBtn = document.getElementById('close-insight-modal-btn');
    const submitFeelingBtn = document.getElementById('submit-feeling-btn');
    
    let screenTimeSeconds = 0;
    setInterval(() => {
        screenTimeSeconds++;
        const hours = Math.floor(screenTimeSeconds / 3600);
        const minutes = Math.floor((screenTimeSeconds % 3600) / 60);
        const timeString = `${hours}j ${minutes}m`;
        screenTimeDisplay.textContent = timeString;
        modalScreenTime.textContent = timeString;
    }, 1000);

    emotionalInsightBtn.addEventListener('click', () => {
        emotionalInsightModal.style.display = 'flex';
    });
    closeInsightModalBtn.addEventListener('click', () => {
        emotionalInsightModal.style.display = 'none';
    });
    submitFeelingBtn.addEventListener('click', () => {
        document.getElementById('feeling-textarea').value = '';
        emotionalInsightModal.style.display = 'none';
        // Using a custom modal/toast in a real app would be better than alert()
        alert('Terima kasih telah berbagi perasaan Anda.');
    });

    // --- MOOD TRACKER ---
    const moodButtons = document.querySelectorAll('.mood-btn');
    const moodHistoryContainer = document.getElementById('mood-history');
    let moodHistory = [];

    const renderMoodHistory = () => {
        if (moodHistory.length === 0) {
            moodHistoryContainer.innerHTML = '<p class="text-center text-slate-400">Belum ada catatan mood hari ini.</p>';
            return;
        }
        moodHistoryContainer.innerHTML = moodHistory.map(entry => `
            <div class="flex items-center justify-between bg-slate-100 p-3 rounded-lg">
                <div class="flex items-center">
                    <span class="text-2xl mr-3">${getMoodEmoji(entry.mood)}</span>
                    <span class="font-semibold text-slate-700">${entry.mood}</span>
                </div>
                <span class="text-sm text-slate-500">${entry.time}</span>
            </div>
        `).join('');
    };

    const getMoodEmoji = (mood) => {
        switch(mood) {
            case 'Sangat Senang': return '😄';
            case 'Senang': return '😊';
            case 'Biasa Saja': return '😐';
            case 'Sedih': return '😔';
            case 'Marah': return '😠';
            default: return '🙂';
        }
    };

    moodButtons.forEach(button => {
        button.addEventListener('click', () => {
            const mood = button.dataset.mood;
            const now = new Date();
            const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
            moodHistory.unshift({ mood, time });
            renderMoodHistory();
            alert(`Mood Anda (${mood}) telah dicatat.`);
        });
    });

    // --- FOCUS MODE ---
    const focusSetup = document.getElementById('focus-setup');
    const focusActive = document.getElementById('focus-active');
    const focusTimeBtns = document.querySelectorAll('.focus-time-btn');
    const customTimeInput = document.getElementById('custom-time-input');
    const startFocusBtn = document.getElementById('start-focus-btn');
    const stopFocusBtn = document.getElementById('stop-focus-btn');
    const focusTimerDisplay = document.getElementById('focus-timer');
    let focusInterval;
    let selectedTime = 3600; // Default 1 hour

    focusTimeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            focusTimeBtns.forEach(b => b.classList.remove('bg-blue-500', 'text-white'));
            btn.classList.add('bg-blue-500', 'text-white');
            if (btn.dataset.time === 'custom') {
                customTimeInput.style.display = 'block';
                selectedTime = null;
            } else {
                customTimeInput.style.display = 'none';
                selectedTime = parseInt(btn.dataset.time, 10);
            }
        });
    });

    startFocusBtn.addEventListener('click', () => {
        if (customTimeInput.style.display === 'block') {
            const minutes = parseInt(customTimeInput.value, 10);
            if (isNaN(minutes) || minutes <= 0) {
                alert('Masukkan jumlah menit yang valid.');
                return;
            }
            selectedTime = minutes * 60;
        }
        if (!selectedTime) return;
        
        startFocusSession(selectedTime);
    });

    const startFocusSession = (duration) => {
        let timer = duration;
        focusSetup.style.display = 'none';
        focusActive.style.display = 'flex';
        bottomNav.style.display = 'none';

        const updateTimer = () => {
            const hours = Math.floor(timer / 3600).toString().padStart(2, '0');
            const minutes = Math.floor((timer % 3600) / 60).toString().padStart(2, '0');
            const seconds = (timer % 60).toString().padStart(2, '0');
            focusTimerDisplay.textContent = `${hours}:${minutes}:${seconds}`;

            if (--timer < 0) {
                clearInterval(focusInterval);
                alert('Sesi fokus selesai! Kerja bagus!');
                stopFocusSession();
            }
        };
        updateTimer();
        focusInterval = setInterval(updateTimer, 1000);
    };

    const stopFocusSession = () => {
        clearInterval(focusInterval);
        focusSetup.style.display = 'block';
        focusActive.style.display = 'none';
        bottomNav.style.display = 'flex';
    };
    stopFocusBtn.addEventListener('click', stopFocusSession);

    // --- PANIC BUTTON ---
    const panicButtonTrigger = document.getElementById('panic-button-trigger');
    const panicModal = document.getElementById('panic-modal');
    const closePanicModalBtn = document.getElementById('close-panic-modal-btn');
    const breathingCircle = document.getElementById('breathing-circle');
    const breathingInstruction = document.getElementById('breathing-instruction');
    let breathingInterval;
    
    panicButtonTrigger.addEventListener('click', () => {
        panicModal.style.display = 'flex';
        startBreathingExercise();
    });

    closePanicModalBtn.addEventListener('click', () => {
        panicModal.style.display = 'none';
        stopBreathingExercise();
    });

    const startBreathingExercise = () => {
        const steps = [
            { instruction: 'Tarik Napas', duration: 4000, scale: 1.5 },
            { instruction: 'Tahan', duration: 7000, scale: 1.5 },
            { instruction: 'Hembuskan', duration: 8000, scale: 1.0 },
        ];
        let currentStep = 0;

        function runStep() {
            breathingInstruction.textContent = steps[currentStep].instruction;
            breathingCircle.style.transform = `scale(${steps[currentStep].scale})`;
            
            breathingInterval = setTimeout(() => {
                currentStep = (currentStep + 1) % steps.length;
                runStep();
            }, steps[currentStep].duration);
        }
        runStep();
    };
    
    const stopBreathingExercise = () => {
        clearTimeout(breathingInterval);
        breathingInstruction.textContent = 'Mulai';
        breathingCircle.style.transform = 'scale(1)';
    };

    // --- COMMUNITY ---
    const communityFeed = document.getElementById('community-feed');
    const addPostBtn = document.getElementById('add-post-btn');
    const addPostModal = document.getElementById('add-post-modal');
    const cancelPostBtn = document.getElementById('cancel-post-btn');
    const submitPostBtn = document.getElementById('submit-post-btn');
    const postTextarea = document.getElementById('post-textarea');

    let posts = [
        { text: 'Hari ini rasanya berat sekali, tapi mencoba untuk tetap positif. Semoga besok lebih baik.', time: '2 jam lalu' },
        { text: 'Baru saja menyelesaikan proyek besar di kantor. Lelah tapi puas! Pentingnya istirahat setelah kerja keras.', time: '8 jam lalu' },
        { text: 'Merasa cemas tanpa alasan yang jelas. Ada yang pernah merasakan hal yang sama? Bagaimana cara mengatasinya?', time: '1 hari lalu' },
    ];

    const renderPosts = () => {
        communityFeed.innerHTML = posts.map(post => `
            <div class="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                <p class="text-slate-700">${post.text}</p>
                <div class="flex justify-end items-center mt-3">
                    <span class="text-xs text-slate-400">${post.time}</span>
                </div>
            </div>
        `).join('');
    };

    addPostBtn.addEventListener('click', () => {
        addPostModal.style.display = 'flex';
    });
    cancelPostBtn.addEventListener('click', () => {
        addPostModal.style.display = 'none';
        postTextarea.value = '';
    });
    submitPostBtn.addEventListener('click', () => {
        const text = postTextarea.value.trim();
        if (text) {
            posts.unshift({ text, time: 'Baru saja' });
            renderPosts();
            addPostModal.style.display = 'none';
            postTextarea.value = '';
        }
    });

    // Initial render
    renderPosts();
});
