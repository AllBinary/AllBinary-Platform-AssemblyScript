/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot 
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.game.layer
// import org.allbinary.game.combat.destroy.DestroyableInterface
// import org.allbinary.game.identification.GroupInterfaceCompositeInterface
// import org.allbinary.game.input.GameKeyEventSourceInterface
// import org.allbinary.game.layer.waypoint.WaypointLayerInterface
// import org.allbinary.util.BasicArrayList

@global export interface PathFindingLayerInterface extends WaypointLayerInterface /* Java also extends GameKeyEventSourceInterface GroupInterfaceCompositeInterface DestroyableInterface */ {
    

    getEndGeographicMapCellPositionList(): BasicArrayList | null;
    

    shouldHandleStartSameAsEnd(): bool;
    

    getGeographicMapCellPositionArea(): GeographicMapCellPositionAreaBase | null;
    

    getHudPaintable(): SelectionHudPaintable | null;
    

    handleCost(ownerLayer: PathFindingLayerInterface | null): void;
    

    getParentLayer(): PathFindingLayerInterface | null;
    

    getRTSLayer2LogHelper(): RTSLayer2LogHelper | null;
    

    setTarget(targetGameLayer: PathFindingLayerInterface | null): void;

    getSourceId(): i32;

    getGroupInterface(): StaticArray<Group | null> | null;

    isDestroyed(): bool;
}

