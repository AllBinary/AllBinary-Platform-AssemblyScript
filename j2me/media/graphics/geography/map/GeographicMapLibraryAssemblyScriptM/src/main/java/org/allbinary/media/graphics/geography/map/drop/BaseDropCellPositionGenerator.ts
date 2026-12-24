/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// package org.allbinary.media.graphics.geography.map.drop
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.layer.AllBinaryLayerManager
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap

@global export class BaseDropCellPositionGenerator extends JObject implements DropCellPositionGeneratorInterface {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.drop.BaseDropCellPositionGenerator";
    }

    jinit_BaseDropCellPositionGenerator_0(): BaseDropCellPositionGenerator {
        super.jinit_JObject_0();
        return this;
    }
    

    getName(): string | null {
        if (JThrowable.pending !== null) return null;
        return jnp(JObject.jclassOf(this)).getName();
    }
    

    update(allBinaryGameLayerManager: AllBinaryGameLayerManager | null, geographicMapInterface: BasicGeographicMap | null): void {
    }
    

    isDropAllowedAt(geographicMapCellPosition: GeographicMapCellPosition | null): bool {
        return true;
    }
    

    processTick(allBinaryLayerManager: AllBinaryLayerManager | null): void {
    }
}

