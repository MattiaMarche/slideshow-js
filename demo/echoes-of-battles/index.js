/**
 * @description Scene slideshow based on the game Echoes of Battles https://echoes-of-battles.com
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
    this.assetsPath = 'https://echoes-of-battles.com/assets/scenes/home/';
    this.duration = 5750;
    this.durationFast = this.duration * 0.75;
    this.durationFaster = this.duration * 0.5;
    this.i18n = window._i18n || {
        "lead": "Lead your army...",
        "battlefield": "...to the battlefield",
        "explore": "Explore the world",
        "earn": "Earn resources",
        "prepare_one": "Prepare for battles",
        "prepare_two": "That really happened",
        "battles_list": "Thermopylae, Gaugamela, Hastings...",
        "much_more": "...and much more",
        "cannae": "Cannae, 216 BC",
        "hastings": "Hastings, 1066 AD",
        "gaugamela": "Gaugamela, 331 BC",
        "thermopylae": "Thermopylae, 480 BC",
        "waterloo": "Waterloo, 1815 AD",
        "agincourt": "Agincourt, 1415 AD",
        "zama": "Zama, 202 BC",
        "marathon": "Marathon, 490 BC",
        "issa": "Issa, 333 BC",
        "pharsalus": "Pharsalus, 48 BC",
        "adrianople": "Adrianople, 378 AD",
        "milvian_bridge": "Milvian Bridge, 312 AD",
        "stamford_bridge": "Stamford Bridge, 1066 AD",
        _t: function ( key ) { return this[ key ]; }
    };

    this.addBattle = function ( text, imageName ) {
        this.show.addScene(
            new Scene({
                src: this.assetsPath + '' + imageName + '.jpg',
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
                        type: 'text',
                        from: 0,
                        to: 0.92,
                        duration: this.durationFaster,
                        easing: 'ease-out',
                        startAtMs: 0,
                        value: text
                    }),
                    new Anim({
                        type: 'scale',
                        from: 1.1,
                        to: 1,
                        duration: this.durationFaster,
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
                src: this.assetsPath + '' + imageName + '-gameplay.jpg',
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
                        type: 'text',
                        from: 0,
                        to: 0.92,
                        duration: this.durationFaster - 200,
                        easing: 'ease-out',
                        startAtMs: 0,
                        value: text
                    }),
                    new Anim({
                        type: 'scale',
                        from: 1,
                        to: 1.08,
                        duration: this.durationFaster,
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
    };

    this.addGameplay = function ( name, text = null, movements = [ [ 0, 50 ], [ 0, 50 ] ] ) {
        const animations = [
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
                duration: this.durationFaster,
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
        ];
        if ( text ) {
            animations.push( new Anim({
                type: 'text',
                from: 0,
                to: 0.92,
                duration: this.durationFaster - 750,
                easing: 'ease-out',
                startAtMs: 0,
                value: text
            }));
        }
        if ( movements && movements[0] ) {
            animations.push( new Anim({
                type: 'move',
                from: [ 0, 0 ],
                to: movements[0],
                units: 'px',
                duration: this.durationFaster,
                easing: 'ease-in',
                startAtMs: 0
            }));
        }
        animations.push( new Anim({
            type: 'opacity',
            from: 1,
            to: 0.2,
            duration: 1000,
            easing: 'ease-out',
            startAtMs: this.durationFaster - 1000
        }));
        this.show.addScene(
            new Scene({
                src: this.assetsPath + '' + name + '.jpg',
                displayDuration: this.durationFaster,
                animations: animations
            })
        );
        const gameplayAnimations = [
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
                to: 1.04,
                duration: this.durationFast,
                easing: 'ease-in',
                startAtMs: 0
            })
        ];
        if ( movements && movements[1] ) {
            gameplayAnimations.push( new Anim({
                type: 'move',
                from: [ 0, 0 ],
                to: movements[1],
                units: 'px',
                duration: this.durationFast,
                easing: 'ease-in',
                startAtMs: 0
            }));
        }
        gameplayAnimations.push( new Anim({
            type: 'opacity',
            from: 1,
            to: 0.2,
            duration: 1000,
            easing: 'ease-out',
            startAtMs: this.durationFast - 1000
        }));
        this.show.addScene(
            new Scene({
                src: this.assetsPath + '' + name + '-gameplay.jpg',
                displayDuration: this.durationFast,
                animations: gameplayAnimations
            })
        );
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
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.durationFast / 3,
                    easing: 'ease-out',
                    startAtMs: 0,
                    value: this.i18n._t( 'lead' )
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

    this.addGameplay( 'infantry', this.i18n._t( 'battlefield' ), [ [ 0, 60 ], [ 0, 40 ] ] );
    this.addGameplay( 'cavalry', this.i18n._t( 'explore' ), [ [ 0, 70 ], [ 0, 50 ] ] );
    this.addGameplay( 'raid', this.i18n._t( 'earn' ), [ [ 0, -50 ], [ -50, 50 ] ] );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'epic.jpg',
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
                    duration: this.duration / 2 - 200,
                    easing: 'ease-out',
                    position: 'center',
                    startAtMs: 0,
                    value: this.i18n._t( 'prepare_one' )
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.duration / 2 - 100,
                    easing: 'ease-out',
                    position: 'center',
                    startAtMs: this.duration / 2 - 100,
                    value: this.i18n._t( 'prepare_two' )
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 1.1, 
                    duration: this.duration,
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

    this.addBattle( this.i18n._t( 'cannae' ), 'cannae' );
    this.addBattle( this.i18n._t( 'zama' ), 'zama' );
    this.addBattle( this.i18n._t( 'stamford_bridge' ), 'stamford' );

    this.show.addScene(
        new Scene({
            src: this.assetsPath + 'epic.jpg',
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
                    duration: this.duration / 2 - 200,
                    easing: 'ease-out',
                    position: 'center',
                    startAtMs: 0,
                    value: this.i18n._t( 'battles_list' )
                }),
                new Anim({
                    type: 'text',
                    from: 0,
                    to: 0.92,
                    duration: this.duration / 2 - 100,
                    easing: 'ease-out',
                    position: 'center',
                    startAtMs: this.duration / 2 - 100,
                    value: this.i18n._t( 'much_more' )
                }),
                new Anim({
                    type: 'scale',
                    from: 1,
                    to: 1.1, 
                    duration: this.duration,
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