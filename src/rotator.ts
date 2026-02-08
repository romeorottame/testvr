import {createComponent, createSystem, eq, PanelUI, Types} from "@iwsdk/core";

export const Rotator = createComponent("Rotator", {
    speed: { type: Types.Float32, default: 1 },
    active: { type: Types.Boolean, default: true },
})

export class RotatorSystem extends createSystem({
    rotators: { required: [Rotator] },
})
{
    init() {

        this.queries.rotators.entities.forEach((rotator) => {

            rotator.active = false
        })


        this.queries.rotators.subscribe("qualify", rotator => {
            alert("a")
        })
    }

    update(delta: number, time: number) {
        this.queries.rotators.entities.forEach((rotator) => {
            const speed = rotator.getValue(Rotator, "speed")!
            const active = rotator.getValue(Rotator, "active")!
            rotator.object3D!.rotateY(speed * delta * Number(active))
        })
    }
}
