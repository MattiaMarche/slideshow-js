/**
 * @description Scene slideshow for this page.
 * Each scene is a fullscreen image with one or more animations.
 */
const PageSlideshow = function ( urlParams ) {
    // Create the controller
    this.show = new Slideshow({
        mount: document.body,   // where to attach scenes
        zIndex: 1,              // stacking context
        preloadLeadMs: 500,     // when to prepare next scene before switch
        overlay: '#27004277'    // overlay color on top of scenes
    });
    // Initialize URL params
    this.urlParams = urlParams;
    if ( !this.urlParams ) {
        this.urlParams = new URLSearchParams( window.location.search );
    }
    this.duration = 5750;
    this.durationFast = this.duration * 0.75;
    this.durationFaster = this.duration * 0.5;
    this.assetsPath = 'https://echo-myth.com/assets/scenes/home/';
    this.i18n = window._i18n || {
        "opens": "Opens...",
        "a_world": "A world...",
        "where_real": "where real",
        "and_ancestral": "and ancestral",
        "joins": "converge.",
        "a_similar_world": "A world<br />like ours...",
        "but_older": "But older.",
        "live_it": "Live it..",
        "with_eyes": "..through the eyes<br />of those born to it.",
        _t: function ( key ) { return this[ key ]; }
    };

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'ships.jpg',
            displayDuration: this.durationFast,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 1.01, 
                    duration: this.durationFast,
                    easing: 'cubic-bezier(.2,.7,.2,1)',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'move',
                    from: [ 0,  0 ],
                    to: [ 15, -3 ],
                    units: 'px',
                    duration: this.durationFast / 3,
                    easing: 'ease-in-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'move',
                    from: [ 15, -3 ],
                    to: [ 30, 3 ],
                    units: 'px',
                    duration: this.durationFast / 3 + 200,
                    easing: 'ease-in-out',
                    startAtMs: this.durationFast / 3
                }),
                new Anim({
                    type: 'move',
                    from: [ 30, 3 ],
                    to: [ 55, 0 ],
                    units: 'px',
                    duration: this.durationFast / 3,
                    easing: 'ease-in-out',
                    startAtMs: this.durationFast / 1.5
                }),
                new Anim({
                    type: 'opacity',
                    from: 1,
                    to: 0.4,
                    duration: 600,
                    easing: 'ease-out',
                    startAtMs: this.durationFast - 600
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'door.jpg',
            displayDuration: this.durationFaster,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 1.1, 
                    duration: this.durationFaster - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'move',
                    from: [ 0, 0 ],
                    to: [ 0, -50 ],
                    units: 'px',
                    duration: this.durationFaster - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 1,
                    to: 0.2,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFaster - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'table.jpg',
            displayDuration: this.duration,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.duration - 750,
                    easing: 'ease-out',
                    startAtMs: 0,
                    value: this.i18n._t( 'a_world' )
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 1.1, 
                    duration: this.duration - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 1,
                    to: 0.2,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.duration - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'light-army.jpg',
            displayDuration: this.duration,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.9,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.duration - 750,
                    easing: 'ease-out',
                    startAtMs: 0,
                    value: this.i18n._t( 'where_real' )
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 1.04, 
                    duration: this.duration - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'move',
                    from: [ 0, 0 ],
                    to: [ 0, -10 ],
                    units: 'px',
                    duration: this.duration - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.9,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.duration - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'dark-army.jpg',
            displayDuration: this.duration,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.3,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.duration - 750,
                    easing: 'ease-out',
                    startAtMs: 0,
                    value: this.i18n._t( 'and_ancestral' )
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 1.04, 
                    duration: this.duration - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.3,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.duration - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'yin-yang.jpg',
            displayDuration: this.duration,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.4,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.duration - 1250,
                    easing: 'ease-out',
                    startAtMs: 0,
                    value: this.i18n._t( 'joins' )
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 1.04, 
                    duration: this.duration - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'move',
                    from: [ 0, 0 ],
                    to: [ 0, -30 ],
                    units: 'px',
                    duration: this.duration - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.4,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.duration - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'book.jpg',
            displayDuration: this.durationFast,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.durationFast - 300,
                    easing: 'ease-out',
                    position: 'center',
                    startAtMs: 0,
                    value: this.i18n._t( 'a_similar_world' )
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 0.92, 
                    duration: this.durationFast - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.1,
                    to: 0,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFast - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'hug.jpg',
            displayDuration: this.durationFast,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.9,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'scale',
                    from: 1.08,
                    to: 1, 
                    duration: this.durationFast - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.9,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFast - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'explosion.jpg',
            displayDuration: this.durationFast,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.9,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 1.08, 
                    duration: this.durationFast - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.9,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFast - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'book.jpg',
            displayDuration: this.durationFast,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.durationFast - 300,
                    easing: 'ease-out',
                    position: 'center',
                    startAtMs: 0,
                    value: this.i18n._t( 'but_older' )
                }),
                new Anim({
                    type: 'scale',
                    from: 1.08,
                    to: 1, 
                    duration: this.durationFast - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.1,
                    to: 0,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFast - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'giant.jpg',
            displayDuration: this.durationFast,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.9,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'scale',
                    from: 1.02,
                    to: 0.99, 
                    duration: this.durationFast - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.9,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFast - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'giants.jpg',
            displayDuration: this.durationFast,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.9,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'scale',
                    from: 1.02,
                    to: 0.99, 
                    duration: this.durationFast - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'move',
                    from: [ 0, 0 ],
                    to: [ 0, 30 ],
                    units: 'px',
                    duration: this.durationFast - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.9,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFast - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'book.jpg',
            displayDuration: this.durationFast * 2,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.durationFast - 750,
                    easing: 'ease-out',
                    position: 'center',
                    startAtMs: 0,
                    value: this.i18n._t( 'live_it' )
                }),
                new Anim({
                    type: 'scale',
                    from: 1.08,
                    to: 1, 
                    duration: this.durationFast * 2 - 500,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.durationFast - 350,
                    easing: 'ease-out',
                    position: 'center',
                    startAtMs: this.durationFast - 300,
                    value: this.i18n._t( 'with_eyes' )
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.1,
                    to: 0,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFast * 2 - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'character-1.jpg',
            displayDuration: this.durationFaster,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.8,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'scale',
                    from: 1.08,
                    to: 1, 
                    duration: this.durationFaster - 100,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.8,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFaster - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'character-2.jpg',
            displayDuration: this.durationFaster,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.8,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'scale',
                    from: 1.08,
                    to: 1, 
                    duration: this.durationFaster - 100,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.8,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFaster - 1000
                })
            ]
        })
    );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'character-3.jpg',
            displayDuration: this.durationFaster,
            animations: [
                new Anim({
                    type: 'opacity',
                    from: 0,
                    to: 0.8,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'scale',
                    from: 1.08,
                    to: 1, 
                    duration: this.durationFaster - 100,
                    easing: 'ease-in',
                    startAtMs: 0
                }),
                new Anim({
                    type: 'opacity',
                    from: 0.8,
                    to: 0.1,
                    duration: 1000,
                    easing: 'ease-out',
                    startAtMs: this.durationFaster - 1000
                })
            ]
        })
    );

    this.start = function () {
        var sceneId = this.urlParams.get( 'scene' );
        if ( !sceneId ) {
            sceneId = 0;
        } else {
            sceneId = parseInt( sceneId );
        }
        this.show.start( sceneId );
    };
};


document.addEventListener( 'DOMContentLoaded', function () {
    window._slideshow = new PageSlideshow();
    window._slideshow.start();
    document.querySelector( 'footer span' ).textContent = new Date().getFullYear();
});