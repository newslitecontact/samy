import * as THREE from 'three'
import gsap from 'gsap'
import { BaseWorld } from './BaseWorld.js'

export class PortfolioWorld extends BaseWorld {
    constructor(scene, loader) {
        super(scene, loader, 'portfolio')
    }

    async init() {
        await super.init()

        // Create portfolio showcase - ActiveTheory inspired
        this.createProjectShowcase()

        this.hide()
    }

    createProjectShowcase() {
        // Grid of project cards as 3D objects
        const projects = [
            { name: 'Project 1', color: 0xff6b6b },
            { name: 'Project 2', color: 0x4ecdc4 },
            { name: 'Project 3', color: 0xffe66d },
            { name: 'Project 4', color: 0x95e1d3 },
        ]

        const spacing = 8
        const rows = 2
        const cols = 2

        let index = 0
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                if (index >= projects.length) break

                const project = projects[index]

                // Create card geometry
                const cardGeometry = new THREE.BoxGeometry(5, 5, 0.2)
                const cardMaterial = new THREE.MeshPhongMaterial({
                    color: project.color,
                    emissive: project.color,
                    emissiveIntensity: 0.2,
                })

                const card = new THREE.Mesh(cardGeometry, cardMaterial)
                card.position.set(
                    (col - 0.5) * spacing,
                    (row - 0.5) * spacing,
                    0
                )
                card.castShadow = true
                card.receiveShadow = true
                card.userData.isProjectCard = true

                this.container.add(card)
                index++
            }
        }
    }

    animate() {
        // Animate cards on entry
        gsap.to(this.container.children, {
            y: (i) => i * 0.3,
            duration: 1.2,
            ease: 'elastic.out(1, 0.5)',
            stagger: 0.1,
        })
    }

    update() {
        // Subtle floating animation
        this.container.children.forEach((child, i) => {
            if (child.userData.isProjectCard) {
                child.position.y += Math.sin(Date.now() * 0.001 + i) * 0.001
            }
        })
    }
}
