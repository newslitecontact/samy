import * as THREE from 'three'
import gsap from 'gsap'
import { BaseWorld } from './BaseWorld.js'

export class CertificationsWorld extends BaseWorld {
    constructor(scene, loader) {
        super(scene, loader, 'certifications')
    }

    async init() {
        await super.init()

        this.createCertificationDisplay()

        this.hide()
    }

    createCertificationDisplay() {
        // Create holographic certificate displays
        const certifications = [
            { name: 'Cert 1', color: 0x6366f1 },
            { name: 'Cert 2', color: 0x8b5cf6 },
            { name: 'Cert 3', color: 0xd946ef },
            { name: 'Cert 4', color: 0xec4899 },
        ]

        const radius = 10
        certifications.forEach((cert, i) => {
            const angle = (i / certifications.length) * Math.PI * 2

            const certGeometry = new THREE.PlaneGeometry(4, 6)
            const certMaterial = new THREE.MeshPhongMaterial({
                color: cert.color,
                emissive: cert.color,
                emissiveIntensity: 0.3,
                side: THREE.DoubleSide,
                wireframe: true,
            })

            const certMesh = new THREE.Mesh(certGeometry, certMaterial)
            certMesh.position.x = Math.cos(angle) * radius
            certMesh.position.z = Math.sin(angle) * radius
            certMesh.position.y = 0

            this.container.add(certMesh)
        })
    }

    animate() {
        gsap.to(this.container.rotation, {
            y: Math.PI * 2,
            duration: 4,
            ease: 'power1.inOut',
        })
    }

    update() {
        // Rotate the certification display
        this.container.rotation.y += 0.0005
    }
}
