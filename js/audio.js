
// Audio system
const audioSystem = {

    enabled: localStorage.getItem("nexusAudioEnabled") !== "false",

    volume: Number(localStorage.getItem("nexusAudioVolume") ?? 1),

    context: null,

    // Initialize audio context
    init: function() {

        if (!this.context) {
            this.context = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (this.context.state === "suspended") {
            this.context.resume();
        }

    },

    // Set audio volume
    setVolume: function(value) {

        this.volume = Math.max(0, Math.min(1, Number(value)));

        localStorage.setItem("nexusAudioVolume", this.volume);

    },

    // Enable or disable audio
    setEnabled: function(value) {

        this.enabled = value;

        localStorage.setItem("nexusAudioEnabled", this.enabled);

    },

    // Play synthesized sound effects
    play: function(soundName) {

        if (!this.enabled || this.volume <= 0) return;

        this.init();

        const ctx = this.context;
        const now = ctx.currentTime;

        const playTone = (frequency, duration, type = "sine", delay = 0) => {

            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();

            oscillator.type = type;
            oscillator.frequency.setValueAtTime(frequency, now + delay);

            gain.gain.setValueAtTime(0, now + delay);
            gain.gain.linearRampToValueAtTime(
                this.volume * 0.18,
                now + delay + 0.015
            );
            gain.gain.exponentialRampToValueAtTime(
                0.001,
                now + delay + duration
            );

            oscillator.connect(gain);
            gain.connect(ctx.destination);

            oscillator.start(now + delay);
            oscillator.stop(now + delay + duration);

        };

        switch (soundName) {

            case "boot":
                playTone(220, 0.35, "sine", 0);
                playTone(330, 0.4, "sine", 0.18);
                playTone(440, 0.55, "sine", 0.38);
                playTone(660, 0.7, "sine", 0.62);
                break;

            case "open":
                playTone(520, 0.12, "sine", 0);
                playTone(780, 0.18, "sine", 0.08);
                break;

            case "close":
                playTone(700, 0.12, "sine", 0);
                playTone(420, 0.2, "sine", 0.09);
                break;

            case "click":
                playTone(900, 0.07, "sine", 0);
                break;

            case "success":
                playTone(520, 0.15, "sine", 0);
                playTone(660, 0.18, "sine", 0.12);
                playTone(880, 0.25, "sine", 0.25);
                break;

        }

    }

};
