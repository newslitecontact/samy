import * as THREE from 'three'

export class BaseWorld {
    constructor(scene, loader, name) {
        this.scene = scene
        this.loader = loader
        this.name = name
        this.container = new THREE.Group()
        this.container.name = name
        this.isVisible = false
        this.models = {}
        this.animations = []
    }

    async init() {
        this.scene.add(this.container)
    }

    async loadModel(path) {
        try {
            const gltf = await this.loader.loadAsync(path)
            return gltf.scene
        } catch (error) {
            console.error(`Failed to load model: ${path}`, error)
            return null
        }
    }

    show() {
        this.container.visible = true
        this.isVisible = true
    }

    hide() {
        this.container.visible = false
        this.isVisible = false
    }

    animate() {
        // Override in subclasses
    }

    update() {
        // Override in subclasses
    }

    dispose() {
        // Cleanup resources
        this.container.traverse((child) => {
            if (child.geometry) child.geometry.dispose()
            if (child.material) {
                if (Array.isArray(child.material)) {
                    child.material.forEach(mat => mat.dispose())
                } else {
                    child.material.dispose()
                }
            }
        })
        this.scene.remove(this.container)
    }
}
