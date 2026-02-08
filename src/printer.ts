import {createComponent, createSystem, PointLight, Pressed, Types} from "@iwsdk/core";
import {PrinterLight} from "./printer-light";


export const Printer = createComponent("Printer", {
    active: { type: Types.Boolean, default: true },
    //light: { type: Types.Entity, default: null },
})

export class PrinterSystem extends createSystem({
    printers: { required: [Printer] },
    printersPressed: { required: [Printer, Pressed] },
    lights: { required: [PrinterLight] },
})
{

    init() {
        this.queries.printers.entities.forEach(printer => {
            const light = new PointLight("white", 1)
            //const printer-light.ts = new Mesh(new SphereGeometry(.02), new MeshNormalMaterial())
            light.position.set(0,-0.02,0)
            const lightEntity = this.world.createTransformEntity(light, printer)
            //printer.setValue(Printer, "light", lightEntity)
            lightEntity.addComponent(PrinterLight)
            const isOn = printer.getValue(Printer, "active")!
            lightEntity.object3D!.visible = isOn

        })

        this.queries.printersPressed.subscribe("qualify",printer => {
            const isOn = printer.getValue(Printer, "active")!
            const newState = !isOn
            printer.setValue(Printer, "active", newState)

            this.queries.lights.entities.forEach(e => {
                if (e.object3D!.parent === printer.object3D!) {
                    e.object3D!.visible = newState
                }
            })

            //const lightEntity = printer.getValue(Printer, "light")!
            //const light = lightEntity.object3D! as PointLight
            //light.visible = newState
        })



    }

    update(delta: number, time: number) {

    }
}
