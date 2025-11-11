/**
 * @description Class representing a single animation definition,
 * including type, values, duration and easing.
 */
const Anim = function ( opts ) {
    this.type       = opts.type;                 // 'move' | 'scale' | 'opacity' | 'text'
    this.from       = opts.from;                 // move: [x,y] | scale: number | opacity: number
    this.to         = opts.to;
    this.units      = opts.units || 'px';        // for move: 'px' | '%'
    this.duration   = opts.duration || 1000;     // ms
    this.startAtMs  = (typeof opts.startAtMs !== 'undefined') ? opts.startAtMs
                   : (typeof opts.start !== 'undefined') ? opts.start
                   : (opts.delay || 0);
    this.delay      = this.startAtMs;
    this.easing     = opts.easing || 'ease';
    this.fill       = opts.fill || 'forwards';
    this.position   = opts.position || 'bottom'; // for 'text' type: 'top' | 'center' | 'bottom'
    this.value      = opts.value || null;      // for 'text' type: string

    this.maxTime = function () { return this.delay + this.duration; };

    this.keyframes = function () {
        if ( this.type === 'move' ) {
            const fx = this.from[0] + this.units;
            const fy = this.from[1] + this.units;
            const tx = this.to[0]   + this.units;
            const ty = this.to[1]   + this.units;
            return [ { transform: `translate(${fx}, ${fy})` },
                     { transform: `translate(${tx}, ${ty})` } ];
        }
        if ( this.type === 'scale' ) {
            return [ { transform: `scale(${this.from})` },
                     { transform: `scale(${this.to})` } ];
        }
        if ( this.type === 'opacity' ) {
            return [ { opacity: this.from }, { opacity: this.to } ];
        }
        if ( this.type === 'text' ) {
            return [];
        }
        throw new Error( 'Unknown animation type: ' + this.type );
    };

    this.options = function () {
        return { duration: this.duration, easing: this.easing, delay: this.delay, fill: this.fill, position: this.position, value: this.value };
    };
};



/**
 * @description Class representing a scene: one fullscreen image plus its animations.
 * Methods are bound on `this` (no prototypes) to match your preferred style.
 */
