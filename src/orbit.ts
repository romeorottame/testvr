import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {createSystem} from "@iwsdk/core";

export class OrbitControlSystem extends createSystem() {

    controls!: OrbitControls;

    init() {
        const camera = this.world.camera;
        const canvas = this.world.renderer.domElement;
        this.controls = new OrbitControls(camera, canvas);
        this.controls.target.set(0, 1, -2);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.screenSpacePanning = false;
        //this.controls.minPolarAngle = Math.PI / 2;

        // Limita quanto puoi scendere (es. si ferma poco sopra l'orizzonte)
        // Invece di Math.PI / 2 (90°), usiamo un valore leggermente minore
        this.controls.maxPolarAngle = Math.PI / 1.7;
    }

    update(delta: number, time: number) {
        if (this.controls) {
            this.controls.update();
        }
    }

    destroy() {
        if (this.controls) {
            this.controls.dispose();
        }
    }
}
