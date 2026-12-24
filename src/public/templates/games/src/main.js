// A-Frame, physics and animations. It must be the first import.
import "spatial-design-system/components/game/setup.js";
import "spatial-design-system/components/game/walk.js";
import "spatial-design-system/components/game/jump.js";
import "spatial-design-system/components/game/gameview.js";

const app = document.getElementById("app");

// INSTRUCTIONS:
// Click into the preview, use WASD to move your character (the red cube) and space to jump.
app.innerHTML = `
  <a-scene physics="driver: ammo;">
    <!-- Ground -->
    <a-box
      width="20" height="0.2" depth="20" position="0 0 0"
      ammo-body="type: static;" ammo-shape="type: box;"
      color="green"
    ></a-box>

    <!-- Player -->
    <a-entity
      walk
      jump
      id="player"
      position="0 3.8 0"
      ammo-body="type: dynamic; angularFactor: 0 0 0; activationState: disableDeactivation;"
      ammo-shape="type: box; fit: manual; halfExtents: 0.5 0.5 0.5;"
    >
      <a-box color="tomato"></a-box>
    </a-entity>

    <!-- Camera following the player from behind -->
    <a-entity camera game-view="target: #player; type: thirdPersonFollow;"></a-entity>
  </a-scene>
`;
