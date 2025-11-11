window.mountAudioToggle = function ({
    src = '/assets/music/background.mp3',
    audioEl = null,
    parent = document.body,
    position = 'bottom-right', // 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
    loop = true,
    volume = 1.0,
    initiallyMuted = true,
    hintOnStart = true,
    hintText = 'Tap for sound',
    vibrationDelay = 4100,
    vibrationIterations = 2
} = {} ) {
    if ( document.getElementById( 'audioToggle' ) ) {
        return window.__audioToggleAPI;
    }

    let didPlay = false;

    const vibrate = function ( audio, iterations = 1, time = 4100 ) {
        if ( audio.paused ) return;
        let rotations = [ '0.75deg', '-0.75deg' ];
        let scales = [ '1.008', '1.006' ];
        if ( window.innerWidth < 800 ) {
          rotations = [ '1.5deg', '-1.5deg' ];
          scales = [ '1.015', '1.012' ];
        }
        document.body.animate([
            { transform: 'scale(1) rotateZ(0)' },
            { transform: 'scale(' + scales[0] + ') rotateZ(' + rotations[0] + ')' },
            { transform: 'scale(' + scales[1] + ') rotateZ(0)' },
            { transform: 'scale(1) rotateZ(' + rotations[1] + ')' },
            { transform: 'scale(1) rotateZ(0)' }
        ], { duration: 800, iterations: 1 });
        iterations = iterations - 1;
        if ( iterations > 0 ) {
            setTimeout( () => vibrate( audio, iterations, time ), time );
        }
    };

    // Container
    const root = document.createElement('div');
    root.id = 'audioToggle';
    root.setAttribute( 'aria-live', 'polite' );
    root.innerHTML = `
      <style>
        #audioToggle {
          position: fixed;
          z-index: 9999;
          font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
          pointer-events: none;
        }
        #audioToggle.pos-top-left    { top: 16px;  left: 16px; }
        #audioToggle.pos-top-right   { top: 16px;  right: 16px; }
        #audioToggle.pos-bottom-left { bottom: 16px; left: 16px; }
        #audioToggle.pos-bottom-right{ bottom: 16px; right: 16px; }
  
        #audioToggle .wrap {
          display: flex; align-items: center; gap: 10px;
        }
  
        #audioToggle .hint {
          background: rgba(0,0,0,0.65);
          color: #eee;
          padding: 6px 10px;
          border-radius: 999px;
          font-size: 14px;
          line-height: 1;
          opacity: 0;
          transform: translateY(4px);
          transition: opacity .25s ease, transform .25s ease;
          pointer-events: none;
          white-space: nowrap;
        }
        #audioToggle.show-hint .hint { opacity: 1; transform: translateY(0); }
  
        #audioToggle button {
          pointer-events: auto;
          width: 44px; height: 44px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,.25);
          background: rgba(0,0,0,0.55);
          display: grid; place-items: center;
          cursor: pointer;
          transition: background .2s ease, transform .12s ease;
        }
        #audioToggle button:hover { background: rgba(0,0,0,0.7); }
        #audioToggle button:active { transform: scale(0.96); }
  
        /* Icone */
        .icon { width: 22px; height: 22px; display: block; }
        .icon-on { display: none; }
        .is-on .icon-on { display: block; }
        .is-on .icon-off { display: none; }
  
        /* Piccolo ripple quando audio ON */
        .is-on button::after {
          content: "";
          opacity: 0;
          position: absolute;
          inset: -6px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.18);
          animation: pulse 1.6s ease-out 1;
        }
        @keyframes pulse {
          0% { opacity: 0; transform: scale(1); }
          20% { opacity: .5; transform: scale(1.2); }
          100% { opacity: 0; transform: scale(1); }
        }
  
        @media (prefers-reduced-motion: reduce) {
          .is-on button::after { animation: none; }
        }
      </style>
  
      <div class="wrap">
        <div class="hint">` + hintText + `</div>
        <button type="button" aria-pressed="false" aria-label="Enable sound">
          <!-- MUTE (speaker crossed) -->
          <svg class="icon icon-off" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#fefefe" d="M12,4L8,8H5C4.45,8 4,8.45 4,9V15C4,15.55 4.45,16 5,16H8L12,20V4Z" />
            <path fill="#fefefe" d="M16.5,12C16.5,10.23 15.5,8.71 14,8V16C15.5,15.29 16.5,13.77 16.5,12Z" opacity=".35"/>
            <path fill="#fefefe" d="M19 5L5 19" stroke="#fefefe" stroke-width="2" />
          </svg>
          <!-- ON (speaker with waves) -->
          <svg class="icon icon-on" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#fefefe" d="M12,4L8,8H5C4.45,8 4,8.45 4,9V15C4,15.55 4.45,16 5,16H8L12,20V4Z" />
            <path fill="#fefefe" d="M16.5,12C16.5,10.23 15.5,8.71 14,8V16C15.5,15.29 16.5,13.77 16.5,12Z"/>
            <path fill="#fefefe" d="M18.5,12c0-2.6-1.2-4.9-3.1-6.4l1.2-1.6C19,5.2,20.5,8.4,20.5,12s-1.5,6.8-3.9,8.9l-1.2-1.6C17.3,16.9,18.5,14.6,18.5,12z"/>
          </svg>
        </button>
      </div>
    `;

    root.classList.add(
        position === 'top-left' ? 'pos-top-left' :
            position === 'top-right' ? 'pos-top-right' :
                position === 'bottom-left' ? 'pos-bottom-left' : 'pos-bottom-right'
    );
    parent.appendChild( root );

    // Stato UI
    const wrap = root.querySelector('.wrap');
    const btn = root.querySelector('button');
    const hint = root.querySelector('.hint');

    // Audio
    let audio = audioEl;
    let createdAudio = false;

    if ( !audio ) {
        audio = document.createElement( 'audio' );
        audio.preload = 'auto';
        audio.loop = !!loop;
        audio.src = src || '';
        // audio.crossOrigin = 'anonymous';
        root.appendChild( audio );
        createdAudio = true;
    }
    audio.volume = Math.max( 0, Math.min( 1, volume ) );
    audio.muted = !!initiallyMuted;

    let readyTimeout = null;
    const onReady = async function ( audio, callback ) {
      if ( readyTimeout !== null ) {
        clearTimeout( readyTimeout );
      }
      if ( audio.paused || audio.ended ) {
        audio.muted = false;
        await audio.play();
        readyTimeout = setTimeout( () => {
          onReady( audio, callback );
        }, 1 );
      } else {
        updateUI();
        callback();
      }
    };

    // UI
    if ( hintOnStart ) {
        root.classList.add( 'show-hint' );
        setTimeout( () => root.classList.remove( 'show-hint' ), 2200 );
    }
    updateUI();

    // Click: toggle play/pause + mute
    btn.addEventListener( 'click', async () => {
        try {
            if ( audio.paused ) {
                onReady( audio, () => {
                  if ( !didPlay ) {
                    didPlay = true;
                    setTimeout( () => {
                        if ( audio.paused ) {
                          return;
                        }
                        if ( !vibrationIterations ) {
                          return;
                        }
                        vibrate( audio, vibrationIterations, vibrationDelay );
                    }, 2420 );
                  }
                });
            } else {
                audio.pause();
            }
        } catch ( err ) {
            root.classList.add( 'show-hint' );
            setTimeout(() => root.classList.remove( 'show-hint' ), 2400);
            console.warn( '[Audio] Warning: play failed:', err );
        }
        updateUI();
    });

    [ 'play', 'pause', 'volumechange', 'ended', 'loadedmetadata' ].forEach( ev => {
        audio.addEventListener( ev, updateUI );
    });

    function updateUI() {
        const isOn = !audio.paused && !audio.muted && audio.volume > 0;
        wrap.classList.toggle( 'is-on', isOn );
        btn.setAttribute( 'aria-pressed', String(isOn) );
        btn.setAttribute( 'aria-label', isOn ? 'Mute sound' : 'Enable sound' );
    }

    const api = {
        get audio() { return audio; },
        async play() { audio.muted = false; await audio.play(); updateUI(); },
        pause() { audio.pause(); updateUI(); },
        mute() { audio.muted = true; updateUI(); },
        unmute() { audio.muted = false; updateUI(); },
        toggle() { audio.paused ? api.play() : api.pause(); },
        destroy() {
            [ 'play', 'pause', 'volumechange', 'ended', 'loadedmetadata' ].forEach(ev => {
                audio.removeEventListener( ev, updateUI );
            });
            root.remove();
            if ( createdAudio ) audio.src = '';
            if ( window.__audioToggleAPI === api ) delete window.__audioToggleAPI;
        }
    };

    window.__audioToggleAPI = api;
    return api;
}
