
// Audio system
const audioSystem = {

    enabled: localStorage.getItem("nexusAudioEnabled") !== "false",

    volume: Number(localStorage.getItem("nexusAudioVolume") ?? 1),

    sounds: {},

    // Load audio files
    load: function() {

        this.sounds.boot = new Audio("assets/sounds/boot.mp3");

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

    // Play a sound
    play: function(soundName) {

        if (!this.enabled) return;

        const sound = this.sounds[soundName];

        if (sound) {
            sound.volume = this.volume;
            sound.currentTime = 0;

            sound.play().catch(error => {
                console.log("Audio playback was blocked:", error);
            });
        }

    }

};

// Load audio files
audioSystem.load();
