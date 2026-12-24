/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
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
// import org.allbinary.game.rand.MyRandomFactory
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionFactoryInterface

@global export class GeologicalGeographicMapCellPositionFactory extends JObject implements GeographicMapCellPositionFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.geological.resources.GeologicalGeographicMapCellPositionFactory";
    }
    resourcePerMapCellType: StaticArray<i32> | null = null;

    jfields_GeologicalGeographicMapCellPositionFactory(): void {
    
    }
    

    jinit_GeologicalGeographicMapCellPositionFactory_1(resourcePerMapCellType: StaticArray<i32> | null): GeologicalGeographicMapCellPositionFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_GeologicalGeographicMapCellPositionFactory();
        this.resourcePerMapCellType = resourcePerMapCellType;
        return this;
    }
    

    getInstance7(geographicMapInterface: BasicGeographicMap | null, i_column: i32, i_row: i32, columns: i32, rows: i32, width: i32, height: i32): GeographicMapCellPosition | null {
        if (JThrowable.pending !== null) return null;
        let tiledLayer: AllBinaryTiledLayer | null = geographicMapInterface!.getAllBinaryTiledLayer(); if (JThrowable.pending !== null) return null;
        let resources: i32 = JArrays.get(this.resourcePerMapCellType, tiledLayer!.getCell(i_column, i_row)) + jnp<MyRandomFactory | null>(MyRandomFactory.getInstance()).getAbsoluteNextInt(1000); if (JThrowable.pending !== null) return null;
        return new GeologicalGeographicMapCellPosition().jinit_GeologicalGeographicMapCellPosition_7(i_column, i_row, columns, rows, width, height, new GeologicalResource().jinit_GeologicalResource_1(resources));
    }
}

