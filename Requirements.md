User Story Refinement

Michael Francomb

## **Story 1:**  As a player, I want to travel to unexplored star systems so that the system marks them as “discovered” and reveals them on my map.

## 1.    **External Narrative (Use Case)**

[The case begins when the player is piloting their ship in unexplored space and wants to reveal new systems on the map]

|   |   |
|---|---|
|1. Player opens the galaxy map and sets a course toward an unexplored system.||
||2. System plots a route and begins moving the ship|
|4. Player continues into the boundary of the new star system||
||5. System detects entry into an undiscovered region|
||6. System generates system details (plants, asteroids) and updates the map to show it as explored.|
|7. User enters a name for the new system||
||8. System saves discovery|
||9. System displays “New System Discovered” notification.|
|10.Player opens map again||
||11. System displays the newly revealed star system and information.|

  

## 2.    **Screen Definition (Rough Draft)**

----------------------------------------------------------------------
|                                                                     | [Menu]
|                                                                     | [Cargo]
|                                                                     | [Ship Details]
|                                                                     | [Warp]
|                                                                     |
|                         ^                                           |
|                        Your Ship                                    |[Mini-Map]
|                                                   t                 |+------------+
|                                                                     ||            |
|                                                                     ||  ^    o    |
|                                                                     ||            | 
|                                                                     |+------------+   
-------------------------------------------------------------------------------------
| Ship Status: Hull:100%  Fuel:80%  Cargo:12/50                                     |    
—------------------------------------------------------------------------------------                

## 3.    **Internal Narrative (Software Interaction)**

**Cast of Characters**

|   |   |
|---|---|
|**Character**|**Role**|
|**Captain**|Player (human)|
|**Navigator**|Controls player ship movement and location|
|**Cartographer**|Updates the galaxy map with discovered systems|
|**WorldGenerator**|Generates planetary systems procedurally|
|**Archivist**|Stores and retrieves data from database|
|**Announcer**|Displays notifications to player|

**Play Script:**

**Captain:** Navigator, set a course for that uncharted system ahead.

**Navigator:** Aye, Captain. Course plotted and engines engaged.

**Navigator**: We've entered new coordinates, unregistered in the map.

**Cartographer:** A new system? Let me check our records... nothing found.

**WorldGenerator**: Generating a new star system with 3 planets and 2 asteroid fields.

**Cartographer**: Marking the Vega System as discovered.

**Archivist**: Logging discovery to persistent storage.

**Announcer:** Captain, congratulations! The Vega System has been discovered.

**Captain:** Open the map, Cartographer.

**Cartographer:** The Vega System is now visible, labeled and timestamped.

## 4.    **Story Point Estimation**

Story Points: 8 Involves map updates, procedural generation, and persistence; medium complexity but core to the game loop.

Reasoning: I think this is reasonable, although I won't be doing procedural generation at all for this prototype. I stick to a very simple star system to make it easier and perhaps only 5 points.

  

##  

## **Story 2:** As a player, I want to collect resources from an asteroid or planet so that I can return to base with enough material to upgrade my ship.       

## 1.    **External Narrative (Use Case)**

[ The case begins when the player is near to an asteroid or planet and wants to gather materials to take back to the base]

|   |   |
|---|---|
|1. Player pilots the ship close to an asteroid or planet surface||
||2. System detects a collectible resource in range and displays a prompt like “Press E to collect”|
|3. Player presses the interaction key||
||4. System checks the node still contains enough resources and begins the mining sequence|
||5. System displays a mining animation|
|6. Player waits while resources are collected||
||7. System calculates the amount mined based on the available resource|
||8. System adds resources to the player’s inventory and displays the inventory|
|7. Player leaves the proximity of the resource and mining ends||

  

## 2.    **Screen Definition (Rough Draft)**

