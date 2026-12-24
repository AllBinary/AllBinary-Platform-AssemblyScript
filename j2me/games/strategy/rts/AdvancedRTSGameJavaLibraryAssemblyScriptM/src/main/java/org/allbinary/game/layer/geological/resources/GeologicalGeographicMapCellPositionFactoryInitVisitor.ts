/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer.geological.resources
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionFactoryInitVisitorInterface

@global export class GeologicalGeographicMapCellPositionFactoryInitVisitor extends JObject implements GeographicMapCellPositionFactoryInitVisitorInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.geological.resources.GeologicalGeographicMapCellPositionFactoryInitVisitor";
    }

    jinit_GeologicalGeographicMapCellPositionFactoryInitVisitor_0(): GeologicalGeographicMapCellPositionFactoryInitVisitor {
        super.jinit_JObject_0();
        return this;
    }
    

    visit(tiledLayer: AllBinaryTiledLayer | null, cellPosition: GeographicMapCellPosition | null): void {
        if (JThrowable.pending !== null) return;
        let geologicalGeographicMapCellPosition: GeologicalGeographicMapCellPosition | null = (changetype<GeologicalGeographicMapCellPosition | null>(cellPosition));
        jnp<GeologicalResource | null>(geologicalGeographicMapCellPosition!.getGeologicalResource()).init(); if (JThrowable.pending !== null) return;
    }
}

