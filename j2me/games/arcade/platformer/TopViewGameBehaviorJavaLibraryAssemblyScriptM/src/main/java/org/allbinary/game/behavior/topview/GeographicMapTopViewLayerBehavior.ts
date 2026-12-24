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
// import org.allbinary.game.physics.velocity.VelocityProperties
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.SimpleGeographicMapCellPositionFactory
// import org.allbinary.media.graphics.geography.map.topview.BasicTopViewGeographicMapCellTypeFactory
// import org.allbinary.util.BasicArrayList

@global export class GeographicMapTopViewLayerBehavior extends TopViewGameLayerBehavior {

    jclassName(): string {
        return "org.allbinary.game.behavior.topview.GeographicMapTopViewLayerBehavior";
    }
    

    jinit_GeographicMapTopViewLayerBehavior_1(maxGravityActionIndex: i32): GeographicMapTopViewLayerBehavior {
        if (JThrowable.pending !== null) return this;
        super.jinit_TopViewGameLayerBehavior_1(maxGravityActionIndex);
        return this;
    }
    

    getGeographicMapCellPositionIfNotSolidBlockOrOffMapLocation(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null, x: i32, y: i32): GeographicMapCellPosition | null {
        return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    }
    

    getGeographicMapCellPositionIfNotSolidBlockOrOffMap(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null): GeographicMapCellPosition | null {
        return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    }
    

    getGeographicMapCellPositionFromListIfNotSolidBlockOrOffMap(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPositionList: BasicArrayList | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null): GeographicMapCellPosition | null {
        return SimpleGeographicMapCellPositionFactory.NULL_GEOGRAPHIC_MAP_CELL_POSITION;
    }
    

    gravity_4(velocityProperties: VelocityProperties | null, geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null): void {
    }
    

    left(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null): void {
    }
    

    move(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null, x: i32, y: i32): bool {
        return false;
    }
    

    moveAndLand(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, geographicMapCellPosition: GeographicMapCellPosition | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null, x: i32, y: i32): void {
    }
    

    right(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null, velocityProperties: VelocityProperties | null, layer: AllBinaryLayer | null): void {
    }
    

    hasSolidBlock(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null): bool {
        if (JThrowable.pending !== null) return false;
        let size: i32 = geographicMapInterfaceArray!.length;
        let basicTopViewGeographicMapCellTypeFactory: BasicTopViewGeographicMapCellTypeFactory | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = changetype<BasicTopViewGeographicMapCellTypeFactory | null>(jnp(JArrays.get(geographicMapInterfaceArray, index)).getGeographicMapCellTypeFactory()); if (JThrowable.pending !== null) return false; basicTopViewGeographicMapCellTypeFactory = jt; }; if (JThrowable.pending !== null) return false;
            if (basicTopViewGeographicMapCellTypeFactory!.BLOCK_CELL_TYPE!.isType(JArrays.get(geographicMapCellTypeArray, index))) { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
    

    isOffMap(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null, geographicMapCellTypeArray: StaticArray<GeographicMapCellType | null> | null): bool {
        if (JThrowable.pending !== null) return false;
        let size: i32 = geographicMapInterfaceArray!.length;
        let basicTopViewGeographicMapCellTypeFactory: BasicTopViewGeographicMapCellTypeFactory | null = null;
        for (let index: i32 = 0; index < size; index++) {
            { const jt = changetype<BasicTopViewGeographicMapCellTypeFactory | null>(jnp(JArrays.get(geographicMapInterfaceArray, index)).getGeographicMapCellTypeFactory()); if (JThrowable.pending !== null) return false; basicTopViewGeographicMapCellTypeFactory = jt; }; if (JThrowable.pending !== null) return false;
            if (basicTopViewGeographicMapCellTypeFactory!.OFF_MAP_CELL_TYPE!.isType(JArrays.get(geographicMapCellTypeArray, index))) { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

