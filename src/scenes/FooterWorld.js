import * as THREE from 'three'
import { BaseWorld } from './BaseWorld.js'

export class FooterWorld extends BaseWorld {
    constructor(scene, loader) {
        super(scene, loader, 'footer')
    }

    async init() {
        await super.init()

        this.createFooterEnvironment()

        this.hide()
    }

    createFooterEnvironment() {
        // Create a grounded 3D footer with minimal elements
        const groundGeometry = new THREE.PlaneGeometry(50, 5)
        const groundMaterial = new THREE.MeshPhongMaterial({
            color: 0x1a1a1a,
            emissive: 0x222222,
        })

        const ground = new THREE.Mesh(groundGeometry, groundMaterial)
        ground.rotation.x = -Math.PI / 2
        ground.position.y = -5
        this.container.add(ground)

        // Add subtle accent elements
        const accentGeometry = new THREE.BoxGeometry(40, 0.1, 5)
        const accentMaterial = new THREE.MeshPhongMaterial({
            color: 0x4488ff,
            emissive: 0x2244ff,
            emissiveIntensity: 0.5,
        })

        const accent = new THREE.Mesh(accentGeometry, accentMaterial)
        accent.position.set(0, 0, 0)
        this.container.add(accent)
    }

    update() {
        // Subtle pulsing effect
        this.container.children.forEach((child) => {
            if (child.material && child.material.emissive) {
                const pulse = Math.sin(Date.now() * 0.001) * 0.3 + 0.5
                child.material.emissiveIntensity = pulse * 0.5
            }
        })
    }
}
