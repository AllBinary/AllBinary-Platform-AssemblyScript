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
// package org.allbinary.media.graphics.geography.map
// import org.allbinary.game.layer.AllBinaryTiledLayer
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.string.CommonStrings

@global export class SimpleGeographicMap extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.SimpleGeographicMap";
    }
    commonStrings: CommonStrings | null = null;
    id: JInteger | null = null;
    name: string | null = null;
    cellTypeIdToGeographicMapCellType: StaticArray<i32> | null = null;
    tiledLayer: AllBinaryTiledLayer | null = null;
    foregroundBasicColor: BasicColor | null = null;
    backgroundBasicColor: BasicColor | null = null;
    geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null = null;

    jfields_SimpleGeographicMap(): void {
    this.commonStrings = CommonStrings.getInstance();
    
    
    
    
    this.foregroundBasicColor = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).NULL_COLOR;
    this.backgroundBasicColor = jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).NULL_COLOR;
    this.geographicMapCellTypeFactory = GeographicMapCellTypeFactory.getInstance();
    }
    

    jinit_SimpleGeographicMap_6(id: JInteger | null, name: string | null, cellTypeIdToGeographicMapCellType: StaticArray<i32> | null, tiledLayer: AllBinaryTiledLayer | null, foregroundBasicColor: BasicColor | null, backgroundBasicColor: BasicColor | null): SimpleGeographicMap {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_SimpleGeographicMap();
        this.id = id;
        this.name = name;
        this.cellTypeIdToGeographicMapCellType = cellTypeIdToGeographicMapCellType;
        this.tiledLayer = tiledLayer;
        this.setBackgroundBasicColor(backgroundBasicColor); if (JThrowable.pending !== null) return this;
        this.setForegroundBasicColor(foregroundBasicColor); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getId(): JInteger | null {
        return this.id;
    }
    

    getName(): string | null {
        return this.name;
    }
    

    reset(): void {
    }
    

    getAllBinaryTiledLayer(): AllBinaryTiledLayer | null {
        return this.tiledLayer;
    }
    

    getCellTypeAt(cellPosition: GeographicMapCellPosition | null): GeographicMapCellType | null {
        if (JThrowable.pending !== null) return null;
        let i_column: i32 = cellPosition!.getColumn(); if (JThrowable.pending !== null) return null;
        let i_row: i32 = cellPosition!.getRow(); if (JThrowable.pending !== null) return null;
        let cellTypeId: i32 = this.tiledLayer!.getCell(i_column, i_row); if (JThrowable.pending !== null) return null;
        if (cellTypeId < 0) {
            { const jt = this.tiledLayer!.getAnimatedTile(cellTypeId); if (JThrowable.pending !== null) return null; cellTypeId = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return this.geographicMapCellTypeFactory!.get(JArrays.get(this.cellTypeIdToGeographicMapCellType, cellTypeId));
    }
    

    getCellTypeFromMapCellTypeInt(cellTypeId: i32): i32 {
        return JArrays.get(this.cellTypeIdToGeographicMapCellType, cellTypeId);
    }
    

    getForegroundBasicColor(): BasicColor | null {
        return this.foregroundBasicColor;
    }
    

    setForegroundBasicColor(foregroundBasicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.foregroundBasicColor = foregroundBasicColor;
    }
    

    getBackgroundBasicColor(): BasicColor | null {
        return this.backgroundBasicColor;
    }
    

    setBackgroundBasicColor(backgroundBasicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.backgroundBasicColor = backgroundBasicColor;
    }
}

