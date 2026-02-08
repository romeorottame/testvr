import {
  AssetManifest,
  AssetType,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SessionMode,
  SRGBColorSpace,
  AssetManager,
  World, IBLTexture, ReferenceSpaceType, BoxGeometry, MeshNormalMaterial,
} from "@iwsdk/core";

import { PanelSystem } from "./panel.js";

import { RobotSystem } from "./robot.js";
import {RotatorSystem} from "./rotator";
import {Printer, PrinterSystem} from "./printer";
import {OrbitControlSystem} from "./orbit";

const assets: AssetManifest = {
  chimeSound: {
    url: "./audio/chime.mp3",
    type: AssetType.Audio,
    priority: "background",
  },
  webxr: {
    url: "./textures/webxr.png",
    type: AssetType.Texture,
    priority: "critical",
  },
};

World.create(document.getElementById("scene-container") as HTMLDivElement, {
  assets,
  xr: {
    sessionMode: SessionMode.ImmersiveVR,
    offer: "always",
    // Optional structured features; layers/local-floor are offered by default
    features: {
      handTracking: true,
      layers: true,
    },
  },
  features: {
    locomotion: {useWorker: true},
    grabbing: true,
    physics: true,
    sceneUnderstanding: true,
  },
  level: "./glxf/Composition.glxf",
}).then((world) => {
  const { camera } = world;

 // const controls = new OrbitControls(camera);


  const levelRoot = world.activeLevel.value
  levelRoot.addComponent(IBLTexture, {
    src: "room",
    intensity: 1
  })

  //alert(JSON.stringify(levelRoot, null, 2));

  camera.position.set(0,2,0);
  //camera.rotateY(-Math.PI*2);

  const newMesh = new Mesh(new BoxGeometry(1,1,1), new MeshNormalMaterial())
  world.createTransformEntity(newMesh)

  const webxrLogoTexture = AssetManager.getTexture("webxr")!;
  webxrLogoTexture.colorSpace = SRGBColorSpace;
  const logoBanner = new Mesh(
    new PlaneGeometry(3.39, 0.96),
    new MeshBasicMaterial({
      map: webxrLogoTexture,
      transparent: true,
    }),
  );
  world.createTransformEntity(logoBanner);
  logoBanner.position.set(0, 1, 1.8);
  logoBanner.rotateY(Math.PI);



  world
      .registerComponent(Printer)
      .registerSystem(PanelSystem)
      .registerSystem(RobotSystem)
      .registerSystem(RotatorSystem)
      .registerSystem(PrinterSystem)
      .registerSystem(OrbitControlSystem)



});
