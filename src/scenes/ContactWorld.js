import * as THREE from 'three'
import gsap from 'gsap'
import { BaseWorld } from './BaseWorld.js'

export class ContactWorld extends BaseWorld {
    constructor(scene, loader) {
        super(scene, loader, 'contact')
    }

    async init() {
        await super.init()

        // Create void environment - Unseen minimal aesthetic
        this.createVoid()

        this.hide()
    }

    createVoid() {
        // Minimal geometric void
        const geometry = new THREE.SphereGeometry(30, 32, 32)
        const material = new THREE.MeshBasicMaterial({
            color: 0x0a0a0a,
            wireframe: true,
            transparent: true,
            opacity: 0.1,
        })

        this.voidSphere = new THREE.Mesh(geometry, material)
        this.container.add(this.voidSphere)

        // Floating contact nodes
        const nodeCount = 8
        for (let i = 0; i < nodeCount; i++) {
            const nodeGeometry = new THREE.SphereGeometry(0.3, 16, 16)
            const nodeMaterial = new THREE.MeshPhongMaterial({
                color: 0xffffff,
                emissive: 0xcccccc,
            })

            const node = new THREE.Mesh(nodeGeometry, nodeMaterial)
            const theta = Math.random() * Math.PI * 2
            const phi = Math.random() * Math.PI

            node.position.x = Math.sin(phi) * Math.cos(theta) * 8
            node.position.y = Math.cos(phi) * 8
            node.position.z = Math.sin(phi) * Math.sin(theta) * 8

            this.container.add(node)
        }
    }

    animate() {
        gsap.to(this.voidSphere.material, {
            opacity: 0.2,
            duration: 1.5,
            ease: 'power1.inOut',
            yoyo: true,
            repeat: 1,
        })
    }

    update() {
        if (this.voidSphere) {
            this.voidSphere.rotation.x += 0.0002
            this.voidSphere.rotation.y += 0.0003
        }
    }
}
