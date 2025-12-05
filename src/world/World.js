import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import { PreludeWorld } from '../scenes/PreludeWorld.js'
import { HeroWorld } from '../scenes/HeroWorld.js'
import { PortfolioWorld } from '../scenes/PortfolioWorld.js'
import { CertificationsWorld } from '../scenes/CertificationsWorld.js'
import { ContactWorld } from '../scenes/ContactWorld.js'
import { FooterWorld } from '../scenes/FooterWorld.js'

export class World {
    constructor(canvas) {
        this.canvas = canvas
        this.worlds = {}
        this.currentWorld = null
        this.gltfLoader = null
        this.dracoLoader = null
        this.ktx2Loader = null
    }

    async init() {
        this.setupRenderer()
        this.setupCamera()
        this.setupScene()
        this.setupLoaders()
        await this.loadWorlds()
    }

    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: false,
            precision: 'highp',
        })

        this.renderer.setSize(window.innerWidth, window.innerHeight)
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        this.renderer.outputColorSpace = THREE.SRGBColorSpace
        this.renderer.shadowMap.enabled = true
        this.renderer.shadowMap.type = THREE.PCFShadowShadowMap
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping
        this.renderer.toneMappingExposure = 1
    }

    setupCamera() {
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        )
        this.camera.position.set(0, 5, 10)
    }

    setupScene() {
        this.scene = new THREE.Scene()
        this.scene.background = new THREE.Color(0x000000)
        this.scene.fog = new THREE.Fog(0x000000, 50, 200)

        // Setup lighting
        this.setupLighting()
    }

    setupLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
        this.scene.add(ambientLight)

        // Directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
        directionalLight.position.set(10, 20, 10)
        directionalLight.castShadow = true
        directionalLight.shadow.camera.left = -100
        directionalLight.shadow.camera.right = 100
        directionalLight.shadow.camera.top = 100
        directionalLight.shadow.camera.bottom = -100
        directionalLight.shadow.mapSize.width = 2048
        directionalLight.shadow.mapSize.height = 2048
        this.scene.add(directionalLight)

        // Additional accent lights for atmosphere
        const pointLight1 = new THREE.PointLight(0x4488ff, 0.3, 100)
        pointLight1.position.set(-30, 10, 30)
        this.scene.add(pointLight1)

        const pointLight2 = new THREE.PointLight(0xff4488, 0.2, 100)
        pointLight2.position.set(30, 10, -30)
        this.scene.add(pointLight2)
    }

    setupLoaders() {
        // GLTF Loader with DRACO compression
        this.dracoLoader = new DRACOLoader()
        this.dracoLoader.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/')

        this.gltfLoader = new GLTFLoader()
        this.gltfLoader.setDRACOLoader(this.dracoLoader)

        // KTX2 Loader for compressed textures
        this.ktx2Loader = new KTX2Loader()
        this.ktx2Loader.setTranscoderPath('https://cdn.jsdelivr.net/npm/three@r128/examples/jsm/libs/basis/')
    }

    async loadWorlds() {
        try {
            // Initialize all world scenes
            this.worlds.prelude = new PreludeWorld(this.scene, this.gltfLoader)
            await this.worlds.prelude.init()

            this.worlds.hero = new HeroWorld(this.scene, this.gltfLoader)
            await this.worlds.hero.init()

            this.worlds.portfolio = new PortfolioWorld(this.scene, this.gltfLoader)
            await this.worlds.portfolio.init()

            this.worlds.certifications = new CertificationsWorld(this.scene, this.gltfLoader)
            await this.worlds.certifications.init()

            this.worlds.contact = new ContactWorld(this.scene, this.gltfLoader)
            await this.worlds.contact.init()

            this.worlds.footer = new FooterWorld(this.scene, this.gltfLoader)
            await this.worlds.footer.init()

            // Set first world as active
            this.currentWorld = this.worlds.prelude
        } catch (error) {
            console.error('Failed to load worlds:', error)
        }
    }

    transitionToWorld(worldName) {
        if (this.worlds[worldName] && this.worlds[worldName] !== this.currentWorld) {
            // Hide current world
            if (this.currentWorld) {
                this.currentWorld.hide()
            }

            // Show new world
            this.currentWorld = this.worlds[worldName]
            this.currentWorld.show()
            this.currentWorld.animate()
        }
    }

    update() {
        if (this.currentWorld && this.currentWorld.update) {
            this.currentWorld.update()
        }
    }

    dispose() {
        Object.values(this.worlds).forEach(world => {
            if (world.dispose) {
                world.dispose()
            }
        })
        this.renderer.dispose()
    }
}