-----------------------------------------------------------------------
|                                                                     | [Menu]
|                                                                     |[Cargo]
|                                                                     |[Ship Details]
|                                                                     | [Warp]
|                                                                     |
|                         ^                                           |
|                        Your Ship                                    |
|                                     o Nearby Asteroid               |[Inventory]
|                                                                     |+----------------+
|                                                                     | | Resources:    |
|                                                                     | | Iron: 10      |
|                                                                     | | Fuel: 5       |
|                                                                     | | Cargo: 15/50  |
|                                                                     | |               |
|                                                                     |+----------------+
-----------------------------------------------------------------------------------------
| Ship Status: Hull:100%  Fuel:80%  Cargo:15/50                                         |    
—----------------------------------------------------------------------------------------

## 3.    **Internal Narrative (Software Interaction)**

**Setting:** In-game asteroid field. The player ship hovers near a mineral-rich rock.

**Cast of Characters:**

|   |   |
|---|---|
|**Role**|**Character**|
|General|Game Manager|
|Artist|UI Manager|
|Clerk|Cargo System|
|Miner|Resource Manager|
|Pilot|Player Controller|

**Play:**

**Pilot:** Hey General, I’m approaching an asteroid — I want to mine it.  
 **General:** Miner, is that asteroid collectible?  
 **Miner:** Yes, General. Node #42 contains Titanium. Prompt the player to interact.  
 **Artist:** Displaying “Press E to Collect.”  
 **Pilot:** (Presses E) Let’s do this.  
 **Miner:** Validating distance — OK. Starting mining sequence.  
 **Artist:** Activating beam effect and sound.  
 **Miner:** Calculated yield: 10 units Titanium. Clerk, add to cargo.  
 **Clerk:** Cargo capacity check … room available. Stored 10 Titanium.  
 **Artist:** HUD updated. Floating text: “+10 Titanium.”  
 **General:** Miner, mark node as depleted.  
 **Miner:** Done. Node status = Empty.  
 **Pilot:** (Checks inventory) Nice, cargo updated. Heading back to base.

**Curtain Falls:** Mining beam fades; music returns to ambient exploration theme.

## 4.    **Story Point Estimation**

Story Points: 8. Includes real-time interaction logic, visual effects, inventory updates, and data persistence handling.

Reasoning: This is also a large portion of the core game play ,  it continues to add systems to the estimate like animation I won't be implementing in the prototype

##   

## **Story 3:** As a player, I want to activate a warp portal from my ship's location so that I can instantly return back to my base.

## 1.    **External Narrative (Use Case)**

[The case begins when the player is far from the base and wants to create a temporary warp portal that transports them and their ship back to base]

|   |   |
|---|---|
|1. Player opens the ship menu or presses the warp hotkey (W)||
||2.System checks that warp is ready and player has the energy to warp|
||3. System displays “Activate warp portal?” prompt|
|4. Player confirms||
||5. System deducts the energy required to warp and resets the warp cooldown|
||6. System creates portal visual at the players position|
|7. Player pilots the ship into the portal||
||8.System triggers warp, relocating player ship to the base position.|
||9. System returns control of ship to the player and displays “Arrived at base” notification.|
|10. Player resumes play from the new location.||

  

## 2.    **Screen Definition (Rough Draft)**

-----------------------------------------------------------------------
|                                                                     | [Menu]
|                                                                     |[Cargo]
|                                                                     |[Ship Details]
|                               Warp Gate                             | [Warp]
|                            {W}                                      |
|                         ^                                           |
|                        Your Ship                                    |[Mini-Map]
|                                                   O                 |+-----------+
|                                               Planet                ||           |
|                                                                     ||  ^    o   |
|                                                                     ||           | 
|                          >>> Warping to base… <<<                   |+-----------+   
------------------------------------------------------------------------------------
| Ship Status: Hull:100%  Fuel:80%  Cargo:12/50                                    |    
—-----------------------------------------------------------------------------------      

## 3.    **Internal Narrative (Software Interaction)**

**Setting:** Player’s ship adrift in distant sector of space.

|   |   |
|---|---|
|**Role**|**Character**|
|General|Game Manager|
|Artist|UI Manager|
|Navigator|Warp System|
|Engineer|Energy Subsystem|
|Clerk|Scene Loader|
|Pilot|Player Controller|

**Play:**

