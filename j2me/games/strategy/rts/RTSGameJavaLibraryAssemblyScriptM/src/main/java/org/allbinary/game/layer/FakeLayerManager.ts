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
 */
// Generated Code Do Not Modify
// package org.allbinary.game.layer
// import org.allbinary.game.GameInfo
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.GeographicMapCompositeInterface

@global export class FakeLayerManager extends AllBinaryGameLayerManager implements GeographicMapCompositeInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.FakeLayerManager";
    }
    geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null = null;
    cachedGeographicMapCellTypes: StaticArray<GeographicMapCellType | null> | null = null;

    jfields_FakeLayerManager(): void {
    this.geographicMapInterfaceArray = BasicGeographicMap.NULL_BASIC_GEOGRAPHIC_MAP_ARRAY;
    this.cachedGeographicMapCellTypes = GeographicMapCellType.NULL_GEOGRAPHIC_MAP_CELL_TYPE_ARRAY;
    }
    

    jinit_FakeLayerManager_1(gameInfo: GameInfo | null): FakeLayerManager {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryGameLayerManager_3(jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).BLACK, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).WHITE, gameInfo);
        this.jfields_FakeLayerManager(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getGeographicMapInterface(): StaticArray<BasicGeographicMap | null> | null {
        return this.geographicMapInterfaceArray;
    }
    

    setGeographicMapInterface(geographicMapInterfaceArray: StaticArray<BasicGeographicMap | null> | null): void {
        if (JThrowable.pending !== null) return;
        this.geographicMapInterfaceArray = geographicMapInterfaceArray;
        this.cachedGeographicMapCellTypes = new StaticArray<GeographicMapCellType | null>(this.geographicMapInterfaceArray!.length);
    }
    

    geographicMapCellTypeArray(): StaticArray<GeographicMapCellType | null> | null {
        return this.cachedGeographicMapCellTypes;
    }
}

