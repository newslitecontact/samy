import * as THREE from 'three'
import gsap from 'gsap'
import { BaseWorld } from './BaseWorld.js'

export class HeroWorld extends BaseWorld {
    constructor(scene, loader) {
        super(scene, loader, 'hero')
    }

    async init() {
        await super.init()

        // Create hero environment - Unseen inspired
        this.createHeroGeometry()
        this.createAtmosphere()

        this.hide()
    }

    createHeroGeometry() {
        // Large floating platform
        const platformGeometry = new THREE.PlaneGeometry(20, 20, 100, 100)
        const platformMaterial = new THREE.MeshPhongMaterial({
            color: 0x1a1a1a,
            emissive: 0x333333,
            wireframe: false,
        })

        this.platform = new THREE.Mesh(platformGeometry, platformMaterial)
        this.platform.rotation.x = -Math.PI / 2
        this.platform.position.y = -2
        this.container.add(this.platform)

        // Floating cubes
        for (let i = 0; i < 5; i++) {
            const boxGeometry = new THREE.BoxGeometry(1, 1, 1)
            const boxMaterial = new THREE.MeshPhongMaterial({
                color: new THREE.Color().setHSL(Math.random(), 0.5, 0.6),
                emissive: new THREE.Color().setHSL(Math.random(), 0.5, 0.3),
            })

            const box = new THREE.Mesh(boxGeometry, boxMaterial)
            box.position.set(
                (Math.random() - 0.5) * 15,
                Math.random() * 5 + 2,
                (Math.random() - 0.5) * 15
            )
            box.castShadow = true
            box.receiveShadow = true

            this.container.add(box)
        }
    }

    createAtmosphere() {
        // Add volumetric fog via shader (will be enhanced in postprocessing)
        const fogGeometry = new THREE.BoxGeometry(100, 100, 100)
        const fogMaterial = new THREE.MeshBasicMaterial({
            color: 0x000000,
            transparent: true,
            opacity: 0.1,
        })

        const fog = new THREE.Mesh(fogGeometry, fogMaterial)
        this.container.add(fog)
    }

    animate() {
        if (this.platform) {
            gsap.to(this.platform.material, {
                emissive: 0x4488ff,
                duration: 1.5,
                ease: 'power1.inOut',
                yoyo: true,
                repeat: 1,
            })
        }
    }

    update() {
        // Subtle animation
        this.container.children.forEach((child, i) => {
            if (child.geometry.type === 'BoxGeometry') {
                child.rotation.x += 0.001 * (i % 2 ? 1 : -1)
                child.rotation.y += 0.002 * (i % 3 ? 1 : -1)
            }
        })
    }
}