**Pilot:** Hey General, I’m too far from base — I want to warp home.  
 **General:** Engineer, do we have enough energy for warp activation?  
 **Engineer:** Checking … yes, 25 units available.  
 **General:** Navigator, prepare a warp portal at the player’s coordinates.  
 **Navigator:** Initializing spatial fold. Artist, cue portal visuals.  
 **Artist:** Rendering portal ring and particle effects. UI prompt shows “Enter portal to return.”  
 **Pilot:** (Flies into portal.)  
 **Navigator:** Engaging warp drive! Calculating destination vector to Base 001.  
 **Clerk:** Loading base scene and placing ship at spawn point.  
 **Artist:** Transition fade-in complete. Displaying “Arrived at Base.”  
 **General:** Good job, team — warp successful, player is home.

**Curtain Falls:** Portal collapses behind the ship; ambient hangar music resumes.

## 4.    **Story Point Estimation**

Story Points: 13 Integrates UI interaction, real-time animation, scene loading, and state synchronization between client and server. Testing edge cases (warp failures, cooldowns, energy consumption) adds significant effort.

Reasoning: I had thought this case to be less complex than the AI has suggested. I imagine a more bare bones warping with little/no animation, and edge case testing will be left until later sprints.

  

##  

## **Story 4:** As a player, I want to install an upgrade module (cargo, sensor, or speed) after returning from exploration so that my ship performs better in the next gaming session.

## 1.    **External Narrative (Use Case)**

[The case begins when the player has returned from exploration with resources and wants to install an upgrade]

|   |   |
|---|---|
|1. Player docks at their base||
||2. System detects the player is docked and displays the base menu|
|3. Player selects “Ship Upgrade” from the menu.||
||4. System presents a list of available upgrade modules and their resource costs|
|5. Player selects a module to install.||
||6.System verifies that the player has enough resources in their inventory|
||7. System installs the new module on the ship, augmenting its cargo capacity, speed, or radar range.|
|8. Player inspects updated ship stats and resumes play.||

  

## 2.    **Screen Definition (Rough Draft)**

----------------------------------------------------------------------
|                                                                     | [Menu]
|                                                                     | [Cargo]
|                            Base Menu                                |[Ship Details]
|                                                                     | [Warp]
| 1. Install Upgrade Module                                           |
| 2. Manage Cargo                                                     |
| 3. View Galaxy                                                      |[Undock]
|                                                                     |+-----------+
|                                                                     ||           |
|                                                                     ||   ^Ship   |
|                                                                     ||    Image  | 
|                                                                     |+-----------+   
------------------------------------------------------------------------------------
| Ship Status: Hull:100%  Fuel:80%  Cargo:12/50                                    |    
—-----------------------------------------------------------------------------------      

## 3.    **Internal Narrative (Software Interaction)**

**Setting:** Player’s ship docked at a station after exploration.

|   |   |
|---|---|
|**Role**|**Character**|
|General|Game Manager|
|Artist|UI Manager|
|Engineer|Ship Module System|
|Clerk|Inventory Manager|
|Pilot|Player Controller|

**Play:**

**Pilot:** General, I want to upgrade my ship’s cargo capacity.  
 **General:** Clerk, check if the player has enough resources for Cargo Module.  
 **Clerk:** Inventory verified — player has 50 metal units; module requires 40.  
 **General:** Engineer, start installation sequence for Cargo Module.  
 **Engineer:** Installing module … updating ship stats: cargo capacity +50.  
 **Artist:** Displaying installation animation and success message.  
 **Pilot:** (Checks ship stats) Great! I’m ready for the next mission.  
 **General:** Installation complete. Module functional and player inventory updated.

**Curtain Falls:** Player can continue gameplay with enhanced ship stats.

## 4.    **Story Point Estimation**

Story Points: 8 Includes UI for upgrade selection, resource validation, server-client inventory update, installation animation, and handling of edge cases like insufficient resources or slot conflicts. Less complex than warp because it is stationary, but requires reliable state synchronization.

Reasoning: I think this is fair to label this as medium complexity. Like the other stories, this one is also central to the core gameplay and progression, but could be stripped down in initial versions of the game to reduce the complexity.