const Scene = function ( opts ) {
    /**
     * PRIVATE STATE
     */
    this.src             = opts.src;
    this.displayDuration = opts.displayDuration || 3000;
    this.animations      = Array.isArray( opts.animations ) ? opts.animations : [];
    this.backgroundColor = opts.backgroundColor || '#000';

    // Runtime refs
    this._container = null;   // root container (fixed, fullscreen)
    this._mover     = null;   // wrapper for translate(...)
    this._scaler    = null;   // wrapper for scale(...)
    this._img       = null;   // <img> (opacity only)
    this._anims     = [];     // active WAAPI Animation handles
    this._timers    = [];     // timeouts for lifecycle

    // Validate: displayDuration must be >= every animation (delay/startAtMs + duration)
    ( function validateDuration( self ) {
        var maxA = 0;
        for ( var i = 0; i < self.animations.length; i++ ) {
            var t = self.animations[i].maxTime();
            if (t > maxA) maxA = t;
        }
        if ( self.displayDuration < maxA ) {
            throw new Error('displayDuration must be >= every animation total time (delay/startAtMs + duration).');
        }
    })( this );

    /**
     * @description Preload the image (no DOM attachment).
     * @return {Promise<void>}
     */
    this.preload = function () {
        return new Promise( function ( resolve, reject ) {
            var im = new Image();
            im.onload = function(){ resolve(); };
            im.onerror = reject;
            im.src = this.src;
        }.bind(this));
    };

    /**
     * @description Compute overscan so the image won’t clip while moving/scaling.
     * @return {{padX:number, padY:number, scaleMax:number}}
     */
    this._computeOverscan = function () {
        var scaleMax = 1.0, moveX = 0, moveY = 0;

        for (var i = 0; i < this.animations.length; i++) {
            var a = this.animations[i];
            if ( a.type === 'scale' ) {
                scaleMax = Math.max(scaleMax, a.from || 1, a.to || 1);
            } else if ( a.type === 'move' ) {
                var vx = Math.max(Math.abs(a.from[0]), Math.abs(a.to[0]));
                var vy = Math.max(Math.abs(a.from[1]), Math.abs(a.to[1]));
                if (a.units === '%') {
                    vx = vx / 100 * window.innerWidth;
                    vy = vy / 100 * window.innerHeight;
                }
                moveX = Math.max(moveX, vx);
                moveY = Math.max(moveY, vy);
            }
        }
        var padX = Math.ceil(moveX) + Math.ceil((scaleMax - 1) * window.innerWidth  / 2);
        var padY = Math.ceil(moveY) + Math.ceil((scaleMax - 1) * window.innerHeight / 2);
        return { padX: Math.max(0, padX), padY: Math.max(0, padY), scaleMax: scaleMax };
    };

    /**
     * @description Mount the DOM for this scene: root -> mover -> scaler -> img.
     * @param {HTMLElement} mountNode
     * @param {number} zIndex
     * @return {void}
     */
    this.mount = function ( mountNode, zIndex ) {
        if (this._container) return;

        var overscan = this._computeOverscan();

        // Root container
        var root = document.createElement( 'div' );
        root.style.position = 'fixed';
        root.style.inset = '0';
        root.style.zIndex = String( zIndex || 10 );
        root.style.background = this.backgroundColor;
        root.style.overflow = 'hidden';
        root.style.pointerEvents = 'none';

        // Translate wrapper
        var mover = document.createElement( 'div' );
        mover.style.position = 'absolute';
        mover.style.inset = '0';
        mover.style.willChange = 'transform';

        // Scale wrapper
        var scaler = document.createElement( 'div' );
        scaler.style.position = 'absolute';
        scaler.style.inset = '0';
        scaler.style.willChange = 'transform';

        // Image (opacity only)
        var img = document.createElement( 'img' );
        img.src = this.src;
        img.alt = '';
        img.decoding = 'async';
        img.loading = 'eager';
        img.style.position = 'absolute';
        img.style.left   = (-overscan.padX) + 'px';
        img.style.top    = (-overscan.padY) + 'px';
        img.style.width  = (window.innerWidth  + overscan.padX * 2) + 'px';
        img.style.height = (window.innerHeight + overscan.padY * 2) + 'px';
        img.style.objectFit = 'cover';
        img.style.willChange = 'opacity';

        scaler.appendChild(img);
        mover.appendChild(scaler);
        root.appendChild(mover);
        mountNode.appendChild(root);

        this._container = root;
        this._mover = mover;
        this._scaler = scaler;
        this._img = img;
    };

    /**
     * @description Play all animations of the scene (move on mover, scale on scaler, opacity on img).
     * @return {Promise<void>} Resolves when displayDuration elapses.
     */
    this.play = function () {
        var self = this;

        if ( self._img && self._img.animate ) {
            for ( var i = 0; i < self.animations.length; i++ ) {
                var a = self.animations[i];
                var target = self._img;
                if ( a.type === 'text' ) {
                    this.playText( a.options() );
                    continue;
                }
                if ( a.type === 'move' )  target = self._mover;
                if ( a.type === 'scale' ) target = self._scaler;

                var anim = target.animate( a.keyframes(), a.options() );
                self._anims.push( anim );
            }
        } else {
            // Minimal fallback
            self._img.style.transition = 'opacity 600ms ease';
            self._img.style.opacity = '1';
        }

        return new Promise( function ( resolve ) {
            var t = setTimeout( resolve, self.displayDuration );
            self._timers.push( t );
        });
    };

    /**
     * @description Play text animation (text with opacity effect).
     * @param {Object} opts Animation options (from, to, duration, startAtMs, easing, fill).
     * @return {void}
     */
    this.playText = function ( opts ) {
        // if ( Scene.textElement === null ) {
        var position = opts.position || 'bottom';
        var text = document.createElement( 'div' );
        text.style.position = 'fixed';
        switch ( position ) {
            case 'top':
                text.style.top = '20%';
                break;
            case 'center':
                text.style.top = '50%';
                break;
            default:
                text.style.top = '80%';
                break;
        }
        text.style.left = '50%';
        text.style.transform = 'translate(-50%, -50%)';
        text.style.color = '#fefefe';
        text.style.fontSize = '32px';
        text.style.letterSpacing = '0.06em';
        text.style.lineHeight = '1.3';
        text.style.textAlign = 'center';
        text.style.maxWidth = '90vw';
        text.style.maxHeight = '80vh';
        text.style.overflowWrap = 'break-word';
        text.style.opacity = '0';
        text.style.pointerEvents = 'none';
        text.style.textShadow = '0 1px 2px rgba( 0, 0, 0, 0.6 )';
        text.style.zIndex = '1000';
        document.body.appendChild( text );
        // }
        var el = text;
        el.innerHTML = opts.value || '';
        if ( el.animate ) {
            var delay = ( opts.delay || opts.startAtMs ) || 0;
            var duration = opts.duration || 1000;
            var keyframes = [
                { opacity: opts.from || 0 },
                { opacity: opts.to   || 1 }
            ];
            var animationOpts = {
                duration: duration,
                easing: opts.easing || 'ease',
                delay: delay,
                fill: opts.fill || 'forwards'
            };
            var anim = el.animate( keyframes, animationOpts );
            // this._anims.push( anim );
            setTimeout( () => {
                var fadeOut = el.animate(
                    [ { opacity: 1 }, { opacity: 0 } ],
                    { duration: 300, easing: 'ease', fill: 'forwards' }
                );
                setTimeout( () => {
                    if ( fadeOut ) {
                        try { fadeOut.cancel(); } catch(e) {}
                        fadeOut = null;
                    }
                    if ( el && el.parentNode ) {
                        el.parentNode.removeChild( el );
                    }
                }, 300 );
                // this._anims.push( fadeOut );
            }, delay + duration );
        } else {
            // Minimal fallback
            el.style.transition = 'opacity 600ms ease';
            el.style.opacity = '1';
        }
    };

    /**
     * @description Destroy the scene and clean up DOM, animations and timers.
     * @return {void}
     */
    this.destroy = function () {
        for ( var i = 0; i < this._anims.length; i++ ) {
            try { this._anims[i].cancel(); } catch (e) {}
        }
        this._anims.length = 0;

        for ( var j = 0; j < this._timers.length; j++ ) {
            clearTimeout( this._timers[j] );
        }
        this._timers.length = 0;

        if ( this._container && this._container.parentNode ) {
            this._container.parentNode.removeChild( this._container );
        }
        this._container = null;
        this._mover = null;
        this._scaler = null;
        this._img = null;
    };
};

