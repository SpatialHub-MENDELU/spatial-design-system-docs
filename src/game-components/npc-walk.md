---
title: npc-walk
---

<script setup>
import GameExample from "../vue/GameExample.vue";
import npcWalk from "./examples/npc-walk.html?raw";
import npcWalkFull from "./examples/npc-walk-full.html?raw";
import SpaceDefender from "./demo-games/space-defender/SpaceDefender.vue";
</script>

# {{ $frontmatter.title }}

The `npc-walk` component moves a character which is not controlled by the player (NPC). It follows a path, or walks randomly in an area.

## Import

[Set up the project](/game-components/setup) first. `setup.js` must be the first import.

```js
import "spatial-design-system/components/game/setup.js";
import "spatial-design-system/components/game/npcWalk.js";
```

## Example

<GameExample :code="npcWalk" image="npc-walk" controls="The dog walks through 4 points." />

<<< ./examples/npc-walk.html

The character has two parts, see [Parent and child](/game-components/setup#parent-and-child).

## Types of movement

Try the differences between them:

<GameExample
  :code="npcWalk"
  image="npc-walk"
  :variants="{
    'points': { 'npc-walk': 'type: points' },
    'points, there and back': { 'npc-walk': 'cyclePath: false' },
    'points, random order': { 'npc-walk': 'randomizePointsOrder: true' },
    'points, stop at the end': { 'npc-walk': 'stopAtLastPoint: true' },
    'randomMoving': { 'npc-walk': 'type: randomMoving; minDistanceForRandomMovement: 3' },
    'randomMoving with altitude': { 'npc-walk': 'type: randomMoving; altitude: true; yMin: 2; minDistanceForRandomMovement: 3' },
  }"
  controls="The dog moves on its own."
/>

| Properties | Movement |
| --- | --- |
| `type: points` | Goes through the `points`, and from the last one to the first one again. |
| `type: points; cyclePath: false` | Goes through the points there and back. |
| `type: points; randomizePointsOrder: true` | Goes through the points in a random order. |
| `type: points; stopAtLastPoint: true` | Stops at the last point. |
| `type: randomMoving` | Goes to random places between `xMin`, `xMax`, `zMin` and `zMax`. |

With `altitude: true`, the character flies: it uses also the height of the points, or `yMin` and `yMax` in random movement. The gravity is turned off then. Leave enough space above the ground, otherwise the character cannot reach the point. Without `altitude`, the height of the points is ignored.

## Example with all properties

<GameExample :code="npcWalkFull" image="npc-walk-full" controls="The dog waits a second at each point." />

::: details Show the code
<<< ./examples/npc-walk-full.html
:::

- **Two random places can be close to each other**, so a fast character seems to vibrate in one place. Set `minDistanceForRandomMovement` to avoid it.
- **Before the character stops**, it slows down from the distance `slowDownRadius` to the speed `minSlowdownSpeed`.
- **If the character circles around a point** and does not reach it, increase `horizontalPointTolerance` and `verticalPointTolerance`.

## Demo games

