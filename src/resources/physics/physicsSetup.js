import RAPIER from "@dimforge/rapier3d-compat";

/** Load Rapier and create a physics world with its collision event queue. */
export async function setupPhysics({ gravity }) {
  await RAPIER.init();
  const world = new RAPIER.World(gravity);
  const eventQueue = new RAPIER.EventQueue(true);
  let disposed = false;
  return {
    RAPIER, world, eventQueue,
    dispose() {
      if (disposed) return;
      disposed = true;
      eventQueue.free();
      world.free();
    },
  };
}
