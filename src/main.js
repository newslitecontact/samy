import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import * as Theatre from '@theatre/core'

import { World } from './world/World.js'
import { PostProcessingPipeline } from './postprocessing/PostProcessingPipeline.js'
import { CameraRailSystem } from './world/CameraRailSystem.js'
import { InputController } from './utils/InputController.js'

gsap.registerPlugin(ScrollTrigger)

// Initialize core components
let world, postprocessing, cameraRail, inputController
let lenis

async function init() {
    console.log('🌍 Initializing 3D Portfolio...')

    // Setup Lenis smooth scroll
    lenis = new Lenis({
        lerp: 0.1,
        wheelMultiplier: 1,
        gestureOrientation: 'vertical',
        normalizeWheel: false,
        smoothTouch: false,
    })

    // Link Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    // Create Three.js scene
    const canvas = createCanvas()
    
    // Initialize World
    world = new World(canvas)
    await world.init()

    // Initialize postprocessing
    postprocessing = new PostProcessingPipeline(world.renderer, world.scene, world.camera)
    await postprocessing.init()

    // Initialize camera rail system
    cameraRail = new CameraRailSystem(world.camera, world.scene)
    await cameraRail.init()

    // Initialize input controller
    inputController = new InputController(world.camera, world.scene)
    inputController.init()

    // Setup scene transitions and choreography
    setupScrollAnimations()

    // Start render loop
    animate()

    console.log('✨ Portfolio initialized successfully!')
}

function createCanvas() {
    const container = document.getElementById('canvas-container')
    const canvas = document.createElement('canvas')
    container.appendChild(canvas)
    return canvas
}

function setupScrollAnimations() {
    // Get all world sections
    const sections = document.querySelectorAll('.world-section')
    
    sections.forEach((section, index) => {
        const worldName = section.dataset.world
        
        ScrollTrigger.create({
            trigger: section,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => handleSectionEnter(worldName, index),
            onLeave: () => handleSectionLeave(worldName),
            onLeaveBack: () => handleSectionLeaveBack(worldName),
            markers: false, // Set to true for debugging
        })
    })
}

function handleSectionEnter(worldName, index) {
    console.log(`📍 Entering: ${worldName}`)
    cameraRail.moveToWorld(index)
    
    // Trigger scene-specific animations
    world.transitionToWorld(worldName)
}

function handleSectionLeave(worldName) {
    console.log(`👋 Leaving: ${worldName}`)
}

function handleSectionLeaveBack(worldName) {
    console.log(`↩️ Leaving back: ${worldName}`)
}

function animate() {
    requestAnimationFrame(animate)

    // Update world
    world.update()

    // Update postprocessing
    postprocessing.update()

    // Render
    world.renderer.render(world.scene, world.camera)
}

// Handle window resize
window.addEventListener('resize', () => {
    const width = window.innerWidth
    const height = window.innerHeight

    world.camera.aspect = width / height
    world.camera.updateProjectionMatrix()

    world.renderer.setSize(width, height)
    postprocessing.composer.setSize(width, height)
})

// Initialize on load
window.addEventListener('load', init)

// Cleanup on unload
window.addEventListener('beforeunload', () => {
    lenis?.destroy()
    world?.dispose()
    postprocessing?.dispose()
})
