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
// package org.allbinary.game.behavior.topview
// import org.allbinary.direction.Direction
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.game.tracking.TrackingEventCircularStaticPool
// import org.allbinary.game.tracking.TrackingEventHandler
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.BasicGeographicMapUtil
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition

@global export class PlayerTopViewCharacterBehavior extends TopViewCharacterBehavior {

    jclassName(): string {
        return "org.allbinary.game.behavior.topview.PlayerTopViewCharacterBehavior";
    }
    logUtil: LogUtil | null = null;

    jfields_PlayerTopViewCharacterBehavior(): void {
    this.logUtil = LogUtil.getInstance();
    }

    jinit_PlayerTopViewCharacterBehavior_0(): PlayerTopViewCharacterBehavior {
        super.jinit_TopViewCharacterBehavior_0();
        this.jfields_PlayerTopViewCharacterBehavior();
        return this;
    }
    

    terrainEvent(layer: AllBinaryLayer | null, direction: Direction | null, x: i32, y: i32, geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        jnp<TrackingEventHandler | null>(TrackingEventHandler.getInstance()).fireEvent(jnp<TrackingEventCircularStaticPool | null>(TrackingEventCircularStaticPool.getInstance()).getNextInstance(layer)); if (JThrowable.pending !== null) return;
    }
    

    terrainMove(layer: AllBinaryLayer | null, geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        let basicGeographicMapUtil: BasicGeographicMapUtil | null = BasicGeographicMapUtil.getInstance(); if (JThrowable.pending !== null) return;
        basicGeographicMapUtil!.setPosition(geographicMapInterfaceArray, x, y); if (JThrowable.pending !== null) return;
    }
    

    moveIfOnScreen(layer: AllBinaryLayer | null, ax: i32, ay: i32): void {
    }
    

    isTiledLayerMoveable(terrainTiledLayer: AllBinaryTiledLayer | null, x: i32, y: i32): bool {
        if (JThrowable.pending !== null) return false;
        return (terrainTiledLayer!.getXP() + jnp<DisplayInfoSingleton | null>(DisplayInfoSingleton.getInstance()).getLastWidth() < terrainTiledLayer!.getWidth() || x < 0) && (terrainTiledLayer!.getXP() > 0 || x > 0);
    }
}

