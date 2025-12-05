import * as THREE from 'three'
import gsap from 'gsap'
import { BaseWorld } from './BaseWorld.js'

export class PreludeWorld extends BaseWorld {
    constructor(scene, loader) {
        super(scene, loader, 'prelude')
    }

    async init() {
        await super.init()

        // Create loading portal geometry
        const geometry = new THREE.IcosahedronGeometry(2, 10)
        const material = new THREE.MeshPhongMaterial({
            color: 0x4488ff,
            wireframe: true,
            emissive: 0x2244ff,
        })

        this.portal = new THREE.Mesh(geometry, material)
        this.portal.position.set(0, 0, 0)
        this.container.add(this.portal)

        // Create orbiting particles
        this.createOrbitingElements()

        this.hide()
    }

    createOrbitingElements() {
        const count = 12
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2
            const radius = 4

            const sphereGeometry = new THREE.SphereGeometry(0.1, 8, 8)
            const sphereMaterial = new THREE.MeshBasicMaterial({
                color: new THREE.Color().setHSL(i / count, 1, 0.6),
            })

            const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
            sphere.position.x = Math.cos(angle) * radius
            sphere.position.z = Math.sin(angle) * radius
            sphere.position.y = Math.sin(angle * 0.5) * 1

            this.container.add(sphere)
        }
    }

    animate() {
        if (this.portal) {
            gsap.to(this.portal.rotation, {
                x: Math.random() * Math.PI,
                y: Math.random() * Math.PI * 2,
                z: Math.random() * Math.PI,
                duration: 3,
                ease: 'power1.inOut',
            })
        }
    }

    update() {
        if (this.portal) {
            this.portal.rotation.x += 0.001
            this.portal.rotation.y += 0.002
        }
    }
}