**Space Defender** uses `type: randomMoving` for enemies. See also Zombie Maze in [walk](/game-components/walk#demo-games).

<SpaceDefender />

Authors of the models are listed in [Credits](/game-components/credits).

## Props
| Property               | Type                        | Default                           | Description                                                                                                                                                                                              | Used In      |
| ---------------------- |-----------------------------| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| _walkClipName_         | string                      | Walk                              | Name of the animation clip used when the NPC is walking.                                                                                                                                                 | All types    |
| _idleClipName_         | string                      | Idle                              | Name of the animation clip used when the NPC is idle.                                                                                                                                                    | All types    |
| _speed_                | number                      | 4                                 | Movement speed of the NPC in units per second.                                                                                                                                                           | All types    |
| _altitude_           | boolean                     | false                             | If `altitude` is true, the character adjusts its height to reach the target’s exact position.                                      | All types    |
| _pauseAtPoints_        | number                      | 0                                 | Duration (in seconds) the NPC waits after reaching each point.                                                                                                                                           | All types    |
| _waitBeforeStart_      | number                      | 0                                 | Delay (in seconds) before the NPC begins moving when initialized.                                                                                                                                        | All types    |
| _horizontalPointTolerance_ | number                      | 0.1                               | Tolerance distance on the X and Z axes to consider the NPC has reached the target position. Always used. | All types    |
| _verticalPointTolerance_   | number                      | 0.1                               | Tolerance distance on the Y axis to consider the NPC has reached the target position. Used only when `altitude` is true.       | All types    |
| _allowGravity_         | boolean                     | true                              | If false, the NPC is not affected by gravity: it keeps its current height, or flies to the height of its points if `altitude` is true. | All types    |
| _allowRotation_        | boolean                     | true                              | When true, it allows the NPC to rotate smoothly in the direction of movement.                                                                                                                            | All types    |
| _rotationSpeed_        | number                      | 500                               | Speed at which the NPC rotates toward its walking direction (degrees per second).                                                                                                                        | All types    |
| _type_                 | enum (randomMoving, points) | points                      | Defines how the character moves.  |    |
| _points_               | string                      | "0 2 5, 5 5 5, 5 10 0" | Array of positions the NPC walks through in order.                                                                                                                                                       | points       |
| _cyclePath_            | boolean                     | true                              | If true, the NPC loops back to the first point after reaching the last one, forming a continuous cycle.         | points       |
| _randomizePointsOrder_ | boolean                     | false                             | If true, the NPC visits defined points in a random sequence instead of the defined order.                                                                                                                | points       |
| _stopAtLastPoint_      | boolean                     | false                             | If true, the NPC stops moving after reaching the last point in the sequence. Forces `randomizePointsOrder` to false.                                                                     | points       |
| _slowDownRadius_       | number                      | 1.5                               | Distance from a point where the NPC stops (the last point with `stopAtLastPoint`, or any point with `pauseAtPoints`) at which it starts to slow down. | All types    |
| _minSlowdownSpeed_     | number                      | 0.5                               | Minimum speed (in units per second) the NPC slows down to when approaching a point where it stops. | All types    |
| _crossFadeDuration_    | number                      | 0.2                               | Duration (in seconds) of the transition between the animations. | All types    |
| _xMin_                 | number                      | -5                                | Minimum allowed position along the X-axis.                                                 | randomMoving |
| _xMax_                 | number                      | 5                                 | Maximum allowed position along the X-axis.                                           | randomMoving |
| _zMin_                 | number                      | -5                                | Minimum allowed position along the Z-axis.                                    | randomMoving |
| _zMax_                 | number                      | 5                                 | Maximum allowed position along the Z-axis.                                      | randomMoving |
| _yMin_                 | number                      | 0                                 | Minimum allowed position along the Y-axis. Applied only when `altitude` is true.                                | randomMoving |
| _yMax_                 | number                      | 5                                 | Maximum allowed position along the Y-axis. Applied only when `altitude` is true.                                     | randomMoving |
| _minDistanceForRandomMovement_ | number                      | 0                                 | Minimum distance between the NPC and its next random point. Horizontal unless `altitude` is true. | randomMoving |

## Events

The `npc-walk` component emits the following events as the NPC progresses along its path,
so other components can react to its behavior:

| Event                | Parameters                                        | Description                                                      |
| -------------------- | ------------------------------------------------- | ---------------------------------------------------------------- |
| _npc-point-reached_  | `{ index: number, position: { x, y, z } }`        | Emitted whenever the NPC reaches its current target point. `index` is the point index (in `points` mode). |
| _npc-pause-start_    | `{ index: number }`                               | Emitted when the NPC starts pausing at a point (requires `pauseAtPoints`). |
| _npc-pause-end_      | `{ index: number }`                               | Emitted when the NPC finishes pausing and resumes moving.       |
| _npc-path-completed_ | `{ index: number }`                               | Emitted when the NPC reaches the final point of its path (requires `stopAtLastPoint`). |

::: tip Note
You can listen to these events to trigger dialogue, spawn objects, or update game state as the NPC moves.

```js
el.addEventListener("npc-point-reached", (event) => {
  console.log(event.detail.index, event.detail.position);
});
```
:::