// DEPRECATEDS
/**
 * @description Static property to hold a single text element for all scenes.
 */
Scene.textElement = null;
/**
 * @description Static property to hold a timeout for text hiding.
 */
Scene.textTimeout = null;


/**
 * @description Exposes Scene class to the global scope for easy access.
 */
window._Scene = Scene;



/**
 * @description Class representing a slideshow of multiple scenes,
 * playing sequentially with preloading and cleanup.
 */
const Slideshow = function ( opts ) {
    /**
     * PRIVATE VARIABLES
     */
    this.callback      = () => {};
    this.mount         = opts && opts.mount ? opts.mount : document.body;
    this.zIndexBase    = opts && opts.zIndex != null ? opts.zIndex : 1;
    this.preloadLeadMs = opts && opts.preloadLeadMs != null ? opts.preloadLeadMs : 400;
    this.overlay       = opts && opts.overlay ? opts.overlay : null;
    this._scenes       = [];
    this._idx          = -1;
    this._running      = false;
    this._nextTimer    = null;

    Slideshow.slideshows.push( this );

    /**
     * PUBLIC METHODS
     */

    /**
     * @description Add a new scene to the slideshow.
     * @param {Scene} scene Scene instance to add.
     * @return {void}
     */
    this.addScene = function ( scene ) {
        this._scenes.push( scene );
    };

    /**
     * @description Restart the slideshow from the last played scene.
     * @return {Promise<void>}
     */
    this.restart = async function () {
        if ( this._running ) {
            this.stop();
        }
        return this.start( this._idx >= 0 ? this._idx : 0 );
    };

    /**
     * @description Start the slideshow from the first scene.
     * @param {number} sceneIdx Index of the scene to start from (default: 0).
     * @param {Function} callback Optional callback to call when the slideshow ends.
     * @return {Promise<void>}
     */
    this.start = async function ( sceneIdx = 0, callback = () => {} ) {
        if ( this._running || this._scenes.length === 0 ) return;
        this._running = true;
        this.callback = callback;
        this._idx = sceneIdx - 1;
        if ( this.overlay ) {
            if ( !Slideshow.overlayElement ) {
                Slideshow.overlayElement = document.createElement( 'div' );
                Slideshow.overlayElement.style.position = 'fixed';
                Slideshow.overlayElement.style.top = '0';
                Slideshow.overlayElement.style.left = '0';
                Slideshow.overlayElement.style.width = '100%';
                Slideshow.overlayElement.style.height = '100%';
                Slideshow.overlayElement.style.pointerEvents = 'none';
                Slideshow.overlayElement.style.zIndex = this.zIndexBase + 10;
                document.body.appendChild( Slideshow.overlayElement );
            }
            Slideshow.overlayElement.style.background = this.overlay;
            Slideshow.overlayElement.style.display = 'block';
        }
        if ( this._scenes[ sceneIdx ] ) await this._scenes[ sceneIdx ].preload().catch(()=>{});
        if ( this._scenes[ sceneIdx + 1 ] ) this._scenes[ sceneIdx + 1 ].preload().catch(()=>{});
        return this._runNext();
    };

    /**
     * @description Stop the slideshow and clean up all scenes.
     * @return {void}
     */
    this.stop = function () {
        this._running = false;
        if ( this._nextTimer ) {
            clearTimeout( this._nextTimer );
            this._nextTimer = null;
        }
        for ( let i = 0; i < this._scenes.length; i++ ) {
            this._scenes[i].destroy();
        }
    };

    /**
     * @description Internal method that plays the next scene in the queue.
     * @private
     */
    this._runNext = async function () {
        if ( !this._running ) return;
        this._idx++;
        if ( this._idx >= this._scenes.length ) {
            this._running = false;
            setTimeout( () => {
                this.callback();
            }, 400 );
            return;
        }

        const current = this._scenes[this._idx];
        current.mount( this.mount, this.zIndexBase );

        const next = this._scenes[this._idx + 1] || null;
        if ( next ) next.preload().catch(()=>{});

        await current.play();
        current.destroy();

        return this._runNext();
    };
};


/**
 * STATIC VARIABLES AND METHODS
 */

/**
 * @description {Slideshow[]} Static array to keep track of all slideshow instances.
 */
Slideshow.slideshows = [];
/**
 * @description Static method to restart all slideshows.
 * @return {void}
 */
Slideshow.restartAll = function () {
    for ( let i = 0; i < Slideshow.slideshows.length; i++ ) {
        Slideshow.slideshows[i].restart();
    }
};
/**
 * @description Static method to start all slideshows.
 * @return {void}
 */
Slideshow.startAll = function () {
    for ( let i = 0; i < Slideshow.slideshows.length; i++ ) {
        Slideshow.slideshows[i].start();
    }
};
/**
 * @description Static method to stop all running slideshows.
 * @return {void}
 */
Slideshow.stopAll = function () {
    for ( let i = 0; i < Slideshow.slideshows.length; i++ ) {
        Slideshow.slideshows[i].stop();
    }
};

/**
 * @description Exposes Slideshow class to the global scope for easy access.
 */
window._Slideshow = Slideshow;