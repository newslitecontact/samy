import * as THREE from 'three'
import gsap from 'gsap'

export class CameraRailSystem {
    constructor(camera, scene) {
        this.camera = camera
        this.scene = scene
        this.curve = null
        this.positions = []
        this.currentPositionIndex = 0
        this.isAnimating = false
    }

    async init() {
        this.createRailPath()
    }

    createRailPath() {
        // Define world positions along a curved path
        this.positions = [
            { pos: new THREE.Vector3(0, 5, 10), look: new THREE.Vector3(0, 2, 0), name: 'prelude' },
            { pos: new THREE.Vector3(0, 8, 15), look: new THREE.Vector3(0, 4, 0), name: 'hero' },
            { pos: new THREE.Vector3(20, 6, 20), look: new THREE.Vector3(10, 3, 10), name: 'portfolio' },
            { pos: new THREE.Vector3(0, 5, 40), look: new THREE.Vector3(0, 2, 30), name: 'certifications' },
            { pos: new THREE.Vector3(-20, 6, 50), look: new THREE.Vector3(-10, 3, 40), name: 'contact' },
            { pos: new THREE.Vector3(0, 4, 60), look: new THREE.Vector3(0, 1, 50), name: 'footer' },
        ]

        // Create a curved path using CatmullRomCurve3
        const points = this.positions.map(p => p.pos)
        this.curve = new THREE.CatmullRomCurve3(points)
        this.curve.closed = false

        // Debug: Visualize the rail path
        this.visualizeRail()
    }

    visualizeRail() {
        const geometry = new THREE.BufferGeometry()
        const points = this.curve.getPoints(100)
        geometry.setFromPoints(points)
        const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0x00ff00, wireframe: true }))
        line.scale.set(1, 1, 1)
        // Uncomment to visualize: this.scene.add(line)
    }

    moveToWorld(index) {
        if (this.isAnimating || index === this.currentPositionIndex) {
            return
        }

        this.isAnimating = true
        const targetPosition = this.positions[index]

        // Animate camera movement
        const duration = 2 // seconds
        const startPos = this.camera.position.clone()
        const startLook = new THREE.Vector3()
        this.camera.getWorldDirection(startLook)

        gsap.to(this.camera.position, {
            x: targetPosition.pos.x,
            y: targetPosition.pos.y,
            z: targetPosition.pos.z,
            duration,
            ease: 'power1.inOut',
        })

        gsap.to(this.camera, {
            duration,
            ease: 'power1.inOut',
            onUpdate: () => {
                this.camera.lookAt(targetPosition.look)
            },
            onComplete: () => {
                this.currentPositionIndex = index
                this.isAnimating = false
            },
        })
    }
}
